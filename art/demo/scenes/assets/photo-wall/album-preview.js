import {mountPhotoActions} from "./album-actions.js";
import {openingFrames, photoOpeningDuration, revealPhotoActions} from "./motion.js?v=a07f9cf07d";
import {Matrix4, Quaternion, Vector3} from "./vendor/three.module.min.js";

// The print turns on a fixed hit surface, so the finger keeps control even edge-on.
export function createAlbumPreview(root, {
  sound, haptic, onSave,
  formatDay = day => new Intl.DateTimeFormat(window.zooooLocale?.language === "en" ? "en-US" : "zh-CN",
    {year:"numeric", month:"long", day:"numeric"}).format(day),
  flipLabel = (back, info) => info + (back ? ". Show the front of the photo" : ". Show the back of the photo"),
}) {
  const card = root.querySelector("#print-turn");
  const tools = root.querySelector(".print-tools");
  let toolsEntry;
  const sheet = root.querySelector(".print-sheet");
  const image = sheet.querySelector("img");
  const front = sheet.querySelector(".print-front");
  const backFace = sheet.querySelector(".print-back");
  const place = root.querySelector("#print-place");
  const date = root.querySelector("#print-date");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const rest = new Quaternion();
  const halfTurn = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI);
  const backRest = rest.clone().multiply(halfTurn);
  const pose = rest.clone(), visiblePose = new Quaternion(), delta = new Quaternion();
  const axis = new Vector3(), matrix = new Matrix4();
  let photo, back = false, drag = null, suppressClick = false, raf = 0;

  let entry = null;
  let faceOrientation;

  function clearEntry() {
    entry?.cancel();
    entry = null;
    faceOrientation?.cancel();
    faceOrientation = null;
  }

  function interruptEntry() {
    if (!entry) return;
    const current = new DOMMatrix(getComputedStyle(sheet).transform);
    pose.setFromRotationMatrix(matrix.fromArray(current.toFloat64Array()));
    if (faceOrientation && facing() < 0) pose.multiply(halfTurn);
    clearEntry();
    draw();
  }

  function facing() { return 1 - 2 * (pose.x ** 2 + pose.y ** 2); }
  function draw() {
    const reverse = facing() < 0;
    front.hidden = reverse;
    backFace.hidden = !reverse;
    visiblePose.copy(pose);
    if (reverse) visiblePose.multiply(halfTurn);
    sheet.style.transform = `matrix3d(${matrix.makeRotationFromQuaternion(visiblePose).elements.join(",")})`;
  }
  function settle() {
    cancelAnimationFrame(raf);
    const end = back ? backRest : rest;
    const start = pose.clone(), time = performance.now();
    if (reduced.matches || start.angleTo(end) < .001) { pose.copy(end); draw(); return; }
    const step = now => {
      const t = Math.min(1, (now - time) / 460);
      const progress = 1 - (1 - t) ** 3 * Math.cos(t * Math.PI);
      pose.slerpQuaternions(start, end, progress);
      draw();
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  function updateLabel() {
    const info = [place.textContent, date.textContent].filter(Boolean).join(", ");
    card.setAttribute("aria-label", flipLabel(back, back ? info : photo.title));
    card.setAttribute("aria-pressed", String(back));
  }
  function flip() {
    if (!photo) return;
    interruptEntry();
    back = !back;
    settle();
    updateLabel();
    haptic("tick");
  }
  function endDrag() {
    if (!drag) return;
    const {id} = drag;
    drag = null;
    if (card.hasPointerCapture(id)) card.releasePointerCapture(id);
    settle();
  }
  card.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0 || !photo) return;
    interruptEntry();
    suppressClick = false;
    cancelAnimationFrame(raf);
    drag = {id:e.pointerId, x:e.clientX, y:e.clientY, startX:e.clientX, startY:e.clientY,
      width:card.clientWidth, height:card.clientHeight, moved:false};
    card.setPointerCapture(e.pointerId);
  });
  function rotateTo(e) {
    if (!drag.moved && Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) < 3) return;
    drag.moved = true;
    const yaw = (e.clientX - drag.x) / drag.width * Math.PI * 1.22;
    const pitch = -(e.clientY - drag.y) / drag.height * Math.PI * 1.22;
    drag.x = e.clientX;
    drag.y = e.clientY;
    const distance = Math.hypot(pitch, yaw);
    if (!distance) return;
    axis.set(pitch, yaw, 0).normalize();
    pose.premultiply(delta.setFromAxisAngle(axis, distance)).normalize();
    draw();
  }
  card.addEventListener("pointermove", e => {
    if (drag?.id === e.pointerId) rotateTo(e);
  });
  card.addEventListener("pointerup", e => {
    if (drag?.id !== e.pointerId) return;
    rotateTo(e);
    suppressClick = drag.moved;
    if (drag.moved) {
      // Require the other face to come clearly into view before committing.
      const normal = facing();
      const nextBack = back ? normal < .20 : normal < -.20;
      if (nextBack !== back) { back = nextBack; updateLabel(); haptic("tick"); }
    }
    endDrag();
  });
  for (const type of ["pointercancel", "lostpointercapture"]) {
    card.addEventListener(type, e => { if (drag?.id === e.pointerId) endDrag(); });
  }
  card.addEventListener("click", e => {
    if (e.detail && suppressClick) return;
    flip();
    sound("seat");
  });
  mountPhotoActions(tools, () => photo, onSave);
  root.querySelector("#flip-print").addEventListener("click", () => flip());
  window.addEventListener("blur", endDrag);

  function openFirstPrint(origin) {
    const timing = {duration:photoOpeningDuration, easing:"linear"};
    if (origin) {
      const target = card.getBoundingClientRect();
      // Client rects include the Playground zoom. Keyframes use local CSS pixels.
      const zoom = target.width / parseFloat(getComputedStyle(card).width) || 1;
      const dx = (origin.left + origin.width / 2 - target.left - target.width / 2) / zoom;
      const dy = (origin.top + origin.height / 2 - target.top - target.height / 2) / zoom;
      const lift = Math.min(56, Math.hypot(dx, dy) * .16);
      // Start with the same center crop as the tile and reveal the edges in
      // flight. A non-square original must never stretch to fit the thumbnail.
      const scale = Math.max(origin.width / target.width, origin.height / target.height);
      const cropX = Math.max(0, (1 - origin.width / (target.width * scale)) * 50);
      const cropY = Math.max(0, (1 - origin.height / (target.height * scale)) * 50);
      const radius = 16 / (scale * zoom);
      card.animate(openingFrames((offset, travel, turn, size) => ({
        offset,
        clipPath:`inset(${cropY*(1-travel)}% ${cropX*(1-travel)}% round ${radius*(1-travel)}px)`,
        transform:`translate(${dx*(1-travel)}px,${dy*(1-travel)-lift*4*travel*(1-travel)}px) scale(${scale+(1-scale)*size})`,
      })), timing);
    }
    const turns = openingFrames((offset, travel, turn) => ({offset, angle:turn - 180}));
    const edge = turns.findIndex(frame => frame.angle >= -90);
    const before = turns[edge - 1], after = turns[edge];
    const edgeTime = before.offset + (after.offset - before.offset) * (-90 - before.angle) / (after.angle - before.angle);
    // Keep the photo readable on either side, switching its orientation exactly edge-on.
    faceOrientation = front.animate([
      {transform:"scaleX(-1)", easing:"step-end"},
      {offset:edgeTime, transform:"scaleX(1)"},
      {transform:"scaleX(1)"},
    ], timing);
    entry = sheet.animate(turns.map(({offset, angle}) => ({offset, transform:`rotateY(${angle}deg)`})), timing);
    const animation = entry;
    animation.onfinish = () => { if (entry === animation) clearEntry(); };
  }

  function refreshCopy() {
    if (!photo) return;
    place.textContent = photo.place || "";
    const day = photo.taken ? new Date(photo.taken + "T12:00:00") : new Date(photo.created);
    date.textContent = formatDay(day);
    updateLabel();
  }

  function show(next, { opening = false, origin = null, animate = true } = {}) {
    endDrag();
    clearEntry();
    cancelAnimationFrame(raf);
    card.getAnimations().forEach(animation => animation.cancel());
    toolsEntry?.cancel();
    photo = next;
    root.hidden = !next;
    if (!next) { image.removeAttribute("src"); return; }
    back = false;
    pose.copy(rest);
    draw();
    const aspect = next.width > 0 && next.height > 0 ? next.width / next.height : 1;
    card.style.setProperty("--print-aspect", String(aspect));
    image.src = next.src;
    refreshCopy();
    if (!animate) return;
    if (opening && !reduced.matches) {
      toolsEntry = revealPhotoActions(tools, photoOpeningDuration, .4);
      openFirstPrint(origin);
    } else if (!reduced.matches) {
      const entryDuration = 420;
      // Keep the hit target and toolbar still. Only the new print tilts.
      const angle = Math.min(16, Math.max(12, 18 - card.clientWidth / 70));
      const frames = [];
      for (let i = 0; i <= 30; i++) {
        const t = i / 30;
        // A released spring starts gently, crosses the reading plane once,
        // then sheds its last degree of rotation before reaching rest.
        const phase = 6 * t;
        const tail = Math.min(1, (1 - t) / .22);
        const remaining = Math.exp(-5 * t) * (Math.cos(phase) + (5 / 6) * Math.sin(phase))
          * tail * tail * (3 - 2 * tail);
        frames.push({offset:t, transform:`rotateY(${-angle * remaining}deg) rotateX(${1.5 * remaining}deg)`});
      }
      entry = sheet.animate(frames, {duration:entryDuration});
      const animation = entry;
      animation.onfinish = () => { if (entry === animation) entry = null; };
    }
  }
  show.refreshCopy = refreshCopy;
  return show;
}
