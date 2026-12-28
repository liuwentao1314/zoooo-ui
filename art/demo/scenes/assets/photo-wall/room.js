import * as T from './vendor/three.module.min.js';
import { createShortcutGlass } from './shortcut-glass.js?v=b6c358d64d';
import { createWalkControls } from './walk.js?v=9246d7a828';
import { buildAttic, wall } from './attic.js?v=66bc8bc0b8';

export const wallWidth = wall.right - wall.left;
export const wallHeight = wall.top - wall.bottom;

export function onWall(x, y, depth = 0) {
  return new T.Vector3(wall.x - depth, wall.top - y * wallHeight, wall.left + x * wallWidth);
}

// Each book cover and page block is convex. Its projected hull follows the bevel
// as well as the rotation, and can mask the SVG without redrawing the room per dash.
function bookOutline(points) {
  if (points.length < 3) return "";
  points.sort((a,b) => a.x - b.x || a.y - b.y);
  function edge(sequence) {
    const hull = [];
    for (const p of sequence) {
      while (hull.length >= 2) {
        const a = hull[hull.length-2], b = hull[hull.length-1];
        if ((b.x-a.x)*(p.y-a.y) > (b.y-a.y)*(p.x-a.x)) break;
        hull.pop();
      }
      hull.push(p);
    }
    hull.pop();
    return hull;
  }
  const contour = edge(points).concat(edge(points.reverse()));
  return "M" + contour.map(p => p.x.toFixed(2) + " " + p.y.toFixed(2)).join("L") + "Z";
}

