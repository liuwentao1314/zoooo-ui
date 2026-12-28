// Figma GLASS on the room-facing layers. Distances are in artboard points.
// Zero-refraction icon relief and the original drop shadows live in the SVGs.
import * as T from "./vendor/three.module.min.js";

const capsule = { depth:20, radius:0, refraction:1, dispersion:1, splay:1, lightAngle:-45, lightIntensity:.4 };
const avatar = { depth:15.483871, radius:3.096774, refraction:.8, dispersion:.5, splay:0, lightAngle:-45, lightIntensity:.8 };
const gear = { depth:.874908, radius:0, refraction:1, dispersion:.5, splay:0, lightAngle:-45, lightIntensity:.4 };

export function createShortcutGlass(renderer, requestDraw) {
  const canvas = renderer.domElement;
  const hud = document.getElementById("room-utilities");
  const layers = [
    [".home-chip",54,capsule], [".room-avatar",48,avatar], ["#room-gear",32,gear]
  ].map(([selector,width,optics]) => ({node:document.querySelector(selector),width,optics,origin:new T.Vector2(),size:new T.Vector2(),half:new T.Vector2(),center:new T.Vector2()}));

  const u = {
    backdrop:{value:null}, gearMask:{value:new T.TextureLoader().load("assets/room-ui/settings.svg",requestDraw)},
    origin:{value:null}, patchSize:{value:null}, bufferSize:{value:new T.Vector2()}, halfSize:{value:null}, center:{value:null},
    corner:{value:0}, scale:{value:1}, isGear:{value:false}, depth:{value:0}, radius:{value:0}, refraction:{value:0}, dispersion:{value:0},
    splay:{value:0}, lightAngle:{value:0}, lightIntensity:{value:0},
  };
  const material = new T.ShaderMaterial({
    uniforms:u, depthWrite:false, depthTest:false, toneMapped:false,
    vertexShader:`
      uniform vec2 origin, patchSize, bufferSize;
      varying vec2 p;
      void main() {
        p = uv * patchSize;
        gl_Position = vec4(2. * (origin+p)/bufferSize-1.,0.,1.);
      }`,
    fragmentShader:`
      uniform sampler2D backdrop, gearMask;
      uniform vec2 halfSize, center, patchSize, bufferSize;
      uniform float corner, scale, depth, radius, refraction, dispersion, splay, lightAngle, lightIntensity;
      uniform bool isGear;
      varying vec2 p;
      float maskAt(vec2 v) {
        return texture2D(gearMask, .5 + v/(2.*halfSize)).a;
      }
      vec3 sampleGlass(vec2 pos, vec2 bend) {
        vec2 d = bend * scale / patchSize;
        vec2 uv = pos / patchSize;
        float split = .065 * dispersion;
        return vec3(texture2D(backdrop,uv-d*(1.+split)).r, texture2D(backdrop,uv-d).g,
                    texture2D(backdrop,uv-d*(1.-split)).b);
      }
      void main() {
        vec2 v = (p-center)/scale;
        vec2 q = abs(v) - halfSize + corner;
        vec2 edge = max(q,0.);
        float inset = corner - length(edge) - min(max(q.x,q.y),0.);
        vec2 normal = length(edge) > .001 ? sign(v)*normalize(edge) :
          (q.x > q.y ? vec2(sign(v.x),0.) : vec2(0.,sign(v.y)));
        float coverage = clamp(inset*scale + .5,0.,1.);
        if (isGear) {
          coverage = maskAt(v);
          vec2 dx = vec2(depth,0.);
          vec2 slope = vec2(maskAt(v-dx)-maskAt(v+dx),maskAt(v-dx.yx)-maskAt(v+dx.yx));
          float grade = length(slope);
          normal = slope/max(grade,.001);
          inset = depth * (1.-min(grade,1.));
        }
        if (coverage <= 0.) discard;
        float bevel = 1.-smoothstep(0.,depth,inset);
        vec2 bend = normal * refraction * depth * bevel * (.5 + .5*splay);
        vec3 face = sampleGlass(p,bend);
        if (radius > 0.) {
          // Symmetric separable Gaussian approximation for the frosted layers.
          vec2 tap = vec2(radius * scale,0.);
          face = .25*face + .125*(sampleGlass(p+tap,bend)+sampleGlass(p-tap,bend)
               +sampleGlass(p+tap.yx,bend)+sampleGlass(p-tap.yx,bend))
               +.0625*(sampleGlass(p+tap+tap.yx,bend)+sampleGlass(p-tap-tap.yx,bend)
               +sampleGlass(p+tap-tap.yx,bend)+sampleGlass(p-tap+tap.yx,bend));
        }
        float angle = radians(lightAngle);
        vec2 light = vec2(sin(angle), cos(angle));
        float facing = dot(normal, light);
        if (!isGear) {
          float aa = max(fwidth(inset),.05);
          float rim = 1.-smoothstep(1.-.5*aa,1.+.5*aa,inset);
          float arc = smoothstep(.32,.95,abs(facing));
          face -= vec3(dot(v/halfSize,light) * lightIntensity * .05);
          face = mix(face,vec3(1.),lightIntensity * rim * arc * (facing > 0. ? 1. : .72));
        }
        vec3 room = texture2D(backdrop,p/patchSize).rgb;
        gl_FragColor = vec4(mix(room,face,coverage),1.);
      }`,
  });
  const scene = new T.Scene(), camera = new T.Camera();
  const quad = new T.Mesh(new T.PlaneGeometry(2,2),material);
  quad.frustumCulled = false;
  scene.add(quad);
  let dirty = true;
  function measure() {
    const b = canvas.getBoundingClientRect();
    if (!b.width || !b.height) return false;
    const ratio = canvas.width / b.width;
    u.bufferSize.value.set(canvas.width,canvas.height);
    for (const layer of layers) {
      layer.visible = !hud.hidden;
      if (!layer.visible) continue;
      const r = layer.node.getBoundingClientRect();
      if (!r.width) return false;
      layer.scale = ratio*r.width/layer.width;
      const pad = Math.ceil((layer.optics.depth+2*layer.optics.radius+1)*layer.scale);
      const x = Math.max(0,Math.floor((r.left-b.left)*ratio)-pad);
      const y = Math.max(0,Math.floor((b.bottom-r.bottom)*ratio)-pad);
      const w = Math.min(canvas.width,Math.ceil((r.right-b.left)*ratio)+pad)-x;
      const h = Math.min(canvas.height,Math.ceil((b.bottom-r.top)*ratio)+pad)-y;
      if (w < 1 || h < 1) return false;
      if (!layer.patch || w !== layer.size.x || h !== layer.size.y) {
        layer.patch?.dispose();
        layer.patch = new T.FramebufferTexture(w,h);
        layer.patch.minFilter = layer.patch.magFilter = T.LinearFilter;
      }
      layer.origin.set(x,y);
      layer.size.set(w,h);
      layer.half.set(r.width*ratio/(2*layer.scale),r.height*ratio/(2*layer.scale));
      layer.center.set((r.left-b.left+r.width/2)*ratio-x,(b.bottom-r.bottom+r.height/2)*ratio-y);
    }
    dirty = false;
    return true;
  }
  function invalidate() { dirty = true; requestDraw(); }
  const resize = new ResizeObserver(invalidate);
  resize.observe(canvas);
  for (const layer of layers) resize.observe(layer.node);
  new MutationObserver(invalidate).observe(hud,{attributes:true,attributeFilter:["hidden"]});
  return () => {
    if (dirty && !measure()) return;
    renderer.autoClear = false;
    for (const layer of layers) {
      if (!layer.visible) continue;
      renderer.copyFramebufferToTexture(layer.patch,layer.origin);
      u.backdrop.value = layer.patch;
      u.origin.value = layer.origin;
      u.patchSize.value = layer.size;
      u.halfSize.value = layer.half;
      u.center.value = layer.center;
      u.scale.value = layer.scale;
      u.corner.value = layer.half.y;
      u.isGear.value = layer.optics === gear;
      for (const key of Object.keys(layer.optics)) u[key].value = layer.optics[key];
      renderer.render(scene,camera);
    }
    renderer.autoClear = true;
  };
}
