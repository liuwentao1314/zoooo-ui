import { haptic, enableButtonHaptics, receivedSwitchHaptic, setupMobileDisplay } from "./mobile.js?v=b34bede361";
import { importPhoto, readImportedPhotos, removedFromAlbum, deleteAlbumPhoto } from "./photo-library.js?v=party-original-1";
import { createAlbumPreview } from "./album-preview.js";
import { celebrateMount } from "./mount-celebration.js?v=682e7e1b7e";
import { sound, rubSurface, endRub } from "./sound.js?v=7d5d0daa61";
import { createRoomScene, onWall, wallWidth, wallHeight } from "./room.js?v=a7bc47bf92";
import { play, slideAlbum, openPhoto, returnPhoto, releasePhoto, flyPhoto, stopFlight, springCrop, springFrameChange } from "./motion.js?v=a07f9cf07d";
import { createFrameFactory, frameProfile, grainTileWidth, maxFrameInset } from "./frame-mesh.js?v=616ed47213";
import { giftProfiles, stripePeriod } from "./gift-frames.js?v=e99b4d8d62";
import { createFrameWheel } from "./frame-wheel.js?v=d3c53deaef";
import {createWallModel, wallUnits, metersPerUnit, minFrameSize} from './wall-model.js';

import {samples} from './wall-assets.js';
import {pageStorageNames,keepImageForWall} from './storage.js';
import {albumDrawerHTML, createAlbumTile, selectionAfterDelete, visibleAlbumPhotos} from './album-drawer.js';
const params=new URLSearchParams(location.search);
const embedded=window.parent!==window&&params.has('embedded');
const albumOnly=embedded&&params.get('view')==='album';
const playground = document.documentElement.classList.contains('playground-photo') && params.get('playground');
const photoAtom = playground === 'print' || playground === 'frame-wheel';
const sampleWall = playground === 'crop' || playground === 'wall-edit';
const gameSources=new Map();
const sampleIds=new Set(samples.map(photo=>photo.id));
const photos=samples.slice();
const undoKey='photo-wall.undo:'+crypto.getRandomValues(new Uint32Array(4)).join('-');
function protectUndo(entries){
  localStorage.setItem(undoKey,JSON.stringify({ids:entries.map(item=>item.photoId),until:Date.now()+7000}));
}
window.addEventListener('pagehide',()=>localStorage.removeItem(undoKey));
let libraryError = false, excludedPhotos = new Set();
const albumPhotos = () => visibleAlbumPhotos(photos, excludedPhotos,
  {samples: params.get('samples')!=='0', sampleIds, partyOnly: albumOnly});
const textHTML = text => String(text).replace(/[&<>"']/g, char =>
  ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[char]));
let importing = false;
let protectSavedWall = false;

const originalStyles = [
  { id: "wood", name: "Honey Wood" },
  { id: "cream", name: "Oat Paper" },
  { id: "olive", name: "Moss Lacquer" },
  { id: "clay", name: "Terracotta" },
  { id: "heirloom", name: "Gold Braid" },
];

const giftStyles = Object.values(giftProfiles);
const styles = [...giftStyles,...originalStyles];

const storageKey = pageStorageNames(params).wall;
const dismissedGuideSurfaces = new WeakSet();
const fullCrop = { x: 0, y: 0, w: 1, h: 1 };
const $ = selector => document.querySelector(selector);
const photoById = id => photos.find(photo => photo.id === id);
const percent = number => `${number * 100}%`;
const clamp = number => Math.min(1, Math.max(0, number));

const scene = $("#scene");
const canvas = $("#room-canvas");
const wallTarget = $("#wall-target");
const wallGuide = $("#wall-guide");
const wallBoundary = $("#wall-boundary");
const bookSilhouette = $("#wall-book-silhouette");
const wallLesson = $("#wall-lesson");
const frames = $("#frames");
const mounted = new Map();
const handles = $("#resize-handles");
const removeButton = $("#frame-remove");
const removeDialog = $("#remove-dialog");
let ignoreRemoveClick = false;
const sizeHandle = handles.querySelector('[role="slider"]');
const frameSelection = handles.querySelector(".frame-selection");
const outline = frameSelection.querySelector("polygon");
const corners = [...handles.querySelectorAll("[data-corner]")];
const selectionGap = 6;
let outlinedFrame = null;
let room;
let frameWheel;
const makeFrame = createFrameFactory(() => { room?.requestDraw(); frameWheel?.invalidate(); });

const model = createWallModel(photoById);
const {layout, frameBounds, frameSize, fullPhotoWidth, profileScale, photoProfileScale} = model;
let wall = [];
let selected = null;
let mode = null;
let librarySelection = null;
const showPrint = createAlbumPreview($("#library-preview"), {
  sound, haptic,
  onSave(saved) {
    if (playground) {
      window.frameElement.dispatchEvent(new CustomEvent('album-save', {bubbles: true, detail: saved}));
    } else {
      showToast(saved ? "Photo Saved" : "Save Failed");
    }
  },
});
if (playground) window.addEventListener('photo-wall-locale-ready', showPrint.refreshCopy);
if (playground && playground !== 'album') $("#open-library").disabled = true;
let frameOrigin = "album";
let draft = null;
let gesture = null;
let move = null;
let resize = null;
let backdropTap = null;
let sceneTap = null;
let bubbleExpanded = false;
const dialog = $("#crop-dialog");
let albumScroll = 0;
let toastTimer;
let cropNoticeTimer;
let undoAction;
// Play after activation so a scroll starting on a thumbnail stays quiet.
document.addEventListener("click", event => {
  if (event.target.closest?.("#print-turn")) return; // Flip plays feedback on commit.
  if (event.detail && ignoreRemoveClick && removeButton.contains(event.target)) return;
  if (event.target.closest?.("button:enabled, .album-options summary")) sound("seat");
}, true);

function loadWall() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    saved = null;
  }
  if (!Array.isArray(saved)) return [];
  protectSavedWall = libraryError && saved.some(entry => /^(local|party)-/.test(entry?.photoId));
  const {entries, adjusted} = model.restore(saved);
  if (adjusted) saveWall(entries);
  return entries;
}

function saveWall(entries = wall) {
  if (sampleWall) return true;
  if (protectSavedWall || window.frameElement?.dataset.saveFault === "true") return false;
  try {
    localStorage.setItem(storageKey, JSON.stringify(entries));
    if (embedded && params.get('slot') === '0') {
      parent.postMessage({source:'photo-wall',type:'wall-saved'},location.origin);
    }
    return true;
  } catch {
    return false;
  }
}

const frameRails = ["top", "right", "bottom", "left"]
  .map(side => `<i class="frame-rail ${side}"></i>`).join("");

function resizeFloor(entry) {
  // In a full legacy room, allow a smaller print to grow in the space still available.
  return Math.min(minFrameSize, entry.size);
}

function cropSize(entry) {
  const photo = photoById(entry.photoId);
  const originalWidth = fullPhotoWidth(photo);
  const max = frameSize({ ...entry, size: 1 });
  return Math.min(1, originalWidth * entry.crop.w / max.width);
}

function neighbours(entry) {
  return wall.filter(other=>other!==entry);
}

function galleryBounds() {
  let left = 1, right = 0, top = 1, bottom = 0;
  for (const frame of wall) {
    const {width, height} = frameBounds(frame);
    const dx = width / (2 * wallUnits.width), dy = height / (2 * wallUnits.height);
    left = Math.min(left, frame.pos.x - dx);
    right = Math.max(right, frame.pos.x + dx);
    top = Math.min(top, frame.pos.y - dy);
    bottom = Math.max(bottom, frame.pos.y + dy);
  }
  return {x: (left + right) / 2, y: (top + bottom) / 2,
    width: (right - left) * wallWidth, height: (bottom - top) * wallHeight};
}

function frameFocusBounds(entry) {
  const {width, height} = frameBounds(entry);
  return {...entry.pos, width:width * metersPerUnit, height:height * metersPerUnit, singleFrame:true};
}

// Each container represents a known physical width. Resolve material lengths
// against that container once, before the rails inherit them as pixel values.
function previewMetrics(style, width, scale = 1) {
  const { rail, mat = 0, repeat = grainTileWidth, section, matColor, stripe } = frameProfile(style);
  const cqPerMeter = 100 * scale / (width * metersPerUnit);
  const metrics = `--rail-width:${rail*cqPerMeter}cqw;--mat-width:${mat*cqPerMeter}cqw;--grain-tile:${repeat*cqPerMeter}cqw`;
  if (!section) return metrics;
  const stripeWidth = stripe ? `;--stripe-width:${stripePeriod*cqPerMeter}cqw` : "";
  return metrics + `;--gift-face:url('assets/gift/${style}.webp');--mat-tone:${matColor}` + stripeWidth;
}

function cropFrameMetrics(style, photo) {
  return previewMetrics(style, fullPhotoWidth(photo), photoProfileScale(style, photo));
}

