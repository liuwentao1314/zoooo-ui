// Adapted from One More Think GlassLens (MIT).
import {getGlassEngine, SPRINGS, stepSpring, clamp, lerp} from "./tabs-engine.js";

// Share the Playground material with the rectangular panel at full pressure.
export function liquidMaterial(amount, paintRefraction, { restingAlpha=0, restInk, labelPress=0 } = {}) {
  return {
    bevel:lerp(80*.42,62*.9,amount), shadow:.12*lerp(.55,1,amount),
    shadowSoftness:34*.9*lerp(.6,1,amount), shadowOffset:22*.9*lerp(.5,1,amount),
    strength:amount, color:[1,1,1], surface:[.77,.73,.68], restingAlpha, edgeClear:0,
    refraction:{paint:paintRefraction, restInk, labelPress, refract:lerp(6,37,amount)*.9*lerp(.06,1,amount),
      magnify:.12*amount, dispersion:.12*amount, blurCenter:lerp(4,.35,amount),
      blurEdge:lerp(4,2.2,amount), frost:1-amount},
  };
}

export function mountTabLens(canvas, readRoomFrame, {
  enabled = true, onLost,
  directionalDrag = false,
  immediateReducedMotion = false,
  backdropTint,
  restingAlpha = .2,
  matchLabelOpacity = false,
  restingLabelColor,
} = {}) {
  const root = canvas.parentElement;
  const buttons = [...root.querySelectorAll('[role="tab"]')];
  const selected = () => buttons.findIndex(b => b.getAttribute("aria-selected") === "true");
  const engine = enabled ? getGlassEngine() : null;
  const lifetime = new AbortController();
  const options = {signal:lifetime.signal};
  const position = {x:selected(), v:0}, press = {x:0,v:0};
  const lettering = {x:0,v:0};
  const letteringSpring = {omega:30,zeta:1};
  const pad = 32, margin = 64;
  const backdrop = document.createElement("canvas");
  let drag, skipClick = false, active = false;
  let paintedWidth = 0, paintedHeight = 0;
  let restInk;

  // The room's WebGL buffer is transient. Copy a small patch immediately
  // after the room and the settings panel have both been rendered.
  function refreshBackdrop() {
    readRoomFrame?.(scene => {
      if (lifetime.signal.aborted || !root.isConnected) return;
      const box = root.getBoundingClientRect(), room = scene.getBoundingClientRect();
      if (!box.width || !room.width || !room.height) return;
      const sx = scene.width / room.width, sy = scene.height / room.height;
      backdrop.width = Math.round((box.width + 2*margin)*sx);
      backdrop.height = Math.round((box.height + 2*margin)*sy);
      const ctx = backdrop.getContext("2d");
      ctx.drawImage(scene,(box.left-room.left-margin)*sx,(box.top-room.top-margin)*sy,
        backdrop.width,backdrop.height,0,0,backdrop.width,backdrop.height);
      invalidateTexture();
    });
  }
  function paintSurface(ctx) {
    const width = root.clientWidth, height = root.clientHeight;
    if (backdrop.width && backdrop.height) {
      ctx.drawImage(backdrop,pad-margin,pad-margin,width+2*margin,height+2*margin);
    }
    ctx.fillStyle = getComputedStyle(root).backgroundColor;
    ctx.beginPath();
    ctx.roundRect(pad,pad,width,height,height/2);
    ctx.fill();
  }
  function paintRefraction(background, ink) {
    const {width, height} = background.canvas;
    if (paintedWidth === width && paintedHeight === height) return false;
    paintSurface(background);
    if (backdropTint) {
      background.fillStyle = backdropTint;
      background.fillRect(0,0,root.clientWidth+pad*2,root.clientHeight+pad*2);
    }
    const style = getComputedStyle(buttons[0]);
    ink.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ink.textAlign = "center";
    const metrics = ink.measureText("Ag");
    const baseline = (metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
    ink.save();
    for (const button of buttons) {
      const x = pad + button.offsetLeft + button.offsetWidth / 2;
      const y = pad + button.offsetTop + button.offsetHeight / 2;
      if (matchLabelOpacity) ink.globalAlpha = button.getAttribute("aria-selected") === "true" ? 1 : .8;
      ink.fillText(button.querySelector(".tab-title").textContent, x, y + baseline);
    }
    ink.restore();
    paintedWidth = width;
    paintedHeight = height;
  }
  function invalidateTexture() {
    paintedWidth = 0;
    if (restingLabelColor) restInk = engine?.resolveColor(restingLabelColor()).slice(0,3);
    invalidate();
  }
  function invalidate() {
    view.dirty = true;
    engine?.wake();
  }
  function fraction(x) {
    const first = buttons[0].getBoundingClientRect();
    return clamp((x-first.left-first.width/2)/first.width);
  }
  root.addEventListener("pointerdown", e => {
    const button = e.target.closest("button");
    if (!e.isPrimary || e.button !== 0 || !button) return;
    skipClick = false;
    drag = {id:e.pointerId, start:e.clientX, startY:e.clientY, pressedIndex:buttons.indexOf(button), value:null, axis:null};
    button.setPointerCapture(e.pointerId);
    active = true;
    refreshBackdrop();
    invalidate();
  },options);
  function move(e) {
    if (drag?.id !== e.pointerId) return;
    if (directionalDrag && !drag.axis) {
      const dx = Math.abs(e.clientX - drag.start), dy = Math.abs(e.clientY - drag.startY);
      if (Math.max(dx,dy)<4) return;
      drag.axis = dx > dy ? "x" : "y";
    }
    if (drag.axis === "y" || Math.abs(e.clientX-drag.start)<4 && drag.value===null) {
      invalidate();
      return;
    }
    drag.value = fraction(e.clientX);
    invalidate();
  }
  root.addEventListener("pointermove",move,options);
  function release(e) {
    if (drag?.id !== e.pointerId) return;
    if (directionalDrag && e.type === "pointerup") move(e);
    const commit = e.type==="pointerup" && drag.value!==null;
    if (directionalDrag) skipClick = e.type !== "pointerup" || drag.axis === "y";
    drag = null;
    if (commit) {
      skipClick = true;
      buttons[Math.round(fraction(e.clientX))].click();
    }
    invalidate();
  }
  for (const event of ["pointerup","pointercancel","lostpointercapture"]) root.addEventListener(event,release,options);
  root.addEventListener("click",e=>{
    if (skipClick && e.isTrusted && e.detail) { skipClick=false; e.stopImmediatePropagation(); }
  },{...options,capture:true});

  window.addEventListener("blur",()=>{
    if (drag) { drag=null; skipClick=true; invalidate(); }
  },options);

  function clearHighlight() {
    root.removeAttribute("data-glass-moving");
    root.style.removeProperty("--lens-position");
    root.style.removeProperty("--lens-mix");
  }
  const view = {
    canvas, ctx:canvas.getContext("2d"), dirty:true, visible:true,
    step(dt, still) {
      if (!active) return false;
      if (still && immediateReducedMotion) {
        Object.assign(position,{x:selected(),v:0});
        Object.assign(press,{x:0,v:0});
        Object.assign(lettering,{x:0,v:0});
        active=false;
        clearHighlight();
        return false;
      }
      const held = Boolean(drag && drag.axis !== "y");
      const target = held ? drag.value ?? drag.pressedIndex : selected();
      const sliding = !still && stepSpring(position,target,drag?.value!=null ? SPRINGS.drag : SPRINGS.slide,dt);
      if (still) Object.assign(position,{x:target,v:0});
      const open = held || Math.abs(position.x-target)>.06;
      const swelling = !still && stepSpring(press,open ? 1 : 0,SPRINGS.press,dt);
      if (still) Object.assign(press,{x:Number(open),v:0});
      // The label relaxes on release even if the lens is still travelling to the next tab.
      const letteringMoving = !still && stepSpring(lettering,Number(held),letteringSpring,dt);
      if (still) Object.assign(lettering,{x:Number(held),v:0});
      if (!drag && !sliding && !swelling && !letteringMoving) {
        active=false;
        clearHighlight();
        view.dirty=true;
      }
      return sliding || swelling || letteringMoving;
    },
    lens() {
      if (!active) return null;
      const box = root.getBoundingClientRect(), button = buttons[0];
      const w=button.clientWidth, h=button.clientHeight, unit=h/80;
      if (!w || !h) return null;
      const p=clamp(press.x,-.12,1.15), amount=clamp(p), center=w*(.5+position.x);
      const hx=w/2*(1+.12*p), hy=h/2+12*p;
      root.style.setProperty("--lens-position", position.x);
      root.style.setProperty("--lens-mix", amount);
      const x=button.offsetLeft+center, y=button.offsetTop+h/2;
      return {
        left:-pad, top:-pad, width:root.clientWidth+pad*2, height:root.clientHeight+pad*2,
        cx:pad+x, cy:pad+y, hx, hy, radius:999, unit, bodyX:0,
        screenX:box.left+x, screenY:box.top+y, cursorLight:true, pointerLight:true,
        ...liquidMaterial(amount, paintRefraction, { restingAlpha, restInk, labelPress:Math.min(amount,lettering.x) }),
        reflection:{height:h,paint:paintSurface},
      };
    },
    drawn() {
      root.setAttribute("data-glass-moving","");
    },
    lost() { active=false; clearHighlight(); onLost?.(); },
  };
  engine?.add(view);
  document.fonts.ready.then(() => {
    if (!lifetime.signal.aborted) invalidateTexture();
  });
  const resize = new ResizeObserver(refreshBackdrop);
  resize.observe(root);
  return {
    available: Boolean(engine),
    refresh() {
      invalidateTexture();
      refreshBackdrop();
    },
    sync() {
      if (engine && !active) root.style.setProperty("--lens-position", position.x);
      active=true;
      if (matchLabelOpacity) invalidateTexture();
      else invalidate();
    },
    dispose() {
      lifetime.abort(); resize.disconnect(); engine?.remove(view); clearHighlight();
    }
  };
}
