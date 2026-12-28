import * as T from './vendor/three.module.min.js';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js?v=047158fdb2';

export const wall = {
  x: 2.77,
  top: 2.46,
  bottom: 1.38,
  left: -1.54,
  right: 1.14,
};

const clay = (color, roughness = .82) => new T.MeshStandardMaterial({ color, roughness });
const materials = {
  plaster: clay(0xeeede8),
  wall: clay(0xe4e4de),
  roof: clay(0xf8f7f2),
  trim: clay(0xe6e2d9),
  surface: clay(0xeae7e0),
  inset: clay(0xd0cec6),
  seam: clay(0xb6b6ae),
  textile: clay(0xf2efe5, .96),
  lining: clay(0xdcd9cf, .97),
  sheet: clay(0xfffdf6, .96),
  rubber: clay(0xbabcb7, .62),
  screen: clay(0xaeb2af, .48),
  glass: new T.MeshBasicMaterial({ color: 0xfffdf2 }),
};
const plankMaterials = [0xd9d7ce, 0xdfdcd4, 0xe4e1d8, 0xd4d2c9].map(color => clay(color));

const TAU = Math.PI * 2;
const front = 2.46;
const back = -2.64;
const halfWidth = 2.78;
export const floorBounds = { minX: -halfWidth, maxX: halfWidth, minZ: back, maxZ: front };
const eave = 2.62;
const ridge = 3.8;
const pitch = (ridge - eave) / halfWidth;

function place(parent, name, x, y, z) {
  const group = new T.Group();
  group.name = name;
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function mesh(parent, name, geometry, material, x = 0, y = 0, z = 0) {
  const object = new T.Mesh(geometry, material);
  object.name = name;
  object.position.set(x, y, z);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function box(parent, name, width, height, depth, x, y, z,
             material = materials.surface, radius = .009) {
  const geometry = radius
    ? new RoundedBoxGeometry(width, height, depth, 2, radius)
    : new T.BoxGeometry(width, height, depth);
  return mesh(parent, name, geometry, material, x, y, z);
}

function line(parent, name, from, to, radius, material = materials.trim, topRadius = radius) {
  const start = new T.Vector3(...from);
  const end = new T.Vector3(...to);
  const delta = end.clone().sub(start);
  const mid = start.addScaledVector(delta, .5);
  const object = mesh(parent, name, new T.CylinderGeometry(topRadius, radius, delta.length(), 10),
    material, mid.x, mid.y, mid.z);
  object.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
  return object;
}

function shaped(parent, name, points, depth, material, z = 0, bevel = 0) {
  const outline = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  const geometry = new T.ExtrudeGeometry(outline, {
    depth, steps: 1, bevelEnabled: bevel > 0, bevelSize: bevel,
    bevelThickness: bevel, bevelSegments: 2, curveSegments: 8,
  });
  return mesh(parent, name, geometry, material, 0, 0, z);
}

function grid(parent, name, columns, rows, vertexAt, material) {
  const positions = [], indices = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= columns; i++) positions.push(...vertexAt(i / columns, j / rows));
  }
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const a = j * (columns + 1) + i;
      const b = a + columns + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return mesh(parent, name, geometry, material);
}

function cushion(parent, name, x, y, z, width, height, depth, material, shape = 3) {
  const geometry = new T.SphereGeometry(1, 32, 20);
  const positions = geometry.attributes.position;
  const power = 2 / shape;
  const signed = n => Math.sign(n) * Math.pow(Math.abs(n), power);
  for (let i = 0; i < positions.count; i++) {
    const a = positions.getX(i), b = positions.getY(i), c = positions.getZ(i);
    const fold = 1 + .039 * Math.sin((a + c) * 8.5) * Math.cos(b * 5);
    positions.setXYZ(i, signed(a) * width / 2, signed(b) * height * fold / 2, signed(c) * depth / 2);
  }
  geometry.computeVertexNormals();
  return mesh(parent, name, geometry, material, x, y, z);
}

