// b1.js: tik ve Erteleme Canavarı · Bölüm 1 "Kanepenin altında bir şey var". window.renderAt(t) her kareyi deterministik çizer.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { V, M, mesh, tex, tube, tik, canavar } from './karakterler.js';
import { SCENES, lights, card } from './sahneler.js';

const W = 1080, H = 1920;
const SES = await (await fetch('../b1/ses/hazir/b1-ses.json')).json();
const ZARF = await (await fetch('../b1/ses/hazir/zarf.json')).json();
for (const f of ['600 40px "Hanken Grotesk"', '700 40px "Hanken Grotesk"', '700 40px "Caveat"']) await document.fonts.load(f);

// ---------------------------------------------------------------- zaman çizelgesi
const L = { d1: .1, t1: 6.5, t2: 11.1, t3: 16.4, t4: 21.0, c1: 25.0, c2: 28.9, t5: 33.0, t6: 36.3, c3: 40.7 };
const T = { S2: 5.2, S3: 11.0, S4: 16.0, S5: 23.5, S6: 32.5, S7: 40.5, BLACK: 45.8, END: 46.2, TOTAL: 50.5 };
window.B1 = { L, T };

// ---------------------------------------------------------------- yardımcılar
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const ease = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = x => 1 - Math.pow(1 - clamp(x), 3);
const easeIn = x => Math.pow(clamp(x), 3);
const backOut = x => { x = clamp(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const mix = (a, b, k) => a + (b - a) * k;
const vmix = (a, b, k) => V(mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k));
const talk = (n, t) => { const i = Math.floor((t - L[n]) * 60), e = ZARF[n]; return i >= 0 && i < e.length ? e[i] : 0; };
const talkAny = (p, t) => Math.max(0, ...Object.keys(L).filter(n => n[0] === p).map(n => talk(n, t)));
const blink = (t, off = 0) => { const p = (t + off) % 3.4; return p < .16 ? Math.sin(Math.PI * p / .16) : 0; };
const wordAt = (n, i) => L[n] + SES[n].words[i].s;
function camAt(keys, t) {
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1], k = ease(seg(t, a[0], b[0]));
  const p = vmix(a[1], b[1], k); p.x += Math.sin(t * .7) * .025; p.y += Math.sin(t * .9 + 1) * .015;
  return { p, q: vmix(a[2], b[2], k), fov: mix(a[3], b[3], k) };
}

// tik kol pozları (yerel)
const SH = .75;
const ARMS = {
  down: s => [V(s * .48, SH, .02), V(s * .62, SH - .17, .08), V(s * .64, SH - .36, .12)],
  up: s => [V(s * .48, SH, .02), V(s * .72, SH + .14, .08), V(s * .8, SH + .42, .1)],
  wave: (s, t) => [V(s * .48, SH, .02), V(s * .7, SH + .12, .08), V(s * (.78 + .07 * Math.sin(t * 13)), SH + .38, .1 + .05 * Math.cos(t * 13))],
  point: s => [V(s * .48, SH, .02), V(s * .7, SH + .03, .2), V(s * .86, SH + .1, .4)],
  guard: s => [V(s * .48, SH, .02), V(s * .62, SH - .04, .26), V(s * .44, SH + .14, .44)],
  open: s => [V(s * .48, SH, .02), V(s * .74, SH - .02, .12), V(s * .92, SH + .12, .2)],
};
const amix = (A, B, k) => A.map((p, i) => p.clone().lerp(B[i], k));
const arms = (l, r) => ({ L: l, R: r });
function walkLegs(p, amp = 1, hy = .4) {
  const mk = s => { const ph = p * Math.PI * 2 + (s > 0 ? Math.PI : 0), z = .04 + .13 * Math.sin(ph) * amp, lift = Math.max(0, Math.cos(ph)) * .09 * amp; return [V(s * .18, hy, .02), V(s * .23, .21 + lift * .6, z * .5 + .08), V(s * .2, .04 + lift, z)]; };
  return { L: mk(-1), R: mk(1) };
}
const faceTo = (from, to) => Math.atan2(to[0] - from[0], to[1] - from[1]);

