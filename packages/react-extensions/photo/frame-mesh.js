// Adapted from Playground · assets/photo-wall/frame-mesh.js
import * as T from 'three';
import { goldSurface, trimGeometry, heirloomRail, heirloomProfile } from './heirloom.js';
import { giftProfiles, giftMoulding, giftFinish, giftMat, stripePeriod } from './gift-frames.js';

const profiles = {
  ...giftProfiles,
  heirloom: { rail: heirloomRail, depth: heirloomRail * .53 },
  wood:  { rail: .016, depth: .024, bevel: .0022, grain: 'frame-honey-wood.jpg',  color: 0xa87b54, roughness: .55 },
  cream: { rail: .012, depth: .032, bevel: .0018, grain: 'frame-oat-paper.jpg',   color: 0xded1b5, roughness: .79, mat: .025 },
  olive: { rail: .013, depth: .021, bevel: .0019, grain: 'frame-olive-wood.jpg', color: 0x7b856b, roughness: .68 },
  clay:  { rail: .019, depth: .025, bevel: .0035, grain: 'frame-clay-red.jpg',    color: 0xa36557, roughness: .76 },
};

export const grainTileWidth = .18;

export function frameProfile(style) {
  return profiles[style] || profiles.wood;
}

export function frameInset(style) {
  const spec = frameProfile(style);
  return spec.rail + (spec.mat || 0);
}

// Both exterior dimensions must fit within 120% of the uncropped photo.
export function maxFrameInset(photoWidth, photoHeight) {
  return Math.min(photoWidth, photoHeight) * .10;
}

export function fittedProfileScale(style, photoWidth, photoHeight) {
  return Math.min(1, maxFrameInset(photoWidth, photoHeight) / frameInset(style));
}

function ring(width, height, crossSection, smoothProfile = false) {
  const verts = [], uv = [], elements = [];
  const corners = [[-1,-1],[1,-1],[1,1],[-1,1]];
  crossSection.forEach(([offset, depth]) => {
    corners.forEach(([x,y]) => verts.push([x * (width / 2 + offset), y * (height / 2 + offset), depth]));
  });
  const positions = [];
  for (let side = 0; side < 4; side++) {
    const length = side % 2 === 0 ? width : height;
    for (let level = 0; level < crossSection.length; level++) {
      const next = (level + 1) % crossSection.length;
      const start = positions.length / 3;
      const endCorner = (side + 1) % 4;
      const cornersOfFace = [verts[level*4+side], verts[level*4+endCorner], verts[next*4+endCorner], verts[next*4+side]];
      for (const vertex of cornersOfFace) positions.push(...vertex);
      const [edgeA, zA] = crossSection[level], [edgeB, zB] = crossSection[next];
      const uA = (length / 2 + edgeA) / grainTileWidth, uB = (length / 2 + edgeB) / grainTileWidth;
      const vA = side * .213 + (edgeA + zA * .58) / grainTileWidth;
      const vB = side * .213 + (edgeB + zB * .58) / grainTileWidth;
      uv.push(-uA,vA,uA,vA,uB,vB,-uB,vB);
      elements.push(start,start+1,start+2,start,start+2,start+3);
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(elements);
  geometry.computeVertexNormals();
  if (smoothProfile) {
    // Keep each miter sharp, while letting a highlight roll across the scoop.
    const normals = geometry.getAttribute('normal');
    const levels = crossSection.length;
    for (let side = 0; side < 4; side++) {
      const start = 4 * side * levels;
      const faces = crossSection.map((_, i) => new T.Vector3().fromBufferAttribute(normals,start + 4*i));
      for (let i = 0; i < levels; i++) {
        const next = (i+1) % levels;
        if (faces[i].dot(faces[next]) < .55) continue;
        const n = faces[i].clone().add(faces[next]).normalize();
        for (const corner of [4*i+2, 4*i+3, 4*next, 4*next+1]) {
          normals.setXYZ(start + corner,n.x,n.y,n.z);
        }
      }
    }
  }
  return geometry;
}

export function createFrameFactory(requestDraw,textures) {
  const loader = new T.TextureLoader();
  let disposed = false;
  const finishes = new Map();
  const mats = new Map();
  let heirloomFinish;
  const card = new T.MeshStandardMaterial({ color: 0xeeeadc, roughness: .93, side: T.DoubleSide });

  function finish(style, spec) {
    if (finishes.has(style)) return finishes.get(style);
    if (spec.section) {
      const materials = giftFinish(spec,loader,requestDraw,textures);
      finishes.set(style,materials);
      return materials;
    }
    const surface = new T.MeshStandardMaterial({
      color: spec.color, roughness: spec.roughness, side: T.DoubleSide,
    });
    finishes.set(style, surface);
    const grain = textures?.[spec.grain];
    if (!grain) return surface;
    loader.load(grain, texture => {
      if(disposed){ texture.dispose(); return; }
      texture.colorSpace = T.SRGBColorSpace;
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.anisotropy = 4;
      surface.map = texture;
      surface.color.set(0xffffff);
      surface.needsUpdate = true;
      requestDraw();
    });
    return surface;
  }

  function mount(style, width, height, profileScale) {
    const spec = frameProfile(style);
    const ornament = style === 'heirloom';
    if (ornament) heirloomFinish ??= goldSurface();
    const mat = spec.mat || 0;
    const { rail, depth, bevel } = spec;
    const root = new T.Group();
    root.name = style;
    root.rotation.y = -Math.PI/2;

    function add(geometry, material, z = 0) {
      const item = new T.Mesh(geometry,material);
      item.position.z = z;
      item.castShadow = true;
      item.receiveShadow = true;
      root.add(item);
      return item;
    }

    const moulding = ornament ? heirloomProfile : [
      [rail,0],[rail,depth-bevel],[rail-bevel,depth],
      [bevel,depth],[0,depth-bevel],[0,.006],[rail*.19,0],
    ];
    const matFront = spec.section ? depth*.66 : .013;
    const matProfile = [[mat+.0004,matFront-.004],[mat+.0004,matFront],
      [.0017,matFront],[0,matFront-.0025],[0,matFront-.004]];
    function makeRim(w, h) {
      return spec.section ? giftMoulding(w+2*mat,h+2*mat,spec) : ring(w+2*mat,h+2*mat,moulding,ornament);
    }
    function makeBoard(w, h) {
      const geometry = ring(w,h,matProfile);
      if (spec.stripe) {
        const {position,uv} = geometry.attributes;
        for (let i=0;i<position.count;i++) uv.setXY(i,(position.getX(i)+w/2+mat+rail)/stripePeriod,.5);
      }
      return geometry;
    }
    const unitW = width / profileScale, unitH = height / profileScale;
    add(makeRim(unitW,unitH),
      ornament ? heirloomFinish : finish(style,spec));
    if (ornament) add(trimGeometry(unitW,unitH),heirloomFinish);
    if (spec.section && !mats.has(style)) mats.set(style,giftMat(spec));
    if (mat) add(makeBoard(unitW,unitH),mats.get(style) || card);
    // The selector displays the same moulding and mat with an open centre.
    root.scale.setScalar(profileScale);
    return root;
  }

  mount.dispose = () => {
    disposed = true;
    const resources = new Set([card,heirloomFinish,...finishes.values(),...mats.values()].flat());
    for(const material of resources) if(material?.isMaterial){
      for(const value of Object.values(material))if(value?.isTexture)value.dispose();
      material.dispose();
    }
    finishes.clear(); mats.clear();
  };
  return mount;
}