function cropLayout(photo) {
  const rim = maxFrameInset(photo.width, photo.height);
  const outerWidth = photo.width + 2 * rim;
  return `--photo-aspect:${photo.width / photo.height};--outer-aspect:${outerWidth / (photo.height + 2 * rim)};--opening-fraction:${photo.width / outerWidth}`;
}

function framedPhoto(entry) {
  const photo = photoById(entry.photoId);
  const { x, y, w, h } = entry.crop;
  const imageStyle = [
    `width:${percent(1 / w)}`, `height:${percent(1 / h)}`,
    `left:${percent(-x / w)}`, `top:${percent(-y / h)}`,
  ].join(";");
  const metrics = previewMetrics(entry.style, frameSize(entry).width, profileScale(entry));
  return `<span class="frame${giftProfiles[entry.style] ? " gift-frame" : ""}" data-style="${entry.style}" style="${metrics}" aria-hidden="true">
    <span class="frame-picture"><img src="${photo.src}" alt="" draggable="false" style="${imageStyle}"></span>
    ${frameRails}
  </span>`;
}

function wallPhotoRect(entry) {
  const { width, height } = frameSize(entry);
  const {x, y} = entry.pos;
  const halfW = width / (2 * wallUnits.width), halfH = height / (2 * wallUnits.height);
  const a = room.project(onWall(x-halfW,y-halfH,.02));
  const b = room.project(onWall(x+halfW,y+halfH,.02));
  const canvasRect = canvas.getBoundingClientRect();
  return new DOMRect(canvasRect.x+a.x,canvasRect.y+a.y,b.x-a.x,b.y-a.y);
}

function albumPhotoRect(id) {
  const thumb = document.querySelector(`[data-photo="${id}"] img`);
  if (!thumb) return null;
  const rect = thumb.getBoundingClientRect();
  const viewport = thumb.closest(".drawer-content").getBoundingClientRect();
  return rect.bottom > viewport.top && rect.top < viewport.bottom ? rect : null;
}

function settleCrop(anchorX = .5, anchorY = .5) {
  springCrop($("#crop-outline"), $(".crop-box"), anchorX, anchorY);
}

function landPhoto(entry, index, source, celebrate = false, vibrateOnLanding = celebrate) {
  const root = mounted.get(index);
  const target = wallPhotoRect(entry);
  const flight = flyPhoto(framedPhoto(entry), source, target, true);
  if (!flight) {
    if (vibrateOnLanding) haptic("mount");
    return;
  }
  root.visible = false;
  room.recalculateShadows();
  const reveal = () => {
    root.visible = true;
    room.recalculateShadows();
  };
  flight.finished.then(() => {
    reveal();
    if (root !== mounted.get(index) || mode !== "album") return;
    const dx = target.x + target.width/2 - (source.x + source.width/2);
    const direction = dx < 0 ? -1 : 1;
    room.landFrame(root, frameBounds(entry).height * metersPerUnit, direction);
    if (celebrate) {
      if (vibrateOnLanding) haptic("mount");
      celebrateMount(target);
    }
  }, reveal);
}

function mountFrame(entry, index, preview = false) {
  const { width, height } = frameSize(entry);
  const photo = photoById(entry.photoId);
  const root = makeFrame(entry, photo, width * metersPerUnit, height * metersPerUnit,
    index, preview, true, profileScale(entry));
  const pos = entry.pos;
  root.position.copy(onWall(pos.x, pos.y));
  root.userData.size = entry.size;
  mounted.set(index, root);
  room.walls.add(root);
}

function applyFrameSize(root, entry, size, pos) {
  if (root.userData.size !== size) {
    const {width, height} = frameSize({ ...entry, size });
    root.userData.setDimensions(width * metersPerUnit, height * metersPerUnit);
    root.userData.size = size;
  }
  root.position.copy(onWall(pos.x, pos.y));
}

function renderWall() {
  if (!room) return;
  const preview = mode === "crop" && draft?.crop && draft.pos;
  const actions = [];
  const interactive = mode === "album" || mode === "detail";
  const used = new Set();
  let changed = false;
  function sync(entry, index, isPreview = false) {
    const key = JSON.stringify([entry.photoId, entry.style, entry.crop]);
    const old = mounted.get(index);
    used.add(index);
    if (old?.userData.key === key) {
      if (old.userData.size !== entry.size) changed = true;
      applyFrameSize(old, entry, entry.size, entry.pos);
      return;
    }
    if (old) { room.walls.remove(old); old.userData.dispose(); }
    mountFrame(entry, index, isPreview);
    mounted.get(index).userData.key = key;
    changed = true;
  }
  wall.forEach((entry, index) => {
    sync(entry, index);
    if (interactive) {
      actions.push(`<button type="button" class="frame-action" data-index="${index}">${textHTML(photoById(entry.photoId).title)}</button>`);
    }
  });
  if (preview) sync(draft, undefined, true);
  for (const [index, object] of mounted) {
    if (used.has(index)) continue;
    room.walls.remove(object);
    object.userData.dispose();
    mounted.delete(index);
    changed = true;
  }
  frames.innerHTML = actions.join("");
  const menu = document.querySelector(".album-options");
  if (menu) {
    if (mode === "library" || !wall.length || selected !== null) menu.open = false;
    menu.hidden = mode === "library" || !wall.length || selected !== null;
  }
  const clear = document.querySelector(".clear-wall");
  if (clear) clear.disabled = !wall.length;
  const view = document.querySelector("[data-action=gallery]");
  if (view) view.hidden = !wall.length;
  const directEntry = !mode && wall.length > 0;
  wallTarget.hidden = Boolean(mode) || wall.length > 0;
  canvas.tabIndex = directEntry ? 0 : -1;
  canvas.setAttribute("role", directEntry ? "button" : "img");
  canvas.setAttribute("aria-label", directEntry ? "Open Photo Wall" : "Attic room");
  updateBubble();
  wallGuide.classList.toggle("visible", mode === "album");
  wallLesson.classList.toggle("visible", mode === "album" && !wall.length);
  positionOverlay(room.project);
  if (changed) room.recalculateShadows();
  else room.requestDraw();
}

function updateBubble() {
  wallTarget.classList.toggle("expanded", bubbleExpanded);
  wallTarget.setAttribute("aria-label", bubbleExpanded ? "Open Photo Wall" : "Show wall hint");
}

async function interactWithWall(event) {
  if (restoringAlbum) {
    showToast("Opening album…");
    await albumReady;
    if (mode) return;
  }
  // Canvas wall taps bypass native button activation.
  if (!event) sound("seat");
  if (!wall.length && !bubbleExpanded) {
    bubbleExpanded = true;
    updateBubble();
    return;
  }
  showAlbum();
}