// ---------------------------------------------------------------- render altyapısı
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
document.body.prepend(renderer.domElement);
const ENV = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
const camera = new THREE.PerspectiveCamera(36, W / H, .05, 200);
const dummy = new THREE.PerspectiveCamera();
const comps = new Map();
function draw(S, c, aperture = .0028) {
  camera.position.copy(c.p); camera.lookAt(c.q); camera.fov = c.fov; camera.updateProjectionMatrix();
  let cp = comps.get(S);
  if (!cp) {
    const comp = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType }));
    comp.addPass(new RenderPass(S, camera)); const bokeh = new BokehPass(S, camera, { focus: 5, aperture, maxblur: .012 }); comp.addPass(bokeh); comp.addPass(new OutputPass());
    cp = { comp, bokeh }; comps.set(S, cp);
  }
  cp.bokeh.uniforms.focus.value = c.p.distanceTo(c.q); cp.bokeh.uniforms.aperture.value = aperture;
  cp.comp.render();
}
let live = [];
function clearChars() { for (const g of live) { g.parent?.remove(g); g.traverse(o => o.geometry?.dispose()); } live = []; }
function put(S, g, { pos, ry = 0, s = 1, sq = 0, rx = 0 }) {
  g.position.set(...pos); g.rotation.set(rx, ry, 0, 'YXZ'); g.scale.set(s * (1 + sq * .5), s * (1 - sq), s * (1 + sq * .5)); S.add(g); live.push(g); return g;
}
const scene0 = () => { const S = new THREE.Scene(); S.environment = ENV; S.environmentIntensity = .55; return S; };

