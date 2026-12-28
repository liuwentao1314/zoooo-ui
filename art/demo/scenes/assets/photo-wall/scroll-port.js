import { sound } from "./sound.js?v=7d5d0daa61";

// Keep the indicator outside the scrolling content and its edge fade.
class ScrollPort extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = '<slot></slot><div part="rail" aria-hidden="true" hidden><span part="track"></span><i part="thumb"><span part="thumb-face"></span></i><canvas part="lens" aria-hidden="true"></canvas></div>';
    this.rail = root.querySelector("div");
    this.thumb = root.querySelector("i");
    this.rail.onpointerdown = event => {
      if (event.button !== 0 || !event.isPrimary) return;
      event.preventDefault();
      const bounds = this.thumb.getBoundingClientRect();
      const withinThumb = event.clientY >= bounds.top && event.clientY <= bounds.bottom;
      this.grab = withinThumb ? event.clientY - bounds.top : bounds.height / 2;
      clearTimeout(this.releaseTimer);
      this.pressedAt = performance.now();
      this.rail.setPointerCapture(event.pointerId);
      this.toggleAttribute("data-thumb-held", true);
      this.lens?.capture();
      this.drag(event);
      sound("albumTick");
    };
    this.rail.onpointermove = event => {
      if (this.rail.hasPointerCapture(event.pointerId)) this.drag(event);
    };
    const release = () => {
      if (!this.hasAttribute("data-thumb-held")) return;
      clearTimeout(this.releaseTimer);
      // Give a quick track tap a visible press before the spring closes.
      this.releaseTimer = setTimeout(() => {
        this.removeAttribute("data-thumb-held");
        this.lens?.refresh();
      }, Math.max(0, 90 - (performance.now() - this.pressedAt)));
    };
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      this.rail.addEventListener(type, release);
    }
    this.rail.onwheel = event => {
      if (event.ctrlKey || !event.deltaY) return;
      const unit = event.deltaMode === 2 ? this.scroller.clientHeight : event.deltaMode === 1 ? 16 : 1;
      this.scroller.scrollTop += event.deltaY * unit;
      this.scroller.dispatchEvent(new Event("railscroll"));
      event.preventDefault();
    };
  }

  connectedCallback() {
    this.scroller = this.firstElementChild;
    if (!this.scroller) return;
    this.reading = this.scroller.matches(".legal-content");
    this.edgeFade = this.scroller.matches(".drawer-content, .settings-scroll, .legal-content");
    this.listeners = new AbortController();
    for (const type of ["scroll", "input", "load"]) {
      this.scroller.addEventListener(type, this.update, { capture:true, passive:true, signal:this.listeners.signal });
    }
    this.resize = new ResizeObserver(this.update);
    const observeContent = () => {
      this.resize.disconnect();
      this.resize.observe(this.scroller);
      for (const child of this.scroller.children) this.resize.observe(child);
      this.update();
    };
    this.changes = new MutationObserver(observeContent);
    this.changes.observe(this.scroller, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:["hidden"]});
    observeContent();
  }

  disconnectedCallback() {
    clearTimeout(this.releaseTimer);
    this.removeAttribute("data-thumb-held");
    this.removeAttribute("data-optical-thumb");
    this.lens = null;
    this.mounting = false;
    this.listeners?.abort();
    this.resize?.disconnect();
    this.changes?.disconnect();
  }

  update = () => {
    const { clientHeight, scrollHeight, scrollTop } = this.scroller;
    const range = scrollHeight - clientHeight;
    if (this.edgeFade) {
      const feather = Math.min(27, clientHeight * .09);
      this.scroller.style.setProperty("--fade-top", Math.max(0, Math.min(feather, scrollTop)) + "px");
      this.scroller.style.setProperty("--fade-bottom", Math.max(0, Math.min(feather, range - scrollTop)) + "px");
    }
    const length = this.reading ? clientHeight - 24 : Math.min(82, clientHeight - 16);
    this.rail.hidden = range <= 1 || length < 12 || getComputedStyle(this.scroller).overflowY === "visible";
    if (this.rail.hidden) return;
    const thumb = Math.min(length - 2, Math.max(this.reading ? 24 : 10, length * clientHeight / scrollHeight));
    const offset = (length - thumb) * Math.max(0, Math.min(1, scrollTop / range));
    this.rail.style.height = length + "px";
    this.thumb.style.setProperty("--thumb-offset", offset + "px");
    this.thumb.style.setProperty("--thumb-height", thumb + "px");
    if (this.lens) this.lens.refresh();
    else if (!this.mounting) this.mountLens();
  };

  async mountLens() {
    this.mounting = true;
    const {signal} = this.listeners;
    try {
      const {mountScrollLens} = await import("./vendor/liquid-glass/scroll-lens.js?v=2d1763ad3b");
      if (signal.aborted) return;
      const lens = await mountScrollLens(this, this.rail, this.rail.querySelector("canvas"), signal);
      if (!signal.aborted) this.lens = lens;
    } catch (error) {
      if (!signal.aborted) console.warn("Scroll lens unavailable", error);
    }
  }

  drag(event) {
    const rail = this.rail.getBoundingClientRect();
    const travel = rail.height - this.thumb.getBoundingClientRect().height;
    if (travel <= 0) return;
    this.scroller.dispatchEvent(new Event("railscroll"));
    this.scroller.scrollTop = (event.clientY - rail.top - this.grab) / travel * (this.scroller.scrollHeight - this.scroller.clientHeight);
  }
}

customElements.define("scroll-port", ScrollPort);
