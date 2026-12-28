import { clearCelebration } from "./mount-celebration.js?v=682e7e1b7e";
import { openingFrames, photoOpeningDuration, smoothProgress } from "./card-opening.js";

export { openingFrames, photoOpeningDuration, photoTurnProgress } from "./card-opening.js";
// Animations are presentation only. Input, focus and storage commit synchronously.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const running = new Map();
const easeOut = "cubic-bezier(.2,.75,.25,1)";

export function play(element, keyframes, duration, easing = easeOut, fill = "none") {
  if (!element) return null;
  running.get(element)?.cancel();
  if (reduced.matches) return null;
  const animation = element.animate(keyframes, { duration, easing, fill });
  running.set(element, animation);
  const forget = () => {
    if (running.get(element) === animation) running.delete(element);
  };
  animation.finished.then(forget, forget);
  return animation;
}

reduced.addEventListener("change", () => {
  if (reduced.matches) clearCelebration();
  if (reduced.matches) for (const animation of running.values()) animation.cancel();
});

function entrySpring(element) {
  return getComputedStyle(element).getPropertyValue("--entry-spring").trim();
}

export function slideAlbum(drawer, opening, cameraDuration, startTime) {
  if (reduced.matches) return;
  const current = running.has(drawer) ? getComputedStyle(drawer) : null;
  const rest = "translate(0px, 0px)";
  const offset = "var(--album-entry-offset)";
  const from = current?.transform ?? (opening ? offset : rest);
  const alpha = current ? Number(current.opacity) : Number(!opening);
  let animation;
  if (opening) {
    animation = play(drawer, [
      {offset:0, transform:from, easing:getComputedStyle(drawer).getPropertyValue("--drawer-slide-easing").trim() || entrySpring(drawer)},
      {offset:0, opacity:alpha, easing:"ease-out"},
      {offset:.33, opacity:1},
      {offset:1, transform:rest, opacity:1},
    ], cameraDuration, "linear");
  } else {
    // Keep even a half-open print or a pressed button fixed relative to the panel.
    for (const child of drawer.getAnimations({subtree:true})) {
      if (child.effect?.target !== drawer && child.playState === "running") child.pause();
    }
    animation = play(drawer, [
      {transform:from, opacity:alpha},
      {transform:offset, opacity:0},
    ], 300, "cubic-bezier(.32,0,.52,1)");
  }
  if (startTime != null) animation.startTime = startTime;
  return animation;
}

let flight;
let preview;

function createCard(image, parent, returning = false) {
  const card = document.createElement("div");
  card.className = returning ? "album-flip returning" : "album-flip";
  card.setAttribute("aria-hidden", "true");
  card.inert = true;
  card.append(image.cloneNode(false));
  if (!returning) card.append(image.cloneNode(false));
  parent.append(card);
  return card;
}

function photoPath(slot, centre, slotRadius) {
  const startX = slot.x + slot.width / 2, startY = slot.y + slot.height / 2;
  const dx = centre.x + centre.width / 2 - startX, dy = centre.y + centre.height / 2 - startY;
  const lift = Math.min(56, Math.hypot(dx,dy) * .16);
  return (offset, travel, turn, size = travel) => {
    const x = startX + dx*travel;
    const y = startY + dy*travel - lift*4*travel*(1-travel);
    const translation = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    return {
      offset,
      borderRadius: (1 - travel) * slotRadius + "px",
      width: slot.width + (centre.width-slot.width)*size + "px",
      height: slot.height + (centre.height-slot.height)*size + "px",
      transform: turn === undefined ? translation : `${translation} perspective(850px) rotateY(${turn}deg)`,
    };
  };
}

function clearCard(session) {
  session.companion?.cancel();
  session.companion = null;
  session.animation?.cancel();
  session.animation = null;
  session.card?.remove();
  session.card = null;
  session.image.parentElement?.classList.remove("receiving-photo");
}

export function releasePhoto() {
  if (!preview) return;
  preview.thumbnail.classList.remove("departing-photo");
  clearCard(preview);
  preview = null;
}

