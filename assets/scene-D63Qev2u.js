import{r as Se,j as qe}from"./index-Cg3Repng.js";function De(u,o,{omega:v,zeta:M},w){const S=u.x-o;if(M>.9995){const B=u.v+v*S,C=Math.exp(-v*w);u.x=o+(S+B*w)*C,u.v=(u.v-v*B*w)*C}else{const B=v*Math.sqrt(1-M*M),C=(u.v+M*v*S)/B,x=Math.exp(-M*v*w),k=Math.cos(B*w),E=Math.sin(B*w),X=(S*k+C*E)*x;u.x=o+X,u.v=x*B*(C*k-S*E)-M*v*X}const z=Math.max(1,Math.abs(o)),_=Math.abs(u.x-o)<5e-4*z&&Math.abs(u.v)<.005*z;return _&&(u.x=o,u.v=0),!_}const Ye={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},L={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1},ct={...Ye,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5};({...Ye});({...ct});const Ce={strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},lt={press:{omega:16,zeta:.6},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},q={smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},ze={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function At(u){return Math.min(Math.max(ze.reach*u,ze.reachMin),Math.max(ze.reachMin,ze.reachMax))}const ut=new WeakSet;function Mt(u,o,v=.55){return o>0?Math.sign(u)*o*(1-1/(Math.abs(u)*v/o+1)):0}const Ne=(u,o,v)=>u+(o-u)*v,R=(u,o=0,v=1)=>Math.max(o,Math.min(v,u)),tt=(u,o,v)=>{const M=R((v-u)/(o-u));return M*M*(3-2*M)},Pt=120,Dt=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,It=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
uniform vec3 uDrop;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uRestingAlpha;
uniform float uBorderWidth, uBorderAlpha;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uLabelPress;
uniform vec3 uRestInk;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec3 uBlobLine;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, lod);
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = roundRect(p - vec2(uBodyX, 0.0), uHalf, uRadius);
  if (uDrop.y <= 0.0) return body;
  float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
  float k = max(uDrop.z, 1e-3);
  float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
  return mix(d, body, h) - k * h * (1.0 - h);
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = roundRect(p - vec2(uBodyX, 0.0), uHalf, uFieldRadius);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  float outside = smoothstep(-4.0 * scale, 14.0 * scale, dist);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : roundRect(local - vec2(uBodyX, 0.0), uHalf, uRadius);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // During the DOM-to-canvas handoff both sides of the rim use the same label texture.
  // The material fades independently, so antialiased strokes keep their coverage.
  float glassOpacity = 1.0 - uFrost;
  float outerInk = texture(uFront, gl_FragCoord.xy / uSize).a * 0.8;
  outsideCol = mix(outsideCol * glassOpacity, vec4(uRestInk, 1.0), outerInk);
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, roundRect(local - vec2(uBodyX, 0.0), uHalf, uRadius));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  float inkAlpha = 0.0;
  vec3 glass;
  if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < 1.0) {
      vec3 frost = frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3)));
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    inkAlpha = textureLod(uBack, toUv(at + bend), lod).a;
    if (frostBlur > 0.0 && dist < 1.0) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      vec3 frost = frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3)));
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated.
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, uColor, frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  vec3 seen = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    vec2 at = rimAt + dir * look * (0.4 + 0.3 * float(i));
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
  }
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from the surface the glass sits on. A neighbour
  // of another colour shows on the rim that faces it; a darker one dims it a little.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from the surface; hue: that difference at full strength.
  vec3 differs = (seen - uSurface) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the surface's colour is taken out of the glass; then the glass is lifted
  // towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(uSurface + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // ...and the white line of a blob with its own glass.
  glass = mix(glass, vec3(1.0), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  // Reveal the actual scene through the lens. Only lettering and the rim
  // need coverage while moving; at rest match the CSS pill's fill alpha.
  float rimAlpha = (1.0 - smoothstep(0.0, 2.5 * aa, -dist)) * 0.78;
  float faceAlpha = mix(max(inkAlpha, rimAlpha), uRestingAlpha, uFrost);
  faceAlpha *= glassOpacity;
  vec4 face = vec4(clamp(glass, 0.0, 1.0) * faceAlpha, faceAlpha);

  // Sample each stroke at one evolving size. Only the bevel separates its colours.
  float labelScale = mix(1.0, 16.0 / 14.0, uLabelPress);
  float rim = (1.0 - smoothstep(0.0, 9.0 * uCssPx, -dist)) * uLabelPress;
  vec2 at = uCenter + local / labelScale - dir * (3.0 * rim * uCssPx);
  vec2 spread = dir * (1.3 * rim * uCssPx);
  vec3 ink = vec3(texture(uFront, toUv(at + spread)).a,
                  texture(uFront, toUv(at + spread * 0.35)).a,
                  texture(uFront, toUv(at - spread)).a);
  ink = mix(ink.ggg, ink, 0.78);
  // A slight delay towards the tips keeps the whole title from matching the
  // pale background on the same frame as it passes through mid-grey.
  float tipDelay = 0.30 * smoothstep(0.03, 0.86, abs(nx));
  float tone = smoothstep(0.10 + tipDelay, 0.62 + tipDelay, uLabelPress);
  vec3 inkColor = mix(uRestInk, vec3(27.0, 27.0, 32.0) / 255.0, tone);
  face.rgb = mix(face.rgb, inkColor, ink);
  face.a = mix(face.a, 1.0, max(ink.r, max(ink.g, ink.b)));
  outColor = mix(outsideCol, face, mask * cover);
}
`;function Xt(){const u=document.createElement("canvas"),o=u.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!o)return null;const v=(e,t)=>{const n=o.createShader(e);return n?(o.shaderSource(n,t),o.compileShader(n),o.getShaderParameter(n,o.COMPILE_STATUS)?n:(console.warn("[liquid-glass] shader failed to compile",o.getShaderInfoLog(n)),null)):null},M=v(o.VERTEX_SHADER,Dt),w=v(o.FRAGMENT_SHADER,It),S=o.createProgram();if(!M||!w||!S||(o.attachShader(S,M),o.attachShader(S,w),o.linkProgram(S),!o.getProgramParameter(S,o.LINK_STATUS)))return null;o.useProgram(S),o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW);const z=o.getAttribLocation(S,"a");o.enableVertexAttribArray(z),o.vertexAttribPointer(z,2,o.FLOAT,!1,0,0);const _=()=>{const e=document.createElement("canvas");return{canvas:e,ctx:e.getContext("2d")}},B=e=>{const t=o.createTexture();return o.bindTexture(o.TEXTURE_2D,t),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array(4)),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,e?o.LINEAR_MIPMAP_LINEAR:o.LINEAR),e&&o.generateMipmap(o.TEXTURE_2D),t},C=_(),x=_();if(!C.ctx||!x.ctx)return null;const k=new Map,E=_();if(!E.ctx)return null;const X=[],G=new Map,j=.5,P=400,fe=2e3;let J=!1,ee=!1;const D={back:B(!0),front:B(!1)},Q=120;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!0),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.uniform1i(o.getUniformLocation(S,"uBack"),0),o.uniform1i(o.getUniformLocation(S,"uFront"),1),o.uniform1i(o.getUniformLocation(S,"uAround"),2);const Z=new Map,T=e=>(Z.has(e)||Z.set(e,o.getUniformLocation(S,e)),Z.get(e)??null),ae=[],l=(e,t,n,s,a)=>{const r=T(e);n===void 0?o.uniform1f(r,t):s===void 0?o.uniform2f(r,t,n):a===void 0?o.uniform3f(r,t,n,s):o.uniform4f(r,t,n,s,a),ae.push(t,n??0,s??0,a??0)},se=new WeakMap,F=new Set,we=window.matchMedia("(prefers-reduced-motion: reduce)");let ie=!1;const le=document.createElement("canvas");le.width=le.height=1;const Be=le.getContext("2d",{willReadFrequently:!0}),ke=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,ue=new Map,Ie=e=>{if(!Be)return[1,1,1,1];const t=ke.test(e)&&!/currentcolor/i.test(e),n=t?ue.get(e):void 0;if(n)return[n[0],n[1],n[2],n[3]];const s=document.createElement("span");s.style.color=e,document.body.appendChild(s);const a=getComputedStyle(s).color;s.remove(),Be.clearRect(0,0,1,1),Be.fillStyle=a,Be.fillRect(0,0,1,1);const[r,i,d,p]=Be.getImageData(0,0,1,1).data;return t&&(ue.size>400&&ue.clear(),ue.set(e,[r/255,i/255,d/255,p/255])),[r/255,i/255,d/255,p/255]},O={x:0,y:0,active:!1,moved:!1,mix:0},U={x:0,y:0,over:null,id:-1},ce=new Map;let Ae=!1;const de=e=>e.canvas.parentElement,m=e=>!!e.blob&&Math.abs(U.x-(e.sx-e.bodyX+e.blob.x))<=e.blob.hx&&Math.abs(U.y-(e.sy+e.blob.y))<=e.blob.hy,b=(e,t)=>{if((Math.abs(U.x-t.sx)>t.hx||Math.abs(U.y-t.sy)>t.hy)&&!m(t))return!1;if(t.free)return!0;const n=de(e);return!!n&&U.over instanceof Node&&n.contains(U.over)&&!n.matches(':disabled, [data-disabled], [aria-disabled="true"]')},N=e=>{const t=de(e);for(const[n,s]of ce){const a=de(n);if(n!==e&&!s.free&&n.visible&&t&&a&&a!==t&&t.contains(a)&&b(n,s))return!1}return!0},te=(e,t,n)=>{const s=ce.get(e);if(!s)return!1;const a=s.press||s.key,r=a?Ce.press:0;if(n){const i=s.glow.x!==r;return s.glow.x=r,s.glow.v=0,i}return De(s.glow,r,a?{omega:2*Math.PI/Math.max(Ce.rise,.01),zeta:R(1-Ce.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(Ce.fade,.01),zeta:1},t)},ge=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",K=new Map,ve=e=>{if(e<=0)return Ye;if(e>=1)return ct;const t={...Ye};for(const n of Object.keys(t))t[n]=Ne(Ye[n],ct[n],e);return t},he=(e,t,n,s)=>{const a=de(e);if(!a)return null;let r=K.get(e);r||K.set(e,r={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1});const i=a.getBoundingClientRect();r.glow.x<.08&&(r.spread.x=r.spread.v=0),r.x=t===void 0?0:R(t-(i.left+i.width/2),-i.width/2,i.width/2),r.y=n===void 0?0:R(n-(i.top+i.height/2),-i.height/2,i.height/2),r.choice=!!s,r.height=(s??a).offsetHeight,r.small=s?0:1-tt(2,2.4,a.offsetWidth/Math.max(r.height,1));const d=ve(r.small);return r.level=Math.min(Math.max(r.glow.x,0)+(s?d.select:1),d.stack),r.hold=d.hold,$(),r},Ge=(e,t,n)=>{const s=K.get(e);if(!s)return!1;if(n){const h=s.glow.x!==0;return s.glow.x=s.glow.v=s.spread.x=s.spread.v=s.hold=0,h}const a=s.by!==-1||s.key||s.hold>0,r=s.hold>0;s.hold=Math.max(0,s.hold-t);const i=ve(s.small),d=De(s.glow,a?s.level:0,{omega:a?i.riseSpeed:i.fadeSpeed,zeta:1},t),p=De(s.spread,a||s.glow.x>.004?1:0,{omega:i.spreadSpeed,zeta:1},t);return r||d||p&&s.glow.x>.004},Oe=e=>{const t=K.get(e);if(!t||t.glow.x<=.004)return;const n=ve(t.small),s=Math.max(.5,e.grow??1),a=R(t.spread.x),r=t.choice?n.selectReach+n.selectSpread*a:n.reach+n.spread*a;return{x:t.x/s,y:t.y/s,r:t.height*r,amount:Math.max(0,t.glow.x)*n.amount,blob:1}},xe=new Map,We=e=>{let t=xe.get(e);return t||xe.set(e,t={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),t},ht=(e,t)=>{const n=e.getBoundingClientRect();return{x:n.left+n.width/2-t.x.x,y:n.top+n.height/2-t.y.x}},ft=(e,t)=>{t.by=null,e.held=!1},Bt=(e,t,n)=>{const s=xe.get(e);if(!s&&e.grow===void 0)return!1;const a=de(e);if(!a)return!1;const r=s??We(e);r.by&&e.pull!==!0&&ft(e,r);let i=1,d=1,p=!1;if(n)r.x.x=r.x.v=r.y.x=r.y.v=r.driftX=r.driftY=0;else if(r.by||r.x.x!==0||r.y.x!==0||r.x.v!==0||r.y.v!==0||r.driftX!==0||r.driftY!==0){const Ee=Math.max(a.offsetWidth,1),ye=Math.max(a.offsetHeight,1),Y=Math.max(Ee,ye),Me=Y<=q.smallUntil;let me=0,He=0;const V=r.by;if(V){const W=ht(a,r),Fe=Me?V.nowX-V.x-(W.x-V.cx):V.nowX-R(V.nowX,W.x-Ee/2,W.x+Ee/2),c=Me?V.nowY-V.y-(W.y-V.cy):V.nowY-R(V.nowY,W.y-ye/2,W.y+ye/2),re=Me?q.smallReach+q.smallReachPerPx*Y:Math.min(q.reachMax,q.reach+q.reachPerPx*Y);me=Mt(Fe,re,q.resistance),He=Mt(c,re,q.resistance),t>0&&(r.driftX+=((W.x-V.lastX)/t-r.driftX)*Math.min(1,t*q.driftIn),r.driftY+=((W.y-V.lastY)/t-r.driftY)*Math.min(1,t*q.driftIn)),V.lastX=W.x,V.lastY=W.y}else r.driftX=Math.abs(r.driftX)<1?0:r.driftX*Math.exp(-t*q.driftOut),r.driftY=Math.abs(r.driftY)<1?0:r.driftY*Math.exp(-t*q.driftOut);const _e=V?{omega:2*Math.PI/(q.follow+q.followPerPx*V.size),zeta:1}:{omega:2*Math.PI/q.release,zeta:1-q.releaseBounce},Qe=De(r.x,me,_e,t),it=De(r.y,He,_e,t),Te=Me?q.smallStretchMax:q.stretchMax,A=(W,Fe,c)=>Math.min(Te,q.stretch*Math.abs(W.x)/Fe+q.stretchPerSpeed*Math.abs(W.v)+q.stretchPerDrift*Math.abs(c)),Le=A(r.x,Ee,r.driftX),Pe=A(r.y,ye,r.driftY);i=(1+Le)/Math.sqrt(1+Pe),d=(1+Pe)/Math.sqrt(1+Le),p=!!V||Qe||it||r.driftX!==0||r.driftY!==0}const h=Math.abs(r.x.x)>.01||Math.abs(r.y.x)>.01,f=`${r.x.x.toFixed(3)}px`,y=`${r.y.x.toFixed(3)}px`,g=h?r.own?`calc(${r.own[0]} + ${f}) calc(${r.own[1]??"0px"} + ${y})`:`${f} ${y}`:"",I=e.grow??1,H=Math.abs(i-1)<1e-4&&Math.abs(d-1)<1e-4,oe=H?I===1?"":I.toFixed(4):`${(I*i).toFixed(5)} ${(I*d).toFixed(5)}`;(g!==r.moved||oe!==r.scaled)&&(p=!0),g!==r.moved&&(a.style.translate=r.moved=g),oe!==r.scaled&&(a.style.scale=r.scaled=oe);const Re=e.pulled??(e.pulled={x:0,y:0,sx:1,sy:1});return Re.x=h?r.x.x:0,Re.y=h?r.y.x:0,Re.sx=H?1:i,Re.sy=H?1:d,p},gt=e=>{const t=O.x-e.screenX,n=O.y-e.screenY,s=Math.hypot(t,n),a=e.cursorLight?O.mix:0;return{aim:a>0&&s>.5?Math.round(Math.atan2(n,t)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:a}},mt=(e,t)=>{const n=t.pointerLight!==!1?R(e.glow.x):0;if(n<=0)return null;const s=.2126*t.surface[0]+.7152*t.surface[1]+.0722*t.surface[2],a=e.onBlob&&e.blob?Math.max(e.blob.hx,e.blob.hy):Math.max(t.hx,t.hy),r=R(Ce.size*2*a,Ce.sizeMin,Math.max(Ce.sizeMin,Ce.sizeMax));return[e.x,e.y,r,n*R(Ne(Ce.strengthDark,Ce.strength,tt(.25,.6,s)))]},je=4,pt=Array.from({length:je},(e,t)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(n=>`${n}[${t}]`)),kt=Array.from({length:je},(e,t)=>`uNearPair[${t}]`),Ue=pt[0].length*4+2,ot=e=>e.refraction?e.strength*Math.max(0,e.tune?.mirror??1)*R((1-e.refraction.frost)/.4):0,Rt=e=>{const t=e.reflection?R(e.reflection.height*L.reach,L.reachMin,Math.max(L.reachMin,L.reachMax)):0;return{deep:Math.max(.01,L.depth)*Math.max(1,Math.min(e.hx,e.hy,t||1/0)),reach:ot(e)>0&&e.reflection?t:0,soft:Math.max(0,L.soft)*t}},Xe=new Map;let rt=new Set,$e=!1;const Tt=(e,t)=>{const n=de(e);if(!n||!t||t.width<2||t.height<2)return null;const s=t.scale&&t.scale>0?t.scale:1,a=Math.max(0,Math.min(t.radius,t.hx-.5,t.hy-.5)),r=t.refraction?(t.band??0)*t.unit:0;return{v:e,m:t,host:n,g:s,sx:t.screenX,sy:t.screenY,x:t.screenX+t.bodyX*s,y:t.screenY,hx:Math.max(t.hx,.5*t.unit)*s,hy:Math.max(t.hy,.5*t.unit)*s,r:a*s,fr:Math.min(Math.max(a,r),Math.max(0,Math.min(t.hx,t.hy)-.5))*s,rest:Pt*t.unit*s,du:t.unit*s}},Lt=(e,t,n,s,a)=>{const r=1/e.du,i=t.m,d=i.refraction,p=i.border?Math.max(0,i.borderWidth??1):0,h=i.border??i.color;a.push((t.x-e.sx)*r,(t.y-e.sy)*r,t.hx*r,t.hy*r),a.push(t.r*r,t.fr*r,Math.max(n*r,.001),Math.max(i.bevel,2)*t.du*r),a.push(i.color[0],i.color[1],i.color[2],d?R(d.frost):0),a.push(h[0],h[1],h[2],p>0?R(i.borderAlpha??1):0),a.push((d?.refract??0)*t.du*r,d?1:0,p*t.g*r,gt(i).aim),a.push(i.shadow*i.strength,i.shadowSoftness*t.du*r,i.shadowOffset*t.du*r,t.du*r);const f=Rt(i),y=ot(e.m);a.push(f.deep*t.g*r,f.reach*t.g*r,f.soft*t.g*r,y>0?ot(i)/y:0);const g=i.glow??Oe(t.v);g?a.push((t.sx+g.x*t.g-e.sx)*r,(t.sy+g.y*t.g-e.sy)*r,g.r*t.g*r,Math.max(0,g.amount)):a.push(0,0,1,0);const I=ce.get(t.v),H=I?mt(I,i):null;H?a.push((t.sx+H[0]*t.g-e.sx)*r,(t.sy+H[1]*t.g-e.sy)*r,H[2]*t.g*r,H[3]):a.push(0,0,1,0),a.push(e.host.compareDocumentPosition(t.host)&Node.DOCUMENT_POSITION_FOLLOWING?1:0,s)},Ct=e=>{const t=[],n=new Set;for(const i of F){if(i.button!==!0||!i.visible)continue;n.add(i);let d=e.get(i);d===void 0&&e.set(i,d=i.lens(!1));const p=Tt(i,d);p&&t.push(p)}rt=n;const s=new Set,a=new Set,r=new Set;for(const i of t){const d=[];for(const g of t){if(g===i||i.host.contains(g.host)||g.host.contains(i.host))continue;const I=At(Math.min(i.rest,g.rest));if(I<=0)continue;const H=Math.max(Math.abs(g.x-i.x)-i.hx-g.hx,Math.abs(g.y-i.y)-i.hy-g.hy),oe=I*(1-tt(.5,1,H/I));oe>.05&&d.push({b:g,gap:H,k:oe,join:(1-tt(I/4,I/2,H))*R(ze.light)})}d.sort((g,I)=>g.gap-I.gap);const p=[],h=[];for(const{b:g,k:I,join:H}of d.slice(0,je))Lt(i,g,I,H,p),h.push(g.host);const f=Xe.get(i.v);((f?.length??0)!==p.length||p.some((g,I)=>g!==f[I]))&&s.add(i.v),p.length?(Xe.set(i.v,p),r.add(i.v)):Xe.delete(i.v);const y=i.v.near??[];(y.length!==h.length||h.some(g=>!y.includes(g)))&&(i.v.near=h.length?h:void 0,a.add(i.v))}for(const i of[...Xe.keys()])r.has(i)||(Xe.delete(i),s.add(i));return{changed:s,regrouped:a}},nt=(e,t,n,s)=>{const a=s!==void 0?s:e.lens(t);let r=se.get(e);if(r||se.set(e,r={sent:[],box:""}),!a||a.width<2||a.height<2){e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height),r.sent.length=0;return}const i=`${a.left}|${a.top}|${a.width}|${a.height}`;if(i!==r.box){r.box=i;const c=e.canvas.style;c.left=`${a.left}px`,c.top=`${a.top}px`,c.width=`${a.width}px`,c.height=`${a.height}px`}const d=Math.min(window.devicePixelRatio||1,3),p=Math.max(2,Math.round(a.width*d)),h=Math.max(2,Math.round(a.height*d));(e.canvas.width!==p||e.canvas.height!==h)&&(e.canvas.width=p,e.canvas.height=h,r.sent.length=0),(u.width<p||u.height<h)&&(u.width=Math.max(u.width,p),u.height=Math.max(u.height,h)),o.viewport(0,0,p,h);const f=a.unit,y=a.refraction;let g=!0;if(y){let c=k.get(e);c||k.set(e,c={back:B(!0),front:B(!1),w:0,h:0,at:0});const re=performance.now(),ne=c.w===p&&c.h===h,pe=y.paint.length>1;if(g=!n&&ne&&re-c.at<Q,o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,c.back),!g){for(const be of pe?[C,x]:[C])(be.canvas.width!==p||be.canvas.height!==h)&&(be.canvas.width=p,be.canvas.height=h),be.ctx.setTransform(1,0,0,1,0,0),be.ctx.clearRect(0,0,p,h),be.ctx.setTransform(d,0,0,d,0,0);g=y.paint(C.ctx,x.ctx)===!1&&ne}g||(o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,C.canvas),o.generateMipmap(o.TEXTURE_2D)),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,pe?c.front:D.front),g||(pe&&o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,x.canvas),c.w=p,c.h=h,c.at=re)}else o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,D.back),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,D.front);ae.length=0;const I=y?R((1-y.frost)/.4):0,H=a.strength*Math.max(0,a.tune?.mirror??1)*I,oe=H>0?a.reflection:void 0;if(t&&a.reflection&&!oe){const c=G.get(e);c&&(c.due=!0)}if(o.activeTexture(o.TEXTURE2),oe){let c=G.get(e);c||G.set(e,c={tex:B(!0),w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1});const re=c,ne=R(oe.height*L.reach,L.reachMin,Math.max(L.reachMin,L.reachMax)),pe=Math.max(2,Math.ceil((a.width+2*ne)*j)),be=Math.max(2,Math.ceil((a.height+2*ne)*j)),Ze=performance.now();if(o.bindTexture(o.TEXTURE_2D,c.tex),(t||oe.live&&n||c.w!==pe||c.h!==be||c.reach!==ne)&&(c.due=!0),c.due&&c.w&&J&&!oe.live&&Ze-c.at<fe)c.busy=!0;else if(c.due&&c.w&&Ze-c.at<P)c.timer||(c.timer=window.setTimeout(()=>{re.timer=0,G.get(e)===re&&(e.repaint=!0,$())},P-(Ze-c.at)));else if(c.due){c.due=!1,(E.canvas.width!==pe||E.canvas.height!==be)&&(E.canvas.width=pe,E.canvas.height=be);const et=E.ctx;et.setTransform(1,0,0,1,0,0),et.clearRect(0,0,pe,be),et.setTransform(j,0,0,j,ne*j,ne*j),oe.paint(et,ne),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,E.canvas),o.generateMipmap(o.TEXTURE_2D),c.w=pe,c.h=be,c.at=Ze,c.left=a.left,c.top=a.top,c.reach=ne,X.push(c),g=!1}l("uAroundBox",(c.left-a.left-c.reach)/f,(c.top-a.top-c.reach)/f,c.w/j/f,c.h/j/f),l("uAroundScale",j*f),l("uReach",ne/f)}else o.bindTexture(o.TEXTURE_2D,D.back),l("uAroundBox",0,0,1,1),l("uAroundScale",1),l("uReach",0);l("uTextured",y?1:0),l("uRefract",y?.refract??0),l("uMag",y?.magnify??0),l("uDisp",y?.dispersion??0),l("uLabelPress",y?.labelPress??0),l("uRestInk",...y?.restInk??[1,1,1]),l("uBlurCenter",y?.blurCenter??0),l("uBlurEdge",y?.blurEdge??0),l("uBlurShift",Math.log2(Math.max(f*d/2.27,.001))),l("uFrost",y?.frost??0),l("uFrostBlur",Math.max(0,y?.blur??0)/f),l("uFrostMix",R(y?.blurMix??1));const Re=Math.max(0,y?.radial??0);l("uRadial",Re*window.innerWidth/f,Re*window.innerHeight/f),l("uCssPx",1/f),l("uSize",p,h),l("uUnit",f*d),l("uDevicePx",1/(f*d)),l("uCenter",a.cx/f,a.cy/f),l("uHalf",Math.max(a.hx/f,.5),Math.max(a.hy/f,.5));const Ee=Math.max(0,Math.min(a.radius,a.hx-.5,a.hy-.5)/f);l("uRadius",Ee);const ye=y?a.band??0:0;l("uBand",ye),l("uFieldRadius",Math.min(Math.max(Ee,ye),Math.max(0,(Math.min(a.hx,a.hy)-.5)/f))),l("uBodyX",a.bodyX/f),l("uDrop",(a.droplet?.x??0)/f,(a.droplet?.r??0)/f,(a.droplet?.k??0)/f);const Y=a.blob;l("uBlob",(Y?.x??0)/f,(Y?.y??0)/f,(Y?.hx??0)/f,(Y?.hy??0)/f),l("uBlobShape",(Y?.r??0)/f,(Y?.k??0)/f),l("uBlobNeck",(Y?.neck?.x??0)/f,(Y?.neck?.w??0)/f),l("uBlobFade",Y?.fade?.amount??0,Y?.fade?.reach??.5);const Me=Y?.material;l("uBlobMat",R(Me?.frost??0),Math.max(0,Me?.blur??0)/f,Math.max(.05,Me?.bendCurve??1.6),.35*Math.max(.05,Me?.bendDepth??1)),l("uBlobLine",Math.max(0,Me?.borderWidth??0)/f,R(Me?.borderAlpha??0),Me?1:0),l("uBevel",Math.max(a.bevel,2));const me=a.tune??{};l("uRim",.55*a.strength*(me.rim??1)),l("uCaustic",.08*a.strength*(me.caustic??1)),l("uInner",.1*a.strength*(me.inner??1)),l("uTopRefl",.3*a.strength*(me.reflection??1)),l("uTopBase",.02*a.strength*(me.reflection??1)),l("uRimWidth",Math.max(.05,me.rimWidth??1)),l("uFresnel",.02*(me.fresnel??1));const He=a.reflection?R(a.reflection.height*L.reach,L.reachMin,Math.max(L.reachMin,L.reachMax)):0,V=Math.max(.01,L.depth)*Math.max(1,Math.min(a.hx,a.hy,He||1/0))/f;l("uMirror",R(L.line)*H,L.band*H,V,R(L.dim)),l("uSoft",Math.max(0,L.soft)*He/f);const _e=Math.max(L.near+L.mid+L.far,.001);l("uSeen",L.near/_e,L.mid/_e,L.far/_e,Math.max(0,L.gain)),l("uBounce",Math.max(0,L.bounce),R(L.tint)*I),l("uFall",Math.max(.05,L.fall)),l("uBendCurve",Math.max(.05,me.bendCurve??1.6)),l("uEdgeBand",.35*Math.max(.05,me.bendDepth??1)),l("uSaturation",Math.max(0,me.saturation??1)),l("uFrostEdge",Math.max(.05,me.frostEdge??1)),l("uShadow",a.shadow*a.strength),l("uShadowSoft",a.shadowSoftness),l("uShadowOffset",a.shadowOffset),l("uSurface",...a.surface),l("uColor",...a.color),l("uRestingAlpha",a.restingAlpha??1),l("uEdgeClear",a.edgeClear),l("uBorder",...a.border??a.color),l("uBorderWidth",a.border?Math.max(0,a.borderWidth??1)/f:0),l("uBorderAlpha",R(a.borderAlpha??1));const{aim:Qe,mix:it}=gt(a);l("uLightDir",Math.cos(Qe),Math.sin(Qe)),l("uLightMix",it);const Te=a.glow??Oe(e);l("uGlow",(Te?.x??0)/f,(Te?.y??0)/f,(Te?.r??0)/f,Math.max(0,Te?.amount??0)),l("uGlowHalo",Te?.halo?Te.halo.around==="blob"&&Y?2:1:0,R(Te?.halo?.amount??0)),l("uGlowBlob",R(Te?.blob??1));let A=ce.get(e);const Le=a.lightOf&&a.lightOf!==e?ce.get(a.lightOf):void 0;if(Le)A={...Le,x:Le.x+Le.sx-Le.bodyX-a.screenX,y:Le.y+Le.sy-a.screenY};else if(a.pointerLight!==!1){if(!A){const re=de(e);A={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!re&&getComputedStyle(re).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},ce.set(e,A)}A.sx=a.screenX+a.bodyX,A.sy=a.screenY,A.hx=a.hx,A.hy=a.hy,A.bodyX=a.bodyX,A.blob=Y?{x:Y.x,y:Y.y,hx:Y.hx,hy:Y.hy}:null;const c=A.press||U.id!==-1&&b(e,A)&&N(e);c!==A.press&&(Ae=!0,c&&(A.x=U.x-a.screenX,A.y=U.y-a.screenY,A.onBlob=m(A)&&(Math.abs(U.x-A.sx)>A.hx||Math.abs(U.y-A.sy)>A.hy))),A.press=c}const Pe=A?mt(A,a):null;Pe?l("uLight",Pe[0]/f,Pe[1]/f,Pe[2]/f,Pe[3]):l("uLight",0,0,1,0);const W=e.button===!0&&ze.on?Xe.get(e):void 0,Fe=W?Math.min(je,W.length/Ue):0;l("uNearCount",Fe),Fe&&l("uNearFade",Math.max(.01,ze.lightFade));for(let c=0;c<Fe;c++){const re=pt[c];for(let ne=0;ne<re.length;ne++){const pe=c*Ue+ne*4;l(re[ne],W[pe],W[pe+1],W[pe+2],W[pe+3])}l(kt[c],W[c*Ue+Ue-2],W[c*Ue+Ue-1])}g&&r.sent.length===ae.length&&ae.every((c,re)=>c===r.sent[re])||(r.sent=ae.slice(),o.drawArrays(o.TRIANGLES,0,3),e.ctx.clearRect(0,0,p,h),e.ctx.drawImage(u,0,u.height-h,p,h,0,0,p,h),e.drawn?.())};let Ve=0,Je=0;const Nt=e=>{if(Ve=0,ie)return;const t=Je?Math.min((e-Je)/1e3,1/30):1/60;Je=e;const n=we.matches,s=O.active&&!n?1:0,a=O.mix;O.mix+=(s-O.mix)*Math.min(1,t*6),Math.abs(O.mix-s)<.002&&(O.mix=s);const r=O.moved||O.mix!==a;O.moved=!1;let i=O.mix!==s;J=ee||i;const d=[];let p=$e;$e=!1;for(const h of F){const f=h.step(t,n),y=Bt(h,t,n),g=f||y,I=te(h,t,n),H=Ge(h,t,n),oe=I||H;(g||oe)&&(i=J=!0);const Re=h.button===!0;if(Re&&h.visible!==rt.has(h)&&(p=!0),!h.visible)continue;const Ee=h.repaint===!0;if(g||oe||h.dirty||Ee||r){const ye=h.dirty;h.dirty=!1,h.repaint=!1,Re?d.push({v:h,refresh:ye,repaint:g||ye||Ee}):nt(h,ye,g||ye||Ee)}}if(d.length||p){const h=new Map;for(const g of d)h.set(g.v,g.v.lens(g.refresh));const{changed:f,regrouped:y}=Ct(h);for(const g of d)nt(g.v,g.refresh,g.repaint||y.has(g.v),h.get(g.v));for(const g of f)g.visible&&!d.some(I=>I.v===g)&&nt(g,!1,y.has(g),h.get(g))}if(Ae&&(i=!0),Ae=!1,i)for(const h of X)h.busy=!0;if(X.length=0,ee=i,i)$();else{Ve||(Je=0);let h=!1;for(const[f,y]of G)y.busy&&(y.busy=!1,y.due=!0,y.at=0,f.repaint=!0,h=!0);h&&$()}},$=()=>{!Ve&&!ie&&(Ve=requestAnimationFrame(Nt))},Ke=()=>{for(const e of F)e.dirty=!0;$()};window.addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(O.x=e.clientX,O.y=e.clientY,O.active=!0,O.moved=!0,$())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{O.active=!1,O.moved=!0,$()}),window.addEventListener("pointerdown",e=>{if(e.button!==0||we.matches||!(e.target instanceof Node)||ut.has(e))return;let t=null,n=null;for(const r of F){const i=de(r);if(!(r.pull!==!0||!i||!i.contains(e.target)||i.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(xe.get(r)?.by)return;(!n||n.contains(i))&&(t=r,n=i)}}if(!t||!n)return;const s=We(t);if(!s.moved){const r=getComputedStyle(n).translate;s.own=!r||r==="none"?null:r.split(" ")}const a=ht(n,s);s.by={id:e.pointerId,x:e.clientX,y:e.clientY,nowX:e.clientX,nowY:e.clientY,cx:a.x,cy:a.y,lastX:a.x,lastY:a.y,size:Math.max(n.offsetWidth,n.offsetHeight)},s.driftX=s.driftY=0,t.held=!0,$()},{passive:!0,capture:!0}),window.addEventListener("pointermove",e=>{for(const t of xe.values())t.by?.id===e.pointerId&&(t.by.nowX=e.clientX,t.by.nowY=e.clientY,$())},{passive:!0,capture:!0});const xt=e=>{for(const[t,n]of xe)n.by?.id===e.pointerId&&(ft(t,n),$())};window.addEventListener("pointerup",xt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",xt,{passive:!0,capture:!0});const st=()=>{O.moved=!0,$()};window.addEventListener("pointermove",e=>{e.pointerId===U.id&&(U.x=e.clientX,U.y=e.clientY,U.over=e.target,st())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{e.button!==0||ut.has(e)||(U.x=e.clientX,U.y=e.clientY,U.over=e.target,U.id=e.pointerId,st())},{passive:!0,capture:!0});const bt=e=>{if(e.pointerId===U.id){U.id=-1;for(const t of ce.values())t.press=!1;st()}};window.addEventListener("pointerup",bt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",bt,{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{if(e.button!==0||ut.has(e)||!(e.target instanceof Node))return;const t=e.target instanceof Element?e.target.closest(ge):null,n=t&&!t.matches('[data-disabled], [aria-disabled="true"]')?t:null;let s=null,a=null;for(const i of F){const d=de(i);!d||d.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(i.button===!0?!(i.pressArea??d).contains(e.target):!n||i.choices===!1||!i.visible||!d.contains(n))||(!a||a.contains(d))&&(s=i,a=d)}const r=s&&he(s,e.clientX,e.clientY,s.button===!0?void 0:n??void 0);r&&(r.by=e.pointerId)},{passive:!0,capture:!0});const wt=e=>{for(const t of K.values())t.by===e.pointerId&&(t.by=-1,$())};window.addEventListener("pointerup",wt,{passive:!0,capture:!0}),window.addEventListener("pointercancel",wt,{passive:!0,capture:!0});const vt=e=>{if(e.key!==" "&&e.key!=="Enter")return;const t=e.type==="keydown";if(t&&e.repeat)return;if(!t){for(const d of K.values())d.key=!1;return $()}const n=document.activeElement;if(!n)return;const s=n.closest(ge),a=s&&!s.matches('[data-disabled], [aria-disabled="true"]')?s:null;let r=null,i=null;for(const d of F){const p=de(d);if(!(!p||p.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(d.button===!0){if(!n.contains(d.canvas))continue;const h=he(d);h&&(h.key=!0)}else a&&d.choices!==!1&&d.visible&&p.contains(a)&&(!i||i.contains(p))&&(r=d,i=p)}if(r&&a){const d=a.getBoundingClientRect(),p=he(r,d.left+d.width/2,d.top+d.height/2,a);p&&(p.key=!0)}$()};window.addEventListener("keydown",vt,!0),window.addEventListener("keyup",vt,!0),window.addEventListener("focusout",()=>{for(const e of K.values())e.key=!1;$()},!0);const yt=e=>{if(e.key!==" "&&e.key!=="Enter")return;const t=e.type==="keydown";if(t&&e.repeat)return;const n=document.activeElement;for(const[s,a]of ce){const r=t&&!a.free&&!!n&&n.contains(s.canvas);r&&!a.key&&!a.press&&(a.x=a.bodyX,a.y=0),a.key=r}$()};return window.addEventListener("keydown",yt,!0),window.addEventListener("keyup",yt,!0),window.addEventListener("focusout",()=>{for(const e of ce.values())e.key=!1;$()},!0),new MutationObserver(Ke).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(Ke).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",Ke),window.addEventListener("resize",Ke,{passive:!0}),u.addEventListener("webglcontextlost",()=>{ie=!0;for(const e of F)e.lost(),e.ctx.clearRect(0,0,e.canvas.width,e.canvas.height);for(const[e,t]of xe){const n=de(e);e.held=!1,n&&t.moved&&(n.style.translate=""),n&&t.scaled&&(n.style.scale="")}xe.clear(),at=void 0}),{add:e=>{F.add(e),$e=!0,$()},remove:e=>{F.delete(e),ce.delete(e),K.delete(e),e.button===!0&&($e=!0,$()),Xe.delete(e),rt.delete(e),e.near=void 0;const t=xe.get(e);if(t){xe.delete(e),e.held=!1;const a=de(e);a&&t.moved&&(a.style.translate=""),a&&t.scaled&&(a.style.scale="")}const n=G.get(e);n&&(G.delete(e),clearTimeout(n.timer),o.deleteTexture(n.tex));const s=k.get(e);s&&(k.delete(e),o.deleteTexture(s.back),o.deleteTexture(s.front))},wake:$,resolveColor:Ie}}let at;function St(){return typeof window>"u"?null:(at===void 0&&(at=Xt()),at)}function Et(u,o,{restingAlpha:v=0,restInk:M,labelPress:w=0}={}){return{bevel:Ne(80*.42,62*.9,u),shadow:.12*Ne(.55,1,u),shadowSoftness:34*.9*Ne(.6,1,u),shadowOffset:22*.9*Ne(.5,1,u),strength:u,color:[1,1,1],surface:[.77,.73,.68],restingAlpha:v,edgeClear:0,refraction:{paint:o,restInk:M,labelPress:w,refract:Ne(6,37,u)*.9*Ne(.06,1,u),magnify:.12*u,dispersion:.12*u,blurCenter:Ne(4,.35,u),blurEdge:Ne(4,2.2,u),frost:1-u}}}function _t(u,o,{enabled:v=!0,onLost:M,directionalDrag:w=!1,immediateReducedMotion:S=!1,backdropTint:z,restingAlpha:_=.2,matchLabelOpacity:B=!1,restingLabelColor:C}={}){const x=u.parentElement,k=[...x.querySelectorAll('[role="tab"]')],E=()=>k.findIndex(m=>m.getAttribute("aria-selected")==="true"),X=v?St():null,G=new AbortController,j={signal:G.signal},P={x:E(),v:0},fe={x:0,v:0},J={x:0,v:0},ee={omega:30,zeta:1},D=32,Q=64,Z=document.createElement("canvas");let T,ae=!1,l=!1,se=0,F=0,we;function ie(){o?.(m=>{if(G.signal.aborted||!x.isConnected)return;const b=x.getBoundingClientRect(),N=m.getBoundingClientRect();if(!b.width||!N.width||!N.height)return;const te=m.width/N.width,ge=m.height/N.height;Z.width=Math.round((b.width+2*Q)*te),Z.height=Math.round((b.height+2*Q)*ge),Z.getContext("2d").drawImage(m,(b.left-N.left-Q)*te,(b.top-N.top-Q)*ge,Z.width,Z.height,0,0,Z.width,Z.height),ke()})}function le(m){const b=x.clientWidth,N=x.clientHeight;Z.width&&Z.height&&m.drawImage(Z,D-Q,D-Q,b+2*Q,N+2*Q),m.fillStyle=getComputedStyle(x).backgroundColor,m.beginPath(),m.roundRect(D,D,b,N,N/2),m.fill()}function Be(m,b){const{width:N,height:te}=m.canvas;if(se===N&&F===te)return!1;le(m),z&&(m.fillStyle=z,m.fillRect(0,0,x.clientWidth+D*2,x.clientHeight+D*2));const ge=getComputedStyle(k[0]);b.font=`${ge.fontWeight} ${ge.fontSize} ${ge.fontFamily}`,b.textAlign="center";const K=b.measureText("Ag"),ve=(K.fontBoundingBoxAscent-K.fontBoundingBoxDescent)/2;b.save();for(const he of k){const Ge=D+he.offsetLeft+he.offsetWidth/2,Oe=D+he.offsetTop+he.offsetHeight/2;B&&(b.globalAlpha=he.getAttribute("aria-selected")==="true"?1:.8),b.fillText(he.querySelector(".tab-title").textContent,Ge,Oe+ve)}b.restore(),se=N,F=te}function ke(){se=0,C&&(we=X?.resolveColor(C()).slice(0,3)),ue()}function ue(){Ae.dirty=!0,X?.wake()}function Ie(m){const b=k[0].getBoundingClientRect();return R((m-b.left-b.width/2)/b.width)}x.addEventListener("pointerdown",m=>{const b=m.target.closest("button");!m.isPrimary||m.button!==0||!b||(ae=!1,T={id:m.pointerId,start:m.clientX,startY:m.clientY,pressedIndex:k.indexOf(b),value:null,axis:null},b.setPointerCapture(m.pointerId),l=!0,ie(),ue())},j);function O(m){if(T?.id===m.pointerId){if(w&&!T.axis){const b=Math.abs(m.clientX-T.start),N=Math.abs(m.clientY-T.startY);if(Math.max(b,N)<4)return;T.axis=b>N?"x":"y"}if(T.axis==="y"||Math.abs(m.clientX-T.start)<4&&T.value===null){ue();return}T.value=Ie(m.clientX),ue()}}x.addEventListener("pointermove",O,j);function U(m){if(T?.id!==m.pointerId)return;w&&m.type==="pointerup"&&O(m);const b=m.type==="pointerup"&&T.value!==null;w&&(ae=m.type!=="pointerup"||T.axis==="y"),T=null,b&&(ae=!0,k[Math.round(Ie(m.clientX))].click()),ue()}for(const m of["pointerup","pointercancel","lostpointercapture"])x.addEventListener(m,U,j);x.addEventListener("click",m=>{ae&&m.isTrusted&&m.detail&&(ae=!1,m.stopImmediatePropagation())},{...j,capture:!0}),window.addEventListener("blur",()=>{T&&(T=null,ae=!0,ue())},j);function ce(){x.removeAttribute("data-glass-moving"),x.style.removeProperty("--lens-position"),x.style.removeProperty("--lens-mix")}const Ae={canvas:u,ctx:u.getContext("2d"),dirty:!0,visible:!0,step(m,b){if(!l)return!1;if(b&&S)return Object.assign(P,{x:E(),v:0}),Object.assign(fe,{x:0,v:0}),Object.assign(J,{x:0,v:0}),l=!1,ce(),!1;const N=!!(T&&T.axis!=="y"),te=N?T.value??T.pressedIndex:E(),ge=!b&&De(P,te,T?.value!=null?lt.drag:lt.slide,m);b&&Object.assign(P,{x:te,v:0});const K=N||Math.abs(P.x-te)>.06,ve=!b&&De(fe,K?1:0,lt.press,m);b&&Object.assign(fe,{x:Number(K),v:0});const he=!b&&De(J,Number(N),ee,m);return b&&Object.assign(J,{x:Number(N),v:0}),!T&&!ge&&!ve&&!he&&(l=!1,ce(),Ae.dirty=!0),ge||ve||he},lens(){if(!l)return null;const m=x.getBoundingClientRect(),b=k[0],N=b.clientWidth,te=b.clientHeight,ge=te/80;if(!N||!te)return null;const K=R(fe.x,-.12,1.15),ve=R(K),he=N*(.5+P.x),Ge=N/2*(1+.12*K),Oe=te/2+12*K;x.style.setProperty("--lens-position",P.x),x.style.setProperty("--lens-mix",ve);const xe=b.offsetLeft+he,We=b.offsetTop+te/2;return{left:-D,top:-D,width:x.clientWidth+D*2,height:x.clientHeight+D*2,cx:D+xe,cy:D+We,hx:Ge,hy:Oe,radius:999,unit:ge,bodyX:0,screenX:m.left+xe,screenY:m.top+We,cursorLight:!0,pointerLight:!0,...Et(ve,Be,{restingAlpha:_,restInk:we,labelPress:Math.min(ve,J.x)}),reflection:{height:te,paint:le}}},drawn(){x.setAttribute("data-glass-moving","")},lost(){l=!1,ce(),M?.()}};X?.add(Ae),document.fonts.ready.then(()=>{G.signal.aborted||ke()});const de=new ResizeObserver(ie);return de.observe(x),{available:!!X,refresh(){ke(),ie()},sync(){X&&!l&&x.style.setProperty("--lens-position",P.x),l=!0,B?ke():ue()},dispose(){G.abort(),de.disconnect(),X?.remove(Ae),ce()}}}const dt=Se.createContext({});function Gt({children:u,source:o,onLensStatus:v}){return qe.jsx(dt.Provider,{value:{source:o,onLensStatus:v},children:u})}function Ft({glass:u,theme:o}){const{source:v}=Se.useContext(dt),M=u?v?"liquid":"glass":"solid";return{material:M,lightInk:M==="glass"||o==="dark"}}function Wt({children:u,glass:o,theme:v}){const{material:M}=Ft({glass:o,theme:v});return qe.jsxs("div",{className:"zx-switch-card","data-material":M,"data-theme":v,children:[M==="liquid"&&qe.jsx(Ot,{radius:24,theme:v}),u]})}function Ht(u,o){const v=u.getBoundingClientRect(),M=u.querySelector(":scope > .zx-liquid-panel[data-live=true] > canvas");if(M)return{image:M,rect:M.getBoundingClientRect()};const w=getComputedStyle(u).backgroundColor,S=u.closest("[data-zui-stage]"),z=S&&u.closest("[data-material]")?.dataset.material==="glass"?getComputedStyle(S).backgroundImage.match(/rgba?\([^)]+\)/g):null,_=window.devicePixelRatio,B=S?v.top-S.getBoundingClientRect().top:0,C=Math.round(u.clientWidth*_),x=Math.round(u.clientHeight*_),k=[C,x,w,z,B,S?.clientHeight].join("|");if(o.dataset.stamp!==k){o.width=C,o.height=x;const E=o.getContext("2d");if(z?.length===2&&S){const X=E.createLinearGradient(0,-B*_,0,(S.clientHeight-B)*_);X.addColorStop(0,z[0]),X.addColorStop(1,z[1]),E.fillStyle=X,E.fillRect(0,0,C,x)}E.fillStyle=w,E.fillRect(0,0,C,x),o.dataset.stamp=k}return{image:o,rect:v}}function zt(u,o){const[v,M]=Se.useState(0),[w,S]=Se.useState("loading"),z=Se.useRef(void 0),_=Se.useRef(o);_.current=o;const B=Se.useCallback(x=>{S(x),_.current?.(x)},[]),C=Se.useCallback(()=>{B("unavailable"),clearTimeout(z.current),z.current=window.setTimeout(()=>M(x=>x+1),800)},[B]);return Se.useLayoutEffect(()=>()=>clearTimeout(z.current),[u]),{generation:v,status:w,report:B,lost:C}}function Ot({source:u,children:o,theme:v="light",radius:M=34,sampling:w=!0,live:S=!0,onLensStatus:z}){const _=Se.useContext(dt),B=u??_.source,C=Se.useRef(null),{generation:x,status:k,report:E,lost:X}=zt(w,z??_.onLensStatus);return Se.useLayoutEffect(()=>{if(!w){E("off");return}if(!B){E("unavailable");return}const G=St(),j=C.current,P=j.parentElement,fe=j.getContext("2d");if(!G||!fe){E("unavailable");return}let J;const ee=32,D={canvas:j,ctx:fe,visible:!0,dirty:!0,choices:!1,step:(se,F)=>D.visible&&S&&!F,lens(){const se=B.current,F=P.getBoundingClientRect(),we=se?.getBoundingClientRect(),ie=P.clientWidth,le=P.clientHeight;if(!se||!se.width||!se.height||!we?.width||!we.height||!ie||!le||!F.width||!F.height)return J!==!1&&(J=!1,E("unavailable")),null;const Be=ke=>{const ue=ie/F.width,Ie=le/F.height;ke.drawImage(se,(we.left-F.left)*ue+ee,(we.top-F.top)*Ie+ee,we.width*ue,we.height*Ie),P.dataset.tint==="dark"&&(ke.fillStyle="rgb(9 15 34 / 54%)",ke.fillRect(0,0,ie+ee*2,le+ee*2))};return{left:-ee,top:-ee,width:ie+2*ee,height:le+2*ee,cx:ee+ie/2,cy:ee+le/2,hx:ie/2,hy:le/2,radius:Math.min(M,ie/2,le/2),unit:1,bodyX:0,screenX:F.left+F.width/2,screenY:F.top+F.height/2,cursorLight:!0,pointerLight:!0,...Et(1,Be),reflection:{height:le,paint:Be}}},drawn(){J||(J=!0,E("ready"))},lost:X},Q=()=>{D.dirty=!0,G.wake()},Z=new MutationObserver(Q);Z.observe(P,{attributes:!0,attributeFilter:["data-tint"]}),P.parentElement&&Z.observe(P.parentElement,{attributes:!0,attributeFilter:["data-dock-side","style"]});const T=B.current;T?.addEventListener("zui-redraw",Q);const ae=new ResizeObserver(Q);ae.observe(P),T&&ae.observe(T);const l=new IntersectionObserver(([se])=>{D.visible=se.isIntersecting,D.visible&&Q()});return l.observe(P),window.addEventListener("scroll",Q,!0),E("loading"),G.add(D),()=>{Z.disconnect(),T?.removeEventListener("zui-redraw",Q),ae.disconnect(),l.disconnect(),window.removeEventListener("scroll",Q,!0),G.remove(D)}},[B,M,w,S,x,X,E]),qe.jsxs("div",{className:"zx-liquid-panel","data-surface":"liquid","data-tint":v,"data-live":k==="ready","data-status":k,style:{borderRadius:M},children:[qe.jsx("canvas",{className:"zx-panel-lens","aria-hidden":"true",ref:C}),o]})}function Yt(u,o,v,M=!0){const w=u.getContext("2d");let S=0;const z=matchMedia("(prefers-reduced-motion: reduce)"),_=C=>{const x=z.matches||!M?1:C/2700,k=u.width,E=u.height,X=w.createLinearGradient(0,0,k*.56,E);X.addColorStop(0,o?"#acd6fb":"#b5bdc8"),X.addColorStop(.5,o?"#d4caed":"#dadce2"),X.addColorStop(1,o?"#ffcfac":"#f6f7f8"),w.fillStyle=X,w.fillRect(0,0,k,E);const G=w.createRadialGradient(k*.73,164,5,k*.73,164,84);if(G.addColorStop(0,"#fff9da"),G.addColorStop(.85,"#fff3c5"),G.addColorStop(1,"#fff5dd70"),w.fillStyle=o?G:"#f8f9fb",w.beginPath(),w.arc(k*.73,164,76,0,Math.PI*2),w.fill(),(o?["#aa9ecd","#7d8dc6","#4c80ab","#266e82","#164959"]:["#a9b0c4","#8894aa","#718198","#57647b","#384a61"]).forEach((P,fe)=>{w.beginPath(),w.moveTo(0,E);for(let J=0;J<=k;J+=4){const ee=344+73*fe+Math.cos(J/(181+fe*25)+fe*2.3+x*.2)*84+Math.sin(J/90+fe*3-x*.1)*16;w.lineTo(J,ee)}w.lineTo(k,E),w.fillStyle=P,w.fill()}),v)for(let P=C/20%36-36;P<k;P+=36)w.fillStyle="#ffffff44",w.fillRect(P,0,12,E);M&&!z.matches&&(S=requestAnimationFrame(_))};function B(){cancelAnimationFrame(S),_(0),u.dispatchEvent(new Event("zui-redraw"))}return B(),z.addEventListener("change",B),()=>{cancelAnimationFrame(S),z.removeEventListener("change",B)}}export{Ot as L,Wt as S,zt as a,Ht as b,Gt as c,_t as m,Yt as p,Ft as u};
