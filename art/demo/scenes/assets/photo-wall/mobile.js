// Android exposes a vibration motor; iOS WebKit exposes its native switch tick.
// Some WebKit versions require direct contact, so tappable photo choices and confirmations
// get real switch hit targets while retaining their accessible button semantics.
const touchDevice = navigator.maxTouchPoints > 0 || matchMedia("(pointer: coarse)").matches;
const appleTouch = touchDevice &&
  (/iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel");
const nativeFeedback = window.webkit?.messageHandlers?.photoWallFeedback;
const nativeSwitch = appleTouch && !nativeFeedback && !navigator.vibrate && "switch" in document.createElement("input");
const pulses = { tick: 7, drop: 12, mount: 20 };
let lastTick = -Infinity;
let switchLabel;
let pressedButton;

export function haptic(kind) {
  if (document.hidden || !touchDevice) return;
  if (nativeFeedback) {
    nativeFeedback.postMessage(kind);
    return;
  }
  if (kind === "tick") {
    const now = performance.now();
    if (now - lastTick < 105) return;
    lastTick = now;
  }
  if (typeof navigator.vibrate === "function") {
    try { navigator.vibrate(pulses[kind]); } catch { /* The host can block vibration. */ }
  } else if (nativeSwitch) {
    // Best effort for WebKit versions that accept activation through a label.
    if (!switchLabel) {
      switchLabel = document.createElement("label");
      switchLabel.className = "haptic-proxy";
      switchLabel.setAttribute("aria-hidden","true");
      switchLabel.append(makeSwitch());
    }
    const container = document.querySelector("dialog[open]") || document.body;
    if (switchLabel.parentElement !== container) container.append(switchLabel);
    switchLabel.click();
  }
}

function makeSwitch() {
  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("switch", "");
  input.tabIndex = -1;
  return input;
}

export function enableButtonHaptics(container) {
  if (!nativeSwitch) return;
  for (const button of container.querySelectorAll("button")) {
    const wrap = document.createElement("span");
    wrap.className = "haptic-button";
    button.before(wrap);
    const input = makeSwitch();
    input.setAttribute("aria-hidden", "true");
    wrap.append(button,input);
    input.addEventListener("change", () => {
      if (button.disabled) return;
      pressedButton = button;
      try { button.click(); } finally { pressedButton = undefined; }
    });
  }
}

export function receivedSwitchHaptic(button) {
  return pressedButton === button;
}

export function setupMobileDisplay() {
  if (nativeFeedback) {
    document.addEventListener("pointerdown", () => nativeFeedback.postMessage("prepare"), { capture:true, passive:true });
    return;
  }
  if (!touchDevice) return;
  const button = document.querySelector("#go-fullscreen");
  const root = document.documentElement;
  const guide = document.querySelector("#fullscreen-guide");
  const standalone = matchMedia("(display-mode: standalone), (display-mode: fullscreen)");
  const canRequest = document.fullscreenEnabled && typeof root.requestFullscreen === "function";
  function sync() {
    button.hidden = !!(standalone.matches || navigator.standalone || document.fullscreenElement);
  }
  function directions() {
    guide.querySelector("p").textContent = appleTouch
      ? "In Safari, tap Share → Add to Home Screen. Turn on Open as Web App if shown, then open Photo Wall from your Home Screen."
      : "Open Photo Wall in your browser and tap Full Screen. You can also choose Install App if available.";
    if (!guide.open) guide.showModal();
  }
  async function enter(explicit) {
    if (button.hidden) return;
    if (canRequest) {
      try { await root.requestFullscreen({navigationUI:"hide"}); return; } catch {}
    }
    if (explicit) directions();
  }
  sync();
  document.addEventListener("fullscreenchange",sync);
  standalone.addEventListener("change",sync);
  button.addEventListener("click",()=>enter(true));
  guide.addEventListener("keydown", e => {
    if (e.key === "Escape") e.stopPropagation();
  });
  if (canRequest && !button.hidden) {
    function firstTap(e) {
      if (!e.isTrusted) return;
      document.removeEventListener("click", firstTap, true);
      if (!button.contains(e.target)) enter(false);
    }
    document.addEventListener("click", firstTap, true);
  }
}