function trackCard(session, animation) {
  session.animation = animation;
  const finish = () => {
    if (preview !== session || session.animation !== animation) return;
    if (session.returning) releasePhoto();
    else clearCard(session);
  };
  animation.finished.then(finish,finish);
}

export function revealPhotoActions(element, duration, revealAt = 0) {
  // Reveal the action on the approach to centre, with the same spring as the album prints.
  const lift = "translateY(15px) scale(.92)";
  return play(element, [
    {offset:0, opacity:0, transform:lift},
    {offset:revealAt, transform:lift, easing:entrySpring(element)},
    {offset:revealAt, opacity:0, easing:"ease-out"},
    {offset:revealAt + (1 - revealAt) * .285, opacity:1},
    {offset:1, opacity:1, transform:"translateY(0px) scale(1)"},
  ], duration, "linear");
}

export function openPhoto(image, thumbnail, fullFrame) {
  releasePhoto();
  if (!thumbnail) return;
  const slot = thumbnail.getBoundingClientRect(), centre = image.getBoundingClientRect();
  const session = { image, thumbnail, returning: false, card: null, animation: null };
  preview = session;
  // The album owns the slot; the preview owns the visible photograph until it lands back.
  thumbnail.classList.add("departing-photo");
  if (reduced.matches || !slot.width || !centre.width) return;
  session.card = createCard(image,image.closest("dialog"));
  image.parentElement.classList.add("receiving-photo");
  const pose = photoPath(slot,centre,parseFloat(getComputedStyle(thumbnail).borderTopLeftRadius) || 0);
  const duration = photoOpeningDuration;
  session.companion = revealPhotoActions(fullFrame, duration, .4);
  trackCard(session,play(session.card,openingFrames(pose,duration),duration,"linear","both"));
  return session.animation;
}

export function returnPhoto() {
  const session = preview;
  if (!session || session.returning) return;
  const slot = session.thumbnail.closest(".photo-choice").getBoundingClientRect();
  // Capture the visible footprint before clearing an interrupted opening animation.
  const from = (session.card ?? session.image).getBoundingClientRect();
  if (reduced.matches || !slot.width || !from.height) { releasePhoto(); return; }
  session.returning = true;
  clearCard(session);
  session.card = createCard(session.image, document.body, true);
  // If closed during the drawer entrance, aim for the slot's resting position.
  const drawer = session.thumbnail.closest(".drawer");
  const shift = new DOMMatrixReadOnly(getComputedStyle(drawer).transform);
  const restingSlot = new DOMRect(slot.x - shift.m41, slot.y - shift.m42, slot.width, slot.height);
  const radius = parseFloat(getComputedStyle(session.thumbnail).borderTopLeftRadius) || 0;
  const pose = photoPath(restingSlot, from, radius);
  const duration = 440;
  const frames = Array.from({length:45}, (_, i) => {
    const t = i / 44;
    return {...pose(t, 1 - smoothProgress(t / .88)), opacity:1 - smoothProgress((t - .78) / .22)};
  });
  // The actual album print, with its own crop, edge mask and stacking order,
  // is already in place under the flight before the last shadow fades.
  session.companion = play(session.thumbnail, [
    {opacity:0}, {offset:.74, opacity:0}, {offset:.85, opacity:1}, {opacity:1},
  ], duration, "linear", "both");
  trackCard(session, play(session.card, frames, duration, "linear", "both"));
}

export function springCrop(outline, mask, anchorX, anchorY) {
  if (reduced.matches) return;
  for (const element of [outline, mask]) running.get(element)?.cancel();
  const {width, height} = outline.getBoundingClientRect();
  const frames = [];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const wave = Math.sin(t * 10) * Math.exp(-4.5 * t) * (1 - smoothProgress((t - .72) / .28));
    const dx = Math.min(11, width * .078) * wave;
    const dy = Math.min(11, height * .078) * wave;
    frames.push({
      width: width + dx + "px", height: height + dy + "px",
      marginLeft: -anchorX * dx + "px", marginTop: -anchorY * dy + "px",
    });
  }
  // Move the rails and the mask together. The starting corner and grain stay fixed.
  for (const element of [outline, mask]) play(element, frames, 420, "linear");
}

