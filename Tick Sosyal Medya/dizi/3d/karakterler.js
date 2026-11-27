// karakterler.js: dizinin 3D karakterleri (yumuşak, parlak çizgi film dili). Her fonksiyon zemine (y=0) oturan bir THREE.Group döner.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const lerp = THREE.MathUtils.lerp;

const MCACHE = new Map();
export function M(color, o = {}) {
  const cacheable = !o.map && !o.emap && !o.nocache, key = cacheable ? JSON.stringify([color, o]) : null;
  if (key && MCACHE.has(key)) return MCACHE.get(key);
  const mat = mk(color, o); if (key) { mat.userData.keep = true; MCACHE.set(key, mat); } return mat;
}
function mk(color, o) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: o.r ?? 0.36, metalness: o.m ?? 0, clearcoat: o.cc ?? 0.55, clearcoatRoughness: o.ccr ?? 0.28,
    sheen: o.sheen ?? 0, sheenColor: o.sheenColor ?? 0xffffff, sheenRoughness: 0.6,
    emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, emissiveMap: o.emap ?? null, map: o.map ?? null,
    side: o.side ?? THREE.FrontSide, transparent: o.op != null, opacity: o.op ?? 1,
  });
}
export function mesh(g, m, parent) { const x = new THREE.Mesh(g, m); x.castShadow = x.receiveShadow = true; if (parent) parent.add(x); return x; }

export function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// inceltilmiş tüp (kollar, boynuzlar, kuyruk)
export function tube(pts, r0, r1, m, parent, seg = 40, caps = true) {
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const rad = 12, g = new THREE.TubeGeometry(curve, seg, 1, rad, false), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, c = curve.getPointAt(t), r = lerp(r0, r1, t);
    for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c); p.setXYZ(k, v.x, v.y, v.z); }
  }
  const tm = mesh(g, m, parent);
  if (caps) { mesh(new THREE.SphereGeometry(r0, 16, 12), m, parent).position.copy(pts[0]); mesh(new THREE.SphereGeometry(Math.max(r1, .004), 16, 12), m, parent).position.copy(pts.at(-1)); }
  return { mesh: tm, curve };
}

const LIMB = M('#2A1D17', { r: .5, cc: .2 });
const EYEW = M('#FFFEF6', { r: .12, cc: 1, ccr: .05 });
const PUPIL = M('#120C0A', { r: .1, cc: 1, ccr: .05 });
const MOUTH = M('#3A0F14', { r: .7, cc: .1, side: THREE.DoubleSide });
const TONGUE = M('#F0607A', { r: .45, cc: .3 });
const TOOTH = M('#FFFFFF', { r: .2, cc: .8 });

// kol: omuz → dirsek → el, elde 3 parmak
export function arm(parent, pts, r = .024, o = {}) {
  tube(pts, r * 1.15, r * .9, LIMB, parent);
  const end = pts.at(-1), dir = end.clone().sub(pts.at(-2)).normalize(), n = o.n ?? V(0, 0, 1);
  const L = o.f ?? .1;
  for (const a of o.fan ?? [-.65, 0, .65]) {
    const d = dir.clone().applyAxisAngle(n, a);
    tube([end, end.clone().addScaledVector(d, L * .55).addScaledVector(n, .01), end.clone().addScaledVector(d, L)], r * .8, r * .55, LIMB, parent, 10);
  }
}
// bacak: kalça → diz → bilek, yerde ileri bakan 3 parmak
export function leg(parent, hip, knee, ankle, side = 1, r = .026, o = {}) {
  tube([hip, knee, ankle], r * 1.2, r, LIMB, parent);
  const fwd = o.fwd ?? V(side * .25, 0, 1).normalize();
  for (const a of [-.55, 0, .55]) {
    const d = fwd.clone().applyAxisAngle(V(0, 1, 0), a);
    const tip = ankle.clone().addScaledVector(d, .14); tip.y = .018;
    tube([ankle, ankle.clone().addScaledVector(d, .07).setY(Math.max(.03, ankle.y * .5)), tip], r * .9, r * .7, LIMB, parent, 10);
  }
}

