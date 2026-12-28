// Flat ink silhouettes. Each mark uses the same quick bloom and long fade.
const heart = "M12 5.6C10.7 5.6 10 2.9 6.4 2.9C2.7 2.9 1 5.8 1.4 9.2C1.9 13.1 6.3 17.3 10.4 20.3Q12 21.6 13.6 20.3C17.8 17.2 22.1 13 22.6 9.2C23 5.8 21.3 2.9 17.6 2.9C14 2.9 13.3 5.6 12 5.6Z";
const star = "M10.4 3Q12 -.8 13.6 3C15 7.2 16.8 9 21 10.4Q24.8 12 21 13.6C16.8 15 15 16.8 13.6 21Q12 24.8 10.4 21C9 16.8 7.2 15 3 13.6Q-.8 12 3 10.4C7.2 9 9 7.2 10.4 3Z";
const accents = [
  // Frame anchor, outward drift, size and delay (ms).
  [.90, 0, 13, -30, 20, 35], [1, .26, 22, -15, 13, 70],
  [.65, 0, 1, -22, 9, 100], [0, .54, -21, -12, 12, 55], [.13, 1, -12, 15, 9, 85],
];
let active;
export function clearCelebration() {
  if (!active) return;
  for (const animation of active.getAnimations({subtree: true})) animation.cancel();
  active.remove();
  active = null;
}

export function celebrateMount(rect) {
  clearCelebration();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const group = document.createElement("div");
  group.className = "mount-sparks";
  group.setAttribute("aria-hidden", "true");
  Object.assign(group.style, {left: rect.left+"px", top: rect.top+"px", width: rect.width+"px", height: rect.height+"px"});
  document.body.append(group);
  active = group;
  const animations = accents.map(([x,y,dx,dy,size,delay], i) => {
    const mark = document.createElement("span");
    mark.innerHTML = `<svg viewBox="0 0 24 24" fill="#fff"><path d="${i === 0 ? heart : star}"/></svg>`;
    Object.assign(mark.style, {left:x*100+"%", top:y*100+"%", width:size+"px", height:size+"px"});
    group.append(mark);
    const frames = Array.from({length:41}, (_, n) => {
      const t = n/40, drift = 1-(1-t)**3;
      const fade = Math.max(0, (t-.14)/.86);
      const opacity = Math.min(1,t/.08) * (1-fade*fade*(3-2*fade));
      const pop = 1-Math.exp(-17*t)*Math.cos(21*t)-.18*t*t;
      const bow = (i%2 ? -4 : 4)*Math.sin(Math.PI*drift);
      return {opacity, transform:`translate(${dx*drift+bow}px,${dy*drift}px) scale(${pop})`};
    });
    return mark.animate(frames, {duration:860, delay, easing:"linear"}).finished;
  });
  Promise.allSettled(animations).then(() => { if (active === group) clearCelebration(); });
}
