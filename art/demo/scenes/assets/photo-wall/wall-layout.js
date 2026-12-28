// Work in wall units so clearance is identical along both axes. Stored
// positions remain normalized to keep existing rooms and camera views aligned.
export function createWallLayout(wall, measure) {
  const gap = 4, epsilon = 1e-7;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function limits(entry) {
    const {width, height, margin} = measure(entry);
    const left = width / 2 + margin, top = height / 2 + margin;
    return {left, right: wall.width-left, top, bottom: wall.height-top};
  }

  function barriers(entry, others) {
    const size = measure(entry);
    return others.map(other => {
      const box = measure(other);
      const x = other.pos.x * wall.width, y = other.pos.y * wall.height;
      const dx = (size.width + box.width)/2 + gap;
      const dy = (size.height + box.height)/2 + gap;
      return {left:x-dx, right:x+dx, top:y-dy, bottom:y+dy};
    });
  }

  const inside = (v,low,high) => v > low+epsilon && v < high-epsilon;
  const normalized = (x,y) => ({x:x/wall.width, y:y/wall.height});

  function fits(entry, pos, others) {
    const area = limits(entry), x = pos.x*wall.width, y = pos.y*wall.height;
    return x >= area.left-epsilon && x <= area.right+epsilon &&
      y >= area.top-epsilon && y <= area.bottom+epsilon &&
      !barriers(entry,others).some(b=>inside(x,b.left,b.right) && inside(y,b.top,b.bottom));
  }

  function nearest(entry, target, others) {
    const a = limits(entry);
    if (a.left > a.right || a.top > a.bottom) return null;
    const x0 = clamp(target.x*wall.width,a.left,a.right);
    const y0 = clamp(target.y*wall.height,a.top,a.bottom);
    const boxes = barriers(entry,others);
    // The closest free centre is either the target, or on an obstacle edge.
    // For each candidate column, merge the occupied vertical intervals.
    const xs = new Set([x0,a.left,a.right]);
    for (const b of boxes) { xs.add(b.left); xs.add(b.right); }
    let best = null, distance = Infinity;
    for (const x of xs) {
      if (x<a.left || x>a.right || (x-x0)**2 >= distance) continue;
      const column = boxes.filter(b=>inside(x,b.left,b.right)).sort((b,c)=>b.top-c.top);
      let low = a.top;
      function consider(high) {
        if (low>high+epsilon) return;
        const y = clamp(y0,low,high), d = (x-x0)**2+(y-y0)**2;
        if (d<distance) { distance=d; best=normalized(x,y); }
      }
      for (const b of column) {
        consider(Math.min(a.bottom,b.top));
        low = Math.max(low,b.bottom);
        if (low>a.bottom) break;
      }
      consider(a.bottom);
      if (distance===0) break;
    }
    return best;
  }

  function slide(entry, from, target, others) {
    const a = limits(entry), boxes = barriers(entry,others);
    const x0 = from.x*wall.width, y0 = from.y*wall.height;
    let x = clamp(target.x*wall.width,a.left,a.right);
    let y = clamp(target.y*wall.height,a.top,a.bottom);
    // Sweep both axes, including long pointer jumps. Contact on one axis
    // still allows dragging tangentially along the neighbouring frame.
    for (const b of boxes) {
      if (!inside(y0,b.top,b.bottom)) continue;
      if (x0<=b.left+epsilon && x>x0) x=Math.min(x,b.left);
      if (x0>=b.right-epsilon && x<x0) x=Math.max(x,b.right);
    }
    for (const b of boxes) {
      if (!inside(x,b.left,b.right)) continue;
      if (y0<=b.top+epsilon && y>y0) y=Math.min(y,b.top);
      if (y0>=b.bottom-epsilon && y<y0) y=Math.max(y,b.bottom);
    }
    return normalized(x,y);
  }

  // Compare like edges (or centres). Measure the outer moulding, including its mat.
  function guideStops(entry, others) {
    const size = measure(entry);
    const stops = {x: [], y: []};
    for (const axis of ["x", "y"]) {
      const length = axis === "x" ? "width" : "height";
      for (const other of others) {
        const otherSize = measure(other);
        for (const side of [0, -.5, .5]) {
          const line = other.pos[axis] + side * otherSize[length] / wall[length];
          stops[axis].push({line, center: line - side * size[length] / wall[length], other: other.pos});
        }
      }
      stops[axis].push({line: .5, center: .5});
    }
    return stops;
  }

  function resize(entry, requested, positionAt, others) {
    const valid = size => fits({...entry,size},positionAt(size),others);
    if (valid(requested)) return requested;
    let low=entry.size, high=requested;
    for (let i=0;i<24;i++) {
      const mid=(low+high)/2;
      if (valid(mid)) low=mid; else high=mid;
    }
    return low;
  }

  function arrangeGrid(entries) {
    const inset = Math.max(...entries.map(e=>measure(e).margin));
    const width = wall.width-2*inset, height = wall.height-2*inset;
    const columns = Math.min(entries.length,Math.ceil(Math.sqrt(entries.length*width/height)));
    const rows = Math.ceil(entries.length/columns);
    const cellW = width/columns, cellH = height/rows;
    const padding = Math.min(gap,cellW/2,cellH/2);
    entries.forEach((entry,i)=>{
      const bounds = measure(entry);
      const border = measure({...entry,size:0});
      const availableW = cellW-padding-border.width, availableH = cellH-padding-border.height;
      entry.size *= Math.max(Number.EPSILON,Math.min(1,availableW/(bounds.width-border.width),availableH/(bounds.height-border.height)));
      entry.pos = normalized(inset+(i%columns+.5)*cellW, inset+(Math.floor(i/columns)+.5)*cellH);
    });
  }

  return {nearest, fits, slide, resize, arrangeGrid, guideStops};
}