function repeatBox(parent, name, size, points, material) {
  const object = new T.InstancedMesh(new T.BoxGeometry(...size), material, points.length);
  const matrix = new T.Matrix4();
  points.forEach(([x, y, z], i) => object.setMatrixAt(i, matrix.makeTranslation(x,y,z)));
  object.name = name;
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function buildArchitecture(root) {
  const shell = place(root, '阁楼结构', 0, 0, 0);
  box(shell, '楼板', 5.61, .145, 5.19, 0, -.102, -.055, materials.trim, .015);
  for (let row = 0; row < 25; row++) {
    const x = -2.687 + row * .2238;
    const spans = [-2.645, -1.31 + (row % 5) * .155, .44 - (row % 4) * .18, 2.535];
    for (let part = 0; part < spans.length - 1; part++) {
      const a = spans[part], b = spans[part + 1];
      box(shell, '地板拼缝', .2225, .027, b - a - .0015, x, -.013, (a + b) / 2,
        plankMaterials[(2 * row + part * 3) % plankMaterials.length], 0);
    }
  }
  for (const side of [-1, 1]) {
    box(shell, '侧墙', .15, eave, front - back + .09, side * (halfWidth + .075), eave / 2,
      (front + back) / 2, side === 1 ? materials.wall : materials.plaster, 0);
    box(shell, '踢脚线', .054, .113, front - back, side * (halfWidth - .023), .056,
      (front + back) / 2, materials.trim);
    box(shell, '斜顶边线', .07, .07, front - back, side * (halfWidth - .025), eave - .009,
      (front + back) / 2, materials.trim);
    const roof = box(shell, '斜屋顶', Math.hypot(halfWidth, ridge - eave), .118, front - back + .12,
      side * halfWidth / 2, (ridge + eave) / 2 + .067, (back + front) / 2, materials.roof, .003);
    roof.rotation.z = -side * Math.atan(pitch);
    for (const z of [back + .059, 1.98]) {
      const beam = box(shell, '坡顶饰条', Math.hypot(halfWidth, ridge - eave), .055, .085,
        side * halfWidth / 2, (ridge + eave) / 2 - .012, z, materials.trim, .004);
      beam.rotation.z = roof.rotation.z;
    }
  }
  box(shell, '屋脊横梁', .11, .105, front - back + .1, 0, 3.778, (back + front) / 2, materials.trim);
  // The entrance wall also closes the former cutaway when the player turns around.
  shaped(shell,'入口山墙',[[-halfWidth,0],[halfWidth,0],[halfWidth,eave],[0,ridge],[-halfWidth,eave]],
    .14,materials.plaster,front);
  box(shell,'入口踢脚线',halfWidth*2,.108,.052,0,.054,front-.026,materials.trim);
  const doorX = -.96;
  box(shell,'入口门扇',.89,2.04,.045,doorX,1.02,front-.028,materials.surface,.009);
  for (const side of [-1,1]) box(shell,'门套竖边',.048,2.10,.075,doorX+side*.466,1.05,front-.041,materials.trim);
  box(shell,'门套横边',.982,.055,.075,doorX,2.077,front-.041,materials.trim);
  box(shell,'门把手底座',.049,.113,.023,doorX+.322,.98,front-.064,materials.inset);
  box(shell,'门把手',.104,.023,.055,doorX+.289,.99,front-.094,materials.trim);
  const wy0 = 1.25, wy1 = 2.71, wx0 = -1.61, wx1 = -.44;
  const height = x => ridge - Math.abs(x) * pitch;
  shaped(shell, '窗下山墙', [[-halfWidth, 0],[halfWidth, 0],[halfWidth,wy0],[-halfWidth,wy0]],
    .155, materials.plaster, back - .154);
  shaped(shell, '窗左山墙', [[-halfWidth,wy0],[wx0,wy0],[wx0,height(wx0)],[-halfWidth,eave]],
    .155, materials.plaster, back - .154);
  shaped(shell, '窗右山墙', [[wx1,wy0],[halfWidth,wy0],[halfWidth,eave],[0,ridge],[wx1,height(wx1)]],
    .155, materials.plaster, back - .154);
  shaped(shell, '窗楣', [[wx0,wy1],[wx1,wy1],[wx1,height(wx1)],[wx0,height(wx0)]],
    .155, materials.plaster, back - .154);
  const cx = (wx0 + wx1) / 2;
  const cy = (wy0 + wy1) / 2;
  // The recessed window and cabinet are separately modeled for a readable silhouette.
  box(shell, '窗洞背光', 1.25, 1.5, .032, cx, cy, back - .25, materials.glass, .005).castShadow = false;
  for (const x of [wx0,wx1]) box(shell, '窗套竖边', .071, 1.5, .215, x,cy,back+.027,materials.trim);
  for (const y of [wy0,wy1]) box(shell,'窗套横边',1.238,.066,.215,cx,y,back+.027,materials.trim);
  box(shell,'窗台',1.342,.056,.277,cx,wy0-.004,back+.075,materials.surface,.014);
  box(shell,'内窗框',1.12,.054,.086,cx,1.984,back-.08,materials.trim,.004);
  box(shell,'空调机身',1.027,.632,.32,cx,1.595,back+.042,materials.surface,.023);
  box(shell,'空调面罩',.979,.575,.045,cx,1.601,back+.221,materials.plaster,.012);
  box(shell,'空调进风凹槽',.723,.365,.013,cx-.078,1.546,back+.248,materials.inset,.006);
  repeatBox(shell,'进风叶片',[.715,.013,.015],
    Array.from({length:19},(_,i)=>[cx-.078,1.377+i*.0185,back+.26]),materials.trim);
  repeatBox(shell,'出风叶片',[.921,.014,.024],
    Array.from({length:4},(_,i)=>[cx,1.803+i*.022,back+.25]),materials.inset);
  for (const y of [1.478,1.604]) {
    line(shell,'空调旋钮',[cx+.386,y,back+.248],[cx+.386,y,back+.275],.048,materials.inset);
  }
  for (let i=0;i<12;i++) box(shell,'暖气片',.053,.57,.123,cx-.451+i*.082,.376,back+.128,materials.trim,.023);
  for (const y of [.16,.56]) line(shell,'暖气管',[cx-.47,y,back+.123],[cx+.47,y,back+.123],.027,materials.trim);
  box(shell,'后墙踢脚线',5.56,.108,.052,0,.054,back+.026,materials.trim);
}

function buildBed(root) {
  const bed = place(root, '床架与寝具', -1.46, 0, .58);
  box(bed,'床架',2.37,.216,1.61,0,.228,0,materials.inset,.035);
  box(bed,'外侧床栏',2.39,.155,.084,0,.245,.778,materials.trim,.014);
  for (const x of [-1.10,1.10]) {
    for (const z of [-.70,.70]) box(bed,'床脚',.102,.23,.102,x,.115,z,materials.inset,.014);
  }
  box(bed,'床头板',.136,.648,1.61,-1.19,.525,0,materials.trim,.028);
  box(bed,'床头板内嵌',.022,.387,1.39,-1.113,.596,0,materials.surface,.012);
  cushion(bed,'床垫',.02,.43,0,2.24,.223,1.53,materials.lining,6);
  cushion(bed,'枕头',-.822,.599,-.322,.565,.168,.532,materials.sheet,3.4).rotation.y=.11;
  cushion(bed,'叠放的软枕',-.787,.602,.354,.49,.179,.52,materials.textile,3.1).rotation.y=-.12;
  const drape = (u,v) => {
    const x = -1.04 + u * 2.37;
    const z = -.83 + 1.79*v;
    const start = Math.max(0,(.14-u)/.14);
    const toe = Math.max(0,(x-1.138)/.192);
    const edge = Math.max(0,(Math.abs(z)-.765)/.195);
    const fold = .026 * Math.sin(16*v+u*3) * Math.cos(u * 3.7) +
      .015 * Math.sin(26*u+v*5) + .018 * Math.sin(8*u-6*v);
    const y = .591 + fold - .32*toe**1.64 - .34*edge**1.36 + .062*start - .043*toe*edge;
    return [x+.04*Math.sin(v*8)*toe,y, z+.022*Math.sin(u*17)*edge];
  };
  const clothMaterial = materials.textile.clone();
  clothMaterial.side = T.DoubleSide;
  grid(bed,'垂落的被子',62,52,drape,clothMaterial);
  const borders = [v=>drape(0,v),v=>drape(1,v),u=>drape(u,0),u=>drape(u,1)];
  for (const border of borders) {
    const points = Array.from({length:43},(_,i)=>new T.Vector3(...border(i/42)));
    mesh(bed,'被沿接缝',new T.TubeGeometry(new T.CatmullRomCurve3(points),42,.0048,6,false),materials.lining);
  }
}

function bookStack(parent, label, count, x,y,z, scale=1) {
  for (let i=0;i<count;i++) {
    const capacity = (.19 + (i % 3)*.021)*scale;
    const book = place(parent,label,x+Math.sin(i*2)*.017*scale,y+i*.026*scale,z);
    book.rotation.y = Math.sin(i*2.31)*.15;
    box(book,'书页',capacity,.018*scale,.14*scale,0,0,0,materials.sheet,.0025);
    for (const dy of [-.0106,.0106]) {
      box(book,'书封',capacity+.013*scale,.004*scale,.154*scale,0,dy*scale,0,
        i%2 ? materials.trim : materials.inset,.003);
    }
  }
}

function crt(parent, name, x,y,z, scale=1) {
  const group = place(parent,name,x,y,z);
  group.scale.setScalar(scale);
  box(group,'显像管后壳',.387,.336,.34,0,.199,-.114,materials.inset,.046);
  box(group,'CRT 外壳',.475,.408,.243,0,.214,.057,materials.surface,.039);
  box(group,'内框凹面',.408,.320,.018,0,.239,.187,materials.inset,.030);
  cushion(group,'弧面屏幕',0,.241,.202,.357,.266,.064,materials.screen,4.6);
  repeatBox(group,'屏幕下的散热槽',[.007,.007,.004],
    Array.from({length:15},(_,i)=>[-.134+i*.014,.045,.183]),materials.seam);
  line(group,'电源键',[.179,.05,.181],[.179,.05,.193],.012,materials.rubber);
  for (const x of [-.159,.159]) box(group,'显示器脚垫',.076,.033,.133,x,.018,.036,materials.inset);
  return group;
}

function dresser(parent, x, y, z, width, depth) {
  const g = place(parent,'三层斗柜', x, y, z);
  box(g,'柜体',width,.79,depth,0,.395,0,materials.trim,.019);
  box(g,'台面',width+.04,.046,depth+.042,0,.804,.003,materials.surface,.012);
  for (let j=0;j<3;j++) {
    const y=.166 + j*.229;
    box(g,'抽屉缝',width-.037,.207,.014,0,y,depth/2+.003,materials.inset,.006);
    box(g,'抽屉面',width-.056,.189,.037,0,y,depth/2+.017,materials.surface,.011);
    for (const x of [-width*.235,width*.235]) {
      line(g,'圆形拉手',[x,y,depth/2+.032],[x,y,depth/2+.066],.018,materials.inset,.024);
    }
  }
  return g;
}

function cabinetry(root) {
  const cabinet = place(root,'后墙家具',.21,0,-2.29);
  box(cabinet,'高柜',.95,1.43,.533,0,.715,0,materials.trim,.026);
  for (const x of [-.227,.227]) {
    box(cabinet,'柜门',.437,1.347,.037,x,.726,.284,materials.surface,.011);
    line(cabinet,'柜门拉手',[x*.20,.73,.307],[x*.20,.73,.331],.015,materials.inset);
  }
  box(cabinet,'高柜顶面',.973,.026,.568,0,1.436,.005,materials.surface,.007);
  for (let i=0;i<12;i++) {
    const spine = box(cabinet,'柜顶书脊',.034,.259+((i+2)%5)*.015,.194,
      -.378+i*.062,1.589+((i+2)%5)*.0075,-.017,i%3 ? materials.lining : materials.inset,.004);
    if (i<3) spine.rotation.z = -.16+i*.03;
  }
  bookStack(cabinet,'柜上叠书',2,.326,1.477,.18,.8);
  const unit = dresser(root,1.20,0,-1.91,1.03,.56);
  crt(unit,'斗柜上的小电视',-.243,.828,.034,.90).rotation.y=-.06;
  bookStack(unit,'录像带与杂志',4,.316,.844,.069,1.03);
  bookStack(root,'书堆',10,1.994,.041,-1.52,1.10);
}

function makeDesk(root) {
  const desk = place(root,'电脑书桌和书架',2.414,0,.365);
  desk.rotation.y = -Math.PI / 2;
  const w = 2.87;
  box(desk,'桌面', w,.07,.694,0,.755,.069,materials.surface,.017);
  for (const x of [-1.372,1.372]) box(desk,'桌侧板',.089,.722,.638,x,.361,.049,materials.trim,.013);
  box(desk,'桌后横挡',w-.11,.155,.064,0,.597,-.192,materials.inset,.007);
  box(desk,'可抽键盘板',1.53,.032,.51,-.234,.581,.13,materials.surface,.011);
  box(desk,'右侧桌柜',.55,.697,.588,1.105,.355,.066,materials.trim,.013);
  for (const y of [.145,.357,.559]) box(desk,'桌抽屉',.503,.162,.027,1.11,y,.372,materials.surface,.009);
  // Separate shelves and a recessed back panel make the hutch read from both views.
  box(desk,'书架背板',2.69,.565,.031,.042,1.051,-.205,materials.inset,.006);
  for (const x of [-1.278,.176,1.365]) box(desk,'书架竖板',.032,.558,.324,x,1.057,-.098,materials.trim,.005);
  for (const y of [.98,1.324]) box(desk,'书架层板',2.72,.036,.343,.04,y,-.094,materials.surface,.008);
  box(desk,'分隔层板',1.17,.033,.32,.769,1.14,-.104,materials.trim,.005);
  const monitor = crt(desk,'书桌电脑',-.645,.79,.036,1.01);
  monitor.rotation.y = .022;
  const keyboard = place(desk,'键盘',-.664,.829,.322);
  box(keyboard,'键盘外壳',.463,.026,.136,0,0,0,materials.trim,.009);
  repeatBox(keyboard,'键帽',[.024,.013,.019], Array.from({length:54},(_,i)=>[
    -.201+(i%18)*.0237,.019,-.036+Math.floor(i/18)*.026
  ]),materials.sheet);
  box(desk,'鼠标垫',.218,.005,.152,-.101,.794,.323,materials.inset,.003);
  cushion(desk,'有线鼠标',-.102,.817,.315,.066,.044,.099,materials.plaster,3.6);
  bookStack(desk,'桌角书堆',4,1.019,.808,.238,1.34);
  bookStack(desk,'书架上的游戏盒',5,.686,1.351,-.035,1.21);
  for (let i=0;i<7;i++) {
    const volume = box(desk,'书架立书',.052,.189+(i%3)*.029,.20,.273+i*.053,1.101+(i%3)*.014,-.091,
      i%2 ? materials.inset : materials.lining,.004);
    volume.rotation.z=-.14+i*.017;
  }
  const cup = mesh(desk,'笔筒', new T.CylinderGeometry(.046,.041,.103,21),materials.inset,.281,.846,.271);
  cup.rotation.z = -.03;
  for (let i=0;i<5;i++) line(desk,'铅笔',[.281+i*.008,.856,.262],
    [.278+i*.01,.92+(i%3)*.018,.246+i*.012],.004,materials.trim);
}

function livedInDetails(root) {
  const props = place(root,'生活摆件',0,0,0);
  const shelf = place(props,'后段墙上搁板',2.617,1.719,-2.079);
  box(shelf,'搁板',.301,.047,.91,0,0,0,materials.trim,.01);
  for (const z of [-.30,.29]) {
    const p = shaped(shelf,'搁板托架',[[0,0],[.178,0],[.178,-.137]],.036,materials.trim,z,.004);
    p.position.x=-.102;
  }
  for (let i=0;i<6;i++) box(shelf,'搁板上的小册',.145,.156+(i%3)*.044,.033,.062, .102+(i%3)*.022,
    -.249+i*.043, i%3===0?materials.lining:materials.inset,.004);
  mesh(shelf,'搁板陶罐',new T.CylinderGeometry(.042,.061,.111,20),materials.plaster,.01,.079,.286);
  const bag = cushion(props,'豆袋椅',1.849,.282,-.806,.771,.572,.81,materials.lining,2.35);
  bag.rotation.z=-.16;
  const backrest = cushion(props,'豆袋椅背',2.032,.451,-.96,.472,.47,.608,materials.textile,2.15);
  backrest.rotation.z=-.36;
  const rug = mesh(props,'椭圆地毯',new T.CylinderGeometry(1,1,.016,60),materials.lining,.305,.012,1.465);
  rug.scale.set(1.69,1,1.085);
  const rugEdge = mesh(props,'地毯滚边',new T.TorusGeometry(1,.009,8,64),materials.trim,.305,.020,1.465);
  rugEdge.rotation.x=Math.PI/2;
  rugEdge.scale.set(1.66,1.054,1);
  bookStack(props,'床边包装和杂志',3,.052,.034,1.348,1.7);
  const magazine = box(props,'翻开的杂志',.33,.013,.274,.556,.018,.617,materials.sheet,.002);
  magazine.rotation.y=-.375;
  const magazinePage = box(props,'翻开的杂志页缝',.006,.002,.267,.556,.026,.617,materials.inset,.001);
  magazinePage.rotation.y=magazine.rotation.y;
  const emptyCan = mesh(props,'横倒的饮料罐',new T.CylinderGeometry(.035,.033,.109,20),materials.surface,
    1.056,.038,.735);
  emptyCan.rotation.set(Math.PI/2,0,.48);
  mesh(props,'小碟子',new T.CylinderGeometry(.109,.082,.013,24),materials.sheet,1.22,.010,1.028);

  // Garment rack and draped textile on the far left of the gable.
  const rack = place(props,'挂衣杆',-2.017,0,-2.07);
  for (const x of [-.455,.42]) {
    line(rack,'挂衣杆立柱',[x,.04,0],[x,1.509,0],.016,materials.trim);
    box(rack,'挂衣杆脚座',.092,.045,.316,x,.029,0,materials.inset,.012);
  }
  line(rack,'挂衣杆横杆',[-.488,1.499,0],[.455,1.499,0],.018,materials.trim);
  const hanging = materials.lining.clone();
  hanging.side = T.DoubleSide;
  grid(rack,'搭在横杆的织物',26,30,(u,v)=>[
    -.282+u*.49, 1.494-.904*v+v*.021*Math.sin(u*11), .015+Math.sin(u*TAU*4)*.021
  ],hanging);
  bookStack(props,'床头叠书',4,-2.432,.557,1.507,1.02);
  box(props,'左床头台',.57,.545,.46,-2.447,.272,1.517,materials.inset,.024);

  const fan = place(props,'木制吊扇白模',-.032,3.432,-.31);
  line(fan,'吊扇吊杆',[0,0,0],[0,.351,0],.023,materials.trim);
  cushion(fan,'吊扇电机',0,0,0,.299,.153,.299,materials.inset,2.2);
  for (let i=0;i<5;i++) {
    const a = i * TAU / 5 + .078;
    const blade = box(fan,'吊扇叶片',.624,.034,.132,Math.cos(a)*.394,.015,Math.sin(a)*.394,
      materials.trim,.014);
    blade.rotation.y=-a;
    blade.rotateX(.095);
  }
}

export function buildAttic() {
  const room = new T.Group();
  room.name = '阁楼白模';
  buildArchitecture(room);
  buildBed(room);
  cabinetry(room);
  makeDesk(room);
  livedInDetails(room);
  return room;
}
