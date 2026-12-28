import * as T from 'three';

// The moulding cross section and relief use the same physical rail width.
export const heirloomRail = .052;
const tau = 2 * Math.PI;

// Outer step, rope bed, concave scoop, bead bed and inner sight edge.
const section = [
  [1,0],[1,.42],[.988,.48],[.96,.53],[.93,.51],[.902,.43],
  [.88,.43],[.85,.47],[.82,.46],[.80,.40],[.63,.38],[.60,.42],
  [.576,.41],[.55,.34],[.49,.275],[.43,.252],[.37,.255],[.31,.28],
  [.255,.33],[.215,.386],[.185,.40],[.155,.37],[.14,.32],
  [.065,.32],[.055,.36],[.029,.365],[0,.30],[0,.12],[.12,0],
];
export const heirloomProfile = section.map(([r,z]) => [r*heirloomRail,z*heirloomRail]);

export function goldSurface() {
  // A repeatable broken leaf finish, with fine pits and larger burnished areas.
  const side = 256;
  let seed = 119;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const noise = new Uint8Array(side * side);
  for (let i=0; i<noise.length; i++) noise[i] = random()*255;
  const at = (x,y) => noise[(x & 255) + ((y & 255) << 8)] / 255;
  const data = new Uint8Array(side*side*4);
  for (let y=0; y<side; y++) for (let x=0; x<side; x++) {
    const mottling = .024*Math.cos(tau*x/64 + 2*Math.sin(tau*y/32)) + .022*Math.sin(tau*(2*x+y)/64);
    const v = .96 + mottling + .17*(at(x,y)-.5) - (at(x+7,y-3)>.97 ? .21 : 0);
    const i = (y*side+x)*4;
    data.set([Math.min(255,234*v),Math.min(255,184*v),117*v,255],i);
  }
  const leaf = new T.DataTexture(data,side,side);
  leaf.colorSpace = T.SRGBColorSpace;
  leaf.wrapS = leaf.wrapT = T.RepeatWrapping;
  leaf.magFilter = T.LinearFilter;
  leaf.minFilter = T.LinearMipmapLinearFilter;
  leaf.generateMipmaps = leaf.needsUpdate = true;

  const env = frameReflections();
  return new T.MeshStandardMaterial({map:leaf, bumpMap:leaf, bumpScale:.00024,
    metalness:.64, roughness:.36, envMap:env, side:T.DoubleSide});
}

let reflectionMap;
export function frameReflections() {
  if (reflectionMap) return reflectionMap;
  // Local reflection card gives the convex moulding a window-shaped highlight
  // even when the host room uses direct lights without a scene environment.
  const w=128,h=64, light=new Uint8Array(w*h*4);
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const u = x/w, v = y/h;
    const window = ((u>.10 && u<.25) || (u>.55 && u<.61)) && v>.38 && v<.84;
    const value = Math.round(window ? 255 : 42 + 90*v + 18*Math.cos(tau*u));
    light.set([value,value,value,255],(y*w+x)*4);
  }
  const env = new T.DataTexture(light,w,h);
  env.mapping = T.EquirectangularReflectionMapping;
  env.magFilter = env.minFilter = T.LinearFilter;
  env.needsUpdate = true;
  reflectionMap = env;
  return env;
}

export function trimGeometry(w,h) {
  const positions=[],uv=[],indices=[];
  const rail=heirloomRail;
  for (let side=0; side<4; side++) {
    const horizontal = side%2===0, span = horizontal ? w : h;
    const direction = side<2 ? 1 : -1;
    function sweep(offset,pitch,profile,stepsPerTurn) {
      const turns=Math.max(1,Math.round((span+2*offset*rail)/(pitch*rail)));
      const steps=turns*stepsPerTurn, sides=8, start=positions.length/3;
      for (let i=0;i<=steps;i++) {
        const t=i/steps, phase=tau*t*turns;
        for (let j=0;j<=sides;j++) {
          const [r,z]=profile(phase,tau*j/sides);
          // Cut both ends on the 45-degree corner bisector.
          const edge=(offset+r)*rail;
          const along=direction*(t-.5)*(span+2*edge);
          const across=(horizontal ? -direction : direction)*((horizontal?h:w)/2+edge);
          positions.push(horizontal?along:across,horizontal?across:along,z*rail);
          uv.push(t*(span+2*edge)/.18,j/sides*.06+side*.19);
          if (i<steps && j<sides) {
            const a=start+i*(sides+1)+j, b=a+sides+1;
            indices.push(a,b,a+1,a+1,b,b+1);
          }
        }
      }
    }
    for (const shift of [0,Math.PI]) {
      sweep(.716,.64,(phase,angle)=>[
        .055*Math.cos(phase+shift)+.047*Math.cos(angle),
        .455+.039*Math.sin(phase+shift)+.043*Math.sin(angle),
      ],12);
    }
    sweep(.101,.105,(phase,angle)=>{
      const radius=.018+.025*(.5-.5*Math.cos(phase));
      return [radius*Math.cos(angle),.334+radius*Math.sin(angle)];
    },6);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
