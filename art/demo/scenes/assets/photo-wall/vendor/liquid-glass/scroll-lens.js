// Vertical adapter for One More Think's RangeSlider (MIT). The shared runtime
// evaluates its bevel normal, RGB refraction, rim, caustic and cast shadow.
import { drawTrack, getGlassRuntime, pressedLens, PRESS, sliderOptics, stepSpring } from "./switch-engine.js?v=f830dc522a";

export async function mountScrollLens(port, rail, canvas, signal) {
  const runtime = await getGlassRuntime();
  if (signal.aborted) return;

  const track = rail.querySelector('[part="track"]');
  const grip = rail.querySelector('[part="thumb"]');
  const press = {x:0, v:0};
  const follow = {x:0, v:0};
  const pad = 48;
  const scenePatch = document.createElement("canvas");
  let sampleReady = false, stretch = 0, shown = false;
  let view;
  // Render in CSS coordinates. The same unit scales the source material
  // and geometry together, keeping the bevel profile at phone resolution.
  const geometry = () => {
    const thumb = grip.getBoundingClientRect();
    const bounds = rail.getBoundingClientRect();
    const center = thumb.top + thumb.height / 2 - bounds.top;
    const heldWidth = Math.min(36, Math.max(23, (thumb.height + 10) * 120 / 245));
    return {center, width:thumb.width, height:thumb.height, heldWidth, unit:heldWidth / 120,
      length:bounds.height, railWidth:bounds.width};
  };
  let g = geometry();
  const syncGeometry = () => {
    g = geometry();
    // Rotate the complete optical material, including the studio rim and
    // caustic. Merely swapping the two radii changes its lighting profile.
    canvas.style.width = (g.length + 2*pad) + "px";
    canvas.style.height = (g.railWidth + 2*pad) + "px";
  };
  syncGeometry();

  function capture() {
    syncGeometry();
    if (!shown) Object.assign(follow,{x:g.center,v:0});
    const readFrame = port.constructor.readRoomFrame;
    if (!readFrame) return;
    readFrame(scene => {
      if (signal.aborted || rail.hidden) return;
      const box = canvas.getBoundingClientRect();
      const room = scene.getBoundingClientRect();
      if (!box.width || !room.width || !room.height) return;
      const sx = scene.width / room.width, sy = scene.height / room.height;
      scenePatch.width = Math.max(1, Math.round(box.width * sx));
      scenePatch.height = Math.max(1, Math.round(box.height * sy));
      const ctx = scenePatch.getContext("2d");
      ctx.drawImage(scene,(box.left-room.left)*sx,(box.top-room.top)*sy,box.width*sx,box.height*sy,
        0,0,scenePatch.width,scenePatch.height);
      // Inner readers and text fields add their own translucent surface to the room.
      const dialog = port.closest("dialog[open]");
      if (dialog) {
        ctx.fillStyle = getComputedStyle(dialog,"::backdrop").backgroundColor;
        ctx.fillRect(0,0,scenePatch.width,scenePatch.height);
      }
      const field = port.firstElementChild;
      const color = getComputedStyle(field).backgroundColor;
      if (color !== "rgba(0, 0, 0, 0)") {
        const rect = field.getBoundingClientRect();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect((rect.left-box.left)*sx,(rect.top-box.top)*sy,rect.width*sx,rect.height*sy,
          (parseFloat(getComputedStyle(field).borderTopRightRadius) || 0)*sx);
        ctx.fill();
      }
      sampleReady = true;
      view?.invalidate();
    });
  }

  function spec() {
    const unit = g.unit;
    const width = g.length + 2*pad, height = g.railWidth + 2*pad;
    return {
      width, height, unit, cursorLight:true, lensOnly:true, quarterTurn:true,
      step(dt,reduced) {
        const held = port.hasAttribute("data-thumb-held");
        if (!held && press.x === 0 && !shown) { follow.x = g.center; return false; }
        let moving = false;
        if (reduced) {
          Object.assign(press,{x:Number(held),v:0});
          Object.assign(follow,{x:g.center,v:0});
          stretch = 0;
        } else {
          moving = stepSpring(press,Number(held),PRESS.omega,PRESS.zeta,dt);
          moving = stepSpring(follow,g.center,30,1,dt) || moving;
          const speedStretch = Math.min(.04, Math.abs(follow.v / unit) * .00009);
          stretch += (speedStretch - stretch) * Math.min(1,dt*18);
        }
        shown = held || press.x > .001 || moving;
        port.toggleAttribute("data-optical-thumb",shown);
        return moving;
      },
      draw(bg) {
        const cx = pad + follow.x, cy = height / 2;
        if (sampleReady) {
          bg.save();
          bg.translate(0,height);
          bg.rotate(-Math.PI / 2);
          bg.drawImage(scenePatch,0,0,height,width);
          bg.restore();
        }
        // Sample only the rail. The resting thumb is hidden while the lens draws.
        drawTrack(bg, {
          x:pad, y:cy, length:g.length, height:track.offsetWidth,
          fillEnd:pad, track:getComputedStyle(track).backgroundColor,
        });
        const heldHeight = Math.max(g.height+8,245*unit);
        const lens = pressedLens(press.x,
          {w:g.height/unit,h:g.width/unit}, {w:heldHeight/unit,h:120},1,sliderOptics);
        return {...lens,x:cx/unit,y:cy/unit,
          stretchX:1+stretch,stretchY:1-stretch*.45,shiftX:-stretch*60,
          frostCenter:"#ffffff",frostEdge:"#e9ebef",visible:shown};
      }
    };
  }

  follow.x = g.center;
  view = await runtime.createView(canvas,spec);
  if (signal.aborted) { view.dispose(); return; }
  const refresh = () => {
    if (!shown && !port.hasAttribute("data-thumb-held")) return;
    syncGeometry();
    view.invalidate();
  };
  signal.addEventListener("abort", () => view.dispose(), {once:true});
  capture();
  view.invalidate();
  return {refresh,capture};
}
