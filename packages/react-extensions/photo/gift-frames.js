// Adapted from Playground · assets/photo-wall/gift-frames.js
import * as T from 'three';
import { frameReflections } from './heirloom.js';

// Face width and depth in inches from each Framebridge moulding page.
// Aspect is the measured length/width of the seamless face sample.
// The mat follows the 10 × 12 portrait variant of the Custom Gift Frame.
const designs = [
  // Name, face, depth, section, tile aspect, base finish, roughness, metalness.
  ['Mulberry Gloss',15/16,1.5,'lacquer',3.06716,0x571319,.21,.03],
  ['Somerset',.65,.95,'rope',5.50588,0xa17b3d,.36,.63],
  ['Walnut',13/16,1.25,'gallery',3.78182,0x785343,.54,0],
  ['Toulouse with Burgundy Stripes',13/16,1.5,'tortoise',4.55238,0x492514,.24,.03],
  ['Mercer Slim',.75,1.125,'slim',4.23958,0x282726,.53,0],
  ['Giza',1,1.5,'burl',3.91045,0xd7a66a,.32,.02],
  ['Sage Gloss with Sage',15/16,1.5,'lacquer',3.79389,0xa5a68c,.21,.03],
  ['Richmond',.75,1,'classic',4.25773,0xae8347,.33,.57],
  ['Irvine Slim',.75,1.125,'slim',5.60825,0xecebe8,.49,0],
  ['Black Walnut',13/16,1.25,'gallery',4.34211,0x302d2c,.53,0],
  ['Indigo Walnut',13/16,1.25,'gallery',3.77876,0x224159,.51,0],
  ['Zermatt',.83,.57,'lilypad',4.44660,0xb5ab95,.32,.62],
  ['Oslo',.83,.57,'lilypad',4.29091,0x392e2b,.45,.15],
  ['Vienna',.83,.57,'lilypad',4.38318,0xc79e51,.32,.64],
  ['Quebec',.83,.57,'lilypad',4.31818,0xeeeae3,.25,.04],
  ['Frederick',9/16,5/8,'burl',6.15278,0x855137,.38,.01],
  ['Newport',.75,1,'classic',4.33673,0xb4aea1,.35,.56],
];

const inch = .0254;
export const giftProfiles = Object.fromEntries(designs.map(([name,width,height,section,aspect,color,roughness,metalness]) => {
  const id = name.toLowerCase().replaceAll(' ','-');
  const rail = width * inch;
  const matColor = id === 'sage-gloss-with-sage' ? '#aeaf97' : '#f2efea';
  return [id, {id,name,rail,depth:height*inch,section,repeat:aspect*rail,mat:(2.55-width)*inch,
    color,roughness,metalness,matColor,stripe:id === 'toulouse-with-burgundy-stripes',
    carved:section === 'rope' || section === 'lilypad'}];
}));

export const stripePeriod = .0072;
const contours = {
  gallery:[[1,.96],[.965,1],[.06,1],[0,.94]],
  slim:[[1,.95],[.97,.985],[.925,1],[.09,1],[.04,.985],[0,.94]],
  lacquer:[[1,.92],[.99,.97],[.955,.996],[.91,1],[.065,1],[.025,.986],[0,.95]],
  burl:[[1,.94],[.975,.986],[.935,1],[.075,1],[.025,.976],[0,.93]],
  tortoise:[[1,.82],[.98,.91],[.93,.97],[.84,1],[.73,.995],[.62,.965],[.47,.90],[.27,.84],[.13,.82],[.05,.80],[0,.76]],
  classic:[[1,.89],[.965,.985],[.92,1],[.865,.96],[.83,.855],[.77,.835],[.73,.87],[.66,.78],[.48,.70],[.37,.69],[.33,.77],[.29,.79],[.25,.735],[.19,.78],[.13,.80],[.065,.76],[0,.65]],
  rope:[[1,.90],[.96,.99],[.91,1],[.86,.92],[.82,.86],[.73,.87],[.65,.925],[.52,.96],[.39,.92],[.29,.855],[.24,.85],[.19,.92],[.125,.94],[.07,.88],[0,.79]],
  lilypad:[[1,.8],[.975,.90],[.93,.94],[.86,.91],[.76,.90],[.62,.93],[.49,.96],[.37,.92],[.27,.86],[.22,.83],[.17,.86],[.115,.91],[.07,.885],[0,.76]],
};

