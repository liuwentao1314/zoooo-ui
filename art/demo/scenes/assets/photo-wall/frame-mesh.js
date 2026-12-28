import * as T from 'three';
import { goldSurface, trimGeometry, heirloomRail, heirloomProfile } from './heirloom.js?v=85a784f1fc';
import { giftProfiles, giftMoulding, giftFinish, giftMat, stripePeriod } from './gift-frames.js?v=e99b4d8d62';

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

export function createFrameFactory(requestDraw) {
  const loader = new T.TextureLoader();
  const images = new Map();
  const finishes = new Map();
  const mats = new Map();
  let heirloomFinish;
  const backing = new T.MeshStandardMaterial({ color: 0x7e7161, roughness: .95 });
  const card = new T.MeshStandardMaterial({ color: 0xeeeadc, roughness: .93, side: T.DoubleSide });
  const outline = new T.LineDashedMaterial({
    color: 0x5b564e, transparent: true, opacity: .7, dashSize: .012, gapSize: .008,
  });

  function finish(style, spec) {
    if (finishes.has(style)) return finishes.get(style);
    if (spec.section) {
      const materials = giftFinish(spec,loader,requestDraw);
      finishes.set(style,materials);
      return materials;
    }
    const surface = new T.MeshStandardMaterial({
      color: spec.color, roughness: spec.roughness, side: T.DoubleSide,
    });
    finishes.set(style, surface);
    loader.load(new URL(`assets/${spec.grain}`,import.meta.url).href, texture => {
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

  function imageMap(src) {
    if (!images.has(src)) images.set(src, loader.loadAsync(src).then(texture => {
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = 4;
      return texture;
    }));
    return images.get(src);
  }

  function mount(entry, photo, width, height, index, preview, includeCorners, profileScale = entry.size) {
    const spec = frameProfile(entry.style);
    const ornament = entry.style === 'heirloom';
    if (ornament) heirloomFinish ??= goldSurface();
    const mat = spec.mat || 0;
    const { rail, depth, bevel } = spec;
    const root = new T.Group();
    root.name = photo ? `${photo.title} · ${preview ? '预览' : '相框'}` : entry.style;
    root.rotation.y = -Math.PI/2;

    function add(geometry, material, z = 0) {
      const item = new T.Mesh(geometry,material);
      item.position.z = z;
      item.userData.frameIndex = index;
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
    let unitW = width / profileScale, unitH = height / profileScale;
    const rim = add(makeRim(unitW,unitH),
      ornament ? heirloomFinish : finish(entry.style,spec));
    const trim = ornament ? add(trimGeometry(unitW,unitH),heirloomFinish) : null;
    const back = photo && add(new T.BoxGeometry(1,1,.0035), backing);
    if (spec.section && !mats.has(entry.style)) mats.set(entry.style,giftMat(spec));
    const mountBoard = mat ? add(makeBoard(unitW,unitH),mats.get(entry.style) || card) : null;
    // The selector displays the same moulding and mat with an open centre.
    if (!photo) {
      root.scale.setScalar(profileScale);
      return root;
    }
    const photoSurface = new T.MeshBasicMaterial({ color: 0xe4e1d9, toneMapped: false });
    const pictureDepth = ornament ? .126 * rail : (mat ? matFront-.003 : depth-.007);
    const picture = add(new T.PlaneGeometry(1,1),photoSurface);
    picture.castShadow = false;
    const guide = preview ? new T.Line(new T.BufferGeometry(), outline) : null;
    if (guide) root.add(guide);

    function replaceGeometry(mesh, geometry) {
      mesh.geometry.dispose();
      mesh.geometry = geometry;
    }
    root.userData.setDimensions = (w, h) => {
      const scale = profileScale;
      if (unitW !== w/scale || unitH !== h/scale) {
        unitW = w/scale;
        unitH = h/scale;
        replaceGeometry(rim, makeRim(unitW,unitH));
        if (trim) replaceGeometry(trim, trimGeometry(unitW,unitH));
        if (mountBoard) replaceGeometry(mountBoard, makeBoard(unitW,unitH));
      }
      const innerWidth = w + mat * 2 * scale, innerHeight = h + mat * 2 * scale;
      rim.scale.setScalar(scale);
      trim?.scale.setScalar(scale);
      mountBoard?.scale.setScalar(scale);
      back.scale.set(innerWidth+.007*scale, innerHeight+.007*scale, scale);
      back.position.z = .002 * scale;
      picture.position.z = pictureDepth * scale;
      picture.scale.set(w+.0003*scale, h+.0003*scale, 1);
      if (preview || includeCorners) {
        const padding = preview ? .011 : 0;
        const x = innerWidth/2 + rail*scale + padding, y = innerHeight/2 + rail*scale + padding;
        const z = depth * scale + .002;
        const corners = [new T.Vector3(-x,y,z), new T.Vector3(x,y,z),
          new T.Vector3(x,-y,z), new T.Vector3(-x,-y,z)];
        root.userData.corners = corners;
        if (guide) {
          replaceGeometry(guide, new T.BufferGeometry().setFromPoints([...corners, corners[0]]));
          guide.computeLineDistances();
        }
      }
    };
    root.userData.setDimensions(width, height);
    let disposed = false;
    imageMap(photo.src).then(source => {
      if (disposed) return;
      const tex = source.clone();
      const crop = entry.crop;
      tex.offset.set(crop.x, 1-crop.y-crop.h);
      tex.repeat.set(crop.w,crop.h);
      tex.needsUpdate = true;
      photoSurface.map = tex;
      photoSurface.color.set(0xffffff);
      photoSurface.needsUpdate = true;
      requestDraw();
    }).catch(requestDraw);

    root.userData.dispose = () => {
      disposed = true;
      root.traverse(object => object.geometry?.dispose());
      photoSurface.map?.dispose();
      photoSurface.dispose();
    };
    return root;
  }

  mount.dispose = () => {
    for (const pending of images.values()) pending.then(texture=>texture.dispose()).catch(()=>{});
    const resources = new Set([backing,card,outline,heirloomFinish,...finishes.values(),...mats.values()].flat());
    for(const material of resources) if(material?.isMaterial){
      for(const value of Object.values(material))if(value?.isTexture)value.dispose();
      material.dispose();
    }
    images.clear();finishes.clear();mats.clear();
  };
  return mount;
}