// iri göz: beyaz küre, bakış yönüne yapışık göz bebeği, isteğe bağlı göz kapağı
export function eye(parent, pos, r, o = {}) {
  const g = new THREE.Group(); g.position.copy(pos); parent.add(g);
  const sy = o.sy ?? 1.12, sc = V(1, sy, .92);
  mesh(new THREE.SphereGeometry(r, 48, 32), o.whiteM ?? EYEW, g).scale.copy(sc);
  if (o.blink) g.scale.y = Math.max(.06, 1 - o.blink);
  const look = V(o.lx ?? 0, o.ly ?? 0, 1).normalize();
  const pp = mesh(new THREE.SphereGeometry(r * (o.pr ?? .3), 32, 20), PUPIL, g);
  pp.position.copy(look.clone().multiply(sc).multiplyScalar(r * .96));
  pp.quaternion.setFromUnitVectors(V(0, 0, 1), look); pp.scale.set(1, 1.1, .35);
  if (o.lid) {
    const lid = mesh(new THREE.SphereGeometry(r * 1.07, 48, 24, 0, Math.PI * 2, 0, Math.PI * o.lid), o.lidM, g);
    lid.scale.copy(sc);
    lid.rotation.set(o.lidTilt ?? .45, 0, o.lidRot ?? 0, 'ZXY');
  }
  return g;
}

// ağız: 'grin' D biçimi açık ağız, 'o' yuvarlak, 'yell' kocaman; yüzeye yaslanır
export function mouth(parent, pos, w, h, kind = 'grin', o = {}) {
  const g = new THREE.Group(); g.position.copy(pos); if (o.rot) g.rotation.z = o.rot; if (o.ry) g.rotation.y = o.ry; parent.add(g);
  const full = kind !== 'grin';
  const geo = new THREE.SphereGeometry(1, 40, 24, 0, Math.PI * 2, full ? 0 : Math.PI / 2, full ? Math.PI : Math.PI / 2);
  const m = mesh(geo, MOUTH, g); m.scale.set(w, h, Math.max(w, h) * .32);
  const t = mesh(new THREE.SphereGeometry(1, 24, 16), TONGUE, g); t.scale.set(w * .55, h * .32, w * .2); t.position.set(w * .05, full ? -h * .5 : -h * .62, w * .12);
  if (o.teeth !== false) {
    const ty = full ? h * .72 : -h * .02;
    for (const x of o.teethX ?? [-.28, .28]) { const tt = mesh(new THREE.BoxGeometry(w * .22, h * .24, w * .1), TOOTH, g); tt.position.set(x * w, ty - h * .1, w * .2); }
  }
  // dudak kenarı
  if (o.lip) { const lp = mesh(new THREE.TorusGeometry(1, .07, 10, 48, full ? Math.PI * 2 : Math.PI), o.lip, g); lp.scale.set(w, h, w * .5); lp.rotation.z = full ? 0 : Math.PI; lp.position.z = w * .06; }
  return g;
}

// yüzey lekesi
function spot(parent, pos, normal, s, m) { const sp = mesh(new THREE.SphereGeometry(1, 24, 16), m, parent); sp.position.copy(pos); sp.quaternion.setFromUnitVectors(V(0, 0, 1), normal.clone().normalize()); sp.scale.set(s, s * .85, s * .12); }