// Sweep the photographed profile along four mitered rails. U is measured in
// metres along a rail, V across its face; neither depends on aperture aspect.
export function giftMoulding(w,h,spec) {
  const coords=[], uv=[], faces=[], returns=[], geometry=new T.BufferGeometry();
  const front = contours[spec.section];
  for(let side=0;side<4;side++) {
    const horizontal=side%2===0, span=horizontal?w:h, cross=horizontal?h:w;
    const sign=side<2?1:-1;
    function strip(rows,steps,isFace) {
      const base=coords.length/3, indices=isFace ? faces : returns;
      const columns=steps+1;
      for(const [radius,level] of rows) {
        const r=radius*spec.rail,z=level*spec.depth;
        for(let k=0;k<=steps;k++){
          const along=(k/steps-.5)*(span+2*r);
          const across=(horizontal?-sign:sign)*(cross/2+r);
          coords.push(horizontal?sign*along:across,horizontal?across:sign*along,z);
          uv.push(along/spec.repeat,isFace?radius:.48+.2*level);
        }
      }
      for(let j=0;j<rows.length-1;j++)for(let k=0;k<steps;k++){
        const a=base+j*columns+k;
        indices.push(a,a+1,a+columns+1,a,a+columns+1,a+columns);
      }
    }
    // Smooth relief needs vertices across the rail as well as along it.
    const rows=[];
    for(let j=0;j<front.length-1;j++){
      const [r,z]=front[j],[r1,z1]=front[j+1];
      const count=spec.carved?Math.max(1,Math.ceil((r-r1)*22)):1;
      for(let k=0;k<count;k++) rows.push([r+(r1-r)*k/count,z+(z1-z)*k/count]);
    }
    rows.push(front.at(-1));
    strip(rows,spec.carved?Math.ceil((span+2*spec.rail)/(spec.rail*.09)):1,true);
    strip([[1,0],front[0]],1,false);
    strip([front.at(-1),[0,0]],1,false);
    strip([[0,0],[1,0]],1,false);
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(faces.concat(returns));
  geometry.addGroup(0,faces.length,0);
  geometry.addGroup(faces.length,returns.length,1);
  geometry.computeVertexNormals();
  return geometry;
}

export function giftFinish(spec,loader,draw,textures) {
  const image=textures?.[spec.id+'.webp'];
  const height=textures?.[spec.id+'-height.png'];
  const face=new T.MeshPhysicalMaterial({color:spec.color,roughness:spec.roughness,
    metalness:spec.metalness,envMap:frameReflections(),envMapIntensity:.85,
    clearcoat:spec.roughness<.35?.42:.08,clearcoatRoughness:spec.roughness,side:T.DoubleSide});
  const side=face.clone();
  if (!image) return [face,side];
  const patternedSide=!spec.carved && spec.section !== 'classic';
  const sample=loader.load(image,map=>{
    map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.anisotropy=8;
    face.color.set(0xffffff);
    if (patternedSide) side.color.set(0xe8e2d9);
    face.needsUpdate=side.needsUpdate=true;draw();
  });
  face.map=sample;
  if (patternedSide) side.map=sample;
  if(spec.carved && height){
    const relief=loader.load(height,map=>{
      map.wrapS=T.RepeatWrapping;map.anisotropy=8;map.needsUpdate=true;draw();
    });
    face.displacementMap=face.bumpMap=relief;
    face.displacementScale=spec.depth*.065;
    face.bumpScale=spec.rail*.050;
  }
  return [face,side];
}

export function giftMat(spec) {
  const material=new T.MeshStandardMaterial({color:spec.matColor,roughness:.92,side:T.DoubleSide});
  if(spec.stripe) {
    const ink=[101,24,35,255],paper=[246,237,225,255];
    const tex=new T.DataTexture(new Uint8Array([...ink,...ink,...paper,...paper,...paper]),5,1);
    tex.colorSpace=T.SRGBColorSpace;tex.wrapS=T.RepeatWrapping;
    tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;
    tex.needsUpdate=true;material.color.set(0xffffff);material.map=tex;
  }
  return material;
}
