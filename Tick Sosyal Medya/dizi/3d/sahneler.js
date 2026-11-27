// sahneler.js: karakter dizilimi ve üç mekan. Her sahne (scene, camera) alır, gerekirse { focus } döner (alan derinliği).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { V, M, mesh, tex, tube, tik, canavar, gelenKutusu, etiket, hatirlatici, sekme } from './karakterler.js';

const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

export function lights(scene, o = {}) {
  const key = new THREE.DirectionalLight(o.keyC ?? '#FFF1DC', o.key ?? 2.6); key.position.set(...(o.keyP ?? [4, 7, 6]));
  key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.radius = 5; key.shadow.bias = -.0004; key.shadow.normalBias = .02;
  const sc = key.shadow.camera; sc.left = sc.bottom = -(o.sh ?? 7); sc.right = sc.top = o.sh ?? 7; sc.near = .5; sc.far = 40;
  if (o.keyT) key.target.position.set(...o.keyT); scene.add(key, key.target);
  scene.add(new THREE.HemisphereLight(o.sky ?? '#E4F2FF', o.gnd ?? '#BFA88C', o.hemi ?? 1.0));
  const rim = new THREE.DirectionalLight(o.rimC ?? '#DDEBFF', o.rim ?? 1.6); rim.position.set(...(o.rimP ?? [-5, 4, -6])); scene.add(rim);
  return key;
}
function place(scene, obj, x, z, ry = 0, s = 1, y = 0) { obj.position.set(x, y, z); obj.rotation.y = ry; obj.scale.setScalar(s); scene.add(obj); return obj; }

export function woodTex(base, dark, n = 1) {
  const t = tex(1024, 1024, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { const y = rnd() * h; g.strokeStyle = dark; g.globalAlpha = .05 + rnd() * .12; g.lineWidth = 1 + rnd() * 5; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x * .006 + i) * 10 + (rnd() - .5) * 4); g.stroke(); }
    g.globalAlpha = 1;
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(n, n); return t;
}
export function cardTex(title, o = {}) {
  return tex(256, 340, (g, w, h) => {
    g.fillStyle = o.bg ?? '#FFFFFF'; g.beginPath(); g.roundRect(0, 0, w, h, 26); g.fill();
    g.strokeStyle = o.ring ?? '#2D6FE0'; g.lineWidth = 10; g.beginPath(); g.arc(52, 58, 24, 0, Math.PI * 2); g.stroke();
    if (o.done) { g.strokeStyle = '#2D6FE0'; g.lineWidth = 9; g.beginPath(); g.moveTo(40, 58); g.lineTo(50, 69); g.lineTo(66, 46); g.stroke(); }
    const fs = o.font ?? 46; g.fillStyle = o.ink ?? '#0F172A'; g.font = `700 ${fs}px "Hanken Grotesk"`; g.textBaseline = 'top';
    const words = title.split(' '); let line = '', y = 108;
    for (const wd of words) { if (g.measureText(line + wd).width > 210 && line) { g.fillText(line.trim(), 26, y); y += fs * 1.12; line = ''; } line += wd + ' '; }
    g.fillText(line.trim(), 26, y);
    if (o.tag) { g.fillStyle = '#E5484D'; g.beginPath(); g.roundRect(22, h - 78, 150, 52, 14); g.fill(); g.fillStyle = '#fff'; g.font = '700 34px "Hanken Grotesk"'; g.fillText(o.tag, 36, h - 70); }
    else { g.fillStyle = o.meta ?? '#94A3B8'; g.beginPath(); g.roundRect(26, h - 62, 120, 18, 9); g.fill(); }
  });
}
const CARD_EDGE = M('#E8EDF4', { r: .5 });
export function card(scene, title, pos, rot, o = {}) {
  const t = cardTex(title, o);
  const face = M('#fff', { map: t, r: o.dusty ? .95 : .45, cc: o.dusty ? 0 : .3, e: o.glow ? '#ffffff' : '#000', emap: o.glow ? t : null, ei: o.glow ?? 0 });
  if (o.dusty) face.color.set('#CFC6B6');
  const c = mesh(new THREE.BoxGeometry(.5, .66, .015), [CARD_EDGE, CARD_EDGE, CARD_EDGE, CARD_EDGE, face, CARD_EDGE], scene);
  c.position.copy(pos); c.rotation.set(...rot); return c;
}

