// Adapted from One More Think Liquid Glass Tabs (MIT). See LICENSE.
export function stepSpring(s, target, { omega, zeta }, dt) {
    const d = s.x - target;
    if (zeta > 0.9995) {
        const b = s.v + omega * d;
        const e = Math.exp(-omega * dt);
        s.x = target + (d + b * dt) * e;
        s.v = (s.v - omega * b * dt) * e;
    } else {
        const wd = omega * Math.sqrt(1 - zeta * zeta);
        const b = (s.v + zeta * omega * d) / wd;
        const e = Math.exp(-zeta * omega * dt);
        const cos = Math.cos(wd * dt);
        const sin = Math.sin(wd * dt);
        const x = (d * cos + b * sin) * e;
        s.x = target + x;
        s.v = e * wd * (b * cos - d * sin) - zeta * omega * x;
    }
    const scale = Math.max(1, Math.abs(target));
    const settled = Math.abs(s.x - target) < 5e-4 * scale && Math.abs(s.v) < 0.005 * scale;
    if (settled) {
        s.x = target;
        s.v = 0;
    }
    return !settled;
}
export const GLOW = {
    amount: 3.55,
    stack: 3,
    select: 0.45,
    selectReach: 1.6,
    selectSpread: 1.2,
    selectLeave: 0.5,
    reach: 1.65,
    spread: 3,
    hold: 0.2,
    riseSpeed: 60,
    fadeSpeed: 5.5,
    spreadSpeed: 5,
    cover: 0.9,
    coverUntil: 0.1,
    coverFadeSpeed: 10,
    halo: 0.35
};
export const MIRROR = {
    line: 1,
    band: 0.7,
    depth: 0.58,
    fall: 1,
    soft: 1,
    gain: 1.8,
    dim: 0.65,
    reach: 0.55,
    reachMin: 24,
    reachMax: 96,
    near: 0.25,
    mid: 0.35,
    far: 0.4,
    bounce: 0.6,
    tint: 1
};
export const GLOW_SMALL = {
    ...GLOW,
    reach: 0.7,
    spread: 0.7,
    riseSpeed: 24,
    coverUntil: 0.5
};
export const MORPH_GLOW = {
    ...GLOW,
    stack: 3.5,
    hold: 0.5
};
export const MORPH_GLOW_SMALL = {
    ...GLOW_SMALL,
    stack: MORPH_GLOW.stack,
    hold: MORPH_GLOW.hold
};
export const LIGHT = {
    on: true,
    strength: 0.3,
    strengthDark: 0.16,
    press: 1,
    size: 0.9,
    sizeMin: 36,
    sizeMax: 180,
    rise: 0.24,
    riseBounce: 0.2,
    fade: 0.42
};
export const SPRINGS = {
    press: {
        omega: 16,
        zeta: 0.6
    },
    hoverX: {
        omega: 17,
        zeta: 0.42
    },
    hoverY: {
        omega: 12,
        zeta: 0.34
    },
    dropletOut: {
        omega: 5,
        zeta: 0.72
    },
    dropletIn: {
        omega: 13,
        zeta: 0.7
    },
    slide: {
        omega: 14,
        zeta: 0.75
    },
    drag: {
        omega: 40,
        zeta: 0.999
    }
};
export const PULL = {
    on: true,
    smallUntil: 72,
    smallReach: 4,
    smallReachPerPx: 0.15,
    reach: 3,
    reachPerPx: 0.04,
    reachMax: 10,
    resistance: 0.55,
    follow: 0.18,
    followPerPx: 5e-4,
    release: 0.5,
    releaseBounce: 0.42,
    stretch: 0.5,
    stretchPerSpeed: 7e-5,
    stretchPerDrift: 5e-5,
    smallStretchMax: 0.2,
    stretchMax: 0.12,
    driftIn: 12,
    driftOut: 10
};
export const COHESION = {
    on: true,
    reach: 1.2,
    reachMin: 2,
    reachMax: 6,
    light: 0.07,
    lightFade: 1
};
export function cohesionSoftness(height) {
    if (!COHESION.on) return 0;
    return Math.min(Math.max(COHESION.reach * height, COHESION.reachMin), Math.max(COHESION.reachMin, COHESION.reachMax));
}
export const HANDED_ON = new WeakSet();
export function rubberBand(offset, limit, resistance = 0.55) {
    if (!(limit > 0)) return 0;
    return Math.sign(offset) * limit * (1 - 1 / (Math.abs(offset) * resistance / limit + 1));
}
export const GOOEY = {
    weight: 6,
    openSpeed: 11,
    openDamping: 1,
    closeSpeed: 26,
    detachAt: 0.1,
    snapSpeed: 5.6,
    neckSoftness: 50,
    neckPull: 11,
    kick: 6,
    recoilSpeed: 4,
    recoilDamping: 1,
    triggerJolt: 0,
    panelJolt: 0,
    triggerSag: 6,
    itemsAt: 0.85,
    itemsGap: 0.06,
    itemsFade: 0.22,
    smallNeckSoftness: 14,
    smallEdgeFade: 1,
    smallEdgeReach: 0.5,
    smallNeck: 0.6,
    smallNeckWide: 1.2
};
export const MORPH = {
    openSpeed: 30,
    openDamping: 1,
    crossSpeed: 16,
    crossDamping: 0.58,
    pinch: 0,
    calmSpeed: 12,
    closePace: 1.7,
    labelOut: 0.02,
    contentFade: 0.75,
    labelBlur: 0,
    contentBlur: 5.5,
    zoom: 1,
    gooey: 0,
    softness: 40,
    seed: 1,
    cornersFrom: 0.3,
    weight: 8,
    kick: 8,
    swingSpeed: 17.5,
    swingDamping: 0.6,
    throw: 80,
    openDelay: 0.1,
    drop: 60,
    dropDelay: 0.2,
    dropSpeed: 9,
    dropDamping: 1,
    closeDelay: 0,
    closeSoft: 1,
    closeSpeed: 14,
    closeFade: 0.12,
    closeGlowReach: 1,
    closeKick: 1,
    frostFrom: 0,
    frostTo: 0.05
};
export const MENU = {
    open: 0.42,
    openBounce: 0.18,
    close: 0.32,
    closeBounce: 0.1,
    lead: 1.6,
    follow: 1.4,
    round: 0.34,
    roundFrom: 0.35,
    roundUntil: 0.8,
    labelFrom: 0.02,
    labelTo: 0.3,
    labelBlur: 3,
    contentFrom: 0.4,
    contentTo: 0.9,
    closeFade: 0.12,
    contentBlur: 6,
    frostFrom: 0,
    frostTo: 0.3
};
export const lerp = (a, b, t)=>a + (b - a) * t;
export const clamp = (v, a = 0, b = 1)=>Math.max(a, Math.min(b, v));
export const smooth = (a, b, v)=>{
    const t = clamp((v - a) / (b - a));
    return t * t * (3 - 2 * t);
};
export const mixRgb = (a, b, t)=>[
        lerp(a[0], b[0], t),
        lerp(a[1], b[1], t),
        lerp(a[2], b[2], t)
    ];