// ---------------------------------------------------------------- tik
export function tik(o = {}) {
  const G = new THREE.Group();
  const cy = .8, a = .5, b = .46, c = .43, n = 3.1;
  const wy = y => 1 + .07 * (-(y - cy) / b);
  const blue = M('#2D6FE0', { r: .3, cc: .7 }), blueDk = M('#1F55BD'), blueLt = M('#7FAEF7', { r: .35 });
  // squircle gövde (süperelipsoid, altı hafif geniş)
  const geo = new THREE.SphereGeometry(1, 96, 72), p = geo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const t = Math.pow(Math.pow(Math.abs(v.x / a), n) + Math.pow(Math.abs(v.y / b), n) + Math.pow(Math.abs(v.z / c), n), -1 / n);
    v.multiplyScalar(t); const w = wy(v.y + cy); p.setXYZ(i, v.x * w, v.y + cy, v.z * w);
  }
  geo.computeVertexNormals();
  mesh(geo, blue, G);
  const surf = (x, y) => { const w = wy(y), xx = x / w, q = 1 - Math.pow(Math.abs(xx / a), n) - Math.pow(Math.abs((y - cy) / b), n); return q > 0 ? c * w * Math.pow(q, 1 / n) : 0; };
  // lekeler
  for (const [x, y, s] of [[.42, .6, .075], [.46, .86, .05], [-.44, .66, .065], [-.4, .94, .045], [.34, 1.06, .04]]) { const z = surf(x, y); spot(G, V(x, y, z), V(x / a, 0, Math.max(z / c, .25)), s, blueLt); }
  // tik işareti perçem
  const top = cy + b, W = M('#FFFFFF', { r: .25, cc: .8 });
  tube([V(-.19, top + .12, .02), V(-.13, top + .05, .03), V(-.06, top - .02, .03)], .052, .05, W, G, 16);
  tube([V(-.06, top - .02, .03), V(.06, top + .12, .02), V(.17, top + .3, 0), V(.24, top + .4, -.02)], .05, .036, W, G, 24);
  // gözler
  const er = .175, ey = cy + .17, ex = .17, look = o.look ?? [0, 0];
  for (const s of [-1, 1]) eye(G, V(s * ex, ey, surf(s * ex, ey) - er * .25), er, { lx: look[0], ly: look[1], sy: o.eyes === 'wide' ? 1.25 : 1.12, pr: o.eyes === 'wide' ? .22 : .3, blink: o.blink });
  // kaşlar
  if (o.brows) for (const s of [-1, 1]) { const bz = surf(s * ex, ey + .27) + .02; tube([V(s * (ex + .1), ey + .25 + (o.brows === 'angry' ? .05 : -.02), bz), V(s * (ex - .08), ey + .26 + (o.brows === 'angry' ? -.04 : .04), bz + .01)], .022, .018, M('#163E8F'), G, 8); }
  // ağız
  const my = cy - .14;
  mouth(G, V(0, my, surf(0, my) - .005), o.mouthW ?? .15, o.mouthH ?? .11, o.mouth ?? 'grin', { lip: blueDk });
  // yanaklar
  for (const s of [-1, 1]) spot(G, V(s * .33, cy - .06, surf(s * .33, cy - .06) + .002), V(s * .5, 0, 1), .06, M('#FF8FB0', { r: .5, op: .55 }));
  // kollar
  const sh = cy - .05;
  const arms = o.arms ?? { L: [V(-.48, sh, .02), V(-.7, sh + .12, .08), V(-.78, sh + .38, .1)], R: [V(.48, sh, .02), V(.66, sh - .14, .1), V(.62, sh - .34, .14)] };
  arm(G, arms.L); arm(G, arms.R);
  // bacaklar
  const hy = cy - b + .06;
  const legs = o.legs ?? { L: [V(-.18, hy, .02), V(-.24, .2, .07), V(-.2, .04, .04)], R: [V(.18, hy, .02), V(.24, .2, .07), V(.2, .04, .04)] };
  leg(G, ...legs.L, -1); leg(G, ...legs.R, 1);
  return G;
}