// Project the rounded boundary with the same camera as the physical frames.
const ry = 32 / 209, rx = ry * wallHeight / wallWidth;
const handleX = rx * .55228475, handleY = ry * .55228475;
const guidePath = [
  ["M", rx, 0], ["L", 1-rx, 0], ["C", 1-rx+handleX, 0, 1, ry-handleY, 1, ry],
  ["L", 1, 1-ry], ["C", 1, 1-ry+handleY, 1-rx+handleX, 1, 1-rx, 1],
  ["L", rx, 1], ["C", rx-handleX, 1, 0, 1-ry+handleY, 0, 1-ry],
  ["L", 0, ry], ["C", 0, ry-handleY, rx-handleX, 0, rx, 0],
].map(([cmd, ...coords]) => {
  const points = [];
  for (let i = 0; i < coords.length; i += 2) points.push(onWall(coords[i], coords[i+1], .001));
  return {cmd, points};
});
function positionOverlay(project) {
  const anchor = project(onWall(.49,.42,.063));
  wallTarget.style.visibility = anchor.visible ? "" : "hidden";
  scene.style.setProperty("--wall-x", `${anchor.x}px`);
  scene.style.setProperty("--wall-y", `${anchor.y}px`);
  if (mode === "album" || wallGuide.getAnimations().length > 0) {
    const path = guidePath.map(({cmd, points}) => cmd + points.map(pt => {
      const {x, y} = project(pt);
      return x.toFixed(2) + " " + y.toFixed(2);
    }).join(" ")).join(" ") + " Z";
    wallBoundary.setAttribute("d", path);
    room.updateBookMask(bookSilhouette);
    if (wallLesson.classList.contains("visible")) {
      const a = project(onWall(0, 0)), b = project(onWall(1, 1));
      const centre = project(onWall(.5, .5));
      wallLesson.style.left = centre.x + "px";
      wallLesson.style.top = centre.y + "px";
      wallLesson.style.width = Math.max(0, Math.min(Math.abs(b.x-a.x)*.78, Math.abs(b.y-a.y)*1.82, 400)) + "px";
    }
  }
  const selectedRoot = mode === "detail" && mounted.get(selected);
  // Reveal on the camera's final approach. A pan to keep this same frame in view
  // should carry its controls with it, without replaying their entrance.
  handles.hidden = !selectedRoot || (selectedRoot !== outlinedFrame && room.focusProgress < .72);
  outlinedFrame = handles.hidden ? null : selectedRoot;
  if (!handles.hidden) {
    const points = selectedRoot.userData.corners.map(corner => project(selectedRoot.localToWorld(corner.clone())));
    const left = Math.min(...points.map(p => p.x)), right = Math.max(...points.map(p => p.x));
    const top = Math.min(...points.map(p => p.y)), bottom = Math.max(...points.map(p => p.y));
    handles.style.left = left - selectionGap + "px";
    handles.style.top = top - selectionGap + "px";
    handles.style.width = right - left + 2 * selectionGap + "px";
    handles.style.height = bottom - top + 2 * selectionGap + "px";
    const value = Math.max(1, Math.round(100 * selectedRoot.userData.size));
    sizeHandle.setAttribute("aria-valuemin", Math.round(resizeFloor(wall[selected]) * 100));
    sizeHandle.setAttribute("aria-valuenow", value);
    sizeHandle.setAttribute("aria-valuetext", value + "%");
    // Follow the projected corners clockwise, even while the camera is still turning.
    const vertices = corners.map((handle, index) => {
      const x = points[index].x - left + (handle.dataset.corner.endsWith("e") ? 2 * selectionGap : 0);
      const y = points[index].y - top + (handle.dataset.corner.startsWith("s") ? 2 * selectionGap : 0);
      handle.style.left = x + "px";
      handle.style.top = y + "px";
      return [x, y];
    });
    outline.setAttribute("points", vertices.map(point => point.join(",")).join(" "));
    // Fit whole 26 + 8 dash cycles around the loop so the join never skips a beat.
    const perimeter = vertices.reduce((length, [x,y], i) => {
      const [nx,ny] = vertices[(i + 1) % vertices.length];
      return length + Math.hypot(nx - x, ny - y);
    }, 0);
    outline.setAttribute("pathLength", Math.max(1, Math.round(perimeter / 34)) * 34);
    // Keep most of each touch target outside the selection to leave its centre draggable.
    handles.style.setProperty("--inside-x", Math.max(2, Math.min(10, (points[1].x - points[0].x) / 2)) + "px");
    handles.style.setProperty("--inside-y", Math.max(2, Math.min(10, (points[3].y - points[0].y) / 2)) + "px");
  }
  for (const button of frames.querySelectorAll("[data-index]")) {
    const object = mounted.get(Number(button.dataset.index));
    if (!object) continue;
    const p = project(object.position);
    button.style.left = `${p.x}px`;
    button.style.top = `${p.y}px`;
  }
}

function selectFrameStyle(style, withHaptic = true) {
  if (!draft || draft.style === style) return;
  dialog.querySelector(".gesture-guide")?.remove();
  draft.style = style;
  sound("frameTick");
  if (withHaptic) haptic("tick");
  const frame = $("#crop-frame");
  frame.dataset.style = style;
  frame.classList.toggle("gift-frame", Boolean(giftProfiles[style]));
  frame.style.cssText = cropFrameMetrics(style, photoById(draft.photoId));
  if (draft.crop) updateCrop();
  springFrameChange(draft.crop ? frame : null, $(".wheel-marker img"));
}

const albumBounds = new ResizeObserver(() => {
  const scroller = $("#drawer .drawer-content");
  if (scroller) {
    enterAlbumPhotos(scroller);
  }
});

function setAddCompact(button, compact) {
  if (button.classList.contains('scrolling-add')) {
    button.dispatchEvent(new CustomEvent('photo-wall-compact', {detail: compact}));
    return;
  }
  if (button.classList.contains("compact") === compact) return;
  button.classList.toggle("compact", compact);
  button.setAttribute("aria-label", compact ? "Show Add button" : "Add photos");
  haptic("tick");
}

