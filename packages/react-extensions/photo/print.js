// Adapted from Playground · assets/photo-wall/album-preview.js
import {openingFrames, photoOpeningDuration} from '../opening.js';
import {Matrix4, Quaternion, Vector3} from 'three';

// The print turns on a fixed hit surface, so the finger keeps control even edge-on.
export function mountPrint(root, animate, onFlip) {
  const controller = new AbortController();
  const on = (el, event, fn) => el.addEventListener(event, fn, {signal:controller.signal});
  const card = root.querySelector('.zx-print-turn');
  const sheet = root.querySelector('.zx-print-sheet');
  const front = root.querySelector('.zx-print-front');
  const backFace = root.querySelector('.zx-print-back');
  const tools = root.querySelector('.zx-print-tools');
  let toolsEntry;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const rest = new Quaternion();
  const halfTurn = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), Math.PI);
  const backRest = rest.clone().multiply(halfTurn);
  const pose = rest.clone(), visiblePose = new Quaternion(), delta = new Quaternion();
  const axis = new Vector3(), matrix = new Matrix4();
  let back = false, drag = null, suppressClick = false, raf = 0;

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
      const t = Math.min(1, Math.max(0,(now - time) / 460));
      const progress = 1 - (1 - t) ** 3 * Math.cos(t * Math.PI);
      pose.slerpQuaternions(start, end, progress);
      draw();
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  function flip() {
    interruptEntry();
    back = !back;
    settle();
    onFlip(back);
  }
  function endDrag() {
    if (!drag) return;
    const {id} = drag;
    drag = null;
    if (card.hasPointerCapture(id)) card.releasePointerCapture(id);
    settle();
  }
  on(card, "pointerdown", e => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    interruptEntry();
    suppressClick = false;
    cancelAnimationFrame(raf);
    drag = {id:e.pointerId, x:e.clientX, y:e.clientY, startX:e.clientX, startY:e.clientY,
      width:card.getBoundingClientRect().width, height:card.getBoundingClientRect().height, moved:false};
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
  on(card, "pointermove", e => {
    if (drag?.id === e.pointerId) rotateTo(e);
  });
  on(card, "pointerup", e => {
    if (drag?.id !== e.pointerId) return;
    rotateTo(e);
    suppressClick = drag.moved;
    if (drag.moved) {
      // Require the other face to come clearly into view before committing.
      const normal = facing();
      const nextBack = back ? normal < .20 : normal < -.20;
      if (nextBack !== back) { back = nextBack; onFlip(back); }
    }
    endDrag();
  });
  for (const type of ["pointercancel", "lostpointercapture"]) {
    on(card, type, e => { if (drag?.id === e.pointerId) endDrag(); });
  }
  on(card, "click", e => {
    if (e.detail && suppressClick) return;
    flip();
  });
  on(tools.querySelector("button"), "click", flip);
  on(window, "blur", endDrag);

  function openFirstPrint() {
    const timing = {duration:photoOpeningDuration, easing:"linear"};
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

  function stop() {
    endDrag();
    clearEntry();
    cancelAnimationFrame(raf);
    toolsEntry?.cancel();
    pose.copy(back ? backRest : rest);
    draw();
  }
  on(reduced, 'change', () => { if (reduced.matches) stop(); });
  draw();
  if (animate && !reduced.matches) {
    const lift = "translateY(15px) scale(.92)";
    toolsEntry = tools.animate([
      {offset:0, opacity:0, transform:lift},
      {offset:.4, transform:lift, easing:getComputedStyle(root).getPropertyValue("--zx-entry-spring").trim() || "ease-out"},
      {offset:.4, opacity:0, easing:"ease-out"},
      {offset:.571, opacity:1},
      {offset:1, opacity:1, transform:"translateY(0px) scale(1)"},
    ], {duration:photoOpeningDuration});
    openFirstPrint();
  }
  return () => { controller.abort(); stop(); };
}
