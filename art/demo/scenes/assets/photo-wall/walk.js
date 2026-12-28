import * as T from './vendor/three.module.min.js';
import { floorBounds } from './attic.js?v=66bc8bc0b8';

const keyDirection = {
  KeyW: [0,1], ArrowUp: [0,1], KeyS: [0,-1], ArrowDown: [0,-1],
  KeyA: [-1,0], ArrowLeft: [-1,0], KeyD: [1,0], ArrowRight: [1,0],
};

// Walkable floor is shared by the keyboard and the touch stick.
export function createWalkControls(camera, room, canvas, stick, requestDraw, tap) {
  const radius = .18;
  const furniture = ['床架与寝具','左床头台','电脑书桌和书架','后墙家具','三层斗柜',
    '豆袋椅','豆袋椅背','挂衣杆','空调机身','后段墙上搁板','书堆'];
  const obstacles = furniture.map(name => new T.Box3().setFromObject(room.getObjectByName(name)));
  const pressed = new Set();
  const angles = new T.Euler(0,0,0,'YXZ');
  let enabled = true, look = null, pendingTap = null, stickTouch = null, lastStep = null;
  let strafe = 0, forward = 0;

  function canStand(x,z) {
    return x >= floorBounds.minX + radius && x <= floorBounds.maxX - radius &&
      z >= floorBounds.minZ + radius && z <= floorBounds.maxZ - radius &&
      obstacles.every(box => {
        const dx = x - T.MathUtils.clamp(x,box.min.x,box.max.x);
        const dz = z - T.MathUtils.clamp(z,box.min.z,box.max.z);
        return dx*dx + dz*dz >= radius*radius;
      });
  }

  function step(time) {
    let x = strafe, z = forward;
    for (const key of pressed) {
      x += keyDirection[key][0];
      z += keyDirection[key][1];
    }
    if (!enabled || (!x && !z)) { lastStep = null; return; }
    const dt = lastStep === null ? 0 : Math.min(.06, (time-lastStep)/1000);
    lastStep = time;
    const distance = 1.45 * dt / Math.max(1,Math.hypot(x,z));
    const yaw = angles.setFromQuaternion(camera.quaternion).y;
    const dx = (Math.cos(yaw)*x - Math.sin(yaw)*z)*distance;
    const dz = (-Math.sin(yaw)*x - Math.cos(yaw)*z)*distance;
    const pos = camera.position;
    if (canStand(pos.x+dx,pos.z)) pos.x += dx;
    if (canStand(pos.x,pos.z+dz)) pos.z += dz;
    requestDraw();
  }

  function release(element,id) {
    if (id != null && element.hasPointerCapture(id)) element.releasePointerCapture(id);
  }
  function endStick() {
    const id = stickTouch?.id;
    stickTouch = null;
    stick.classList.remove("held");
    strafe = forward = 0;
    stick.style.setProperty('--dx','0px');
    stick.style.setProperty('--dy','0px');
    release(canvas,id);
  }
  function stop() {
    pressed.clear();
    lastStep = null;
    const id = look?.id;
    look = null;
    pendingTap = null;
    release(canvas,id);
    endStick();
  }

  function updateStick(event) {
    const dx = event.clientX - stickTouch.x, dy = event.clientY - stickTouch.y;
    if (!stickTouch.moved) {
      if (Math.hypot(dx,dy) < 6) return;
      stickTouch.moved = true;
      const bounds = canvas.getBoundingClientRect();
      stick.style.left = (stickTouch.x - bounds.left) + 'px';
      stick.style.top = (stickTouch.y - bounds.top) + 'px';
      stick.classList.add("held");
    }
    const travel = stick.offsetWidth * .31;
    if (!travel) return;
    const x = dx / travel, y = dy / travel;
    const length = Math.max(1,Math.hypot(x,y));
    strafe = x / length;
    forward = -y / length;
    stick.style.setProperty('--dx', (strafe * travel) + 'px');
    stick.style.setProperty('--dy', (-forward * travel) + 'px');
    if (Math.hypot(strafe,forward) < .09) strafe = forward = 0;
    requestDraw();
  }
  canvas.addEventListener('pointerdown', event => {
    if (!enabled || event.button !== 0) return;
    const bounds = canvas.getBoundingClientRect();
    if (event.pointerType === 'touch' && event.clientX < bounds.left + bounds.width / 2) {
      if (stickTouch) return;
      stickTouch = {id:event.pointerId, x:event.clientX, y:event.clientY, moved:false};
    } else {
      if (look) return;
      look = {id:event.pointerId, x:event.clientX, y:event.clientY, turned:false};
    }
    pendingTap = null;
    canvas.setPointerCapture(event.pointerId);
  });
  function turn(event) {
    if (event.pointerId !== look?.id) return;
    const dx = event.clientX-look.x, dy = event.clientY-look.y;
    if (!look.turned && Math.hypot(dx,dy) < 5) return;
    look.turned = true;
    look.x = event.clientX;
    look.y = event.clientY;
    angles.setFromQuaternion(camera.quaternion);
    const sensitivity = 1.65 / Math.max(290, Math.min(canvas.clientHeight,600));
    angles.y -= dx * sensitivity;
    angles.x = T.MathUtils.clamp(angles.x - dy * sensitivity,-1.30,1.30);
    angles.z = 0;
    camera.quaternion.setFromEuler(angles);
    camera.updateMatrixWorld();
    requestDraw();
  }
  canvas.addEventListener('pointermove', event => {
    if (event.pointerId === stickTouch?.id) updateStick(event);
    else turn(event);
  });
  canvas.addEventListener('pointerup', event => {
    if (event.pointerId === stickTouch?.id) {
      const tapped = !stickTouch.moved && Math.hypot(event.clientX-stickTouch.x, event.clientY-stickTouch.y) < 6;
      pendingTap = tapped ? {x:event.clientX, y:event.clientY} : null;
      endStick();
      return;
    }
    if (event.pointerId !== look?.id) return;
    turn(event);
    pendingTap = look.turned ? null : {x:event.clientX, y:event.clientY};
    look = null;
    release(canvas,event.pointerId);
  });
  // Finish the native tap before putting album buttons under the finger.
  canvas.addEventListener('click', () => {
    const point = pendingTap;
    pendingTap = null;
    if (enabled && point) tap(point.x,point.y);
  });
  for (const type of ['pointercancel','lostpointercapture'])
    canvas.addEventListener(type,event => {
      if (stickTouch?.id === event.pointerId) endStick();
      if (look?.id === event.pointerId) look = null;
    });

  window.addEventListener('keydown', event => {
    if (!enabled || !(event.code in keyDirection) || event.altKey || event.ctrlKey || event.metaKey ||
        event.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    event.preventDefault();
    pressed.add(event.code);
    requestDraw();
  });
  window.addEventListener('keyup',event => pressed.delete(event.code));
  window.addEventListener('blur',stop);
  document.addEventListener('visibilitychange',() => { if (document.hidden) stop(); });
  return {step, setEnabled(value) { stop(); enabled = value; }};
}