function enableAlbumFeedback(scroller) {
  const add = scroller.closest(".drawer").querySelector(".album-add");
  const compact = () => { if (add && (mode === "album" || mode === "library")) setAddCompact(add, true); };
  scroller.addEventListener("railscroll", compact);
  let touchStart;
  scroller.addEventListener("touchstart", event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  scroller.addEventListener("touchmove", event => {
    if (!touchStart || event.touches.length !== 1) return;
    const dy = Math.abs(event.touches[0].clientY - touchStart.clientY);
    if (dy >= 12 && dy > Math.abs(event.touches[0].clientX - touchStart.clientX)) {
      compact();
      touchStart = null;
    }
  }, {passive:true});
  scroller.addEventListener("wheel", event => {
    if (!event.ctrlKey && Math.abs(event.deltaY) > Math.abs(event.deltaX)) compact();
  }, {passive:true});
  const cards = scroller.querySelector(".album").children;
  albumBounds.observe(scroller);
  albumBounds.observe(scroller.querySelector(".album"));
  let previousRow;
  function centreRow() {
    if (cards.length <= 3) return 0;
    const first = cards[0], pitch = cards[3].offsetTop - first.offsetTop;
    const centre = scroller.scrollTop + scroller.clientHeight / 2;
    return Math.min(Math.ceil(cards.length / 3) - 1, Math.max(0, Math.round(
      (centre - first.offsetTop - first.offsetHeight / 2) / pitch)));
  }
  scroller.addEventListener("touchstart", () => { previousRow = centreRow(); }, {passive:true});
  scroller.addEventListener("touchend", () => { previousRow = null; }, {passive:true});
  scroller.addEventListener("touchcancel", () => { previousRow = null; }, {passive:true});
  scroller.addEventListener("scroll", () => {
    enterAlbumPhotos(scroller);
    if (previousRow == null || (mode !== "album" && mode !== "library")) return;
    const nextRow = centreRow();
    if (nextRow === previousRow) return;
    previousRow = nextRow;
    haptic("tick");
  }, {passive:true});
}

const unseenImports = new Set();

function prependAlbumPhotos(scroller, items) {
  const tiles = document.createDocumentFragment();
  for (const photo of items) tiles.append(createAlbumTile(document, photo));
  enableButtonHaptics(tiles);
  scroller.querySelector(".album").prepend(tiles);
}

function enterAlbumPhotos(scroller, opening = false) {
  if ((mode !== "album" && mode !== "library") || (!opening && !unseenImports.size)) return;
  const tiles = scroller.querySelector(".album").children;
  if (!tiles.length || !scroller.clientHeight) return;
  const top = scroller.scrollTop, bottom = top + scroller.clientHeight;
  const first = tiles[0], pitch = tiles[3] ? tiles[3].offsetTop - first.offsetTop : first.offsetHeight;
  const start = Math.max(0, Math.floor((top - first.offsetTop) / Math.max(1,pitch))) * 3;
  let index = 0;
  for (let i = start; i < tiles.length; i++) {
    const tile = tiles[i];
    if (tile.offsetTop >= bottom) break;
    if (tile.offsetTop + tile.offsetHeight <= top) continue;
    const added = unseenImports.delete(tile.querySelector("button").dataset.photo);
    if (!added && !opening) continue;
    const delay = (added ? 0 : 55) + Math.floor(index / 3) * 36 + index % 3 * 13;
    tile.style.setProperty("--wait", delay + "ms");
    tile.classList.add(added ? "print-added" : "print-enter");
    index++;
  }
}

function switchMode(nextMode, options = {}) {
  backdropTap = sceneTap = null;
  finishResize(false);
  stopFlight();
  room?.finishLanding();
  const previous = mode;
  const drawer = $("#drawer");
  if (nextMode !== "crop" && !(nextMode === "album" && previous === "crop")) albumBounds.disconnect();
  if (mode === "album" || mode === "library") {
    albumScroll = drawer.querySelector(".drawer-content")?.scrollTop || 0;
    const menu = drawer.querySelector(".album-options");
    if (menu && nextMode === "crop") menu.open = false;
  }
  if (previous === "library") librarySelection = null;
  mode = nextMode;
  const library = mode === "library";
  const gallery = mode === "gallery";
  const editing = Boolean(mode) && !gallery;
  const drawerWasOpen = !drawer.inert;
  const showDrawer = mode === "album" || mode === "crop" || library;
  if (previous === "album" && !showDrawer) releasePhoto();
  drawer.inert = !showDrawer;
  drawer.setAttribute("aria-hidden", String(!showDrawer));
  if (dialog.open && mode !== "crop") {
    clearTimeout(cropNoticeTimer);
    if (mode === "album" && options.photoId) returnPhoto();
    else releasePhoto();
    frameWheel?.close();
    dialog.close();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const shade = document.createElement("div");
      shade.className = "departing-backdrop";
      shade.setAttribute("aria-hidden","true");
      document.body.append(shade);
      const fade = play(shade,[{opacity:1},{opacity:0}],145);
      fade?.finished.then(() => shade.remove(), () => shade.remove());
    }
    dialog.replaceChildren();
  }
  $("#workspace").classList.toggle("album-open", showDrawer);
  $("#workspace").classList.toggle("focused", editing);
  $("#workspace").classList.toggle("gallery", gallery);
  if (library) $("#workspace").classList.add("library-open");
  $("#room-utilities").hidden = Boolean(mode);
  $("#room-back").hidden = !mode;
  $("#room-back").setAttribute("aria-label", gallery ? "Back to editing" : mode === "detail" ? "Finish editing the frame" : "Back to room");
  const duration = showDrawer && !drawerWasOpen ? 565 : 640;
  const startTime = document.timeline.currentTime;
  const drawerMotion = showDrawer !== drawerWasOpen && slideAlbum(drawer, showDrawer, playground ? 320 : duration, startTime);
  const layer = $("#library-layer");
  if (library) {
    layer.getAnimations().forEach(animation => animation.cancel());
    layer.hidden = false;
    layer.inert = false;
  } else if (previous === "library") {
    layer.inert = true;
    const hideLibrary = () => {
      if (mode === "library") return;
      layer.hidden = true;
      $("#workspace").classList.remove("library-open");
      showPrint(null);
    };
    if (drawerMotion) {
      const {duration, easing} = drawerMotion.effect.getTiming();
      const fade = play(layer, [{opacity:1}, {opacity:0}], duration, easing);
      if (fade) fade.startTime = drawerMotion.startTime;
      drawerMotion.finished.then(hideLibrary, hideLibrary);
    } else hideLibrary();
  }
  const subject = mode === "detail" ? frameFocusBounds(wall[selected]) : gallery ? galleryBounds() : null;
  if (library || previous === "library") room?.pauseWalking(library);
  if (!(playground && (library || previous === 'library'))) room?.focus(Boolean(mode), subject, duration, startTime);
  renderWall();
  if (library || (mode === "album" && previous !== "crop")) {
    drawer.innerHTML = albumDrawerHTML({albumOnly, importing, wallOptions: !library && wall.length > 0 && selected === null});
    if (playground) window.frameElement.dispatchEvent(new CustomEvent('photo-wall-drawer', {
      detail: {drawer, openPicker: () => $("#photo-input").click(), haptic},
    }));
    const scroller = drawer.querySelector(".drawer-content");
    const items = albumPhotos();
    prependAlbumPhotos(scroller, items);
    scroller.scrollTop = albumScroll;
    if (library) selectLibraryPhoto(items[0], { opening: previous !== "library" });
    enterAlbumPhotos(scroller, true);
    enableAlbumFeedback(scroller);
    const clearWall = drawer.querySelector(".clear-wall");
    if (clearWall) clearWall.disabled = !wall.length;
  } else if (mode === "album") {
    enterAlbumPhotos(drawer.querySelector(".drawer-content"));
  }
  if (mode === "crop") {
    const photo = photoById(draft.photoId);
    dialog.innerHTML = `<div class="crop-editor"><div class="crop-heading"><h2 id="crop-title" tabindex="-1">Crop photo</h2>
      <button class="close-crop close-control" type="button" aria-label="Back to album" data-action="album"><img src="assets/album/close.svg" width="42" height="42" alt=""></button></div>
      <div class="crop-stage" style="${cropLayout(photo)}"><div class="crop-bay"><div class="crop-sheet"><div id="crop-surface" class="crop-surface">
        <img src="${photo.src}" width="${photo.width}" height="${photo.height}" alt="${textHTML(photo.title)}" draggable="false">
        <div id="crop-mask" class="crop-mask" aria-hidden="true" hidden><div class="crop-box"></div></div>
        <div id="crop-outline" class="crop-outline" aria-hidden="true" hidden><div class="frame${giftProfiles[draft.style] ? " gift-frame" : ""}" id="crop-frame" style="${cropFrameMetrics(draft.style, photo)}" data-style="${draft.style}">${frameRails}</div></div>
      </div></div></div>
      <span id="crop-error" role="status" aria-atomic="true"></span>
      <div class="crop-footer">
        <div class="whole-action"><button class="secondary" type="button" data-action="full"><span>Full Frame</span></button></div>
        <div class="crop-actions" role="group" aria-label="Frame controls" hidden>
          <button type="button" data-action="cancel-crop" aria-label="Reset crop" title="Reset Crop"><img src="assets/crop/cancel.png" alt=""></button>
          <button type="button" data-action="random" aria-label="Shuffle frames" title="Shuffle Frames"><img src="assets/crop/random.png" alt=""></button>
          <button id="hang" type="button" data-action="hang" aria-label="Hang photo" title="Hang Photo" disabled><img src="assets/crop/confirm.png" alt=""></button>
        </div>
      </div></div>
      ${frameWheelMarkup()}</div>`;
    enableButtonHaptics(dialog.querySelector(".crop-stage"));
    dialog.showModal();
    try {
      frameWheel ??= createFrameWheel(styles, makeFrame, selectFrameStyle);
      frameWheel.open($(".frame-wheel"), draft.style);
    } catch (error) {
      frameWheel?.close();
      console.warn("Frame preview unavailable", error);
      $(".wheel-wrap").innerHTML = `<select aria-label="Frame style">${styles.map(({id,name}) =>
        `<option value="${id}" ${id===draft.style ? "selected" : ""}>${name}</option>`).join("")}</select>`;
      $(".wheel-wrap select").onchange = e => selectFrameStyle(e.target.value);
    }
    const surface = $("#crop-surface");
    const opening = openPhoto(surface.querySelector("img"), options.thumbnail, $(".whole-action button span"));
    enableCropGesture(surface);
    showGestureGuide(surface, opening);
  }
  if (mode) {
    const target = (gallery || mode === "detail") ? $("#room-back") : mode === "crop" ? $("#crop-title") : options.photoId
      ? drawer.querySelector(`[data-photo="${options.photoId}"]`)
      : $("#drawer-title");
    target?.focus({ preventScroll: true });
  }
  if(embedded && previous && !nextMode){
    if(albumOnly)parent.postMessage({source:'photo-wall',type:'closing',duration:drawerMotion?.effect.getTiming().duration??0},location.origin);
    const finish=()=>parent.postMessage({source:'photo-wall',type:'closed'},location.origin);
    if(drawerMotion)drawerMotion.finished.then(finish,finish);
    else if(matchMedia('(prefers-reduced-motion: reduce)').matches)finish();
    else setTimeout(finish,duration);
  }
}

function frameWheelMarkup() {
  return `<div class="wheel-wrap"><div class="frame-wheel" role="slider" tabindex="0" aria-label="Frame style"
    aria-orientation="vertical" aria-valuemin="1" aria-valuemax="${styles.length}"></div>
    <span class="wheel-marker" aria-hidden="true"><img src="assets/crop/marker.png" alt=""></span><span class="wheel-name" aria-hidden="true"></span></div>`;
}

function point(event, surface) {
  const rect = surface.getBoundingClientRect();
  return {
    x: clamp((event.clientX - rect.left) / rect.width),
    y: clamp((event.clientY - rect.top) / rect.height),
  };
}

function rectFrom(start, end) {
  return { x: Math.min(start.x, end.x), y: Math.min(start.y, end.y),
    w: Math.abs(start.x - end.x), h: Math.abs(start.y - end.y) };
}

function showCrop(crop) {
  const surface = $("#crop-surface");
  if (!surface) return;
  $("#crop-mask").hidden = !crop;
  const outline = $("#crop-outline");
  outline.hidden = !crop;
  if (!crop) return;
  for (const axis of ["x", "y"]) {
    surface.style.setProperty(`--${axis}`, percent(crop[axis]));
  }
  for (const axis of ["w", "h"]) {
    surface.style.setProperty(`--${axis}`, `max(1px, ${percent(crop[axis])})`);
  }
}

function updateCrop() {
  clearTimeout(cropNoticeTimer);
  let message = "";
  if (draft.crop) {
    draft.size = Math.max(minFrameSize, cropSize(draft));
    draft.pos = layout.nearest(draft, {x:.5,y:.36}, wall);
    if (!draft.pos) message = "No room on the wall. Resize or remove a photo.";
  }
  showCrop(draft.crop);
  const ready = Boolean(draft.crop);
  $(".whole-action").hidden = ready;
  $(".crop-actions").hidden = !ready;
  $(".crop-actions").inert = false;
  $("#hang").disabled = !draft.crop || !draft.pos;
  $("#crop-error").textContent = message;
  renderWall();
}

function showSmallCropNotice() {
  updateCrop();
  const notice = $("#crop-error");
  const previousMessage = notice.textContent;
  notice.textContent = "Drag farther to frame a larger area.";
  play(notice, [{opacity:0, translate:"0 4px"}, {opacity:1, translate:"0 0"}], 140);
  cropNoticeTimer = setTimeout(() => { notice.textContent = previousMessage; }, 1800);
}

function cancelGesture() {
  if (!gesture) return;
  const { surface, pointerId } = gesture;
  gesture = null;
  endRub();
  if (surface.hasPointerCapture(pointerId)) surface.releasePointerCapture(pointerId);
}

