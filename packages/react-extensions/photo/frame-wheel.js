// Adapted from Playground · assets/photo-wall/frame-wheel.js
import * as T from 'three';
import { createFrameFactory, fittedProfileScale } from "./frame-mesh.js";

export const frameStyles = [
  {"id":"mulberry-gloss","name":"Mulberry Gloss","zh":"桑葚色亮面"},
  {"id":"somerset","name":"Somerset","zh":"Somerset"},
  {"id":"walnut","name":"Walnut","zh":"胡桃木"},
  {"id":"toulouse-with-burgundy-stripes","name":"Toulouse with Burgundy Stripes","zh":"图卢兹与勃艮第花纹"},
  {"id":"mercer-slim","name":"Mercer Slim","zh":"梅瑟细框"},
  {"id":"giza","name":"Giza","zh":"吉萨"},
  {"id":"sage-gloss-with-sage","name":"Sage Gloss with Sage","zh":"鼠尾草绿亮面"},
  {"id":"richmond","name":"Richmond","zh":"里士满"},
  {"id":"irvine-slim","name":"Irvine Slim","zh":"欧文·斯林"},
  {"id":"black-walnut","name":"Black Walnut","zh":"黑胡桃木"},
  {"id":"indigo-walnut","name":"Indigo Walnut","zh":"靛蓝胡桃木"},
  {"id":"zermatt","name":"Zermatt","zh":"泽尔马特"},
  {"id":"oslo","name":"Oslo","zh":"奥斯陆"},
  {"id":"vienna","name":"Vienna","zh":"维也纳"},
  {"id":"quebec","name":"Quebec","zh":"魁北克"},
  {"id":"frederick","name":"Frederick","zh":"弗雷德里克"},
  {"id":"newport","name":"Newport","zh":"纽波特"},
  {"id":"wood","name":"Honey Wood","zh":"蜜色木纹"},
  {"id":"cream","name":"Oat Paper","zh":"燕麦色纸纹"},
  {"id":"olive","name":"Moss Lacquer","zh":"苔绿漆面"},
  {"id":"clay","name":"Terracotta","zh":"陶土色"},
  {"id":"heirloom","name":"Gold Braid","zh":"金边"}
];

const entryDelay = 185, entryDuration = 620, rowDelay = 13;

// Displacement of an underdamped spring released from rest. Ease the last
// fraction of a pixel to zero before putting the renderer back to sleep.
function entryOffset(progress) {
  if (progress <= 0) return 1;
  if (progress >= 1) return 0;
  const phase = 9.8 * progress;
  const tail = Math.min(1, (1-progress)/.18);
  return Math.exp(-6.4*progress) * (Math.cos(phase) + 6.4/9.8*Math.sin(phase)) * tail*tail*(3-2*tail);
}