// ---------------------------------------------------------------- Erteleme Canavarı (kırmızı Şeytancık)
function latheBody(prof, m, parent, segs = 96) {
  const sp = new THREE.SplineCurve(prof.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(120);
  mesh(new THREE.LatheGeometry(sp, segs), m, parent);
  const rAt = y => { for (let i = 1; i < sp.length; i++) { const A = sp[i - 1], B = sp[i]; if ((A.y - y) * (B.y - y) <= 0 && A.y !== B.y) return lerp(A.x, B.x, (y - A.y) / (B.y - A.y)); } return 0; };
  return { rAt, surf: (x, y) => Math.sqrt(Math.max(0, rAt(y) ** 2 - x * x)) };
}
function lspot(parent, body, th, y, s, m) { const r = body.rAt(y); spot(parent, V(Math.sin(th) * r * .985, y, Math.cos(th) * r * .985), V(Math.sin(th), 0, Math.cos(th)), s, m); }

export function canavar(o = {}) {
  const G = new THREE.Group();
  const SIL = o.sil ? M('#140A12', { r: .9, cc: .1 }) : null, SILD = o.sil ? M('#140A12', { r: .9, cc: .1, side: THREE.DoubleSide }) : null;
  const red = SIL ?? M('#E2353A', { r: .3, cc: .7 }), redDk = SIL ?? M('#A11F2C', { r: .35 }), wingM = SILD ?? M('#7A1626', { r: .45, side: THREE.DoubleSide });
  const body = latheBody([[0, .3], [.34, .35], [.55, .56], [.6, .78], [.54, 1.02], [.44, 1.26], [.26, 1.46], [0, 1.52]], red, G);
  const spotM = SIL ?? M('#F28A3C', { r: .4, cc: .5 }); for (const [th, y, s] of [[1.0, .55, .08], [1.25, .82, .055], [-1.05, .62, .075], [-1.3, .95, .05], [2.4, .8, .1], [-2.5, 1.1, .07], [.8, 1.18, .04]]) lspot(G, body, th, y, s, spotM);
  // boynuzlar
  const gold = SIL ?? M('#F2C14E', { r: .28, m: .25, cc: .9 });
  for (const s of [-1, 1]) tube([V(s * .22, 1.36, .02), V(s * .4, 1.55, 0), V(s * .46, 1.8, -.02), V(s * .36, 2.0, -.02)], .1, .012, gold, G, 32);
  // kanatlar
  const sh = new THREE.Shape(); sh.moveTo(0, .05); sh.quadraticCurveTo(.2, .42, .66, .48); sh.quadraticCurveTo(.56, .28, .64, .12); sh.quadraticCurveTo(.48, .2, .44, .02); sh.quadraticCurveTo(.3, .12, .24, -.06); sh.quadraticCurveTo(.12, .06, 0, .05);
  const wg = new THREE.ExtrudeGeometry(sh, { depth: .02, bevelEnabled: true, bevelSize: .012, bevelThickness: .01, bevelSegments: 3, curveSegments: 24 });
  const flap = o.wing ?? 0;
  for (const s of [-1, 1]) { const w = mesh(wg, wingM, G); w.scale.set(s * .95, .95, 1); w.position.set(s * .36, 1.08, -.26); w.rotation.set(0, s * -.55, s * (.15 + flap)); }
  // kuyruk ve ok ucu
  const tl = tube([V(.25, .45, -.42), V(.6, .36, -.58), V(.86, .52, -.5), V(.88, .78, -.38)], .055, .025, redDk, G, 40);
  const tip = mesh(new THREE.ConeGeometry(.1, .2, 3), redDk, G); tip.scale.z = .35;
  tip.position.copy(tl.curve.getPointAt(1)).addScaledVector(tl.curve.getTangentAt(1), .07); tip.quaternion.setFromUnitVectors(V(0, 1, 0), tl.curve.getTangentAt(1));
  // tembel, sinsi gözler
  const er = .165, ey = 1.17, ex = .17, look = o.look ?? [.5, -.1];
  const lidM = SILD ?? M('#C9262F', { r: .32, cc: .6, side: THREE.DoubleSide });
  const whiteM = o.glowEyes ? M('#FFE45C', { e: '#FFC21A', ei: o.glowEyes * 2.2, r: .2 }) : undefined;
  for (const s of [-1, 1]) eye(G, V(s * ex, ey, body.surf(s * ex, ey) - er * .3), er, { lx: look[0], ly: look[1], lid: o.lid ?? .42, lidM, lidTilt: o.lidTilt ?? .22, lidRot: s * -.18, pr: o.glowEyes ? .2 : .32, blink: o.blink, whiteM });
  // kaşlar
  for (const s of [-1, 1]) { const bz = body.surf(s * ex, ey + .25) + .02; tube([V(s * (ex + .12), ey + .26, bz - .02), V(s * (ex - .1), ey + .19, bz + .01)], .03, .02, SIL ?? M('#6E0F1C'), G, 8); }
  // sırıtış ve tek diş
  const kind = o.talk > .05 ? 'talk' : (o.mouth ?? 'smirk');
  if (kind === 'talk') {
    mouth(G, V(.02, .9, body.surf(.02, .9) - .012), .17, .04 + o.talk * .1, 'grin', { lip: redDk, teethX: [.32] });
  } else if (kind === 'smirk') {
    const pts = [[-.17, .93], [-.05, .88], [.08, .88], [.2, .97]].map(([x, y]) => V(x, y, body.surf(x, y) + .008));
    tube(pts, .022, .026, MOUTH, G, 24);
    const f = mesh(new THREE.ConeGeometry(.026, .07, 12), TOOTH, G); f.position.set(.11, .85, body.surf(.11, .85) + .012); f.rotation.x = Math.PI;
  } else mouth(G, V(0, .9, body.surf(0, .9) - .01), .2, .14, kind, { lip: redDk, teethX: [.3] });
  if (!SIL) for (const s of [-1, 1]) spot(G, V(s * .36, 1.0, body.surf(s * .36, 1.0) + .002), V(s * .6, 0, 1), .07, M('#FF8A8A', { r: .5, op: .5 }));
  // kollar: biri belde, biri parmak sallıyor
  const arms = o.arms ?? { L: [V(-.56, .82, .05), V(-.8, .66, .14), V(-.6, .55, .3)], R: [V(.56, .82, .05), V(.82, 1.0, .12), V(.78, 1.28, .2)] };
  arm(G, arms.L); arm(G, arms.R, .024, { fan: [-.25, 0, .25] });
  const legs = o.legs ?? { L: [V(-.2, .34, .02), V(-.28, .2, .08), V(-.24, .04, .04)], R: [V(.2, .34, .02), V(.28, .2, .08), V(.24, .04, .04)] };
  leg(G, ...legs.L, -1); leg(G, ...legs.R, 1);
  return G;
}

// ---------------------------------------------------------------- Gelen Kutusu
export function gelenKutusu(o = {}) {
  const G = new THREE.Group();
  const yel = M('#F6C431', { r: .32, cc: .6 }), yelDk = M('#D9A21A');
  const B = mesh(new RoundedBoxGeometry(.86, 1.0, .64, 8, .2), yel, G); B.position.y = .82;
  // çatı kemeri
  const roof = mesh(new THREE.CylinderGeometry(.32, .32, .86, 48, 1, false, 0, Math.PI), yel, G); roof.rotation.z = Math.PI / 2; roof.position.y = 1.2; roof.scale.set(1, 1, 1);
  // ağız-yarık ve fışkıran mektuplar
  const slot = mesh(new RoundedBoxGeometry(.56, .16, .1, 4, .05), MOUTH, G); slot.position.set(0, .66, .3);
  const env = tex(256, 160, (g, w, h) => { g.fillStyle = '#FFFDF7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#C9C2B4'; g.lineWidth = 6; g.beginPath(); g.moveTo(6, 6); g.lineTo(w / 2, h * .58); g.lineTo(w - 6, 6); g.stroke(); g.fillStyle = '#E5484D'; g.fillRect(w - 52, 14, 34, 40); });
  const envM = [M('#F4EFE4'), M('#F4EFE4'), M('#F4EFE4'), M('#F4EFE4'), M('#fff', { map: env, r: .5, cc: .1 }), M('#fff', { map: env, r: .5, cc: .1 })];
  const letters = o.letters ?? [[-.1, .7, .4, .25, -.9], [.12, .69, .42, -.3, -.7], [-.42, .62, .58, .8, -.4], [.46, .56, .6, -.7, -.2], [-.62, .42, .5, 1.1, .3], [.7, .36, .48, -1.2, .4], [.0, .5, .66, .1, -1.1]];
  for (const [x, y, z, rz, rx] of letters) { const l = mesh(new THREE.BoxGeometry(.3, .19, .012), envM, G); l.position.set(x, y, z); l.rotation.set(rx, .2, rz); }
  // bayrak
  const pole = mesh(new THREE.CylinderGeometry(.02, .02, .55, 12), M('#9AA3AE', { m: .6, r: .3 }), G); pole.position.set(.47, 1.12, -.05);
  const flag = mesh(new RoundedBoxGeometry(.26, .16, .03, 3, .015), M('#E5484D', { cc: .7 }), G); flag.position.set(.6, 1.3, -.05);
  // gözler kutunun üstünde
  for (const s of [-1, 1]) eye(G, V(s * .17, 1.06, .3), .17, { lx: o.look?.[0] ?? 0, ly: o.look?.[1] ?? .1, sy: 1.2, pr: .2 });
  for (const s of [-1, 1]) tube([V(s * .34, 1.32, .31), V(s * .06, 1.24, .34)], .028, .022, M('#7A4A06'), G, 8);
  arm(G, [V(-.43, .85, 0), V(-.68, 1.05, .1), V(-.74, 1.32, .12)]); arm(G, [V(.43, .85, 0), V(.7, 1.02, .1), V(.8, 1.28, .1)]);
  leg(G, V(-.2, .32, 0), V(-.26, .18, .06), V(-.22, .04, .04), -1); leg(G, V(.2, .32, 0), V(.26, .18, .06), V(.22, .04, .04), 1);
  return G;
}

// ---------------------------------------------------------------- Etiketler (#acil, #ev, #telefon)
export function etiket(label, color, o = {}) {
  const G = new THREE.Group(), w = .36, h = .52;
  const s = new THREE.Shape(); s.moveTo(-w / 2 + .05, 0); s.lineTo(w / 2 - .05, 0); s.quadraticCurveTo(w / 2, 0, w / 2, .05); s.lineTo(w / 2, h * .66); s.lineTo(.03, h); s.quadraticCurveTo(0, h + .02, -.03, h); s.lineTo(-w / 2, h * .66); s.lineTo(-w / 2, .05); s.quadraticCurveTo(-w / 2, 0, -w / 2 + .05, 0);
  const hole = new THREE.Path(); hole.absarc(0, h * .8, .03, 0, Math.PI * 2, true); s.holes.push(hole);
  const m = M(color, { r: .3, cc: .7 });
  const geo = new THREE.ExtrudeGeometry(s, { depth: .07, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 4, curveSegments: 24 });
  const T = mesh(geo, m, G); T.position.set(0, .2, -.035);
  // yazı
  const tx = tex(256, 96, (g, W, H) => { g.fillStyle = '#fff'; g.font = '700 58px "Hanken Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, W / 2, H / 2 + 4); });
  const pl = mesh(new THREE.PlaneGeometry(.34, .127), new THREE.MeshBasicMaterial({ map: tx, transparent: true }), G); pl.position.set(0, .3, .062); pl.castShadow = false;
  // ip
  tube([V(0, .2 + h * .8, 0), V(-.06, .2 + h + .06, -.02), V(.04, .2 + h + .14, -.04)], .008, .006, M('#F5EBDD'), G, 16);
  for (const sd of [-1, 1]) eye(G, V(sd * .075, .57, .07), .07, { lx: o.look?.[0] ?? 0, ly: o.look?.[1] ?? 0, sy: 1.15, pr: .3 });
  mouth(G, V(0, .44, .064), .06, .045, o.mouth ?? 'o', { teeth: false });
  arm(G, [V(-.2, .44, 0), V(-.3, .5, .05), V(-.36, .62, .06)], .016, { f: .06 }); arm(G, [V(.2, .44, 0), V(.31, .4, .05), V(.36, .5, .07)], .016, { f: .06 });
  leg(G, V(-.08, .2, 0), V(-.11, .11, .04), V(-.09, .03, .02), -1, .017); leg(G, V(.08, .2, 0), V(.11, .11, .04), V(.09, .03, .02), 1, .017);
  return G;
}

// ---------------------------------------------------------------- Hatırlatıcı (zil)
export function hatirlatici(o = {}) {
  const G = new THREE.Group();
  const gold = M('#EDB632', { r: .22, m: .55, cc: 1, ccr: .1 });
  const prof = [[.5, .36], [.52, .4], [.47, .48], [.4, .64], [.36, .86], [.33, 1.04], [.26, 1.2], [.13, 1.29], [0, 1.31]];
  const sp = new THREE.SplineCurve(prof.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(100);
  const bell = mesh(new THREE.LatheGeometry(sp, 96), gold, G); bell.material = M('#EDB632', { r: .22, m: .55, cc: 1, ccr: .1, side: THREE.DoubleSide });
  const rim = mesh(new THREE.TorusGeometry(.505, .035, 16, 96), gold, G); rim.rotation.x = Math.PI / 2; rim.position.y = .37;
  const knob = mesh(new THREE.TorusGeometry(.08, .028, 16, 40), gold, G); knob.position.y = 1.38;
  const rAt = y => { for (let i = 1; i < sp.length; i++) { const A = sp[i - 1], B = sp[i]; if ((A.y - y) * (B.y - y) <= 0 && A.y !== B.y) return lerp(A.x, B.x, (y - A.y) / (B.y - A.y)); } return 0; };
  const surf = (x, y) => Math.sqrt(Math.max(0, rAt(y) ** 2 - x * x));
  // tokmak dil gibi sarkıyor
  const cl = mesh(new THREE.SphereGeometry(.1, 32, 20), M('#B8811C', { m: .6, r: .3 }), G); cl.position.set(0, .3, .1);
  for (const s of [-1, 1]) eye(G, V(s * .14, 1.0, surf(s * .14, 1.0) - .03), .13, { lx: o.look?.[0] ?? 0, ly: o.look?.[1] ?? .05, sy: 1.25, pr: .2 });
  for (const s of [-1, 1]) tube([V(s * .26, 1.22, surf(s * .26, 1.22) - .01), V(s * .05, 1.16, surf(s * .05, 1.16) + .02)], .025, .02, M('#6B4A0A'), G, 8);
  mouth(G, V(0, .7, surf(0, .7) - .02), .17, .15, o.mouth ?? 'yell', { teethX: [-.3, .3] });
  // ses dalgaları
  if (o.waves !== false) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const wv = mesh(new THREE.TorusGeometry(.62 + k * .14, .016, 8, 40, .9), M('#FFD45E', { e: '#FFB800', ei: .4 }), G); wv.position.set(0, .9, 0); wv.rotation.set(0, s > 0 ? 0 : Math.PI, -.45); }
  arm(G, [V(-.38, .72, 0), V(-.62, .9, .1), V(-.64, 1.15, .14)]); arm(G, [V(.38, .72, 0), V(.62, .88, .1), V(.66, 1.12, .14)]);
  leg(G, V(-.16, .4, 0), V(-.22, .22, .06), V(-.2, .04, .04), -1); leg(G, V(.16, .4, 0), V(.22, .22, .06), V(.2, .04, .04), 1);
  return G;
}

// ---------------------------------------------------------------- 47 Sekme
function tabShape(w, h) {
  const s = new THREE.Shape(), r = .07, tw = w * .78;
  s.moveTo(-w / 2, 0); s.quadraticCurveTo(-w / 2 + .06, 0, -tw / 2, h - r); s.quadraticCurveTo(-tw / 2 + .01, h, -tw / 2 + r, h);
  s.lineTo(tw / 2 - r, h); s.quadraticCurveTo(tw / 2 - .01, h, tw / 2, h - r); s.quadraticCurveTo(w / 2 - .06, 0, w / 2, 0); s.lineTo(-w / 2, 0);
  return s;
}
export function sekme(o = {}) {
  const G = new THREE.Group();
  const cols = ['#8E7CC3', '#7A6AB0', '#A291D6', '#6D5DA3'];
  const back = o.back ?? [[-.34, .72, -.3, -.22, 0], [.36, .8, -.45, .2, 1], [0, 1.02, -.6, .04, 2]];
  const geo = new THREE.ExtrudeGeometry(tabShape(.78, .5), { depth: .05, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 3, curveSegments: 20 });
  const xM = M('#3B2F63');
  for (const [x, y, z, r, c] of back) {
    const t = mesh(geo, M(cols[c], { r: .32, cc: .6 }), G); t.position.set(x, y, z); t.rotation.z = r;
        for (const sd of [-1, 1]) eye(t, V(sd * .07, .26, .08), .055, { lx: .3, ly: .2, pr: .3 });
    mouth(t, V(0, .14, .072), .07, .05, 'grin', { teeth: false });
  }
  // öndeki ana sekme
  const big = mesh(new THREE.ExtrudeGeometry(tabShape(1.0, .66), { depth: .07, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 3, curveSegments: 20 }), M('#9381CC', { r: .3, cc: .7 }), G);
  big.position.set(0, .3, 0);
  const n = tex(256, 128, (g, W, H) => { g.fillStyle = '#fff'; g.font = '700 84px "Hanken Grotesk"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('47', W / 2, H / 2 + 6); });
  const lab = mesh(new THREE.PlaneGeometry(.22, .11), new THREE.MeshBasicMaterial({ map: n, transparent: true }), G); lab.position.set(-.27, .86, .1); lab.castShadow = false;
  const xb = mesh(new THREE.CircleGeometry(.05, 20), xM, G); xb.position.set(.31, .86, .1);
  for (const sd of [-1, 1]) eye(G, V(sd * .12, .66, .09), .1, { lx: o.look?.[0] ?? -.2, ly: o.look?.[1] ?? 0, lid: .45, lidM: M('#8170BD'), lidTilt: .3, lidRot: sd * .2, pr: .3 });
  mouth(G, V(0, .46, .1), .16, .1, 'grin', { lip: M('#6D5DA3') });
  arm(G, [V(-.44, .5, .03), V(-.62, .62, .1), V(-.7, .84, .1)]); arm(G, [V(.44, .5, .03), V(.62, .42, .1), V(.66, .62, .14)]);
  leg(G, V(-.18, .31, .03), V(-.22, .17, .07), V(-.2, .04, .05), -1); leg(G, V(.18, .31, .03), V(.22, .17, .07), V(.2, .04, .05), 1);
  return G;
}
