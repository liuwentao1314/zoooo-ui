// All room interactions share the same audio output.
let context, master, noiseBuffer;
let pendingCue;
const lastHeard = new Map();
let friction;

let echoBuffer, echoLoading;
function loadEcho() {
  if (echoBuffer || echoLoading) return;
  echoLoading = fetch(new URL("./assets/crop-echo.wav", import.meta.url))
    .then(response => {
      if (!response.ok) throw new Error("Crop audio unavailable");
      return response.arrayBuffer();
    })
    .then(bytes => context.decodeAudioData(bytes))
    .then(buffer => { echoBuffer = buffer; })
    .catch(() => {})
    .finally(() => { echoLoading = null; });
}

function effectsEnabled() {
  return window.frameElement?.dataset.effects !== 'false';
}
export function rubSurface(pixels, elapsed) {
  if (!effectsEnabled()) return;
  if (!echoBuffer || !master || context.state !== "running" || document.hidden || pixels < .1) return;
  const speed = Math.min(1, pixels / Math.max(12, elapsed) / 1.25);
  const now = context.currentTime;
  // Schedule silence on the audio clock, even if the next pointer event never arrives.
  const hold = Math.min(.045, Math.max(.020, elapsed * .0015));
  if (!friction || now >= friction.stopAt) {
    const source = context.createBufferSource(), gain = context.createGain();
    source.buffer = echoBuffer;
    source.loop = true;
    gain.gain.value = 0;
    source.connect(gain).connect(master);
    source.onended = () => {
      if (friction?.source === source) friction = null;
      source.disconnect();
      gain.disconnect();
    };
    source.start(now);
    friction = {source, gain, stopAt: now};
  }
  const level = friction.gain.gain;
  level.cancelScheduledValues(now);
  // The drag sits just beneath a frame tick at normal speed.
  level.setTargetAtTime(1.7 + 1.2 * speed, now, .003);
  level.setTargetAtTime(0, now + hold, .003);
  friction.stopAt = now + hold + .012;
  friction.source.stop(friction.stopAt);
}

export function endRub() {
  if (!friction) return;
  const now = context.currentTime;
  friction.gain.gain.cancelScheduledValues(now);
  friction.gain.gain.setTargetAtTime(0, now, .002);
  friction.source.stop(now + .008);
  friction = null;
}

// Case Portman Audio · Cute & Cozy UI. Offsets and durations in the trimmed PCM bank (ms), then playback gain.
// Match short-window perceived levels to the photo click, allowing softer scrolling ticks.
const clips = {
  lift: [0, 100, 1.1],        // Clicked_In_08
  seat: [130, 102, .82],      // Clicked_Out_08
  crop: [262, 414, .49],      // Confirm_06
  mount: [706, 1617, .47],    // Success_03
  frameTick: [2712, 260, .57], // IMG_1844 · 低音确认
  remove: [2353, 329, .8],   // Transition_06
};
let bank;
let loading;
let retryAt = 0;
async function loadBank() {
  if (bank || performance.now() < retryAt) return;
  loading ??= decodeBank();
  return loading;
}
async function decodeBank() {
  try {
    const response = await fetch(new URL("./assets/cozy-ui.wav?v=frame-select", import.meta.url));
    if (!response.ok) throw new Error("Audio bank unavailable");
    const bytes = await response.arrayBuffer();
    const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const decoder = context || new Offline(1, 1, 32000);
    bank = await decoder.decodeAudioData(bytes);
  } catch {
    retryAt = performance.now() + 3000;
  } finally {
    loading = null;
  }
}
loadBank();

const voices = new Map();
function playClip(name, when, level = 1, voice = name) {
  const [offset, duration, trim] = clips[name];
  const previous = voices.get(voice);
  if (previous) {
    previous.gain.gain.setTargetAtTime(0, when, .005);
    previous.source.stop(when + .025);
  }
  const source = context.createBufferSource();
  const gain = context.createGain();
  gain.gain.value = level * trim;
  source.buffer = bank;
  source.connect(gain).connect(master);
  voices.set(voice, {source, gain});
  source.onended = () => {
    source.disconnect();
    gain.disconnect();
    if (voices.get(voice)?.source === source) voices.delete(voice);
  };
  source.start(when, offset / 1000, duration / 1000);
}

function quietClips() {
  for (const {source, gain} of voices.values()) {
    gain.gain.setTargetAtTime(0, context.currentTime, .004);
    source.stop(context.currentTime + .02);
  }
  voices.clear();
}

function prepareAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (document.hidden || !Audio) return;
  try {
    if (!context || context.state === "closed") {
      context = new Audio({latencyHint:"interactive"});
      context.addEventListener("statechange", flushPendingCue);
      master = context.createGain();
      master.gain.value = .46;
      master.connect(context.destination);
      noiseBuffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
      const samples = noiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    loadBank();
    loadEcho();
    if (context.state !== "running") context.resume().then(flushPendingCue, () => {});
  } catch { /* Audio is optional when unavailable in a web view. */ }
}

// The native host can warm its output while the room loads. On the web,
// touchend and click also cover browsers that grant audio on release.
if (window.webkit?.messageHandlers?.photoWallFeedback) prepareAudio();
for (const type of ["pointerdown", "pointerup", "touchend", "keydown", "click"])
  window.addEventListener(type, prepareAudio, {capture: true, passive: true});

function envelope(source, output, when, length, attack, level) {
  const gain = context.createGain();
  gain.gain.setValueAtTime(.00001, when);
  gain.gain.exponentialRampToValueAtTime(level, when + attack);
  gain.gain.exponentialRampToValueAtTime(.00001, when + length);
  output.connect(gain).connect(master);
  source.onended = () => { source.disconnect(); output.disconnect(); gain.disconnect(); };
  source.stop(when + length + .01);
}

function tone(when, hz, length, level, attack = .007, bend = 1) {
  const osc = context.createOscillator();
  osc.frequency.setValueAtTime(hz, when);
  osc.frequency.exponentialRampToValueAtTime(hz * bend, when + length);
  osc.start(when);
  envelope(osc, osc, when, length, attack, level);
}

function rustle(when, hz, length, level, bend = .7) {
  const src = context.createBufferSource();
  src.buffer = noiseBuffer;
  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.value = .8;
  filter.frequency.setValueAtTime(hz, when);
  filter.frequency.exponentialRampToValueAtTime(hz * bend, when + length);
  src.connect(filter);
  src.start(when, Math.random() * .5);
  envelope(src, filter, when, length, length * .20, level);
}

// Low-key room Foley and immediate fallback when a sample is still loading.
const cues = {
  lift(t) { rustle(t, 930, .12, .79, 1.3); tone(t, 440, .07, .29); },
  seat(t) { tone(t, 302, .12, .50, .005, .93); tone(t, 665, .07, .16); rustle(t, 1300, .08, .32); },
  remove(t) { rustle(t, 720, .24, .50, .58); tone(t + .02, 420, .19, .29, .016, .62); },
  crop(t) { rustle(t, 1640, .12, .38); tone(t, 525, .15, .29, .009, .93); },
  frameTick(t) { tone(t, 340, .05, .40, .004, .88); rustle(t, 1800, .065, .43); },
  soft(t) { rustle(t, 1100, .125, .53); },
  step(t) { tone(t, 155, .16, .23, .014, .67); rustle(t + .012, 760, .19, .39); },
  mount(t) {
    cues.seat(t);
    for (const [delay, hz, level] of [[.035, 523.25, .17], [.116, 659.25, .15], [.212, 783.99, .145]]) {
      tone(t + delay, hz, .43, level, .019);
      tone(t + delay, hz * 2, .20, level * .14, .017);
    }
  },
};

export function sound(name) {
  if (!master || document.hidden || !effectsEnabled()) return;
  const now = performance.now();
  const isClick = name === "lift" || name === "seat";
  const interval = (name === "frameTick" || name === "albumTick") ? 105 : 65;
  if (!isClick && name !== "mount" && now - (lastHeard.get(name) ?? -Infinity) < interval) return;
  lastHeard.set(name, now);
  if (context.state !== "running") {
    pendingCue = {name, time:now};
    return;
  }
  pendingCue = null;
  playCue(name);
}

function flushPendingCue() {
  if (!pendingCue || context.state !== "running") return;
  const {name, time} = pendingCue;
  pendingCue = null;
  // A cold output can take a moment. Discard stale cues after a long interruption.
  if (!document.hidden && performance.now() - time < 1500) playCue(name);
}

function playCue(name) {
  if (!effectsEnabled()) return;
  const when = context.currentTime + .005;
  if (bank && name === "albumTick") {
    playClip("seat", when, .75, "albumTick");
  } else if (bank && clips[name]) {
    if (name === "mount") {
      playClip("seat", when, .68, "mount-hit");
      playClip("mount", when + .045, 1, "mount-tail");
    } else {
      playClip(name, when);
    }
  } else {
    cues[name === "albumTick" ? "frameTick" : name](when);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pendingCue = null;
    endRub();
    quietClips();
    context?.suspend().catch(() => {});
  } else if (context || window.webkit?.messageHandlers?.photoWallFeedback) {
    prepareAudio();
  }
});