async function showGestureGuide(surface, opening) {
  if (wall.length) return;
  if (opening) {
    // A cancelled flight can also settle on this photo, e.g. after a viewport resize.
    await opening.finished.catch(() => {});
  }
  if (wall.length || dismissedGuideSurfaces.has(surface) || !surface.isConnected || !dialog.open || document.hidden) return;

  const guide = document.createElement("div");
  guide.className = "gesture-guide";
  guide.innerHTML = `<div class="gesture-box" aria-hidden="true">
    <img class="gesture-hand" src="assets/crop/gesture-hand.svg" alt="" draggable="false"></div><span class="gesture-caption" lang="en" role="status">Drag to frame</span>`;
  const sample = surface.querySelector("#crop-frame").cloneNode(true);
  sample.removeAttribute("id");
  guide.firstElementChild.prepend(sample);
  surface.append(guide);
  window.setTimeout(() => guide.remove(), 3600);
}

function dismissGestureGuide() {
  const surface = dialog.querySelector("#crop-surface");
  if (surface) dismissedGuideSurfaces.add(surface);
  dialog.querySelector(".gesture-guide")?.remove();
}

function enableCropGesture(surface) {
  surface.addEventListener("pointerdown", event => {
    if (gesture || !event.isPrimary || event.button !== 0) return;
    dismissGestureGuide();
    for (const element of surface.querySelectorAll(".crop-box, .crop-outline")) {
      element.getAnimations().forEach(animation => animation.cancel());
    }
    const start = point(event, surface);
    surface.setPointerCapture(event.pointerId);
    gesture = { surface, pointerId: event.pointerId, start, last: start, time: event.timeStamp };
    $("#hang").disabled = true;
    $(".crop-actions").inert = true;
    showCrop(rectFrom(start, start));
    event.preventDefault();
  });
  surface.addEventListener("pointermove", event => {
    if (gesture?.pointerId !== event.pointerId) return;
    const next = point(event, surface);
    const dx = (next.x - gesture.last.x) * surface.clientWidth;
    const dy = (next.y - gesture.last.y) * surface.clientHeight;
    rubSurface(Math.hypot(dx, dy), event.timeStamp - gesture.time);
    gesture.last = next;
    gesture.time = event.timeStamp;
    showCrop(rectFrom(gesture.start, next));
  });
  surface.addEventListener("pointerup", event => {
    if (gesture?.pointerId !== event.pointerId) return;
    const start = gesture.start;
    const end = point(event, surface);
    const crop = rectFrom(start, end);
    const bounds = surface.getBoundingClientRect();
    cancelGesture();
    if (crop.w * bounds.width < Math.min(24, bounds.width * .5) ||
        crop.h * bounds.height < Math.min(24, bounds.height * .5)) {
      showSmallCropNotice();
      return;
    }
    draft.crop = crop;
    updateCrop();
    haptic("drop");
    settleCrop(end.x >= start.x ? 0 : 1, end.y >= start.y ? 0 : 1);
  });
  const restore = event => {
    if (gesture?.pointerId !== event.pointerId) return;
    cancelGesture();
    updateCrop();
  };
  surface.addEventListener("pointercancel", restore);
  surface.addEventListener("lostpointercapture", restore);
}

function showToast(message, undo = null, undoLabel = "Undo") {
  clearTimeout(toastTimer);
  toastTimer = null;
  undoAction = undo;
  $("#toast").hidden = !message && !undo;
  if ($("#toast").hidden) return;
  $("#toast-message").textContent = message;
  $("#undo").hidden = !undo;
  if (undo) $("#undo-label").textContent = undoLabel;
  play($("#toast"), [{translate:"0 8px", opacity:0}, {translate:"0 -1px", opacity:1, offset:.75}, {translate:"0 0", opacity:1}], 195);
  const timer = setTimeout(() => {
    const hide = () => {
      if (timer !== toastTimer) return;
      $("#toast").hidden = true;
      undoAction = null;
    };
    const fade = play($("#toast"), [{opacity:1}, {opacity:0, translate:"0 3px"}], 135);
    if (fade) fade.finished.then(hide, hide);
    else hide();
  }, undo ? 6500 : 2900);
  toastTimer = timer;
}

function showAlbum(photoId) {
  cancelGesture();
  finishMove(false);
  selected = null;
  draft = null;
  switchMode("album", { photoId });
}

function leaveCrop() {
  const photoId = draft?.photoId;
  cancelGesture();
  draft = null;
  switchMode("album", {photoId});
}

function exitWall() {
  cancelGesture();
  finishMove(false);
  selected = null;
  draft = null;
  bubbleExpanded = false;
  const origin = mode === "library" ? $("#open-library") : wall.length ? canvas : wallTarget;
  switchMode(null);
  origin.focus({ preventScroll: true });
}

function placeFrame(index, pos) {
  const root = mounted.get(index);
  if (root) {
    const point = onWall(pos.x, pos.y);
    root.position.y = point.y;
    root.position.z = point.z;
  }
  room.recalculateShadows();
}

function updateMove(event) {
  if (move?.pointerId !== event.pointerId) return;
  if (!move.moved && Math.hypot(event.clientX - move.clientX, event.clientY - move.clientY) < 5) return;
  const point = room.wallPoint(event.clientX, event.clientY);
  if (!point) return;
  if (!move.moved) {
    move.moved = true;
    const a = room.project(onWall(0,0)), b = room.project(onWall(1,1));
    move.pixels = {x: Math.max(1,Math.abs(b.x-a.x)), y: Math.max(1,Math.abs(b.y-a.y))};
    move.others = neighbours(wall[move.index]);
    move.stops = layout.guideStops(wall[move.index], move.others);
    move.guides = {};
    room.frameTouch(mounted.get(move.index), "rest");
    room.liftFrame(mounted.get(move.index),true);
    canvas.classList.add("dragging");
  }
  const previous = move.pos || move.start;
  const target = {x: point.x - move.offsetX, y: point.y - move.offsetY};
  // A small release band lets a photo stay aligned through natural finger tremor.
  for (const axis of ["x", "y"]) {
    const tolerance = 4 / move.pixels[axis];
    let guide = move.guides[axis];
    const heldDistance = guide ? Math.abs(guide.center - target[axis]) : Infinity;
    if (heldDistance > tolerance * 1.7) guide = null;
    let best = guide ? Math.min(tolerance * .55, heldDistance - tolerance * .35) : tolerance;
    for (const stop of move.stops[axis]) {
      const delta = Math.abs(stop.center - target[axis]);
      if (delta < best) { guide = stop; best = delta; }
    }
    move.guides[axis] = guide;
    if (guide) target[axis] = guide.center;
  }
  move.pos = layout.slide(wall[move.index], previous, target, move.others);
  placeFrame(move.index, move.pos);
}

function finishMove(commit) {
  if (!move) return;
  const { pointerId, moved, pos, start, index } = move;
  move = null;
  canvas.classList.remove("dragging");
  if (moved) {
    room.liftFrame(mounted.get(index),false);
    if (commit) {
      if (pos.x !== start.x || pos.y !== start.y) haptic("drop");
      wall[index].pos = pos;
      if (!saveWall()) showToast("Photo moved. Its new position couldn’t be saved.");
      keepSelectionInView(index);
    } else {
      placeFrame(index, start);
    }
  }
  if (!moved && !commit) room.frameTouch(mounted.get(index), "rest");
  if (canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId);
}

// Only reframe after release, so the opposite corner stays put under the finger.
function keepSelectionInView(index) {
  if (mode !== "detail" || index !== selected || room.isTransitioning) return;
  const root = mounted.get(index);
  const points = root.userData.corners.map(c => room.project(root.localToWorld(c.clone())));
  const safe = getComputedStyle(scene);
  const left = parseFloat(safe.scrollPaddingLeft), top = parseFloat(safe.scrollPaddingTop);
  const right = scene.clientWidth - parseFloat(safe.scrollPaddingRight);
  const bottom = scene.clientHeight - parseFloat(safe.scrollPaddingBottom);
  if (points.some(p => p.x < left || p.x > right || p.y < top || p.y > bottom)) {
    room.focus(true, frameFocusBounds(wall[index]), 360);
  }
}

handles.addEventListener("pointerdown", event => {
  const handle = event.target.closest("[data-corner]");
  if (handle === removeButton) ignoreRemoveClick = false;
  if (!handle || mode !== "detail" || room.isTransitioning || resize || move || !event.isPrimary || event.button !== 0) return;
  const entry = wall[selected];
  const depth = mounted.get(selected).userData.corners[0].z;
  const start = room.wallPoint(event.clientX, event.clientY, depth);
  if (!start) return;
  const sx = handle.dataset.corner.endsWith("e") ? 1 : -1;
  const sy = handle.dataset.corner.startsWith("s") ? 1 : -1;
  // Only the opening grows. Moving its centre by half the change in size
  // keeps both the opposite photo corner and its fixed-width rail anchored.
  const {width, height} = frameSize({ ...entry, size: 1 });
  resize = {handle, clientX:event.clientX, clientY:event.clientY, pointerId: event.pointerId, entry, root: mounted.get(selected), depth, start,
    sx, sy, width, height,
    size: entry.size, pos: entry.pos};
  handle.setPointerCapture(event.pointerId);
  event.preventDefault();
});