export const rgbCss = (c)=>`rgb(${Math.round(c[0] * 255)} ${Math.round(c[1] * 255)} ${Math.round(c[2] * 255)})`;
const isVisibleColor = (c)=>!!c && c !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(c) && !/\/\s*0\)$/.test(c);
export function surfaceColorOf(el) {
    for(let a = el; a; a = a.parentElement){
        const c = getComputedStyle(a).backgroundColor;
        if (isVisibleColor(c)) return c;
    }
    return getComputedStyle(document.documentElement).colorScheme.includes('dark') ? 'black' : 'white';
}
export const DESIGN_HEIGHT = 120;
const VERTEX = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;
const FRAGMENT = `#version 300 es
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
`;
function createEngine() {
    const glCanvas = document.createElement('canvas');
    const gl = glCanvas.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false
    });
    if (!gl) return null;
    const compile = (type, src)=>{
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (gl.getShaderParameter(s, gl.COMPILE_STATUS)) return s;
        console.warn('[liquid-glass] shader failed to compile', gl.getShaderInfoLog(s));
        return null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return null;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1,
        -1,
        3,
        -1,
        -1,
        3
    ]), gl.STATIC_DRAW);
    const attr = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
    const layer = ()=>{
        const canvas = document.createElement('canvas');
        return {
            canvas,
            ctx: canvas.getContext('2d')
        };
    };
    const texture = (mipmapped)=>{
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mipmapped ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
        if (mipmapped) gl.generateMipmap(gl.TEXTURE_2D);
        return tex;
    };
    const back = layer();
    const front = layer();
    if (!back.ctx || !front.ctx) return null;
    const painted = new Map();
    const around = layer();
    if (!around.ctx) return null;
    const pictured = [];
    const mirrored = new Map();
    const AROUND_SCALE = 0.5;
    const AROUND_EVERY = 400;
    const AROUND_WAIT = 2000;
    let busy = false;
    let ranLast = false;
    const blank = {
        back: texture(true),
        front: texture(false)
    };
    const REPAINT_EVERY = 120;
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.uniform1i(gl.getUniformLocation(program, 'uBack'), 0);
    gl.uniform1i(gl.getUniformLocation(program, 'uFront'), 1);
    gl.uniform1i(gl.getUniformLocation(program, 'uAround'), 2);
    const locations = new Map();
    const u = (name)=>{
        if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
        return locations.get(name) ?? null;
    };
    const sent = [];
    const set = (name, a, b, c, d)=>{
        const at = u(name);
        if (b === undefined) gl.uniform1f(at, a);
        else if (c === undefined) gl.uniform2f(at, a, b);
        else if (d === undefined) gl.uniform3f(at, a, b, c);
        else gl.uniform4f(at, a, b, c, d);
        sent.push(a, b ?? 0, c ?? 0, d ?? 0);
    };
    const shown = new WeakMap();
    const views = new Set();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let dead = false;
    const probeCanvas = document.createElement('canvas');
    probeCanvas.width = probeCanvas.height = 1;
    const probe = probeCanvas.getContext('2d', {
        willReadFrequently: true
    });
    const ABSOLUTE = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i;
    const resolved = new Map();
    const resolveColor = (css)=>{
        if (!probe) return [
            1,
            1,
            1,
            1
        ];
        const fixed = ABSOLUTE.test(css) && !/currentcolor/i.test(css);
        const known = fixed ? resolved.get(css) : undefined;
        if (known) return [
            known[0],
            known[1],
            known[2],
            known[3]
        ];
        const span = document.createElement('span');
        span.style.color = css;
        document.body.appendChild(span);
        const computed = getComputedStyle(span).color;
        span.remove();
        probe.clearRect(0, 0, 1, 1);
        probe.fillStyle = computed;
        probe.fillRect(0, 0, 1, 1);
        const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
        if (fixed) {
            if (resolved.size > 400) resolved.clear();
            resolved.set(css, [
                r / 255,
                g / 255,
                b / 255,
                a / 255
            ]);
        }
        return [
            r / 255,
            g / 255,
            b / 255,
            a / 255
        ];
    };
    const pointer = {
        x: 0,
        y: 0,
        active: false,
        moved: false,
        mix: 0
    };
    const beam = {
        x: 0,
        y: 0,
        over: null,
        id: -1
    };
    const lights = new Map();
    let relit = false;
    const hostOf = (v)=>v.canvas.parentElement;
    const onBlob = (s)=>!!s.blob && Math.abs(beam.x - (s.sx - s.bodyX + s.blob.x)) <= s.blob.hx && Math.abs(beam.y - (s.sy + s.blob.y)) <= s.blob.hy;
    const under = (v, s)=>{
        if ((Math.abs(beam.x - s.sx) > s.hx || Math.abs(beam.y - s.sy) > s.hy) && !onBlob(s)) return false;
        if (s.free) return true;
        const host = hostOf(v);
        return !!host && beam.over instanceof Node && host.contains(beam.over) && !host.matches(':disabled, [data-disabled], [aria-disabled="true"]');
    };
    const innermost = (v)=>{
        const host = hostOf(v);
        for (const [other, s] of lights){
            const inner = hostOf(other);
            if (other !== v && !s.free && other.visible && host && inner && inner !== host && host.contains(inner) && under(other, s)) return false;
        }
        return true;
    };
    const stepLight = (v, dt, still)=>{
        const s = lights.get(v);
        if (!s) return false;
        const held = s.press || s.key;
        const target = LIGHT.on && held ? LIGHT.press : 0;
        if (still) {
            const changed = s.glow.x !== target;
            s.glow.x = target;
            s.glow.v = 0;
            return changed;
        }
        return stepSpring(s.glow, target, held ? {
            omega: 2 * Math.PI / Math.max(LIGHT.rise, 0.01),
            zeta: clamp(1 - LIGHT.riseBounce, 0.05, 1)
        } : {
            omega: 2 * Math.PI / Math.max(LIGHT.fade, 0.01),
            zeta: 1
        }, dt);
    };
    const CHOICES = ':is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])';
    const flashes = new Map();
    const flashTune = (small)=>{
        if (small <= 0) return GLOW;
        if (small >= 1) return GLOW_SMALL;
        const mixed = {
            ...GLOW
        };
        for (const name of Object.keys(mixed))mixed[name] = lerp(GLOW[name], GLOW_SMALL[name], small);
        return mixed;
    };
    const flash = (v, x, y, choice)=>{
        const host = hostOf(v);
        if (!host) return null;
        let f = flashes.get(v);
        if (!f) flashes.set(v, f = {
            glow: {
                x: 0,
                v: 0
            },
            spread: {
                x: 0,
                v: 0
            },
            x: 0,
            y: 0,
            hold: 0,
            level: 0,
            small: 0,
            height: 0,
            by: -1,
            key: false,
            choice: false
        });
        const r = host.getBoundingClientRect();
        if (f.glow.x < 0.08) f.spread.x = f.spread.v = 0;
        f.x = x === undefined ? 0 : clamp(x - (r.left + r.width / 2), -r.width / 2, r.width / 2);
        f.y = y === undefined ? 0 : clamp(y - (r.top + r.height / 2), -r.height / 2, r.height / 2);
        f.choice = !!choice;
        f.height = (choice ?? host).offsetHeight;
        f.small = choice ? 0 : 1 - smooth(2, 2.4, host.offsetWidth / Math.max(f.height, 1));
        const tune = flashTune(f.small);
        f.level = Math.min(Math.max(f.glow.x, 0) + (choice ? tune.select : 1), tune.stack);
        f.hold = tune.hold;
        wake();
        return f;
    };
    const stepFlash = (v, dt, still)=>{
        const f = flashes.get(v);
        if (!f) return false;
        if (still) {
            const changed = f.glow.x !== 0;
            f.glow.x = f.glow.v = f.spread.x = f.spread.v = f.hold = 0;
            return changed;
        }
        const lit = f.by !== -1 || f.key || f.hold > 0;
        const holding = f.hold > 0;
        f.hold = Math.max(0, f.hold - dt);
        const tune = flashTune(f.small);
        const a = stepSpring(f.glow, lit ? f.level : 0, {
            omega: lit ? tune.riseSpeed : tune.fadeSpeed,
            zeta: 1
        }, dt);
        const b = stepSpring(f.spread, lit || f.glow.x > 0.004 ? 1 : 0, {
            omega: tune.spreadSpeed,
            zeta: 1
        }, dt);
        return holding || a || b && f.glow.x > 0.004;
    };
    const flashOf = (v)=>{
        const f = flashes.get(v);
        if (!f || f.glow.x <= 0.004) return undefined;
        const tune = flashTune(f.small);
        const k = Math.max(0.5, v.grow ?? 1);
        const far = clamp(f.spread.x);
        const reach = f.choice ? tune.selectReach + tune.selectSpread * far : tune.reach + tune.spread * far;
        return {
            x: f.x / k,
            y: f.y / k,
            r: f.height * reach,
            amount: Math.max(0, f.glow.x) * tune.amount,
            blob: 1
        };
    };
    const pulls = new Map();
    const pulledOf = (v)=>{
        let p = pulls.get(v);
        if (!p) pulls.set(v, p = {
            x: {
                x: 0,
                v: 0
            },
            y: {
                x: 0,
                v: 0
            },
            by: null,
            driftX: 0,
            driftY: 0,
            own: null,
            moved: '',
            scaled: ''
        });
        return p;
    };
    const restOf = (host, p)=>{
        const r = host.getBoundingClientRect();
        return {
            x: r.left + r.width / 2 - p.x.x,
            y: r.top + r.height / 2 - p.y.x
        };
    };
    const letGo = (v, p)=>{
        p.by = null;
        v.held = false;
    };
    const stepPull = (v, dt, still)=>{
        const p = pulls.get(v);
        if (!p && v.grow === undefined) return false;
        const host = hostOf(v);
        if (!host) return false;
        const s = p ?? pulledOf(v);
        if (s.by && (v.pull !== true || !PULL.on)) letGo(v, s);
        let sx = 1;
        let sy = 1;
        let moving = false;
        if (still) {
            s.x.x = s.x.v = s.y.x = s.y.v = s.driftX = s.driftY = 0;
        } else if (s.by || s.x.x !== 0 || s.y.x !== 0 || s.x.v !== 0 || s.y.v !== 0 || s.driftX !== 0 || s.driftY !== 0) {
            const w = Math.max(host.offsetWidth, 1);
            const h = Math.max(host.offsetHeight, 1);
            const size = Math.max(w, h);
            const small = size <= PULL.smallUntil;
            let tx = 0;
            let ty = 0;
            const by = s.by;
            if (by) {
                const at = restOf(host, s);
                const dx = small ? by.nowX - by.x - (at.x - by.cx) : by.nowX - clamp(by.nowX, at.x - w / 2, at.x + w / 2);
                const dy = small ? by.nowY - by.y - (at.y - by.cy) : by.nowY - clamp(by.nowY, at.y - h / 2, at.y + h / 2);
                const limit = small ? PULL.smallReach + PULL.smallReachPerPx * size : Math.min(PULL.reachMax, PULL.reach + PULL.reachPerPx * size);
                tx = rubberBand(dx, limit, PULL.resistance);
                ty = rubberBand(dy, limit, PULL.resistance);
                if (dt > 0) {
                    s.driftX += ((at.x - by.lastX) / dt - s.driftX) * Math.min(1, dt * PULL.driftIn);
                    s.driftY += ((at.y - by.lastY) / dt - s.driftY) * Math.min(1, dt * PULL.driftIn);
                }
                by.lastX = at.x;
                by.lastY = at.y;
            } else {
                s.driftX = Math.abs(s.driftX) < 1 ? 0 : s.driftX * Math.exp(-dt * PULL.driftOut);
                s.driftY = Math.abs(s.driftY) < 1 ? 0 : s.driftY * Math.exp(-dt * PULL.driftOut);
            }
            const spring = by ? {
                omega: 2 * Math.PI / (PULL.follow + PULL.followPerPx * by.size),
                zeta: 1
            } : {
                omega: 2 * Math.PI / PULL.release,
                zeta: 1 - PULL.releaseBounce
            };
            const mx = stepSpring(s.x, tx, spring, dt);
            const my = stepSpring(s.y, ty, spring, dt);
            const most = small ? PULL.smallStretchMax : PULL.stretchMax;
            const along = (pull, length, drift)=>Math.min(most, PULL.stretch * Math.abs(pull.x) / length + PULL.stretchPerSpeed * Math.abs(pull.v) + PULL.stretchPerDrift * Math.abs(drift));
            const kx = along(s.x, w, s.driftX);
            const ky = along(s.y, h, s.driftY);
            sx = (1 + kx) / Math.sqrt(1 + ky);
            sy = (1 + ky) / Math.sqrt(1 + kx);
            moving = !!by || mx || my || s.driftX !== 0 || s.driftY !== 0;
        }
        const on = Math.abs(s.x.x) > 0.01 || Math.abs(s.y.x) > 0.01;
        const px = `${s.x.x.toFixed(3)}px`;
        const py = `${s.y.x.toFixed(3)}px`;
        const moved = !on ? '' : s.own ? `calc(${s.own[0]} + ${px}) calc(${s.own[1] ?? '0px'} + ${py})` : `${px} ${py}`;
        const grow = v.grow ?? 1;
        const even = Math.abs(sx - 1) < 1e-4 && Math.abs(sy - 1) < 1e-4;
        const scaled = even ? grow === 1 ? '' : grow.toFixed(4) : `${(grow * sx).toFixed(5)} ${(grow * sy).toFixed(5)}`;
        if (moved !== s.moved || scaled !== s.scaled) moving = true;
        if (moved !== s.moved) host.style.translate = s.moved = moved;
        if (scaled !== s.scaled) host.style.scale = s.scaled = scaled;
        const at = v.pulled ?? (v.pulled = {
            x: 0,
            y: 0,
            sx: 1,
            sy: 1
        });
        at.x = on ? s.x.x : 0;
        at.y = on ? s.y.x : 0;
        at.sx = even ? 1 : sx;
        at.sy = even ? 1 : sy;
        return moving;
    };
    const aimOf = (m)=>{
        const dx = pointer.x - m.screenX;
        const dy = pointer.y - m.screenY;
        const d = Math.hypot(dx, dy);
        const mix = m.cursorLight ? pointer.mix : 0;
        const aim = mix > 0 && d > 0.5 ? Math.round(Math.atan2(dy, dx) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2;
        return {
            aim,
            mix
        };
    };
    const shineOf = (lit, m)=>{
        const shine = LIGHT.on && m.pointerLight !== false ? clamp(lit.glow.x) : 0;
        if (shine <= 0) return null;
        const pageL = 0.2126 * m.surface[0] + 0.7152 * m.surface[1] + 0.0722 * m.surface[2];
        const side = lit.onBlob && lit.blob ? Math.max(lit.blob.hx, lit.blob.hy) : Math.max(m.hx, m.hy);
        const span = clamp(LIGHT.size * 2 * side, LIGHT.sizeMin, Math.max(LIGHT.sizeMin, LIGHT.sizeMax));
        return [
            lit.x,
            lit.y,
            span,
            shine * clamp(lerp(LIGHT.strengthDark, LIGHT.strength, smooth(0.25, 0.6, pageL)))
        ];
    };
    const NEAR = 4;
    const NEAR_NAMES = Array.from({
        length: NEAR
    }, (_, i)=>[
            'uNear',
            'uNearShape',
            'uNearTint',
            'uNearLine',
            'uNearLook',
            'uNearShade',
            'uNearMirror',
            'uNearGlow',
            'uNearLight'
        ].map((name)=>`${name}[${i}]`));
    const NEAR_PAIR = Array.from({
        length: NEAR
    }, (_, i)=>`uNearPair[${i}]`);
    const NEAR_VALUES = NEAR_NAMES[0].length * 4 + 2;
    const mirrorOf = (m)=>m.refraction ? m.strength * Math.max(0, m.tune?.mirror ?? 1) * clamp((1 - m.refraction.frost) / 0.4) : 0;
    const mirrorShapeOf = (m)=>{
        const reached = m.reflection ? clamp(m.reflection.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax)) : 0;
        const deep = Math.max(0.01, MIRROR.depth) * Math.max(1, Math.min(m.hx, m.hy, reached || Infinity));
        return {
            deep,
            reach: mirrorOf(m) > 0 && m.reflection ? reached : 0,
            soft: Math.max(0, MIRROR.soft) * reached
        };
    };
    const nears = new Map();
    let shownButtons = new Set();
    let meltsChanged = false;
    const measure = (v, m)=>{
        const host = hostOf(v);
        if (!host || !m || m.width < 2 || m.height < 2) return null;
        const g = m.scale && m.scale > 0 ? m.scale : 1;
        const radius = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5));
        const band = m.refraction ? (m.band ?? 0) * m.unit : 0;
        return {
            v,
            m,
            host,
            g,
            sx: m.screenX,
            sy: m.screenY,
            x: m.screenX + m.bodyX * g,
            y: m.screenY,
            hx: Math.max(m.hx, 0.5 * m.unit) * g,
            hy: Math.max(m.hy, 0.5 * m.unit) * g,
            r: radius * g,
            fr: Math.min(Math.max(radius, band), Math.max(0, Math.min(m.hx, m.hy) - 0.5)) * g,
            rest: DESIGN_HEIGHT * m.unit * g,
            du: m.unit * g
        };
    };
    const nearValues = (a, b, k, join, out)=>{
        const to = 1 / a.du;
        const m = b.m;
        const r = m.refraction;
        const width = m.border ? Math.max(0, m.borderWidth ?? 1) : 0;
        const line = m.border ?? m.color;
        out.push((b.x - a.sx) * to, (b.y - a.sy) * to, b.hx * to, b.hy * to);
        out.push(b.r * to, b.fr * to, Math.max(k * to, 1e-3), Math.max(m.bevel, 2) * b.du * to);
        out.push(m.color[0], m.color[1], m.color[2], r ? clamp(r.frost) : 0);
        out.push(line[0], line[1], line[2], width > 0 ? clamp(m.borderAlpha ?? 1) : 0);
        out.push((r?.refract ?? 0) * b.du * to, r ? 1 : 0, width * b.g * to, aimOf(m).aim);
        out.push(m.shadow * m.strength, m.shadowSoftness * b.du * to, m.shadowOffset * b.du * to, b.du * to);
        const shapeB = mirrorShapeOf(m);
        const mine = mirrorOf(a.m);
        out.push(shapeB.deep * b.g * to, shapeB.reach * b.g * to, shapeB.soft * b.g * to, mine > 0 ? mirrorOf(m) / mine : 0);
        const glow = m.glow ?? flashOf(b.v);
        if (glow) out.push((b.sx + glow.x * b.g - a.sx) * to, (b.sy + glow.y * b.g - a.sy) * to, glow.r * b.g * to, Math.max(0, glow.amount));
        else out.push(0, 0, 1, 0);
        const lit = lights.get(b.v);
        const light = lit ? shineOf(lit, m) : null;
        if (light) out.push((b.sx + light[0] * b.g - a.sx) * to, (b.sy + light[1] * b.g - a.sy) * to, light[2] * b.g * to, light[3]);
        else out.push(0, 0, 1, 0);
        out.push(a.host.compareDocumentPosition(b.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, join);
    };
    const cohere = (lensOf)=>{
        const pool = [];
        const showing = new Set();
        for (const v of views){
            if (v.button !== true || !v.visible) continue;
            showing.add(v);
            let m = lensOf.get(v);
            if (m === undefined) lensOf.set(v, m = v.lens(false));
            const at = measure(v, m);
            if (at) pool.push(at);
        }
        shownButtons = showing;
        const changed = new Set();
        const regrouped = new Set();
        const melted = new Set();
        for (const a of pool){
            const found = [];
            for (const b of pool){
                if (b === a || a.host.contains(b.host) || b.host.contains(a.host)) continue;
                const soft = cohesionSoftness(Math.min(a.rest, b.rest));
                if (soft <= 0) continue;
                const gap = Math.max(Math.abs(b.x - a.x) - a.hx - b.hx, Math.abs(b.y - a.y) - a.hy - b.hy);
                const k = soft * (1 - smooth(0.5, 1, gap / soft));
                if (k > 0.05) found.push({
                    b,
                    gap,
                    k,
                    join: (1 - smooth(soft / 4, soft / 2, gap)) * clamp(COHESION.light)
                });
            }
            found.sort((p, q)=>p.gap - q.gap);
            const values = [];
            const hosts = [];
            for (const { b, k, join } of found.slice(0, NEAR)){
                nearValues(a, b, k, join, values);
                hosts.push(b.host);
            }
            const was = nears.get(a.v);
            if ((was?.length ?? 0) !== values.length || values.some((x, i)=>x !== was[i])) changed.add(a.v);
            if (values.length) {
                nears.set(a.v, values);
                melted.add(a.v);
            } else nears.delete(a.v);
            const before = a.v.near ?? [];
            if (before.length !== hosts.length || hosts.some((h)=>!before.includes(h))) {
                a.v.near = hosts.length ? hosts : undefined;
                regrouped.add(a.v);
            }
        }
        for (const v of [
            ...nears.keys()
        ]){
            if (melted.has(v)) continue;
            nears.delete(v);
            changed.add(v);
        }
        return {
            changed,
            regrouped
        };
    };
    const draw = (v, refresh, repaint, read)=>{
        const m = read !== undefined ? read : v.lens(refresh);
        let on = shown.get(v);
        if (!on) shown.set(v, on = {
            sent: [],
            box: ''
        });
        if (!m || m.width < 2 || m.height < 2) {
            v.ctx.clearRect(0, 0, v.canvas.width, v.canvas.height);
            on.sent.length = 0;
            return;
        }
        const box = `${m.left}|${m.top}|${m.width}|${m.height}`;
        if (box !== on.box) {
            on.box = box;
            const st = v.canvas.style;
            st.left = `${m.left}px`;
            st.top = `${m.top}px`;
            st.width = `${m.width}px`;
            st.height = `${m.height}px`;
        }
        const dpr = Math.min(window.devicePixelRatio || 1, 3);
        const devW = Math.max(2, Math.round(m.width * dpr));
        const devH = Math.max(2, Math.round(m.height * dpr));
        if (v.canvas.width !== devW || v.canvas.height !== devH) {
            v.canvas.width = devW;
            v.canvas.height = devH;
            on.sent.length = 0;
        }
        if (glCanvas.width < devW || glCanvas.height < devH) {
            glCanvas.width = Math.max(glCanvas.width, devW);
            glCanvas.height = Math.max(glCanvas.height, devH);
        }
        gl.viewport(0, 0, devW, devH);
        const unit = m.unit;
        const r = m.refraction;
        let fresh = true;
        if (r) {
            let p = painted.get(v);
            if (!p) painted.set(v, p = {
                back: texture(true),
                front: texture(false),
                w: 0,
                h: 0,
                at: 0
            });
            const now = performance.now();
            const sized = p.w === devW && p.h === devH;
            const fronted = r.paint.length > 1;
            fresh = !repaint && sized && now - p.at < REPAINT_EVERY;
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, p.back);
            if (!fresh) {
                for (const l of fronted ? [
                    back,
                    front
                ] : [
                    back
                ]){
                    if (l.canvas.width !== devW || l.canvas.height !== devH) {
                        l.canvas.width = devW;
                        l.canvas.height = devH;
                    }
                    l.ctx.setTransform(1, 0, 0, 1, 0, 0);
                    l.ctx.clearRect(0, 0, devW, devH);
                    l.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                }
                fresh = r.paint(back.ctx, front.ctx) === false && sized;
            }
            if (!fresh) {
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, back.canvas);
                gl.generateMipmap(gl.TEXTURE_2D);
            }
            gl.activeTexture(gl.TEXTURE1);
            gl.bindTexture(gl.TEXTURE_2D, fronted ? p.front : blank.front);
            if (!fresh) {
                if (fronted) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, front.canvas);
                p.w = devW;
                p.h = devH;
                p.at = now;
            }
        } else {
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, blank.back);
            gl.activeTexture(gl.TEXTURE1);
            gl.bindTexture(gl.TEXTURE_2D, blank.front);
        }
        sent.length = 0;
        const clear = r ? clamp((1 - r.frost) / 0.4) : 0;
        const mirror = m.strength * Math.max(0, m.tune?.mirror ?? 1) * clear;
        const f = mirror > 0 ? m.reflection : undefined;
        if (refresh && m.reflection && !f) {
            const idle = mirrored.get(v);
            if (idle) idle.due = true;
        }
        gl.activeTexture(gl.TEXTURE2);
        if (f) {
            let a = mirrored.get(v);
            if (!a) mirrored.set(v, a = {
                tex: texture(true),
                w: 0,
                h: 0,
                at: 0,
                left: 0,
                top: 0,
                reach: 0,
                due: true,
                timer: 0,
                busy: false
            });
            const taken = a;
            const reach = clamp(f.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax));
            const aw = Math.max(2, Math.ceil((m.width + 2 * reach) * AROUND_SCALE));
            const ah = Math.max(2, Math.ceil((m.height + 2 * reach) * AROUND_SCALE));
            const now = performance.now();
            gl.bindTexture(gl.TEXTURE_2D, a.tex);
            if (refresh || f.live && repaint || a.w !== aw || a.h !== ah || a.reach !== reach) a.due = true;
            if (a.due && a.w && busy && !f.live && now - a.at < AROUND_WAIT) {
                a.busy = true;
            } else if (a.due && a.w && now - a.at < AROUND_EVERY) {
                if (!a.timer) a.timer = window.setTimeout(()=>{
                    taken.timer = 0;
                    if (mirrored.get(v) !== taken) return;
                    v.repaint = true;
                    wake();
                }, AROUND_EVERY - (now - a.at));
            } else if (a.due) {
                a.due = false;
                if (around.canvas.width !== aw || around.canvas.height !== ah) {
                    around.canvas.width = aw;
                    around.canvas.height = ah;
                }
                const c = around.ctx;
                c.setTransform(1, 0, 0, 1, 0, 0);
                c.clearRect(0, 0, aw, ah);
                c.setTransform(AROUND_SCALE, 0, 0, AROUND_SCALE, reach * AROUND_SCALE, reach * AROUND_SCALE);
                f.paint(c, reach);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, around.canvas);
                gl.generateMipmap(gl.TEXTURE_2D);
                a.w = aw;
                a.h = ah;
                a.at = now;
                a.left = m.left;
                a.top = m.top;
                a.reach = reach;
                pictured.push(a);
                fresh = false;
            }
            set('uAroundBox', (a.left - m.left - a.reach) / unit, (a.top - m.top - a.reach) / unit, a.w / AROUND_SCALE / unit, a.h / AROUND_SCALE / unit);
            set('uAroundScale', AROUND_SCALE * unit);
            set('uReach', reach / unit);
        } else {
            gl.bindTexture(gl.TEXTURE_2D, blank.back);
            set('uAroundBox', 0, 0, 1, 1);
            set('uAroundScale', 1);
            set('uReach', 0);
        }
        set('uTextured', r ? 1 : 0);
        set('uRefract', r?.refract ?? 0);
        set('uMag', r?.magnify ?? 0);
        set('uDisp', r?.dispersion ?? 0);
        set('uLabelPress', r?.labelPress ?? 0);
        set('uRestInk', ...(r?.restInk ?? [1, 1, 1]));
        set('uBlurCenter', r?.blurCenter ?? 0);
        set('uBlurEdge', r?.blurEdge ?? 0);
        set('uBlurShift', Math.log2(Math.max(unit * dpr / 2.27, 1e-3)));
        set('uFrost', r?.frost ?? 0);
        set('uFrostBlur', Math.max(0, r?.blur ?? 0) / unit);
        set('uFrostMix', clamp(r?.blurMix ?? 1));
        const radial = Math.max(0, r?.radial ?? 0);
        set('uRadial', radial * window.innerWidth / unit, radial * window.innerHeight / unit);
        set('uCssPx', 1 / unit);
        set('uSize', devW, devH);
        set('uUnit', unit * dpr);
        set('uDevicePx', 1 / (unit * dpr));
        set('uCenter', m.cx / unit, m.cy / unit);
        set('uHalf', Math.max(m.hx / unit, 0.5), Math.max(m.hy / unit, 0.5));
        const radius = Math.max(0, Math.min(m.radius, m.hx - 0.5, m.hy - 0.5) / unit);
        set('uRadius', radius);
        const band = r ? m.band ?? 0 : 0;
        set('uBand', band);
        set('uFieldRadius', Math.min(Math.max(radius, band), Math.max(0, (Math.min(m.hx, m.hy) - 0.5) / unit)));
        set('uBodyX', m.bodyX / unit);
        set('uDrop', (m.droplet?.x ?? 0) / unit, (m.droplet?.r ?? 0) / unit, (m.droplet?.k ?? 0) / unit);
        const blob = m.blob;
        set('uBlob', (blob?.x ?? 0) / unit, (blob?.y ?? 0) / unit, (blob?.hx ?? 0) / unit, (blob?.hy ?? 0) / unit);
        set('uBlobShape', (blob?.r ?? 0) / unit, (blob?.k ?? 0) / unit);
        set('uBlobNeck', (blob?.neck?.x ?? 0) / unit, (blob?.neck?.w ?? 0) / unit);
        set('uBlobFade', blob?.fade?.amount ?? 0, blob?.fade?.reach ?? 0.5);
        const mat = blob?.material;
        set('uBlobMat', clamp(mat?.frost ?? 0), Math.max(0, mat?.blur ?? 0) / unit, Math.max(0.05, mat?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, mat?.bendDepth ?? 1));
        set('uBlobLine', Math.max(0, mat?.borderWidth ?? 0) / unit, clamp(mat?.borderAlpha ?? 0), mat ? 1 : 0);
        set('uBevel', Math.max(m.bevel, 2));
        const k = m.tune ?? {};
        set('uRim', 0.55 * m.strength * (k.rim ?? 1));
        set('uCaustic', 0.08 * m.strength * (k.caustic ?? 1));
        set('uInner', 0.1 * m.strength * (k.inner ?? 1));
        set('uTopRefl', 0.3 * m.strength * (k.reflection ?? 1));
        set('uTopBase', 0.02 * m.strength * (k.reflection ?? 1));
        set('uRimWidth', Math.max(0.05, k.rimWidth ?? 1));
        set('uFresnel', 0.02 * (k.fresnel ?? 1));
        const reached = m.reflection ? clamp(m.reflection.height * MIRROR.reach, MIRROR.reachMin, Math.max(MIRROR.reachMin, MIRROR.reachMax)) : 0;
        const deep = Math.max(0.01, MIRROR.depth) * Math.max(1, Math.min(m.hx, m.hy, reached || Infinity)) / unit;
        set('uMirror', clamp(MIRROR.line) * mirror, MIRROR.band * mirror, deep, clamp(MIRROR.dim));
        set('uSoft', Math.max(0, MIRROR.soft) * reached / unit);
        const shares = Math.max(MIRROR.near + MIRROR.mid + MIRROR.far, 1e-3);
        set('uSeen', MIRROR.near / shares, MIRROR.mid / shares, MIRROR.far / shares, Math.max(0, MIRROR.gain));
        set('uBounce', Math.max(0, MIRROR.bounce), clamp(MIRROR.tint) * clear);
        set('uFall', Math.max(0.05, MIRROR.fall));
        set('uBendCurve', Math.max(0.05, k.bendCurve ?? 1.6));
        set('uEdgeBand', 0.35 * Math.max(0.05, k.bendDepth ?? 1));
        set('uSaturation', Math.max(0, k.saturation ?? 1));
        set('uFrostEdge', Math.max(0.05, k.frostEdge ?? 1));
        set('uShadow', m.shadow * m.strength);
        set('uShadowSoft', m.shadowSoftness);
        set('uShadowOffset', m.shadowOffset);
        set('uSurface', ...m.surface);
        set('uColor', ...m.color);
        set('uRestingAlpha', m.restingAlpha ?? 1);
        set('uEdgeClear', m.edgeClear);
        set('uBorder', ...m.border ?? m.color);
        set('uBorderWidth', m.border ? Math.max(0, m.borderWidth ?? 1) / unit : 0);
        set('uBorderAlpha', clamp(m.borderAlpha ?? 1));
        const { aim, mix: lightMix } = aimOf(m);
        set('uLightDir', Math.cos(aim), Math.sin(aim));
        set('uLightMix', lightMix);
        const glow = m.glow ?? flashOf(v);
        set('uGlow', (glow?.x ?? 0) / unit, (glow?.y ?? 0) / unit, (glow?.r ?? 0) / unit, Math.max(0, glow?.amount ?? 0));
        set('uGlowHalo', glow?.halo ? glow.halo.around === 'blob' && blob ? 2 : 1 : 0, clamp(glow?.halo?.amount ?? 0));
        set('uGlowBlob', clamp(glow?.blob ?? 1));
        let lit = lights.get(v);
        const shared = m.lightOf && m.lightOf !== v ? lights.get(m.lightOf) : undefined;
        if (shared) {
            lit = {
                ...shared,
                x: shared.x + shared.sx - shared.bodyX - m.screenX,
                y: shared.y + shared.sy - m.screenY
            };
        } else if (LIGHT.on && m.pointerLight !== false) {
            if (!lit) {
                const host = hostOf(v);
                lit = {
                    glow: {
                        x: 0,
                        v: 0
                    },
                    x: 0,
                    y: 0,
                    press: false,
                    key: false,
                    free: !!host && getComputedStyle(host).pointerEvents === 'none',
                    sx: 0,
                    sy: 0,
                    hx: 0,
                    hy: 0,
                    bodyX: 0,
                    blob: null,
                    onBlob: false
                };
                lights.set(v, lit);
            }
            lit.sx = m.screenX + m.bodyX;
            lit.sy = m.screenY;
            lit.hx = m.hx;
            lit.hy = m.hy;
            lit.bodyX = m.bodyX;
            lit.blob = blob ? {
                x: blob.x,
                y: blob.y,
                hx: blob.hx,
                hy: blob.hy
            } : null;
            const press = lit.press || beam.id !== -1 && under(v, lit) && innermost(v);
            if (press !== lit.press) {
                relit = true;
                if (press) {
                    lit.x = beam.x - m.screenX;
                    lit.y = beam.y - m.screenY;
                    lit.onBlob = onBlob(lit) && (Math.abs(beam.x - lit.sx) > lit.hx || Math.abs(beam.y - lit.sy) > lit.hy);
                }
            }
            lit.press = press;
        }
        const light = lit ? shineOf(lit, m) : null;
        if (light) set('uLight', light[0] / unit, light[1] / unit, light[2] / unit, light[3]);
        else set('uLight', 0, 0, 1, 0);
        const near = v.button === true && COHESION.on ? nears.get(v) : undefined;
        const count = near ? Math.min(NEAR, near.length / NEAR_VALUES) : 0;
        set('uNearCount', count);
        if (count) set('uNearFade', Math.max(0.01, COHESION.lightFade));
        for(let i = 0; i < count; i++){
            const names = NEAR_NAMES[i];
            for(let j = 0; j < names.length; j++){
                const at = i * NEAR_VALUES + j * 4;
                set(names[j], near[at], near[at + 1], near[at + 2], near[at + 3]);
            }
            set(NEAR_PAIR[i], near[i * NEAR_VALUES + NEAR_VALUES - 2], near[i * NEAR_VALUES + NEAR_VALUES - 1]);
        }
        if (fresh && on.sent.length === sent.length && sent.every((value, i)=>value === on.sent[i])) return;
        on.sent = sent.slice();
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        v.ctx.clearRect(0, 0, devW, devH);
        v.ctx.drawImage(glCanvas, 0, glCanvas.height - devH, devW, devH, 0, 0, devW, devH);
        v.drawn?.();
    };
    let raf = 0;
    let last = 0;
    const frame = (now)=>{
        raf = 0;
        if (dead) return;
        const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
        last = now;
        const still = reduced.matches;
        const target = pointer.active && !still ? 1 : 0;
        const before = pointer.mix;
        pointer.mix += (target - pointer.mix) * Math.min(1, dt * 6);
        if (Math.abs(pointer.mix - target) < 0.002) pointer.mix = target;
        const relight = pointer.moved || pointer.mix !== before;
        pointer.moved = false;
        let running = pointer.mix !== target;
        busy = ranLast || running;
        const melting = COHESION.on;
        if (!melting && nears.size) {
            for (const v of nears.keys()){
                v.near = undefined;
                v.dirty = true;
            }
            nears.clear();
        }
        const due = [];
        let regroup = meltsChanged;
        meltsChanged = false;
        for (const v of views){
            const stepped = v.step(dt, still);
            const pulled = stepPull(v, dt, still);
            const moving = stepped || pulled;
            const lit = stepLight(v, dt, still);
            const flashing = stepFlash(v, dt, still);
            const glowing = lit || flashing;
            if (moving || glowing) running = busy = true;
            const melts = melting && v.button === true;
            if (melts && v.visible !== shownButtons.has(v)) regroup = true;
            if (!v.visible) continue;
            const again = v.repaint === true;
            if (moving || glowing || v.dirty || again || relight) {
                const refresh = v.dirty;
                v.dirty = false;
                v.repaint = false;
                if (melts) due.push({
                    v,
                    refresh,
                    repaint: moving || refresh || again
                });
                else draw(v, refresh, moving || refresh || again);
            }
        }
        if (melting && (due.length || regroup)) {
            const lensOf = new Map();
            for (const d of due)lensOf.set(d.v, d.v.lens(d.refresh));
            const { changed, regrouped } = cohere(lensOf);
            for (const d of due)draw(d.v, d.refresh, d.repaint || regrouped.has(d.v), lensOf.get(d.v));
            for (const v of changed)if (v.visible && !due.some((d)=>d.v === v)) draw(v, false, regrouped.has(v), lensOf.get(v));
        }
        if (relit) running = true;
        relit = false;
        if (running) for (const a of pictured)a.busy = true;
        pictured.length = 0;
        ranLast = running;
        if (running) wake();
        else {
            if (!raf) last = 0;
            let again = false;
            for (const [v, a] of mirrored){
                if (!a.busy) continue;
                a.busy = false;
                a.due = true;
                a.at = 0;
                v.repaint = true;
                again = true;
            }
            if (again) wake();
        }
    };
    const wake = ()=>{
        if (!raf && !dead) raf = requestAnimationFrame(frame);
    };
    const invalidateAll = ()=>{
        for (const v of views)v.dirty = true;
        wake();
    };
    window.addEventListener('pointermove', (e)=>{
        if (e.pointerType !== 'mouse') return;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        pointer.moved = true;
        wake();
    }, {
        passive: true
    });
    document.documentElement.addEventListener('pointerleave', ()=>{
        pointer.active = false;
        pointer.moved = true;
        wake();
    });
    window.addEventListener('pointerdown', (e)=>{
        if (!PULL.on || e.button !== 0 || reduced.matches || !(e.target instanceof Node) || HANDED_ON.has(e)) return;
        let held = null;
        let heldHost = null;
        for (const v of views){
            const host = hostOf(v);
            if (v.pull !== true || !host || !host.contains(e.target) || host.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
            if (pulls.get(v)?.by) return;
            if (!heldHost || heldHost.contains(host)) {
                held = v;
                heldHost = host;
            }
        }
        if (!held || !heldHost) return;
        const p = pulledOf(held);
        if (!p.moved) {
            const own = getComputedStyle(heldHost).translate;
            p.own = !own || own === 'none' ? null : own.split(' ');
        }
        const at = restOf(heldHost, p);
        p.by = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            nowX: e.clientX,
            nowY: e.clientY,
            cx: at.x,
            cy: at.y,
            lastX: at.x,
            lastY: at.y,
            size: Math.max(heldHost.offsetWidth, heldHost.offsetHeight)
        };
        p.driftX = p.driftY = 0;
        held.held = true;
        wake();
    }, {
        passive: true,
        capture: true
    });
    window.addEventListener('pointermove', (e)=>{
        for (const p of pulls.values()){
            if (p.by?.id !== e.pointerId) continue;
            p.by.nowX = e.clientX;
            p.by.nowY = e.clientY;
            wake();
        }
    }, {
        passive: true,
        capture: true
    });
    const unhold = (e)=>{
        for (const [v, p] of pulls){
            if (p.by?.id !== e.pointerId) continue;
            letGo(v, p);
            wake();
        }
    };
    window.addEventListener('pointerup', unhold, {
        passive: true,
        capture: true
    });
    window.addEventListener('pointercancel', unhold, {
        passive: true,
        capture: true
    });
    const lightMoved = ()=>{
        pointer.moved = true;
        wake();
    };
    window.addEventListener('pointermove', (e)=>{
        if (!LIGHT.on || e.pointerId !== beam.id) return;
        beam.x = e.clientX;
        beam.y = e.clientY;
        beam.over = e.target;
        lightMoved();
    }, {
        passive: true,
        capture: true
    });
    window.addEventListener('pointerdown', (e)=>{
        if (!LIGHT.on || e.button !== 0 || HANDED_ON.has(e)) return;
        beam.x = e.clientX;
        beam.y = e.clientY;
        beam.over = e.target;
        beam.id = e.pointerId;
        lightMoved();
    }, {
        passive: true,
        capture: true
    });
    const lift = (e)=>{
        if (e.pointerId !== beam.id) return;
        beam.id = -1;
        for (const s of lights.values())s.press = false;
        lightMoved();
    };
    window.addEventListener('pointerup', lift, {
        passive: true,
        capture: true
    });
    window.addEventListener('pointercancel', lift, {
        passive: true,
        capture: true
    });
    window.addEventListener('pointerdown', (e)=>{
        if (e.button !== 0 || HANDED_ON.has(e) || !(e.target instanceof Node)) return;
        const choice = e.target instanceof Element ? e.target.closest(CHOICES) : null;
        const chosen = choice && !choice.matches('[data-disabled], [aria-disabled="true"]') ? choice : null;
        let hit = null;
        let hitHost = null;
        for (const v of views){
            const host = hostOf(v);
            if (!host || host.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
            if (v.button === true ? !(v.pressArea ?? host).contains(e.target) : !chosen || v.choices === false || !v.visible || !host.contains(chosen)) continue;
            if (!hitHost || hitHost.contains(host)) {
                hit = v;
                hitHost = host;
            }
        }
        const f = hit && flash(hit, e.clientX, e.clientY, hit.button === true ? undefined : chosen ?? undefined);
        if (f) f.by = e.pointerId;
    }, {
        passive: true,
        capture: true
    });
    const unflash = (e)=>{
        for (const f of flashes.values()){
            if (f.by !== e.pointerId) continue;
            f.by = -1;
            wake();
        }
    };
    window.addEventListener('pointerup', unflash, {
        passive: true,
        capture: true
    });
    window.addEventListener('pointercancel', unflash, {
        passive: true,
        capture: true
    });
    const flashKey = (e)=>{
        if (e.key !== ' ' && e.key !== 'Enter') return;
        const down = e.type === 'keydown';
        if (down && e.repeat) return;
        if (!down) {
            for (const f of flashes.values())f.key = false;
            return wake();
        }
        const focused = document.activeElement;
        if (!focused) return;
        const choice = focused.closest(CHOICES);
        const chosen = choice && !choice.matches('[data-disabled], [aria-disabled="true"]') ? choice : null;
        let surface = null;
        let surfaceHost = null;
        for (const v of views){
            const host = hostOf(v);
            if (!host || host.matches(':disabled, [data-disabled], [aria-disabled="true"]')) continue;
            if (v.button === true) {
                if (!focused.contains(v.canvas)) continue;
                const f = flash(v);
                if (f) f.key = true;
            } else if (chosen && v.choices !== false && v.visible && host.contains(chosen) && (!surfaceHost || surfaceHost.contains(host))) {
                surface = v;
                surfaceHost = host;
            }
        }
        if (surface && chosen) {
            const r = chosen.getBoundingClientRect();
            const f = flash(surface, r.left + r.width / 2, r.top + r.height / 2, chosen);
            if (f) f.key = true;
        }
        wake();
    };
    window.addEventListener('keydown', flashKey, true);
    window.addEventListener('keyup', flashKey, true);
    window.addEventListener('focusout', ()=>{
        for (const f of flashes.values())f.key = false;
        wake();
    }, true);
    const key = (e)=>{
        if (e.key !== ' ' && e.key !== 'Enter') return;
        const down = e.type === 'keydown';
        if (down && (!LIGHT.on || e.repeat)) return;
        const focused = document.activeElement;
        for (const [v, s] of lights){
            const held = down && !s.free && !!focused && focused.contains(v.canvas);
            if (held && !s.key && !s.press) {
                s.x = s.bodyX;
                s.y = 0;
            }
            s.key = held;
        }
        wake();
    };
    window.addEventListener('keydown', key, true);
    window.addEventListener('keyup', key, true);
    window.addEventListener('focusout', ()=>{
        for (const s of lights.values())s.key = false;
        wake();
    }, true);
    new MutationObserver(invalidateAll).observe(document.documentElement, {
        attributes: true,
        attributeFilter: [
            'class',
            'data-theme',
            'style'
        ]
    });
    new MutationObserver(invalidateAll).observe(document.body, {
        attributes: true,
        attributeFilter: [
            'data-theme'
        ],
        subtree: true
    });
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', invalidateAll);
    window.addEventListener('resize', invalidateAll, {
        passive: true
    });
    glCanvas.addEventListener('webglcontextlost', ()=>{
        dead = true;
        for (const v of views){
            v.lost();
            v.ctx.clearRect(0, 0, v.canvas.width, v.canvas.height);
        }
        for (const [v, p] of pulls){
            const host = hostOf(v);
            v.held = false;
            if (host && p.moved) host.style.translate = '';
            if (host && p.scaled) host.style.scale = '';
        }
        pulls.clear();
        engine = undefined;
    });
    return {
        add: (v)=>{
            views.add(v);
            meltsChanged = true;
            wake();
        },
        remove: (v)=>{
            views.delete(v);
            lights.delete(v);
            flashes.delete(v);
            if (v.button === true) {
                meltsChanged = true;
                wake();
            }
            nears.delete(v);
            shownButtons.delete(v);
            v.near = undefined;
            const pulled = pulls.get(v);
            if (pulled) {
                pulls.delete(v);
                v.held = false;
                const host = hostOf(v);
                if (host && pulled.moved) host.style.translate = '';
                if (host && pulled.scaled) host.style.scale = '';
            }
            const a = mirrored.get(v);
            if (a) {
                mirrored.delete(v);
                clearTimeout(a.timer);
                gl.deleteTexture(a.tex);
            }
            const p = painted.get(v);
            if (!p) return;
            painted.delete(v);
            gl.deleteTexture(p.back);
            gl.deleteTexture(p.front);
        },
        wake,
        resolveColor
    };
}
let engine;
export function getGlassEngine() {
    if (typeof window === 'undefined') return null;
    if (engine === undefined) engine = createEngine();
    return engine;
}
