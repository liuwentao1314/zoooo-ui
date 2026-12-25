// Playground · shared photo and profile opening curve.
export const photoOpeningDuration = 900;

export function smoothProgress(t:number) {
  t = Math.min(1, Math.max(0, t));
  return t*t*t * (t*(6*t-15)+10);
}

export function photoTurnProgress(seconds:number) {
  const decay = 6;                  // angular damping per second
  const frequency = Math.PI / .36;  // half-period of the free swing
  // Ease into a single damped rotation. Its velocity carries through 180°
  // and reaches zero at the turning point without restarting an easing curve.
  const time = seconds - .11 * (1 - Math.exp(-seconds / .11));
  const phase = frequency * time;
  const error = Math.exp(-decay*time) * (Math.cos(phase) + decay/frequency*Math.sin(phase));
  const tail = 1 - smoothProgress((seconds - .70) / .20);
  return 1 - error*tail;
}

export function openingFrames<T>(pose:(offset:number,travel:number,turn:number,size:number)=>T, duration = photoOpeningDuration) {
  const frames = [];
  const steps = Math.ceil(duration / 10);
  for (let i = 0; i <= steps; i++) {
    const offset = i / steps;
    const seconds = offset * duration / 1000;
    const turn = photoTurnProgress(seconds);
    const travel = smoothProgress(seconds / .49);
    // Set the centre down once. Let only a little of the angular inertia affect size.
    frames.push(pose(offset, travel, 180*turn, .75*travel + .25*turn));
  }
  return frames;
}