function updateResize(event) {
  if (!resize || event.pointerId !== resize.pointerId) return;
  const r = resize;
  if (r.handle === removeButton && !ignoreRemoveClick) {
    if (Math.hypot(event.clientX-r.clientX, event.clientY-r.clientY) < 6) return;
    ignoreRemoveClick = true;
  }
  const point = room.wallPoint(event.clientX, event.clientY, r.depth);
  if (!point) return;
  const dx = (point.x - r.start.x) * wallUnits.width * r.sx;
  const dy = (point.y - r.start.y) * wallUnits.height * r.sy;
  // Project the drag onto the cropped image's diagonal, in wall units.
  const delta = (dx * r.width + dy * r.height) / (r.width ** 2 + r.height ** 2);
  const wanted = Math.min(1, Math.max(resizeFloor(r.entry), r.entry.size + delta));
  const at = size => ({x:r.entry.pos.x + r.sx*r.width*(size-r.entry.size)/(2*wallUnits.width),
    y:r.entry.pos.y + r.sy*r.height*(size-r.entry.size)/(2*wallUnits.height)});
  r.size = layout.resize(r.entry,wanted,at,neighbours(r.entry));
  r.pos = at(r.size);
  applyFrameSize(r.root, r.entry, r.size, r.pos);
  room.recalculateShadows();
}

function finishResize(commit) {
  if (!resize) return;
  const {entry, root, size, pos, handle, pointerId} = resize;
  resize = null;
  if (handle === removeButton && !commit) ignoreRemoveClick = true;
  if (commit && size !== entry.size) {
    haptic("drop");
    entry.size = size;
    entry.pos = pos;
    play(frameSelection, [{opacity:.78}, {opacity:1}], 170);
    if (!saveWall()) showToast("Photo resized. Its new size couldn’t be saved.");
    keepSelectionInView(selected);
  } else {
    applyFrameSize(root, entry, entry.size, entry.pos);
    room.recalculateShadows();
  }
  if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
}

handles.addEventListener("pointermove", updateResize);
handles.addEventListener("pointerup", event => {
  if (resize?.pointerId !== event.pointerId) return;
  updateResize(event);
  finishResize(true);
});
for (const type of ["pointercancel", "lostpointercapture"]) {
  handles.addEventListener(type, event => {
    if (resize?.pointerId === event.pointerId) finishResize(false);
  });
}
function interruptEditing() {
  backdropTap = sceneTap = null;
  finishResize(false);
  finishMove(false);
  if (gesture) { cancelGesture(); updateCrop(); }
}
window.addEventListener("blur", interruptEditing);
document.addEventListener("visibilitychange", () => { if (document.hidden) interruptEditing(); });

function pickFrame(clientX, clientY) {
  const hit = room.pick(clientX, clientY);
  if (hit !== undefined) return hit;
  // Keep even a very small print reachable after it has been scaled down.
  const bounds = canvas.getBoundingClientRect();
  let nearest, distance = 20;
  for (const [index, object] of mounted) {
    if (!Number.isInteger(index)) continue;
    const p = room.project(object.position);
    const d = Math.hypot(clientX - bounds.left - p.x, clientY - bounds.top - p.y);
    if (p.visible && d < distance) { nearest = index; distance = d; }
  }
  return nearest;
}

function openFrame(index) {
  if (!wall[index] || mode === "crop" || mode === "library") return;
  haptic("tick");
  if (mode !== "detail" || selected !== index) {
    if (mode !== "detail") frameOrigin = mode;
    selected = index;
    switchMode("detail");
  }
  room.frameTouch(mounted.get(index), "select");
}

wallTarget.addEventListener("click", interactWithWall);
canvas.addEventListener("keydown", event => {
  if (mode || !wall.length || event.repeat || !["Enter", " "].includes(event.key)) return;
  event.preventDefault();
  sound("lift");
  sound("seat");
  showAlbum();
});
function backFromWall() {
  if (playground === 'album' && mode === 'library' && librarySelection && smallAlbum.matches) {
    dismissLibraryPhoto();
    return;
  }
  finishMove(false);
  if (mode === "detail" && frameOrigin === "album") {
    const index = selected;
    showAlbum();
    frames.querySelector(`[data-index="${index}"]`)?.focus({preventScroll:true});
  } else if (mode === "detail" && frameOrigin === "gallery") {
    selected = null;
    switchMode("gallery");
  } else if (mode === "gallery") {
    showAlbum();
    $(".album-options summary")?.focus({preventScroll:true});
  } else {
    exitWall();
  }
}
$("#room-back").addEventListener("click", backFromWall);

canvas.addEventListener("pointerdown", event => {
  sceneTap = null;
  if (!room || !event.isPrimary || event.button !== 0) return;
  if (!mode) return;
  if (mode === "crop" || mode === "library" || room.isTransitioning || move || resize) return;
  const index = pickFrame(event.clientX, event.clientY);
  if (index === undefined) {
    if (mode === "detail") backdropTap = {id:event.pointerId, x:event.clientX, y:event.clientY};
    return;
  }
  const point = room.wallPoint(event.clientX, event.clientY);
  if (!point) return;
  const start = wall[index].pos;
  move = {
    index, start, pointerId: event.pointerId, moved: false,
    clientX: event.clientX, clientY: event.clientY,
    offsetX: point.x - start.x, offsetY: point.y - start.y,
  };
  room.frameTouch(mounted.get(index), "press");
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", event => {
  if (backdropTap?.id === event.pointerId && Math.hypot(event.clientX-backdropTap.x, event.clientY-backdropTap.y) > 6) backdropTap = null;
  if (move && mode !== "gallery") updateMove(event);
  else if (room && event.pointerType === "mouse") {
    const hit = (mode === "album" || mode === "detail") && pickFrame(event.clientX, event.clientY) !== undefined;
    canvas.classList.toggle("frame-under-pointer", Boolean(hit));
  }
});
canvas.addEventListener("pointerup", event => {
  if (backdropTap?.id === event.pointerId) {
    const tap = backdropTap;
    backdropTap = null;
    if (mode === "detail" && Math.hypot(event.clientX-tap.x, event.clientY-tap.y) <= 6) {
      sceneTap = {deselect:true};
    }
    return;
  }
  if (move?.pointerId !== event.pointerId) return;
  const gallerySwipe = mode === "gallery" && Math.hypot(move.clientX-event.clientX, move.clientY-event.clientY) > 6;
  if (mode !== "gallery") updateMove(event);
  const { moved, index } = move;
  finishMove(true);
  if (gallerySwipe) room.frameTouch(mounted.get(index), "rest");
  else if (!moved) sceneTap = {index};
});
// Let the native click finish on the canvas before putting new controls under the finger.
canvas.addEventListener("click", () => {
  const tap = sceneTap;
  sceneTap = null;
  if (!tap) return;
  if (tap.deselect) {
    sound("soft");
    haptic("tick");
    backFromWall();
  } else {
    sound("seat");
    openFrame(tap.index);
  }
});
canvas.addEventListener("pointercancel", () => { backdropTap = sceneTap = null; finishMove(false); });
canvas.addEventListener("lostpointercapture", event => {
  if (move?.pointerId === event.pointerId) finishMove(false);
});
frames.addEventListener("click", event => {
  const button = event.target.closest("[data-index]");
  if (button) openFrame(Number(button.dataset.index));
});
frames.addEventListener("focusout", event => {
  const button = event.target.closest("[data-index]");
  if (button && !move) room.frameTouch(mounted.get(Number(button.dataset.index)), "rest");
});
frames.addEventListener("keydown", event => {
  const button = event.target.closest("[data-index]");
  if (button && event.key === " " && !event.repeat) {
    room.frameTouch(mounted.get(Number(button.dataset.index)), "press");
  }
  const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
  if (!button || !direction || mode === "crop" || resize || move) return;
  event.preventDefault();
  const index = Number(button.dataset.index);
  const entry = wall[index];
  const step = event.shiftKey ? 24 : 6;
  entry.pos = layout.slide(entry, entry.pos, {
    x: entry.pos.x + direction[0] * step / wallUnits.width,
    y: entry.pos.y + direction[1] * step / wallUnits.height,
  }, neighbours(entry));
  if (!event.repeat) sound("seat");
  placeFrame(index, entry.pos);
  keepSelectionInView(index);
  if (!saveWall()) showToast("Photo moved. Its new position couldn’t be saved.");
});