// A detent gives the marker a sideways tap and seats the moulding against the print.
// Read the current pose first so a fast swipe can interrupt a previous rebound.
export function springFrameChange(frame, marker) {
  if (reduced.matches) return;
  for (const [element, property, kick] of [
    [marker, "translate", -12],
    [frame, "rotate", 30],
  ]) {
    if (!element) continue;
    const tilting = property === "rotate";
    const pose = getComputedStyle(element)[property];
    const from = parseFloat(tilting ? pose.split(" ").at(-1) : pose) || 0;
    const keys = Array.from({length:31}, (_, index) => {
      const t = index / 30, phase = 10.8 * t;
      const envelope = Math.exp(-5.9 * t) * (1 - smoothProgress((t - .74) / .26));
      const amplitude = from * Math.cos(phase) + kick * Math.sin(phase);
      const value = envelope * amplitude;
      return {[property]: tilting ? `x ${value}deg` : `${value}px`};
    });
    play(element, keys, 365, "linear");
  }
}

export function stopFlight() {
  flight?.cancel();
  clearCelebration();
}

// A single decorative copy follows a shallow quadratic arc between live UI surfaces.
export function flyPhoto(markup, from, to, landing = false) {
  stopFlight();
  if (reduced.matches || !from?.width || !from.height || !to?.width || !to.height) return;
  const ghost = document.createElement("div");
  ghost.className = "photo-flight";
  ghost.setAttribute("aria-hidden", "true");
  ghost.inert = true;
  ghost.innerHTML = markup;
  Object.assign(ghost.style, { left: from.x + "px", top: from.y + "px",
    width: from.width + "px", height: from.height + "px" });
  document.body.append(ghost);
  const dx = to.x + to.width/2 - from.x - from.width/2;
  const dy = to.y + to.height/2 - from.y - from.height/2;
  const scale = Math.min(to.width/from.width, to.height/from.height);
  const lift = Math.min(46, Math.hypot(dx,dy)*.15);
  const keys = [];
  const steps = landing ? 48 : 16;
  for (let i=0; i<=steps; i++) {
    const time = i/steps;
    const t = landing ? .90*smoothProgress(time) + .10*time*time : time;
    const arc = 4*t*(1-t);
    const y = dy*t - arc*lift;
    const tilt = landing ? 4 * Math.sin(2*Math.PI*time) * Math.sin(Math.PI*time)**2 : arc*2.5;
    const zoom = landing ? Math.exp(Math.log(scale)*t) : 1+(scale-1)*t;
    keys.push({transform: `translate(${dx*t}px,${y}px) rotate(${Math.sign(dx)*tilt}deg) scale(${zoom})`,
      opacity: landing || t < .75 ? 1 : (1-t)*4});
  }
  const animation = play(ghost, keys, landing ? 500 : 380, landing ? "linear" : "cubic-bezier(.32,.03,.2,1)");
  flight = animation;
  const cleanup = () => {
    ghost.remove();
    if (flight?.effect?.target === ghost) flight = null;
  };
  animation.finished.then(() => {
    // Keep the landed photo in place while the first WebGL frame paints underneath.
    if (landing && flight === animation) {
      ghost.style.transform = keys.at(-1).transform;
      const fade = play(ghost, [{opacity: 1}, {opacity: 0}], 55, "ease-out");
      if (fade) {
        flight = fade;
        fade.finished.then(cleanup, cleanup);
        return;
      }
    }
    cleanup();
  }, cleanup);
  return animation;
}

function interrupt(event) {
  stopFlight();
  if (!preview) return;
  if (preview.returning) releasePhoto();
  else if (event.key !== "Escape" && !event.target.closest?.(".close-crop")) clearCard(preview);
}
window.addEventListener("resize", interrupt);
window.addEventListener("pointerdown", interrupt, true);
window.addEventListener("keydown", interrupt, true);
document.addEventListener("scroll", event => {
  if (preview?.returning && event.target.contains?.(preview.thumbnail)) releasePhoto();
}, true);