// Keep the display models and a single transparent WebGL surface between edits.
export function createFrameWheel(styles, textures, choose) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {alpha:true, antialias:true});
  if (!context) return null;
  const renderer = new T.WebGLRenderer({canvas, context, alpha:true, antialias:true});
  const makeFrame = createFrameFactory(invalidate, textures);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0, 0);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1,1,1,-1,.01,20);
  camera.position.z = 5;
  scene.add(new T.HemisphereLight(0xfffaf1,0xcfb79e,1.85));
  const key = new T.DirectionalLight(0xfff6df,2.2);
  key.position.set(-2,3,4);
  scene.add(key);
  const models = new Map();
  const count = styles.length;
  const indexOf = n => ((n % count) + count) % count;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let host, position, target, current, step, modelWidth, visible = [];
  let raf = 0, prevTime = 0, drag, wheelTimer, controller, entry;

  function finishEntry() {
    entry = null;
    renderer.domElement.style.removeProperty("opacity");
    host?.parentElement?.classList.remove("wheel-entering");
  }

  function takeOverEntry() {
    if (!entry || entry.grabbed !== null) return;
    const now = performance.now();
    if (now - entry.start < entryDelay - 3*rowDelay) {
      finishEntry();
      cancelAnimationFrame(raf);
      draw(now);
    } else {
      entry.grabbed = now;
    }
  }

  function draw(time) {
    raf = 0;
    if (!host || !modelWidth) return;
    if (target !== null) {
      const distance = target-position;
      const dt = Math.min(60, time-prevTime || 16);
      position += distance * (1-Math.exp(-dt/68));
      if (Math.abs(distance)<.008 || reduced.matches) { position = target; target = null; }
    }
    prevTime = time;
    let elapsed = 0;
    if (entry) {
      const held = entry.grabbed === null ? 0 : Math.max(0,time-entry.grabbed);
      elapsed = time-entry.start + held*held/100;
      if (reduced.matches || elapsed >= entryDelay + entryDuration + 3*rowDelay) {
        finishEntry();
      } else {
        const fade = Math.max(0, Math.min(1, (elapsed-entryDelay+3*rowDelay)/125));
        renderer.domElement.style.opacity = String(fade*fade*(3-2*fade));
      }
    }
    const active = indexOf(Math.round(position));
    if (active !== current) {
      if (current !== -1) choose(styles[active].id);
      current = active;
    }
    for (const root of models.values()) root.visible = false;
    visible = [];
    const reach = Math.min(Math.floor((count-1)/2), Math.ceil(host.clientHeight/(2*step))+1);
    const mid = Math.round(position);
    for (let n = mid-reach; n <= mid+reach; n++) {
      const d = n-position, distance = Math.abs(d);
      const near = Math.max(0,1-distance);
      const blend = near*near*(3-2*near);
      // Open a pocket for the face, so the neighbouring edges never cross it.
      const restY = d*step + Math.sign(d)*(1-blend)*modelWidth*.40;
      const delay = entryDelay + rowDelay*Math.max(-3,Math.min(3,d));
      const lift = entry ? entryOffset((elapsed-delay)/entryDuration) : 0;
      const y = restY + lift*Math.min(148,host.clientHeight*.43);
      if (Math.abs(restY)>host.clientHeight/2+modelWidth*.45 && Math.abs(y)>host.clientHeight/2+modelWidth*.45) continue;
      const style = styles[indexOf(n)].id;
      let root = models.get(style);
      if (!root) {
        const width = .39, height = .275;
        const scale = fittedProfileScale(style, width, height);
        root = makeFrame(style, width, height, scale);
        scene.add(root);
        models.set(style,root);
      }
      root.visible = true;
      const face = blend*(1-.63*lift);
      root.rotation.set((87-54*face)*Math.PI/180, -.46*face, -.048*face,"YXZ");
      root.position.y = -y*.46/modelWidth;
      visible.push({n,y});
    }
    renderer.render(scene,camera);
    if (target !== null || entry) invalidate();
  }
  function invalidate() {
    if (host && !raf) raf=requestAnimationFrame(draw);
  }
  function resize() {
    if (!host || !host.clientHeight || !host.clientWidth) return;
    const w = host.clientWidth, h = host.clientHeight;
    modelWidth = Math.min(w*.68,h*.29);
    step = Math.max(23,modelWidth*.245);
    const units = .46/modelWidth;
    // Reserve space inside the touch surface for the fixed selection arrow.
    camera.left = -w*units*.40; camera.right = camera.left + w*units;
    camera.top = h*units/2; camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
    invalidate();
  }
  const observer = new ResizeObserver(resize);
  function snap(n) {
    clearTimeout(wheelTimer);
    target = Math.round(n);
    prevTime = performance.now();
    invalidate();
  }
  function close() {
    finishEntry();
    clearTimeout(wheelTimer);
    controller?.abort();
    observer.disconnect();
    cancelAnimationFrame(raf);
    raf = 0; host = null; drag = null; target = null;
    renderer.domElement.remove();
  }
  function open(el, style, { animate = true } = {}) {
    close();
    host = el;
    host.prepend(renderer.domElement);
    current = -1;
    position = Math.max(0, styles.findIndex(item => item.id === style));
    controller = new AbortController();
    const on = (name, fn, extra={}) => host.addEventListener(name, fn, {signal:controller.signal,...extra});
    resize(); observer.observe(el);
    on("blur", () => { if(drag){ drag=null; snap(position); } });
    on("pointerdown", e => {
      if (!e.isPrimary || e.button !== 0 || drag || !visible.length) return;
      takeOverEntry();
      clearTimeout(wheelTimer); target=null;
      // Hit the row seen under the finger, even if it settles before release.
      const y = e.clientY-host.getBoundingClientRect().top-host.clientHeight/2;
      const tapped = visible.reduce((a,b)=>Math.abs(a.y-y)<Math.abs(b.y-y)?a:b);
      drag={id:e.pointerId, tapped:tapped.n, startY:e.clientY, start:position, lastY:e.clientY, time:e.timeStamp, speed:0, moved:false};
      host.setPointerCapture(e.pointerId);
    });
    on("pointermove", e => {
      if (drag?.id !== e.pointerId) return;
      const dy=e.clientY-drag.startY;
      if (!drag.moved && Math.abs(dy)<3) return;
      drag.moved=true;
      position=drag.start-dy/step;
      const speed=(drag.lastY-e.clientY)/Math.max(8,e.timeStamp-drag.time)/step;
      drag.speed=.65*speed+.35*drag.speed;
      drag.time=e.timeStamp; drag.lastY=e.clientY;
      invalidate();
    });
    on("pointerup", e => {
      if (drag?.id!==e.pointerId) return;
      if (drag.moved) {
        const coast=e.timeStamp-drag.time<90 ? Math.max(-2, Math.min(2,drag.speed*65)) : 0;
        snap(position+coast);
      } else {
        snap(drag.tapped);
      }
      drag=null;
    });
    on("pointercancel", e => { if (drag?.id===e.pointerId){ drag=null; snap(position); } });
    on("lostpointercapture", e => { if(drag?.id===e.pointerId){ drag=null; snap(position); } });
    window.addEventListener("blur", () => { if(drag){ drag=null; snap(position); } }, {signal:controller.signal});
    on("wheel", e => {
      e.preventDefault();
      if (drag || !e.deltaY) return;
      takeOverEntry();
      target=null;
      const px=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?host.clientHeight:1);
      position+=Math.max(-3,Math.min(3,px/step));
      invalidate(); clearTimeout(wheelTimer);
      wheelTimer=setTimeout(()=>snap(position),95);
    }, {passive:false});
    on("keydown", e => {
      const start=Math.round(target ?? position);
      const keys={ArrowDown:start+1,ArrowUp:start-1,ArrowRight:start+1,ArrowLeft:start-1,
        End:start+count-1-indexOf(start),Home:start-indexOf(start)};
      if (Object.hasOwn(keys,e.key)) { e.preventDefault(); takeOverEntry(); snap(keys[e.key]); }
    });
    cancelAnimationFrame(raf);
    // Warm the models before starting the same beat as the photo's flight.
    draw(performance.now());
    if (animate && !reduced.matches) {
      entry = {start:performance.now(), grabbed:null};
      renderer.domElement.style.opacity = "0";
      host.parentElement.classList.add("wheel-entering");
      invalidate();
    }
  }
  function dispose() {
    close();
    scene.traverse(object => object.geometry?.dispose());
    makeFrame.dispose();
    models.clear();
    renderer.dispose();
    renderer.forceContextLoss();
  }
  return {open, dispose};
}