sizeHandle.addEventListener("keydown", event => {
  if (mode !== "detail" || resize || move || room.isTransitioning) return;
  const entry = wall[selected];
  const step = event.shiftKey ? .1 : .01;
  const floor = resizeFloor(entry);
  const requested = {ArrowRight:entry.size + step, ArrowUp:entry.size + step,
    ArrowLeft:entry.size - step, ArrowDown:entry.size - step, Home:floor, End:1}[event.key];
  if (requested === undefined) return;
  event.preventDefault();
  const size = layout.resize(entry, Math.max(floor, Math.min(1, requested)), () => entry.pos, neighbours(entry));
  if (entry.size === size) return;
  entry.size = size;
  applyFrameSize(mounted.get(selected), entry, size, entry.pos);
  room.recalculateShadows();
  keepSelectionInView(selected);
  if (!event.repeat) sound("seat");
  if (!saveWall()) showToast("Photo resized. Its new size couldn’t be saved.");
});

const smallAlbum = matchMedia('(max-width: 690px)');
function syncAlbumSize() {
  if (playground !== 'album' || mode !== 'library') return;
  const overlay = Boolean(smallAlbum.matches && librarySelection);
  for (const child of $('#drawer').children) child.inert = overlay;
  $('#room-back').setAttribute('aria-label', overlay ? 'Back to album' : 'Back to room');
  if (overlay) $('#print-turn').focus({preventScroll:true});
}
smallAlbum.addEventListener('change', syncAlbumSize);
function dismissLibraryPhoto() {
  const previous = $('#drawer [aria-pressed="true"]');
  selectLibraryPhoto(null);
  previous?.focus({preventScroll:true});
}

function selectLibraryPhoto(photo, { opening = false } = {}) {
  librarySelection = photo?.id ?? null;
  showPrint(photo, { opening, origin: opening && photo ? albumPhotoRect(photo.id) : null });
  syncAlbumSize();
  for (const tile of $("#drawer").querySelectorAll("[data-photo]")) {
    tile.setAttribute("aria-pressed", String(tile.dataset.photo === librarySelection));
    if (playground) {
      tile.dataset.selectionOutline = '';
      tile.dataset.selected = tile.getAttribute('aria-pressed');
    }
  }
}

$("#open-library").addEventListener("click", async () => {
  if (mode) return;
  haptic("tick");
  if (restoringAlbum) {
    showToast("Opening album…");
    await albumReady;
    if (mode) return;
  }
  switchMode("library");
});

function askToRemove(fromLibrary) {
  $("#remove-title").textContent = fromLibrary ? "Delete photo from album?" : "Remove photo from wall?";
  $("#remove-note").hidden = !albumOnly || !fromLibrary;
  removeDialog.querySelector('[data-action="remove"]').textContent = fromLibrary ? "Delete" : "Remove";
  haptic("tick");
  removeDialog.showModal();
}
$("#delete-print").addEventListener("click", () => {
  if (mode === "library" && librarySelection) askToRemove(true);
});

async function removeLibrarySelection(withHaptic) {
  const id = librarySelection;
  if (!id || !removeDialog.open) return;
  const confirm = removeDialog.querySelector('[data-action="remove"]');
  if (confirm.disabled) return;
  confirm.disabled = true;
  const dismissButtons = removeDialog.querySelectorAll('[data-action="dismiss-remove"]');
  dismissButtons.forEach(button => { button.disabled = true; });
  try {
    if (albumOnly && window.frameElement?.dataset.saveFault === "true") throw Error();
    const keep=keepImageForWall(id,wall,undoAction);
    await deleteAlbumPhoto(id, keep);
    const next = selectionAfterDelete(albumPhotos(), id);
    excludedPhotos.add(id);
    if(embedded&&gameSources.has(id))parent.postMessage({source:"photo-wall",type:"removed",src:gameSources.get(id)},location.origin);
    if (!keep && /^(local|party)-/.test(id)) {
      const [removed] = photos.splice(photos.findIndex(photo => photo.id === id), 1);
      URL.revokeObjectURL(removed.src);
      URL.revokeObjectURL(removed.thumb);
    }
    if (mode !== "library" || librarySelection !== id) return;
    removeDialog.close();
    $("#drawer").querySelector(`[data-photo="${id}"]`)?.closest("li")?.remove();
    selectLibraryPhoto(next);
    const focus = next ? $("#drawer").querySelector(`[data-photo="${next.id}"]`) : albumOnly ? $("#drawer-title") : $(".album-add");
    focus?.focus({preventScroll:!albumOnly});
    if (withHaptic) haptic("drop");
  } catch {
    removeDialog.close();
    showToast("Couldn’t delete the photo. Try again.");
  } finally {
    confirm.disabled = false;
    dismissButtons.forEach(button => { button.disabled = false; });
  }
}

function handleEditorClick(event) {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.photo) {
    if (!receivedSwitchHaptic(button)) haptic("tick");
    if (mode === "library") {
      if (librarySelection !== button.dataset.photo) {
        selectLibraryPhoto(photoById(button.dataset.photo));
      }
      return;
    }
    finishMove(false);
    draft = { photoId: button.dataset.photo, crop: null, style: "mulberry-gloss" };
    switchMode("crop", {thumbnail: button.querySelector("img")});
    return;
  }
  switch (button.dataset.action) {
    case "add":
      if (albumOnly || importing || (mode !== "album" && mode !== "library")) break;
      if (button.classList.contains("compact")) setAddCompact(button, false);
      else $("#photo-input").click();
      break;
    case "gallery":
      if (mode === "album" && wall.length) {
        finishMove(false);
        switchMode("gallery");
      }
      break;
    case "clear-wall": {
      if (mode !== "album" || !wall.length) return;
      finishMove(false);
      stopFlight();
      room.finishLanding();
      const removed = wall;
      protectUndo(removed);
      wall = [];
      bubbleExpanded = false;
      const saved = saveWall();
      renderWall();
      showToast(saved ? "Wall cleared." : "Wall cleared for this session only.", () => {
        // Mounting a new photo replaces the undo toast; an open crop can
        // still exist when the wall is restored and must recompute its slot.
        wall = removed;
        dismissGestureGuide();
        const restored = saveWall();
        if (mode === "crop") updateCrop(); else renderWall();
        showToast(restored ? "" : "Restored for this session only.");
      }, "Undo");
      break;
    }
    case "album":
      if (mode === "crop") leaveCrop();
      break;
    case "full":
      dismissGestureGuide();
      cancelGesture();
      if (!receivedSwitchHaptic(button)) haptic("drop");
      draft.crop = { ...fullCrop };
      updateCrop();
      settleCrop();
      if (event.detail === 0 && !receivedSwitchHaptic(button)) $('[data-action="random"]').focus({preventScroll:true});
      break;
    case "cancel-crop":
      if (!draft?.crop) return;
      cancelGesture();
      draft.crop = draft.pos = null;
      $(".whole-action").classList.add("reappear");
      updateCrop();
      if (!receivedSwitchHaptic(button)) haptic("drop");
      if (event.detail === 0 && !receivedSwitchHaptic(button)) $('[data-action="full"]').focus({preventScroll:true});
      break;
    case "random": {
      if (!draft?.crop || gesture) return;
      const alternatives = styles.filter(style => style.id !== draft.style);
      const style = alternatives[Math.floor(Math.random() * alternatives.length)].id;
      const fallback = $(".wheel-wrap select");
      selectFrameStyle(style, !receivedSwitchHaptic(button));
      if (fallback) fallback.value = style;
      else frameWheel.select(style);
      break;
    }
    case "hang": {
      if (!draft?.crop || !draft.pos || gesture) return;
      const index = wall.length;
      const source = $("#crop-outline").getBoundingClientRect();
      const entry = draft;
      wall.push(entry);
      const saved = saveWall();
      showAlbum();
      landPhoto(entry,index,source,saved,saved && !receivedSwitchHaptic(button));
      if (event.detail === 0 && !receivedSwitchHaptic(button)) $(`[data-index="${index}"]`)?.focus({ preventScroll: true });
      showToast(saved ? "" : "Photo added to the wall for this session only.");
      break;
    }
    case "dismiss-remove":
      if (!receivedSwitchHaptic(button)) haptic("tick");
      removeDialog.close();
      (mode === "library" ? $("#delete-print") : removeButton).focus({preventScroll:true});
      break;
    case "remove": {
      if (mode === "library") { void removeLibrarySelection(!receivedSwitchHaptic(button)); return; }
      if (!removeDialog.open || mode !== "detail" || !wall[selected]) return;
      removeDialog.close();
      if (!receivedSwitchHaptic(button)) haptic("drop");
      const index = selected;
      protectUndo([wall[index]]);
      const [entry] = wall.splice(index, 1);
      const saved = saveWall();
      showAlbum();
      showToast(saved ? "" : "Removed for this session only.", () => {
        finishResize(false);
        finishMove(false);
        const pos = layout.nearest(entry,entry.pos,wall);
        if (!pos) { showToast("Make room on the wall to restore this photo."); return; }
        entry.pos = pos;
        wall.splice(index, 0, entry);
        dismissGestureGuide();
        if (selected !== null && selected >= index) selected++;
        const restored = saveWall();
        if (mode === "crop") updateCrop(); else renderWall();
        if (mode === "album") landPhoto(entry,index,albumPhotoRect(entry.photoId));
        showToast(restored ? "" : "Restored for this session only.");
      });
      break;
    }
  }
}
const photoInput = $("#photo-input");
if (albumOnly) photoInput.remove();
else photoInput.addEventListener("change", async event => {
  const files = Array.from(event.target.files || []);
  event.target.value = "";
  if (!files.length || importing) return;
  importing = true;
  const addButton = $(".album-add");
  if (addButton) addButton.disabled = true;
  const added = [];
  let error;
  const now = Date.now();
  try {
    for (const [i,file] of files.entries()) {
      try { added.push(await importPhoto(file, now-i, undefined, undefined, {original:playground === "album"})); } catch (cause) { error = cause; }
    }
    if (added.length) {
      photos.unshift(...added);
      added.forEach(photo => unseenImports.add(photo.id));
      if (mode === "album" || mode === "crop" || mode === "library") {
        const scroller = $("#drawer .drawer-content");
        const anchor = mode === "crop" && scroller.querySelector(`[data-photo="${draft.photoId}"]`)?.closest("li");
        const previousTop = anchor?.offsetTop;
        prependAlbumPhotos(scroller, added);
        if (mode === "library" && !playground && !removeDialog.open) selectLibraryPhoto(added[0]);
        scroller.scrollTop = albumScroll = anchor ? albumScroll + anchor.offsetTop - previousTop : 0;
        enterAlbumPhotos(scroller);
      }
      haptic("drop");
    }
    if (error) {
      const count = files.length - added.length;
      showToast(error.name === "QuotaExceededError" ? "Storage is full. Free up space and try again." :
        `Couldn’t import ${count} ${count === 1 ? "photo" : "photos"}. Try again.`);
    }
  } finally {
    importing = false;
    const visibleAdd = $("#drawer:not([inert]) .album-add");
    if (visibleAdd) visibleAdd.disabled = false;
  }
});
removeButton.addEventListener("click", event => {
  if ((event.detail && ignoreRemoveClick) || mode !== "detail" || !wall[selected] || removeDialog.open) return;
  askToRemove(false);
});
enableButtonHaptics(removeDialog);
removeDialog.addEventListener("click", handleEditorClick);
removeDialog.addEventListener("cancel", event => {
  if (removeDialog.querySelector('[data-action="remove"]').disabled) event.preventDefault();
  else sound("soft");
});
$("#drawer").addEventListener("click", handleEditorClick);
dialog.addEventListener("click", handleEditorClick);
dialog.addEventListener("cancel", event => {
  event.preventDefault();
  if (mode === "crop") leaveCrop();
});