export const SCENES = {
  // ------------------------------------------------ karakter dizilimi
  lineup(scene, cam) {
    const bg = new THREE.Color('#CFE0D8'); scene.background = bg; scene.fog = new THREE.Fog(bg, 14, 30);
    const g = mesh(new THREE.PlaneGeometry(120, 120), M('#CFE0D8', { r: .9, cc: 0 }), scene); g.rotation.x = -Math.PI / 2;
    lights(scene, { keyP: [3, 8, 7] });
    place(scene, gelenKutusu(), -3.35, -.3, .35);
    place(scene, etiket('#acil', '#E5484D', { mouth: 'yell', look: [.4, .2] }), -2.35, .55, .3, 1.15);
    place(scene, etiket('#ev', '#33B36B', { mouth: 'grin', look: [.2, 0] }), -1.95, .85, .15, 1.15);
    place(scene, etiket('#telefon', '#F28C28', { mouth: 'o', look: [.5, .1] }), -1.55, .6, -.05, 1.15);
    place(scene, tik({ look: [.15, .05] }), -.65, .5, .15, 1.15);
    place(scene, canavar({ look: [-.5, 0] }), .75, -.1, -.2, 1.15);
    place(scene, hatirlatici({ look: [-.2, .1], waves: false }), 2.25, .35, -.3, 1.05);
    place(scene, sekme(), 3.45, -.1, -.45, 1.05);
    cam.fov = 21; cam.position.set(0, 1.7, 13); cam.lookAt(0, 1.0, 0);
  },

  // ------------------------------------------------ Masa (gündüz)
  masa(scene, cam, ctx = {}) {
    const bg = new THREE.Color('#F3E3CF'); scene.background = bg; scene.fog = new THREE.Fog(bg, 18, 45);
    const desk = mesh(new THREE.PlaneGeometry(80, 80), M('#fff', { map: woodTex('#C89A6A', '#7A4E2A', 10), r: .45, cc: .35 }), scene); desk.rotation.x = -Math.PI / 2;
    const wall = mesh(new THREE.PlaneGeometry(80, 40), M('#EAD9C4', { r: .9, cc: 0 }), scene); wall.position.set(0, 10, -16);
    lights(scene, { keyP: [7, 9, -2], key: 3.0, keyC: '#FFE7C4', rimP: [-6, 5, -8], rim: 1.2, hemi: 1.1, sh: 8 });
    // telefon (tik'in evi)
    const ph = new THREE.Group(); ph.position.set(-.5, 0, -.2); ph.rotation.y = .28; scene.add(ph);
    mesh(new RoundedBoxGeometry(2.6, .16, 5.2, 6, .08), M('#1B1D24', { r: .25, cc: .9 }), ph).position.y = .08;
    const ui = tex(520, 1040, (g, w, h) => {
      g.fillStyle = '#F8FAFC'; g.fillRect(0, 0, w, h); g.fillStyle = '#0F172A'; g.font = '700 54px "Hanken Grotesk"'; g.fillText('Bugün', 40, 120);
      for (let i = 0; i < 6; i++) { const y = 180 + i * 110; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(28, y, w - 56, 92, 20); g.fill(); g.strokeStyle = i < 2 ? '#054EB3' : '#CBD5E1'; g.lineWidth = 6; g.beginPath(); g.arc(78, y + 46, 18, 0, 7); g.stroke(); g.fillStyle = '#CBD5E1'; g.beginPath(); g.roundRect(118, y + 30, 220 + (i * 37) % 120, 16, 8); g.fill(); g.fillStyle = '#E2E8F0'; g.beginPath(); g.roundRect(118, y + 56, 120, 12, 6); g.fill(); }
      g.fillStyle = '#054EB3'; g.beginPath(); g.arc(w - 90, h - 110, 52, 0, 7); g.fill();
    });
    const scr = mesh(new THREE.PlaneGeometry(2.4, 4.95), M('#fff', { map: ui, emap: ui, e: '#ffffff', ei: .55, r: .2, cc: 1 }), ph); scr.rotation.x = -Math.PI / 2; scr.position.y = .165; scr.receiveShadow = true;
    // tik telefonun üstünde
    if (!ctx.noChars) place(scene, tik({ look: [.1, .08], arms: undefined }), -.2, .7, -.12, 1, .165);
    // görev kartları
    card(scene, 'Fatura öde', V(1.35, .01, 1.0), [-Math.PI / 2, 0, .4], { glow: .25 });
    card(scene, 'Dişçi 14:00', V(1.9, .01, .2), [-Math.PI / 2, 0, -.3], { glow: .25 });
    card(scene, 'Spor', V(1.25, .34, -.55), [-.2, -.3, .05], { glow: .3 });
    // kupa
    const mugProf = [[0, 0], [1.25, 0], [1.32, .1], [1.38, 3.0], [1.3, 3.05], [1.22, .25], [0, .25]].map(([r, y]) => new THREE.Vector2(r, y));
    const mugM = M('#3E8E89', { r: .3, cc: .8 });
    const mug = new THREE.Group(); mug.position.set(-3.2, 0, -5.2); scene.add(mug);
    mesh(new THREE.LatheGeometry(mugProf, 64), mugM, mug).material.side = THREE.DoubleSide;
    const hd = mesh(new THREE.TorusGeometry(.75, .16, 16, 40, Math.PI * 1.2), mugM, mug); hd.position.set(1.35, 1.6, 0); hd.rotation.z = -Math.PI * .6;
    const coffee = mesh(new THREE.CircleGeometry(1.25, 48), M('#4A2C1A', { r: .15, cc: 1 }), mug); coffee.rotation.x = -Math.PI / 2; coffee.position.y = 2.6;
    // laptop
    const lp = new THREE.Group(); lp.position.set(2.8, 0, -11); lp.rotation.y = -.25; scene.add(lp);
    const alu = M('#B9BEC6', { m: .7, r: .28, cc: .3 });
    mesh(new RoundedBoxGeometry(10, .35, 7, 4, .15), alu, lp).position.y = .18;
    const lid = new THREE.Group(); lid.position.set(0, .35, -3.4); lid.rotation.x = -.22; lp.add(lid);
    mesh(new RoundedBoxGeometry(10, 6.6, .25, 4, .1), alu, lid).position.y = 3.3;
    const ls = mesh(new THREE.PlaneGeometry(9.3, 5.9), M('#BFD6FF', { e: '#9FC0FF', ei: .8, r: .2, cc: 1 }), lid); ls.position.set(0, 3.3, .13);
    // yapışkan notlar ve kalemler
    const pad = mesh(new RoundedBoxGeometry(1.7, .35, 1.7, 3, .04), M('#FFD84D', { r: .6, cc: .1 }), scene); pad.position.set(3.1, .18, -2.2); pad.rotation.y = .4;
    const pink = mesh(new THREE.BoxGeometry(1.6, .02, 1.6), M('#FF8FB3', { r: .6, cc: .1 }), scene); pink.position.set(-2.6, .01, 1.6); pink.rotation.y = -.3;
    for (const [x, z, ry, c] of [[-2.2, -1.4, .9, '#F5C033'], [-2.9, -.6, 1.15, '#2D6FE0']]) {
      const pc = new THREE.Group(); pc.position.set(x, .2, z); pc.rotation.set(0, ry, Math.PI / 2); scene.add(pc);
      mesh(new THREE.CylinderGeometry(.2, .2, 5, 6), M(c, { r: .35, cc: .6 }), pc);
      const tp = mesh(new THREE.ConeGeometry(.2, .55, 6), M('#E8C9A0', { r: .7 }), pc); tp.position.y = 2.77;
      const er = mesh(new THREE.CylinderGeometry(.2, .2, .4, 16), M('#F28BA0', { r: .7 }), pc); er.position.y = -2.7;
    }
    // bitki
    const pot = mesh(new THREE.CylinderGeometry(1.4, 1.1, 2.4, 40), M('#E9E2D6', { r: .5 }), scene); pot.position.set(-7.5, 1.2, -13);
    for (let i = 0; i < 9; i++) { const lf = mesh(new THREE.SphereGeometry(1, 20, 14), M('#5FA35A', { r: .45, cc: .5 }), scene); const a = i / 9 * 6.28; lf.position.set(-7.5 + Math.cos(a) * .8, 3 + rnd() * 1.5, -13 + Math.sin(a) * .8); lf.scale.set(.45, 1.4, .25); lf.rotation.set(Math.sin(a) * .5, a, Math.cos(a) * .5); }
    cam.fov = 40; cam.position.set(2.2, 3.4, 11); cam.lookAt(-.4, 1.3, -2.5);
    return { focus: 11.2, aperture: .0025, maxblur: .012, screen: scr };
  },

  // ------------------------------------------------ Kanepe Altı (Canavar'ın ini)
  kanepe(scene, cam, ctx = {}) {
    const bg = new THREE.Color('#2B1E2E'); scene.background = bg; scene.fog = new THREE.Fog('#3A2633', 9, 26);
    const rug = tex(512, 512, (g, w, h) => { g.fillStyle = '#7C6A5E'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = rnd() > .5 ? 'rgba(255,240,220,.08)' : 'rgba(30,20,15,.12)'; g.fillRect(rnd() * w, rnd() * h, 2, 2 + rnd() * 3); } });
    rug.wrapS = rug.wrapT = THREE.RepeatWrapping; rug.repeat.set(12, 12);
    const fl = mesh(new THREE.PlaneGeometry(60, 60), M('#fff', { map: rug, r: 1, cc: 0, sheen: 1, sheenColor: '#E8C9A8' }), scene); fl.rotation.x = -Math.PI / 2;
    const under = mesh(new THREE.BoxGeometry(30, .6, 30), M('#3B2E4A', { r: .95, cc: 0, sheen: .6, sheenColor: '#7A6699' }), scene); under.position.set(0, 3.9, -6);
    for (const [x, z] of [[-3.3, -1.2], [3.6, -4.5], [-3.8, -9], [4.2, -11]]) { const lg = mesh(new THREE.CylinderGeometry(.35, .22, 3.6, 24), M('#7B5233', { r: .45, cc: .5 }), scene); lg.position.set(x, 1.8, z); }
    // arkadaki aydınlık oda aralığı
    const open = mesh(new THREE.PlaneGeometry(60, 3.6), new THREE.MeshBasicMaterial({ color: '#F7D9A6' }), scene); open.position.set(0, 1.8, -20);
    const key = lights(scene, { keyP: [3, 3.4, 5], key: 2.2, keyC: '#FFB37A', keyT: [-.5, .8, 0], hemi: .55, sky: '#8E6E9E', gnd: '#5A4436', rimP: [0, 2, -12], rim: 2.4, rimC: '#FFD9A0', sh: 6 });
    const glowL = new THREE.PointLight('#FF5A3C', 14, 7, 1.6); glowL.position.set(-1.6, 1.6, 2); scene.add(glowL);
    // çalınmış kart dağı
    const titles = ['Ödev', 'Fatura öde', 'Spor', 'Dişçi', 'Kitap oku', 'Oda temizliği', 'Mail at', 'Proje', 'Market', 'Sunum', 'Çamaşır', 'Annemi ara'];
    for (let i = 0; i < 160; i++) {
      const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * 1.9, hgt = Math.pow(1 - rr / 1.9, .8) * 2.0 * (0.75 + rnd() * .25);
      const c = card(scene, titles[i % titles.length], V(1.5 + Math.cos(a) * rr, .02 + hgt, -2.6 + Math.sin(a) * rr * .8), [0, 0, 0], { dusty: true }); c.rotation.set(-Math.PI / 2 + (rnd() - .5) * .9, 0, rnd() * 6.28, 'YXZ'); c.rotation.y = (rnd() - .5) * .6;
    }
    const top = card(scene, ctx.topTitle ?? 'Hediye al · BUGÜN', V(1.45, 2.35, -2.5), [-.15, -.25, .08], { ink: ctx.topTitle ? '#0F172A' : '#C21E2A', ring: '#E5484D', glow: .35, tag: ctx.topTag, font: ctx.topTitle ? 36 : 46 }); top.scale.setScalar(1.25);
    // toz yumakları, çorap, kırıntılar, kablo
    for (const [x, z, s] of [[-3.2, -3.5, .55], [3.6, .4, .4], [-1.4, -6, .7], [4.2, -5, .5], [-4.2, .8, .35]]) {
      const g = new THREE.IcosahedronGeometry(1, 5), p = g.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + (rnd() - .5) * .35); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals();
      const d = mesh(g, M('#A49A94', { r: 1, cc: 0, sheen: 1, sheenColor: '#EDE3DA' }), scene); d.position.set(x, s * .8, z); d.scale.set(s, s * .8, s);
    }
    const sock = tex(256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#F2EEE8' : '#E2574C'; g.fillRect(i * 32, 0, 32, h); } });
    const sk = tube([V(-2.9, .3, -3.6), V(-2.0, .32, -3.0), V(-1.3, .3, -3.8), V(-1.3, .55, -4.5)], .32, .3, M('#fff', { map: sock, r: .9, cc: 0, sheen: .8 }), scene, 40);
    for (let i = 0; i < 14; i++) { const cr = mesh(new THREE.DodecahedronGeometry(.06 + rnd() * .07), M('#D9A866', { r: .8 }), scene); cr.position.set((rnd() - .5) * 7, .05, (rnd() - .2) * 4); cr.rotation.set(rnd() * 3, rnd() * 3, 0); }
    tube([V(-5, .06, 1.5), V(-3, .06, 2.5), V(-.5, .06, 3.4), V(2.5, .06, 2.6), V(5, .06, 3.5)], .07, .07, M('#1C1C22', { r: .4, cc: .6 }), scene, 60);
    // Canavar
    if (!ctx.noChars) place(scene, canavar({ look: [.45, .05] }), -.95, .9, .35, 1.05);
    cam.fov = 42; cam.position.set(.4, 1.5, 8.6); cam.lookAt(.1, 1.6, -2);
    return { focus: 7.9, aperture: .003, maxblur: .012, top };
  },

  // ------------------------------------------------ Komodin (gece)
  komodin(scene, cam) {
    const bg = new THREE.Color('#1F2A55'); scene.background = bg; scene.fog = new THREE.Fog('#26305E', 14, 40);
    const top = mesh(new RoundedBoxGeometry(16, 1, 9, 4, .2), M('#fff', { map: woodTex('#8A5A3C', '#3E2414', 4), r: .4, cc: .5 }), scene); top.position.set(0, -.5, -1.5);
    const wall = mesh(new THREE.PlaneGeometry(80, 40), M('#34407A', { r: .9, cc: 0 }), scene); wall.position.set(0, 6, -16);
    // pencere ve ay
    const win = mesh(new THREE.PlaneGeometry(9, 11), new THREE.MeshBasicMaterial({ color: '#4A64B8' }), scene); win.position.set(6.5, 7.5, -15.9);
    const moon = mesh(new THREE.CircleGeometry(1.4, 48), new THREE.MeshBasicMaterial({ color: '#FFF4D2' }), scene); moon.position.set(7.4, 9.5, -15.8);
    const fr = M('#1B2347'); for (const [x, y, w, h] of [[6.5, 7.5, .3, 11], [6.5, 7.5, 9, .3]]) mesh(new THREE.BoxGeometry(w, h, .2), fr, scene).position.set(x, y, -15.7);
    lights(scene, { keyP: [6, 8, -8], key: 2.4, keyC: '#A9C1FF', hemi: .75, sky: '#7E95E0', gnd: '#3B2A3A', rimP: [-6, 5, -6], rim: 1.0, rimC: '#BCD0FF', sh: 7 });
    const fill = new THREE.DirectionalLight('#C9D6FF', .9); fill.position.set(-2, 3, 8); scene.add(fill);
    // saat
    const clk = new THREE.Group(); clk.position.set(3.0, 0, -4.2); clk.rotation.y = -.4; scene.add(clk);
    mesh(new RoundedBoxGeometry(3.6, 1.9, 1.4, 6, .3), M('#1A1C25', { r: .3, cc: .8 }), clk).position.y = .95;
    const dg = tex(512, 220, (g, w, h) => { g.fillStyle = '#0B0B10'; g.fillRect(0, 0, w, h); g.fillStyle = '#FF4B3E'; g.shadowColor = '#FF2A1A'; g.shadowBlur = 24; g.font = '700 160px "Courier New", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('03:04', w / 2, h / 2 + 8); });
    const face = mesh(new THREE.PlaneGeometry(3.0, 1.3), M('#000', { map: dg, emap: dg, e: '#ffffff', ei: 1.6, r: .15, cc: 1 }), clk); face.position.set(0, .98, .71);
    const red = new THREE.PointLight('#FF3B2E', 18, 9, 1.5); red.position.set(2.4, 1.3, -2.6); scene.add(red);
    // şarjdaki telefon
    const ph = new THREE.Group(); ph.position.set(-2.6, 0, -2.4); ph.rotation.y = -.5; scene.add(ph);
    mesh(new RoundedBoxGeometry(2.4, .16, 4.8, 6, .08), M('#15161C', { r: .25, cc: .9 }), ph).position.y = .08;
    tube([V(-2.2, .07, -4.7), V(-3.4, .07, -6), V(-1.5, .07, -8.5), V(-2.5, .07, -11)], .06, .06, M('#F2F2F2', { r: .4 }), scene, 50);
    // su bardağı
    const gl = mesh(new THREE.CylinderGeometry(.9, .8, 2.6, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: '#DDEBFF', roughness: .05, transmission: 1, thickness: .3, ior: 1.4, side: THREE.DoubleSide }), scene); gl.position.set(-4.6, 1.3, -6);
    // tik ve Canavar karşı karşıya
    place(scene, tik({ look: [-.55, .1], brows: 'angry', mouth: 'o', mouthW: .09, mouthH: .1 }), .85, .5, -.55);
    place(scene, canavar({ look: [.6, .05] }), -.85, -.2, .55, 1.15);
    cam.fov = 40; cam.position.set(0, 2.6, 10.5); cam.lookAt(0, 1.3, -2.5);
    return { focus: 10.5, aperture: .0025, maxblur: .012 };
  },
};