// ---------------------------------------------------------------- mekanlar
function rugTex() {
  let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const t = tex(512, 512, (g, w, h) => { g.fillStyle = '#A88E7A'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = r() > .5 ? 'rgba(255,240,220,.09)' : 'rgba(30,20,15,.12)'; g.fillRect(r() * w, r() * h, 2, 2 + r() * 3); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 14); return t;
}
function salon(day) {
  const S = scene0(); S.environmentIntensity = day ? .32 : .05;
  const bg = new THREE.Color(day ? '#E8D6C0' : '#10173A'); S.background = bg; S.fog = new THREE.Fog(bg, 16, 42);
  const fl = mesh(new THREE.PlaneGeometry(80, 80), M('#fff', { map: rugTex(), r: 1, cc: 0, sheen: 1, sheenColor: '#F0D2B4' }), S); fl.rotation.x = -Math.PI / 2;
  const wall = mesh(new THREE.PlaneGeometry(80, 40), M(day ? '#EAD7C0' : '#2A3570', { r: .9, cc: 0 }), S); wall.position.set(0, 10, -12);
  const fab = M('#D9963A', { r: .92, cc: 0, sheen: 1, sheenColor: '#FFE1A6' });
  mesh(new RoundedBoxGeometry(22, 5.4, 9.6, 6, .7), fab, S).position.set(0, 2.6 + 2.7, -.8 - 4.8);
  for (const [x, z] of [[-9.6, -1.7], [9.6, -1.7], [-9.6, -9.4], [9.6, -9.4]]) { const lg = mesh(new THREE.CylinderGeometry(.34, .22, 2.6, 24), M('#7B5233', { r: .45, cc: .5 }), S); lg.position.set(x, 1.3, z); }
  mesh(new THREE.PlaneGeometry(22, 2.6), M('#120A14', { r: 1, cc: 0 }), S).position.set(0, 1.3, -10.2);
  // dev terlik
  const sl = mesh(new RoundedBoxGeometry(2.4, .9, 5.4, 5, .42), M('#F3A2B6', { r: .95, cc: 0, sheen: 1, sheenColor: '#FFE3EC' }), S); sl.position.set(6.4, .45, 1.4); sl.rotation.y = .55;
  const strap = mesh(new RoundedBoxGeometry(2.5, .7, 1.6, 4, .3), M('#F7C2CF', { r: .95, cc: 0, sheen: 1 }), S); strap.position.set(5.85, 1.0, 2.25); strap.rotation.y = .55;
  if (day) lights(S, { keyP: [4, 14, 3], key: 2.7, keyC: '#FFE6C4', hemi: .55, rimP: [-6, 5, -4], rim: .7, sh: 10 });
  else lights(S, { keyP: [4, 14, 3], key: 1.5, keyC: '#8EA6FF', hemi: .16, sky: '#5B6DB8', gnd: '#20182A', rimP: [-6, 4, 6], rim: .55, rimC: '#7F95FF', sh: 10 });
  return S;
}
const SG = salon(false), SD = salon(true);
const SM = scene0(); const masa = SCENES.masa(SM, dummy, { noChars: true });
const SK = scene0(); const lair = SCENES.kanepe(SK, dummy, { noChars: true, topTitle: 'Annemin doğum günü hediyesi', topTag: 'BUGÜN' });

// gece: yerdeki görev kartı
const nightCard = card(SG, 'Annemin hediyesi', V(.5, .012, 1.3), [-Math.PI / 2, 0, .35], { glow: .5 });
// masa: dördüncü kartın boş yeri ve kırıntı izi
let rs = 3; const rr = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
const dash = tex(256, 340, (g, w, h) => { g.strokeStyle = 'rgba(80,55,35,.6)'; g.lineWidth = 10; g.setLineDash([22, 16]); g.beginPath(); g.roundRect(10, 10, w - 20, h - 20, 26); g.stroke(); });
const empty = mesh(new THREE.PlaneGeometry(.5, .66), new THREE.MeshStandardMaterial({ map: dash, transparent: true, roughness: 1 }), SM); empty.rotation.set(-Math.PI / 2, 0, .15); empty.position.set(2.35, .006, 1.3); empty.castShadow = false;
const crumbM = M('#D9A866', { r: .8 }), dustM = M('#B9B0A6', { r: 1, cc: 0, sheen: 1 });
function trail(S, pts, n, sz = 1) {
  const cv = new THREE.CatmullRomCurve3(pts.map(p => V(...p)));
  for (let i = 0; i < n; i++) { const p = cv.getPointAt(i / (n - 1)); const c = mesh(new THREE.DodecahedronGeometry((.035 + rr() * .04) * sz), i % 3 ? crumbM : dustM, S); c.position.set(p.x + (rr() - .5) * .18 * sz, .03 * sz, p.z + (rr() - .5) * .18 * sz); c.rotation.set(rr() * 3, rr() * 3, 0); if (i % 3 === 0) c.scale.set(1.8, .5, 1.8); }
}
trail(SM, [[2.35, 0, 1.3], [3.3, 0, 1.9], [4.4, 0, 2.2], [6, 0, 3.2]], 26);
trail(SD, [[5.6, 0, 5.6], [3.6, 0, 3.4], [1.6, 0, 1.6], [.4, 0, .2], [0, 0, -1.4]], 40, 1.2);

// ---------------------------------------------------------------- çekimler
function shot1(t) { // gece, kanepe altı, gözler açılıyor, kart çekiliyor
  const k = easeIn(seg(t, 3.55, 4.05));
  nightCard.position.set(mix(.5, -.3, k), .012, mix(1.3, -3.4, k)); nightCard.rotation.z = .35 + k * 1.2;
  if (t > 2.4) {
    const open = 1 - easeOut(seg(t, 2.55, 2.85)), close = seg(t, 4.75, 4.95);
    put(SG, canavar({ sil: true, glowEyes: 1, look: [.25, -.25], blink: Math.max(open, close, blink(t, 1.2) * .9), lid: .3 }), { pos: [-.5, 0, -3.4], ry: .15 });
  }
  return [SG, camAt([[0, [1.2, .6, 7.4], [0, .8, -1.2], 42], [5.2, [.4, .55, 5.4], [-.2, .85, -1.8], 40]], t)];
}

function shot2(t) { // sabah masa, tik telefondan fırlıyor
  const scr = masa.screen.material, on = easeOut(seg(t, 5.35, 5.8));
  scr.emissiveIntensity = mix(.02, .55, on); scr.color.setScalar(mix(.15, 1, on));
  const pop = seg(t, 5.85, 6.35), land = seg(t, 6.35, 6.75);
  if (t > 5.85) {
    const y = .165 + Math.sin(pop * Math.PI) * .55, s = pop < 1 ? backOut(pop * 1.4) : 1;
    const sq = pop < 1 ? -.12 * Math.sin(pop * Math.PI) : .18 * Math.sin(land * Math.PI) * (1 - land);
    const tl = talk('t1', t);
    put(SM, tik({ look: [.05, .1], blink: blink(t, .4), mouth: tl > .05 || t < 6.9 ? 'grin' : 'grin', mouthH: .06 + tl * .08 + (t < 6.6 ? .04 : 0), arms: arms(ARMS.down(-1), t > 6.5 ? ARMS.wave(1, t) : ARMS.up(1)) }), { pos: [.1, y, .4], ry: .35, s, sq });
  }
  return [SM, camAt([[5.2, [2.4, 1.9, 7.2], [.5, .75, .3], 40], [11, [2.1, 1.7, 6.4], [.5, .75, .3], 40]], t)];
}

function shot3(t) { // sayım: bir, iki, üç... dördüncü nerede?
  const w = i => wordAt('t2', i), shock = seg(t, w(3) - .05, w(3) + .25);
  const looks = [[-.2, .0], [.15, -.15], [.45, -.25], [.6, -.45]];
  let li = 0; for (let i = 0; i < 4; i++) if (t >= w(i) - .05) li = i;
  if (t > 14.6) li = 3;
  const tl = talk('t2', t), jump = Math.sin(clamp(shock) * Math.PI) * .25;
  const pointing = t >= w(0) - .1 && t < w(3) - .05;
  const R = pointing ? ARMS.point(1) : shock > 0 ? ARMS.up(1) : ARMS.down(1), Lf = shock > 0 ? ARMS.up(-1) : ARMS.down(-1);
  put(SM, tik({ look: looks[li], blink: blink(t, 2.1), eyes: shock > 0 ? 'wide' : undefined, mouth: shock > 0 ? 'o' : 'grin', mouthW: shock > 0 ? .1 : .15, mouthH: shock > 0 ? .08 + tl * .06 : .05 + tl * .08, brows: shock > 0 ? 'up' : undefined, arms: arms(Lf, R) }),
    { pos: [.1, .165 + jump, .4], ry: mix(.8, 1.05, seg(t, 11, 12)), sq: shock > 0 && shock < 1 ? -.1 * Math.sin(shock * Math.PI) : 0 });
  return [SM, camAt([[11, [3.6, 1.4, 5.6], [.9, .7, .3], 40], [14.4, [3.3, 1.35, 5.1], [.9, .7, .3], 39], [16, [3.9, 1.9, 4.6], [2.7, .2, 1.5], 42]], t)];
}

const P4 = [[5.0, 5.4], [3.4, 3.4], [1.3, 1.1]];
function shot4(t) { // toz izi kanepeye gidiyor
  const k = seg(t, 16.0, 20.6), path = new THREE.CatmullRomCurve3(P4.map(([x, z]) => V(x, 0, z))), len = path.getLength();
  const p = path.getPointAt(easeOut(k) * .15 + k * .85 > 1 ? 1 : k), tg = path.getTangentAt(Math.min(k, .999));
  const walking = k < 1, phase = k * len / .34;
  const lean = seg(t, 20.9, 21.5), tl = talk('t3', t) + talk('t4', t);
  const ry = walking ? Math.atan2(tg.x, tg.z) : mix(Math.atan2(tg.x, tg.z), faceTo([1.3, 1.1], [-.1, -1.6]), easeOut(seg(t, 20.6, 21.1)));
  put(SD, tik({ look: [0, walking ? -.35 : 0], blink: blink(t, .7), mouth: t > 21 ? 'o' : 'grin', mouthW: t > 21 ? .09 : .15, mouthH: .05 + tl * .08,
    legs: walking ? walkLegs(phase) : undefined, arms: walking ? arms(amix(ARMS.down(-1), ARMS.down(-1).map(v => v.clone().setZ(v.z + .12 * Math.sin(phase * 6.283))), 1), amix(ARMS.down(1), ARMS.down(1).map(v => v.clone().setZ(v.z - .12 * Math.sin(phase * 6.283))), 1)) : arms(ARMS.guard(-1), ARMS.guard(1)) }),
    { pos: [p.x, walking ? Math.abs(Math.sin(phase * Math.PI)) * .035 : 0, p.z], ry, rx: lean * .14 });
  const follow = camAt([[16, [p.x + 3.0, 1.7, p.z + 3.6], [p.x - .7, .6, p.z - .9], 42], [20.6, [p.x + 3.0, 1.7, p.z + 3.6], [p.x - .7, .6, p.z - .9], 42]], t);
  const end = camAt([[20.4, [p.x + 3.0, 1.7, p.z + 3.6], [p.x - .7, .6, p.z - .9], 42], [21.4, [2.9, 1.1, 5.2], [.3, .8, -1.2], 40], [23.5, [2.7, 1.05, 4.8], [.2, .8, -1.3], 40]], t);
  return [SD, t < 20.4 ? follow : end];
}

function shot5(t) { // gözler açılır, Canavar çıkar: "Ben senin yarınınım"
  const out = seg(t, 24.4, 26.2), z = mix(-2.9, -.3, ease(out)), x = mix(-.6, -.5, out);
  const glow = z < -1.05, grow = easeOut(seg(t, 30.3, 32.2));
  const ct = talkAny('c', t);
  const openEyes = 1 - easeOut(seg(t, 23.6, 23.9));
  put(SD, canavar({ sil: z < -1.3, glowEyes: glow ? 1 : 0, look: glow ? [.2, -.2] : [.55, -.05], lid: glow ? .3 : .42, blink: Math.max(openEyes, Math.abs(z + 1.05) < .12 ? .9 : 0, blink(t, .3) * .9), talk: ct, wing: .08 * Math.sin(t * 3),
    legs: out > 0 && out < 1 ? walkLegs(out * 5, .8, .34) : undefined }), { pos: [x, 0, z], ry: mix(.15, .75, seg(t, 25.6, 26.6)), s: 1 + grow * .24, sq: -.02 * Math.sin(t * 2) });
  // tik geri sıçrar
  const jb = seg(t, 24.55, 25.0), tx = mix(.75, 1.0, backOut(jb));
  const scared = t > 24.55;
  put(SD, tik({ look: scared ? [-.6, .1 + grow * .2] : [-.3, -.1], eyes: scared ? 'wide' : undefined, blink: scared ? 0 : blink(t), mouth: 'o', mouthW: .09, mouthH: scared ? .09 : .06, brows: scared ? 'up' : undefined,
    arms: scared ? arms(ARMS.guard(-1), ARMS.guard(1)) : arms(ARMS.down(-1), ARMS.down(1)) }),
    { pos: [tx, Math.sin(jb * Math.PI) * .22, mix(.9, 1.1, jb)], ry: -.85, s: 1 - grow * .06, sq: jb > 0 && jb < 1 ? -.12 * Math.sin(jb * Math.PI) : -.04 * grow });
  return [SD, camAt([[23.5, [.9, .8, 4.6], [-.4, .8, -1.8], 40], [24.4, [.9, .8, 4.5], [-.4, .8, -1.8], 40], [26.4, [.9, 1.25, 6.4], [.35, .95, .4], 42], [30.2, [.85, 1.2, 6.0], [.35, .95, .4], 41], [32.5, [.8, 1.5, 6.6], [.3, 1.15, .3], 43]], t)];
}

function shot6(t) { // kart dağı ve BUGÜN kartı
  const tl = talk('t5', t) + talk('t6', t), gasp = t > wordAt('t6', 4) - .1;
  put(SK, tik({ look: [0, .6], blink: blink(t, 1.5), mouth: 'o', mouthW: .09, mouthH: .06 + tl * .07, arms: t > 33.1 ? arms(ARMS.open(-1), ARMS.open(1)) : arms(ARMS.down(-1), ARMS.down(1)) }),
    { pos: [.35, gasp ? Math.sin(seg(t, wordAt('t6', 4) - .1, wordAt('t6', 4) + .3) * Math.PI) * .15 : 0, 2.2], ry: Math.PI - .35 });
  const tm = lair.top.material[4]; tm.emissiveIntensity = .35 + .25 * (.5 + .5 * Math.sin(t * 5)) * seg(t, 35, 36.5);
  return [SK, camAt([[32.5, [-.6, .7, 7.4], [1.0, 1.1, -2.3], 44], [35.6, [.5, 1.3, 6.0], [1.4, 1.7, -2.5], 42], [37.4, [1.45, 2.2, .3], [1.45, 2.0, -2.5], 36], [40.5, [1.45, 2.2, .1], [1.45, 2.02, -2.5], 35]], t), .0035];
}

function shot7(t) { // Canavar kameraya eğilir: "Tik tak... yetişebilecek misin?"
  const ct = talk('c3', t), lean = easeOut(seg(t, 44.6, 45.5));
  put(SD, canavar({ look: [0, -.05], blink: blink(t, 2.5) * .9, talk: ct, lid: .4, wing: .1 * Math.sin(t * 3.5),
    arms: { L: [V(-.56, .82, .05), V(-.8, .66, .14), V(-.6, .55, .3)], R: [V(.56, .82, .05), V(.8, 1.0 + .06 * Math.sin(t * 8), .16), V(.7, 1.26, .3)] } }),
    { pos: [-.3, ct * .03, -.15 + lean * .3], ry: .12, s: 1.24, sq: -ct * .05, rx: lean * .12 });
  return [SD, camAt([[40.5, [.2, 1.55, 4.8], [-.3, 1.25, 0], 38], [44.6, [0, 1.5, 3.9], [-.3, 1.3, 0], 37], [45.8, [-.1, 1.5, 3.6], [-.3, 1.35, 0], 36]], t)];
}

// ---------------------------------------------------------------- yazılar
const $ = s => document.querySelector(s);
const WHO = n => ({ t: 'tik', c: 'canavar', d: 'defne' })[n[0]], LBL = { tik: 'TİK', canavar: 'CANAVAR', defne: 'DEFNE' };
const CH = [];
for (const n in L) { const ws = SES[n].words.map(w => ({ w: w.w, s: w.s + L[n], e: w.e + L[n] })); for (let i = 0; i < ws.length; i += 3) { const g = ws.slice(i, i + 3); CH.push({ who: WHO(n), ws: g, s: g[0].s - .05, e: Math.min(g.at(-1).e + .2, L[n] + SES[n].dur + .1) }); } }
CH.sort((a, b) => a.s - b.s); for (let i = 0; i < CH.length - 1; i++) CH[i].e = Math.min(CH[i].e, CH[i + 1].s);
function overlays(t) {
  const h = $('#hook'); h.style.opacity = seg(t, .1, .35) * (1 - seg(t, 4.7, 5.0)); h.style.transform = `translateY(${(1 - easeOut(seg(t, .1, .5))) * 30}px)`;
  const c = CH.find(c => t >= c.s && t < c.e), cap = $('#cap');
  if (c && t < T.BLACK) { cap.style.opacity = 1; cap.innerHTML = `<span class="box ${c.who}"><span class="who">${LBL[c.who]}</span>${c.ws.map(w => `<span class="w${t >= w.s - .03 ? ' on' : ''}">${w.w}</span>`).join('')}</span>`; } else cap.style.opacity = 0;
  $('#black').style.opacity = seg(t, T.BLACK, T.BLACK + .15) * (1 - seg(t, T.END + .05, T.END + .3));
  const e = $('#end'), E = T.END; e.style.opacity = t >= E ? 1 : 0;
  if (t >= E) {
    const anim = (sel, a, d = .4, y = 40) => { const k = seg(t, E + a, E + a + d); const el = e.querySelector(sel); el.style.opacity = k; el.style.transform = `translateY(${(1 - backOut(k)) * y}px)`; };
    const lk = seg(t, E + .05, E + .55); e.querySelector('svg').style.transform = `scale(${.5 + .5 * backOut(lk)}) rotate(${(1 - lk) * -8}deg)`; e.querySelector('svg').style.opacity = lk;
    anim('.e1', .3); anim('.e2', .45); anim('.e3', .7, .45); anim('.badges', .95);
  }
}

window.renderAt = t => {
  clearChars(); overlays(t);
  if (t >= T.END + .3) return;
  const [S, c, ap] = t < T.S2 ? shot1(t) : t < T.S3 ? shot2(t) : t < T.S4 ? shot3(t) : t < T.S5 ? shot4(t) : t < T.S6 ? shot5(t) : t < T.S7 ? shot6(t) : shot7(t);
  draw(S, c, ap);
};
window.renderAt(0);
window.READY = true;