$("#undo").addEventListener("click", () => undoAction?.());
document.addEventListener("pointerdown", event => {
  if (mode !== "album" || event.target.closest?.("#room-back")) return;
  const menu = $(".album-options[open]");
  if (!menu || menu.contains(event.target)) return;
  menu.open = false;
}, {capture:true, passive:true});
document.addEventListener("focusin", event => {
  if (mode !== "album" || event.target.closest?.("#room-back")) return;
  const menu = $(".album-options[open]");
  if (menu && !menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !mode || removeDialog.open) return;
  event.preventDefault();
  if (playground === 'album' && mode === 'library' && librarySelection) return dismissLibraryPhoto();
  const menu = $(".album-options[open]");
  if (menu && mode === "album") {
    menu.open = false;
    menu.querySelector("summary").focus({preventScroll:true});
    sound("soft");
  } else if (resize) {
    sound("soft");
    finishResize(false);
  } else if (move) {
    sound("soft");
    finishMove(false);
  } else if (gesture) {
    sound("soft");
    cancelGesture();
    updateCrop();

  } else {
    sound("seat");
    if (mode === "crop") leaveCrop();
    else backFromWall();
  }
});

if((!embedded && !playground)||window.webkit?.messageHandlers?.photoWallFeedback)setupMobileDisplay();


if (!albumOnly && !photoAtom) {
  try {
    const drawer = $("#drawer");
    room = createRoomScene(canvas, positionOverlay, () => canvas.clientWidth - drawer.offsetLeft, $("#walk-stick"), (x,y) => {
      const index = pickFrame(x,y);
      if (index === undefined) interactWithWall();
      else { sound("seat"); openFrame(index); }
    });
    $("#walk-stick").hidden = false;
  } catch (error) {
    wallTarget.hidden = true;
    $("#scene-error").hidden = false;
    console.error(error);
  }
}
const readRoomFrame = callback => room?.readNextFrame(callback);
customElements.whenDefined("scroll-port").then(ScrollPort => {
  ScrollPort.readRoomFrame = readRoomFrame;
});

let restoringAlbum = !photoAtom && !sampleWall;
const albumReady = restoringAlbum ? restoreAlbum() : Promise.resolve();
async function restoreAlbum() {
  let timeout;
  try {
    const [imported, excluded] = await Promise.race([
      Promise.all([readImportedPhotos(), removedFromAlbum()]),
      new Promise((_, reject) => {
        timeout = setTimeout(() => reject(new Error("Album storage timed out")), 5000);
      }),
    ]);
    photos.unshift(...imported);
    excludedPhotos = excluded;
  } catch { libraryError = true; }
  finally { clearTimeout(timeout); restoringAlbum = false; }
  if (!embedded && room) restoreMountedWall();
}

if (playground) {
  if (photoAtom) {
    $("#room-utilities").hidden = true;
    $("#room-canvas").hidden = true;
  }
  // Standalone controls have no preceding photo flight to wait for.
  // Render as soon as the module is ready, even if other room assets are loading.
  function startPreview() {
    const animate = params.has('replay');
    if (playground === 'frame-wheel') {
      try {
        frameWheel ??= createFrameWheel(styles, makeFrame, () => {
          sound('frameTick');
          haptic('tick');
        });
        if (!scene.querySelector('.wheel-wrap')) scene.insertAdjacentHTML('beforeend', frameWheelMarkup());
        frameWheel.open(scene.querySelector('.frame-wheel'), 'mulberry-gloss', {animate});
      } catch {
        $('#scene-error').textContent = 'Enable WebGL and reload to view the frame styles.';
        $('#scene-error').hidden = false;
      }
      return;
    }
    if (playground === 'print') {
      $('#library-layer').hidden = false;
      for (const button of $('.print-tools').children) button.hidden = button.id !== 'flip-print';
      showPrint(samples[0], {opening: true, animate});
      return;
    }
    if (!room) return;
    if (playground === 'crop' && !mode) {
      showAlbum();
      $('#drawer .photo-choice')?.click();
    } else if (playground === 'wall-edit' && !mode) {
      wall = [{photoId: samples[0].id, crop: {...fullCrop}, style: 'mulberry-gloss', pos: {x: .5, y: .45}, size: .8}];
      renderWall();
      openFrame(0);
    }
  }
  if (photoAtom) startPreview();
  else window.addEventListener('photo-wall-preview-start', startPreview);
}

function restoreMountedWall() {
  wall = loadWall();
  renderWall();
  if (protectSavedWall) showToast("Couldn’t load your album. Reopen Photo Wall.");
}

if(embedded){
  document.documentElement.classList.add('hosted');
  window.addEventListener('message',async function open(event){
    if(event.origin!==location.origin||event.source!==parent||event.data?.source!=='photo-wall-host'||event.data.type!=='open')return;
    window.removeEventListener('message',open);
    await albumReady;
    // Saved in-game captures use a content id, so reopening never duplicates a print.
    for(const item of [...event.data.photos].reverse()){
      if(!item.src?.startsWith('data:image/'))continue;
      try{
        const bytes=await (await fetch(item.src)).blob();
        const hash=await crypto.subtle.digest('SHA-256',await bytes.arrayBuffer());
        const id=(params.has('slot')?'party-':'local-game-')+Array.from(new Uint8Array(hash),byte=>byte.toString(16).padStart(2,'0')).join('');
        gameSources.set(id,item.src);
        if(albumOnly&&item.source!=='派对中主动保存')continue;
        if(excludedPhotos.has(id)||photoById(id))continue;
        photos.unshift(await importPhoto(new File([bytes],item.party||'Zoooo',{type:bytes.type}),Date.parse(item.time)||Date.now(),id,item.party,{original:item.source==='派对中主动保存'&&item.format==='original'}));
      }catch{showToast('Couldn’t load a saved photo.')}
    }
    if(event.data.mode==='wall'){
      restoreMountedWall();
      if(params.get('slot')==='0'&&!libraryError&&!localStorage.getItem(storageKey)&&event.data.displayed){
        const previous=[...gameSources].find(([id,src])=>src===event.data.displayed&&photoById(id));
        if(previous){wall=[{photoId:previous[0],style:'wood',crop:{...fullCrop},pos:{x:.5,y:.5},size:1}];saveWall();renderWall();}
      }
      const index = event.data.frameIndex;
      if (Number.isInteger(index) && wall[index]) openFrame(index);
      else showAlbum();
    }else switchMode('library');
  });
  parent.postMessage({source:'photo-wall',type:'ready'},location.origin);
}