export function createRoomScene(canvas, onDraw, drawerInset, stick, onWallTap) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = false;

  const renderShortcutGlass = createShortcutGlass(renderer, requestDraw);
  const scene = new T.Scene();
  scene.background = new T.Color(0xdddcd5);
  const room = buildAttic();
  scene.add(room);
  const shelfBookParts = [];
  room.updateMatrixWorld(true);
  room.traverse(object => {
    if (['斜屋顶','坡顶饰条','屋脊横梁','斜顶边线'].includes(object.name)) object.castShadow = false;
    if (object.parent?.name === '书架上的游戏盒' && object.isMesh) {
      const vertices = object.geometry.attributes.position;
      const unique = new Map();
      for (let i = 0; i < vertices.count; i++) {
        const p = new T.Vector3().fromBufferAttribute(vertices, i);
        unique.set(p.toArray().join(","), p.applyMatrix4(object.matrixWorld));
      }
      shelfBookParts.push([...unique.values()]);
    }
  });

  const hemisphere = new T.HemisphereLight(0xfff9ed, 0xa29da2, 1.36);
  scene.add(hemisphere);
  const key = new T.DirectionalLight(0xffe5c5, 2.48);
  key.position.set(-2.0, 4.7, 2.65);
  key.target.position.set(.85, .8, -.90);
  key.castShadow = true;
  const mapSize = matchMedia('(pointer: coarse)').matches ? 1536 : 3072;
  key.shadow.mapSize.set(mapSize,mapSize);
  key.shadow.camera.left = key.shadow.camera.bottom = -4.85;
  key.shadow.camera.right = key.shadow.camera.top = 4.85;
  key.shadow.camera.near = .15;
  key.shadow.camera.far = 13;
  key.shadow.normalBias = .028;
  key.shadow.intensity = .60;
  key.shadow.radius = 2.5;
  scene.add(key, key.target);
  const windowGlow = new T.PointLight(0xfff4df, 15.5, 5.7, 2);
  windowGlow.position.set(-.99, 2.34, -2.24);
  const sideFill = new T.DirectionalLight(0xe4eaf1, .46);
  sideFill.position.set(2.3,1.4,4.8);
  scene.add(windowGlow, sideFill);

  // Project soft daylight from the attic window across the plaster and mouldings.
  const pane = document.createElement("canvas");
  pane.width = pane.height = 128;
  const paint = pane.getContext("2d");
  paint.fillStyle = "#000";
  paint.fillRect(0,0,128,128);
  paint.shadowColor = "#fff";
  paint.shadowBlur = 7;
  paint.fillStyle = "#fff";
  paint.fillRect(24,33,80,40);
  paint.fillRect(24,83,80,12);
  const sunlight = new T.SpotLight(0xffd6a3, 38, 9, .29, .26);
  sunlight.map = new T.CanvasTexture(pane);
  sunlight.position.set(-1.02, 2.52, -2.48);
  sunlight.target.position.set(wall.x, 1.52, -.98);
  scene.add(sunlight, sunlight.target);

  const camera = new T.PerspectiveCamera(46, 1, .065, 30);
  function pose(position, lookAt) {
    const rotation = new T.Matrix4().lookAt(position,lookAt,camera.up);
    return {position, orientation: new T.Quaternion().setFromRotationMatrix(rotation)};
  }
  const home = pose(new T.Vector3(.06,1.57,2.17), new T.Vector3(1.18,1.42,-1.17));
  const detail = pose(onWall(.5,.5,2.9), onWall(.5,.5));
  camera.position.copy(home.position);
  camera.quaternion.copy(home.orientation);
  let overview = home;
  let isFocused = false, transition = null, raf = 0, focusAmount = 0;
  let focusBounds = null;
  const clock = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ray = new T.Raycaster();
  const wallPlane = new T.Plane(new T.Vector3(1,0,0), -wall.x);
  const walk = createWalkControls(camera,room,canvas,stick,requestDraw,(x,y) => {
    const p = wallPoint(x,y);
    if (p && p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1) onWallTap(x,y);
  });

  function project(point) {
    const view = point.clone().applyMatrix4(camera.matrixWorldInverse);
    const p = point.clone().project(camera);
    return {
      x: (p.x * .5 + .5) * canvas.clientWidth,
      y: (.5 - p.y * .5) * canvas.clientHeight,
      visible: view.z < 0 && Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1,
    };
  }

  const lastBookView = new T.Matrix4();
  const bookView = new T.Matrix4();
  let lastBookWidth, lastBookHeight;
  function updateBookMask(maskPath) {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    bookView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    if (width === lastBookWidth && height === lastBookHeight && bookView.equals(lastBookView)) return;
    lastBookView.copy(bookView);
    lastBookWidth = width; lastBookHeight = height;
    const outlines = shelfBookParts.map(vertices => {
      const projected = [];
      for (const point of vertices) {
        const p = point.clone().applyMatrix4(bookView);
        if (p.z >= -1 && p.z <= 1) projected.push({x:(p.x+1)*width/2, y:(1-p.y)*height/2});
      }
      return bookOutline(projected);
    });
    maskPath.setAttribute("d", outlines.join(""));
  }

  function syncRay(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const ndc = new T.Vector2(2*(clientX-rect.left)/rect.width - 1, 1 - 2*(clientY-rect.top)/rect.height);
    ray.setFromCamera(ndc, camera);
  }

  function wallPoint(clientX, clientY, depth = 0) {
    wallPlane.constant = depth - wall.x;
    syncRay(clientX, clientY);
    const point = ray.ray.intersectPlane(wallPlane, new T.Vector3());
    if (!point) return null;
    return { x: (point.z-wall.left)/wallWidth, y: (wall.top-point.y)/wallHeight };
  }

  const frameDistance = 1.15;
  function frameExtent(bounds) {
    return Math.max(.065, bounds.height * 2.1, bounds.width / (.58 * camera.aspect));
  }

  function chooseFov() {
    const overviewFov = 66 + Math.max(0, 1.53 - camera.aspect) * 7;
    if (focusBounds?.singleFrame) {
      return T.MathUtils.radToDeg(2 * Math.atan(frameExtent(focusBounds) / (2 * frameDistance)));
    }
    if (focusBounds) {
      const extent = Math.max(.55, 1.14 / camera.aspect,
        focusBounds.height * 1.64, focusBounds.width * 1.30 / camera.aspect);
      return T.MathUtils.radToDeg(2 * Math.atan(extent / (2 * 2.9)));
    }
    const availableAspect = (canvas.clientWidth - drawerInset()) / canvas.clientHeight;
    const extent = Math.max(wallHeight * 1.52, wallWidth * 1.15 / Math.max(.1, availableAspect));
    const wallFov = T.MathUtils.radToDeg(2 * Math.atan(extent / (2 * 2.9)));
    return isFocused ? wallFov : overviewFov;
  }

  // Keep the WebGL surface stable. Shift its optical centre into the visible wall area.
  function updateLens() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    camera.setViewOffset(width, height, focusAmount * drawerInset() / 2, 0, width, height);
  }

  const lifting = new Map();
  function liftFrame(root, raised, fromAir = false) {
    if (!root) return;
    if (clock.matches) {
      lifting.delete(root);
      root.position.x = wall.x;
      requestDraw();
      return;
    }
    if (fromAir) root.position.x = wall.x - .055;
    lifting.set(root, { start: performance.now(), from: root.position.x,
      to: wall.x - (raised ? .045 : 0), raised });
    requestDraw();
  }
  const touchMotion = new Map();
  function frameTouch(root, phase) {
    if (!root) return;
    const target = phase === "press" ? .935 : 1;
    touchMotion.set(root, {
      phase, target, from: root.scale.x, start: performance.now(),
      duration: phase === "select" ? 390 : 95,
    });
    requestDraw();
  }

  // Swing the actual frame about a point near its top, then return to the saved pose.
  let landing = null;
  function finishLanding() {
    if (!landing) return;
    const {root, position, rotation} = landing;
    root.position.copy(position);
    root.rotation.copy(rotation);
    landing = null;
    renderer.shadowMap.needsUpdate = true;
    requestDraw();
  }
  function landFrame(root, height, direction) {
    finishLanding();
    if (clock.matches) return;
    landing = {root, height, direction, start: performance.now(),
      position: root.position.clone(), rotation: root.rotation.clone()};
    requestDraw();
  }
  function updateLanding(time) {
    if (!landing) return;
    const {root, height, direction, start, position, rotation} = landing;
    const t = Math.max(0, (time-start)/610);
    if (t >= 1 || clock.matches || !root.parent) { finishLanding(); return; }
    const envelope = Math.exp(-3.6*t) * (1-t*t);
    const angle = direction * .245 * Math.sin(10*t) * envelope;
    const pivot = height * .46;
    root.rotation.z = rotation.z + angle;
    root.position.z = position.z + pivot*Math.sin(angle);
    root.position.y = position.y + pivot*(1-Math.cos(angle));
    root.position.x = position.x - .063*Math.sin(Math.PI*t)*envelope;
    renderer.shadowMap.needsUpdate = true;
    requestDraw();
  }
  for (const type of ["pointerdown", "keydown", "resize"]) window.addEventListener(type, finishLanding, true);

  function animateFrames(time) {
    for (const [root, motion] of touchMotion) {
      if (!root.parent) { touchMotion.delete(root); continue; }
      const t = clock.matches ? 1 : T.MathUtils.clamp((time - motion.start) / motion.duration, 0, 1);
      const delta = motion.from - motion.target;
      // A quick tap still gets a small outward impulse; a held press starts from its compressed pose.
      const offset = motion.phase === "select"
        ? Math.exp(-4*t) * (delta*Math.cos(9*t) + .077*Math.sin(9*t)) * (1-t*t)
        : delta * (1-t)**3;
      root.scale.setScalar(motion.target + offset);
      renderer.shadowMap.needsUpdate = true;
      if (t === 1) touchMotion.delete(root);
      else requestDraw();
    }
    for (const [root, motion] of lifting) {
      if (!root.parent) { lifting.delete(root); continue; }
      const t = clock.matches ? 1 : T.MathUtils.clamp((time-motion.start)/(motion.raised ? 110 : 240),0,1);
      // The frame lifts under the finger, then lightly rocks back against the wall.
      const rest = (1-t)**3 * (motion.raised ? 1 : Math.abs(Math.cos(5*t)));
      root.position.x = motion.to + (motion.from-motion.to)*rest;
      renderer.shadowMap.needsUpdate = true;
      if (t === 1) lifting.delete(root);
      else requestDraw();
    }
  }

  let frameReaders = [];
  function draw(time) {
    raf = 0;
    if (transition) {
      transition.start ??= time;
      const t = clock.matches ? 1 : T.MathUtils.clamp((time - transition.start) / transition.duration, 0, 1);
      const progress = t * t * (3 - 2 * t);
      transition.progress = progress;
      camera.position.lerpVectors(transition.from, transition.to.position, progress);
      // A shallow vertical arc gives the approach and retreat a continuous path.
      camera.position.y += 4 * progress * (1-progress) * transition.arc;
      camera.quaternion.slerpQuaternions(transition.orientation, transition.to.orientation, progress);
      const destination = Number(isFocused && !focusBounds);
      focusAmount = T.MathUtils.lerp(transition.amount, destination, progress);
      camera.fov = T.MathUtils.lerp(transition.fov, chooseFov(), progress);
      updateLens();
      if (t === 1) {
        transition = null;
        syncWalking();
      } else {
        requestDraw();
      }
    }
    if (!transition && !isFocused) walk.step(time);
    animateFrames(time);
    updateLanding(time);
    renderer.info.reset();
    renderer.render(scene,camera);
    renderShortcutGlass();
    if (frameReaders.length) {
      const readers = frameReaders;
      frameReaders = [];
      for (const read of readers) read(canvas);
    }
    onDraw(project);
  }

  function requestDraw() {
    if (!raf) raf = requestAnimationFrame(draw);
  }

  function resize() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setDrawingBufferSize(width, height, Math.min(window.devicePixelRatio || 1, 1.75));
    camera.aspect = width / height;
    if (!transition) camera.fov = chooseFov();
    updateLens();
    requestDraw();
  }

  function navigate(pose, duration, startTime) {
    walk.setEnabled(false);
    if (clock.matches) {
      focusAmount = Number(isFocused && !focusBounds);
      camera.position.copy(pose.position);
      camera.quaternion.copy(pose.orientation);
      camera.updateMatrixWorld();
      camera.fov = chooseFov();
      updateLens();
      transition = null;
      syncWalking();
    } else {
      transition = {
        start: startTime, duration, progress: 0, amount: focusAmount, from: camera.position.clone(),
        orientation: camera.quaternion.clone(), to: pose, fov: camera.fov,
        arc: Math.min(.08, camera.position.distanceTo(pose.position)*.025),
      };
    }
    requestDraw();
  }

  function focus(active, bounds = null, duration = 640, startTime = document.timeline.currentTime) {
    if (isFocused === active && !bounds && !focusBounds) return;
    if (active && !isFocused) overview = transition?.to ?? {
      position: camera.position.clone(), orientation: camera.quaternion.clone(),
    };
    isFocused = active;
    focusBounds = bounds;
    let destination = active ? detail : overview;
    if (bounds) {
      const y = bounds.y + (bounds.singleFrame ? frameExtent(bounds) * .085 / wallHeight : 0);
      destination = pose(onWall(bounds.x, y, bounds.singleFrame ? frameDistance : 2.9), onWall(bounds.x, y));
    }
    navigate(destination, duration, startTime);
  }

  let walkingPaused = false;
  function syncWalking() {
    walk.setEnabled(!walkingPaused && !isFocused && !transition);
  }

  canvas.addEventListener("webglcontextrestored", () => {
    renderer.shadowMap.needsUpdate = true;
    resize();
  });
  new ResizeObserver(resize).observe(canvas);
  renderer.shadowMap.needsUpdate = true;
  resize();
  const walls = new T.Group();
  walls.name = '照片墙资产';
  scene.add(walls);
  return {
    readNextFrame(callback) { frameReaders.push(callback); requestDraw(); },
    get focusProgress() { return transition?.progress ?? 1; },
    get isTransitioning() { return Boolean(transition); },
    walls, focus, project, wallPoint, updateBookMask, requestDraw, liftFrame, frameTouch, landFrame, finishLanding,
    pauseWalking(paused) {
      if (walkingPaused === paused) return;
      walkingPaused = paused;
      syncWalking();
    },
    recalculateShadows: () => { renderer.shadowMap.needsUpdate = true; requestDraw(); },
    pick: (clientX,clientY) => {
      syncRay(clientX,clientY);
      walls.updateMatrixWorld(true);
      return ray.intersectObjects(walls.children,true).find(hit => Number.isInteger(hit.object.userData.frameIndex))?.object.userData.frameIndex;
    },
    renderStats: () => ({ ...renderer.info.render }),
  };
}
