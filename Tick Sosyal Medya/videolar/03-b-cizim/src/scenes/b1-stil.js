// b1-stil.js: 03 · Dizi B1 için görsel dil denemesi. Üç durağan kare (0-1 s, 1-2 s, 2-3 s), animasyon yok.
//   Kare 1: hook — gece odası, yatakta telefona bakan kişi, duvarda küçük gölge, saat 23:59
//   Kare 2: gölge büyümüş, boynuzlu, gözleri yanıyor; tik telefondan fırlamış, şaşkın; saat 03:04
//   Kare 3: kırmızı Şeytancık ortaya çıkmış, sinsi; tik şok
(() => {
  const C = {
    wall: '#232A55', wallDk: '#171C3D', floor: '#141834', win: '#2E3768', sky: '#2B3A7C', moon: '#FBEFC8',
    bed: '#36427A', blanket: '#5163A8', pillow: '#7183C4', skin: '#3A4470', hair: '#1B1F3C', stand: '#2A3263',
    tik: '#2F6BD8', tikDk: '#1A4AA8', tikLt: '#8DB4F5', tikFoot: '#173E8F',
    red: '#D8403A', redDk: '#9E2329', redLt: '#F48A72', redFoot: '#7A1A26', horn: '#F5D58C', wing: '#7E1D2A',
    shadow: '#0E0B1E', glowY: '#FFD54A', phone: '#AFCBFF', clockR: '#FF5A4E',
  };

  // ---------- oda ----------
  function room(t, o = {}) {
    boilSeed('wall');
    paint(rectPts(-80, -80, W + 160, H + 160), { wash: C.wall, ink: null });
    paint(ellPts(W * .5, 300, 700, 520, 30, 8), { fill: C.wallDk, fillOp: 120, bleed: .3, tex: .6, ink: null });
    boilSeed('floor');
    paint(rectPts(-80, 1170, W + 160, 900), { wash: C.floor, fill: '#0D1028', fillOp: 90, bleed: .15, tex: .5, ink: null });
    // pencere ve ay
    boilSeed('window');
    paint(rrPts(640, 430, 250, 300, 18, 1.5), { wash: C.win, ink: PAL.ink, sw: 1.1 });
    paint(rrPts(660, 450, 210, 260, 10, 1), { wash: C.sky, fill: '#3B4D97', fillOp: 120, bleed: .2, tex: .6, ink: PAL.ink, sw: .7 });
    glow(800, 520, 150, '#FFE9B0', .5);
    paint(ellPts(800, 520, 38, 38, 24, 1), { wash: C.moon, ink: PAL.ink, sw: .7 });
    paint(ellPts(816, 508, 34, 34, 22, 1), { wash: C.sky, ink: null });
    for (let i = 0; i < 5; i++) { boilSeed('st' + i); paint(starPts(680 + hash(i) * 170, 470 + hash(i + 9) * 210, 5 + 3 * hash(i + 3), .35, 4), { wash: C.moon, washOp: 200, ink: null }); }
    boilSeed('wframe');
    inkLine([[765, 450], [765, 710]], 1.1, PAL.ink); inkLine([[660, 580], [870, 580]], 1.1, PAL.ink);
    // komodin ve saat
    boilSeed('stand');
    paint(rrPts(790, 990, 170, 190, 12, 1.5), { wash: C.stand, fill: '#1E2550', fillOp: 90, bleed: .1, tex: .5, ink: PAL.ink, sw: 1 });
    paint(rrPts(806, 930, 138, 62, 12, 1), { wash: '#111530', ink: PAL.ink, sw: .9 });
    glow(875, 962, 90, C.clockR, .55);
    letter(o.clock || '23:59', 875, 974, 40, C.clockR, { font: 'bold 40px "Courier New", monospace' });
  }

  // ---------- yatak ve kişi (telefona bakıyor) ----------
  function bedAndSleeper(t, o = {}) {
    boilSeed('headboard');
    paint(rrPts(70, 880, 90, 300, 26, 1.5), { wash: C.bed, ink: PAL.ink, sw: 1.1 });
    boilSeed('bed');
    paint(rrPts(90, 1030, 690, 150, 30, 1.5), { wash: C.bed, fill: '#26306A', fillOp: 80, bleed: .1, tex: .5, ink: PAL.ink, sw: 1.1 });
    boilSeed('pillow');
    paint(ellPts(235, 1010, 125, 44, 26, 2), { wash: C.pillow, ink: PAL.ink, sw: 1 });
    boilSeed('head');
    paint(ellPts(280, 965, 54, 50, 26, 1.5), { wash: C.skin, ink: PAL.ink, sw: 1 });
    paint(through([[232, 950], [250, 912], [292, 904], [330, 930], [318, 944], [282, 936], [250, 958]]), { wash: C.hair, ink: PAL.ink, sw: .9 });
    boilSeed('blanket');
    paint(through([[220, 1040], [300, 990], [420, 985], [540, 1000], [660, 1004], [770, 1030], [770, 1080], [220, 1080]]), { wash: C.blanket, fill: '#3E4E90', fillOp: 100, bleed: .12, tex: .6, ink: PAL.ink, sw: 1.1 });
    // kol ve telefon
    boilSeed('arm');
    paint(ribbon([[330, 1008], [360, 960], [382, 918]], 30, 24), { wash: C.blanket, ink: PAL.ink, sw: 1 });
    glow(385, 895, 260, '#8FB6FF', .9);
    glow(300, 960, 120, '#8FB6FF', .55);
    boilSeed('phone');
    push(); translate(388, 892); rotate(-.38);
    paint(rrPts(-22, -38, 44, 76, 9, .6), { wash: '#141A33', ink: PAL.ink, sw: .9 });
    paint(rrPts(-17, -32, 34, 62, 6, .4), { wash: C.phone, ink: null });
    pop();
    // yüzde telefon ışığı
    paint(ellPts(300, 962, 26, 30, 18, 1), { fill: '#9DBBFF', fillOp: 90, bleed: .3, tex: .4, ink: null });
  }

  // ---------- tik (fırça tarzı) ----------
  function tik(x, y, u, o = {}) {
    const sq = o.sq || 0, eyes = o.eyes || 'open', lx = (o.lookX || 0) * u * .45, ly = (o.lookY || 0) * u * .35;
    boilSeed('tik' + (o.key || ''));
    push(); translate(x, y); scale(1 + sq * .5, 1 - sq);
    paint(ellPts(0, 2, 5.6 * u, 1 * u, 20, .5), { fill: '#05061A', fillOp: 120, bleed: .2, ink: null });
    paint(rrPts(-3.4 * u, -1.6 * u, 2.4 * u, 1.7 * u, .8 * u, .4), { wash: C.tikFoot, ink: PAL.ink, sw: .9 });
    paint(rrPts(1 * u, -1.6 * u, 2.4 * u, 1.7 * u, .8 * u, .4), { wash: C.tikFoot, ink: PAL.ink, sw: .9 });
    const aL = o.aL ?? .3, aR = o.aR ?? .3;
    paint(ellPts(-5.2 * u, -4.6 * u - aL * 1.6 * u, .95 * u, 1.45 * u, 14, .3, -aL), { wash: C.tikDk, ink: PAL.ink, sw: .9 });
    paint(ellPts(5.2 * u, -4.6 * u - aR * 1.6 * u, .95 * u, 1.45 * u, 14, .3, aR), { wash: C.tikDk, ink: PAL.ink, sw: .9 });
    paint(rrPts(-5 * u, -10 * u, 10 * u, 9 * u, 3.3 * u, .5), { wash: C.tik, fill: C.tikDk, fillOp: 110, bleed: .08, tex: .5, ink: PAL.ink, sw: 1.2 });
    paint(ellPts(-2.2 * u, -8.2 * u, 1.9 * u, 1 * u, 16, .3, -.3), { wash: C.tikLt, washOp: 150, ink: null });
    // perçem: tik işareti
    paint(ribbon([[-1.4 * u, -10.5 * u], [-.2 * u, -9.4 * u], [2 * u, -12.6 * u]], .9 * u, .75 * u), { wash: PAL.cream, ink: PAL.ink, sw: .9 });
    // gözler
    const ery = eyes === 'wide' ? 1.85 * u : 1.55 * u;
    for (const s of [-1, 1]) {
      paint(ellPts(s * 2.1 * u, -6.1 * u, 1.35 * u, ery, 18, .25), { wash: PAL.cream, ink: PAL.ink, sw: .8 });
      paint(ellPts(s * 2.1 * u + lx, -6 * u + ly, (eyes === 'wide' ? .48 : .6) * u, (eyes === 'wide' ? .58 : .72) * u, 14, .15), { wash: PAL.ink, ink: null });
      paint(ellPts(s * 2.1 * u + lx - .2 * u, -6.3 * u + ly, .18 * u, .18 * u, 8), { wash: PAL.cream, ink: null });
      paint(ellPts(s * 3.4 * u, -3.9 * u, .8 * u, .4 * u, 12), { fill: PAL.rose, fillOp: 150, bleed: .2, ink: null });
    }
    if (o.mouth === 'o') paint(ellPts(0, -3.5 * u, .55 * u, .7 * u, 12, .2), { wash: '#3A1730', ink: PAL.ink, sw: .7 });
    else inkLine([[-1 * u, -3.8 * u], [0, -3.2 * u], [1 * u, -3.8 * u]], .9, PAL.ink, 'ink', .7);
    pop();
  }

  // ---------- Erteleme Canavarı: kırmızı Şeytancık (tasarım 2) ----------
  function bodyPts(cx, cy, u) {
    const P = []; for (let i = 0; i < 30; i++) { const a = i / 30 * TAU - Math.PI / 2, s = Math.sin(a), rx = lerp(3.9 * u, 5.4 * u, (s + 1) / 2) ; P.push([cx + Math.cos(a) * rx, cy + s * 7 * u]); } return P;
  }
  function seytan(x, y, u, o = {}) {
    const sil = !!o.silhouette, by = -7.2 * u;
    const body = sil ? { fill: C.shadow, fillOp: 225, bleed: .3, tex: .3, ink: null } : { wash: C.red, fill: C.redDk, fillOp: 120, bleed: .08, tex: .5, ink: PAL.ink, sw: 1.2 };
    const part = col => sil ? { fill: C.shadow, fillOp: 225, bleed: .3, tex: .3, ink: null } : { wash: col, ink: PAL.ink, sw: 1 };
    boilSeed('sey' + (sil ? 's' : 'r') + (o.key || ''));
    push(); translate(x, y);
    if (!sil) paint(ellPts(0, 2, 6 * u, 1.1 * u, 20, .5), { fill: '#05061A', fillOp: 120, bleed: .2, ink: null });
    // kanatlar
    paint(through([[-4.4 * u, by - 1.6 * u], [-8.6 * u, by - 3.6 * u], [-10 * u, by + .2 * u], [-8.2 * u, by - .2 * u], [-7.6 * u, by + 1.8 * u], [-5.8 * u, by + .6 * u], [-4.6 * u, by + 1.4 * u]]), part(C.wing));
    paint(through([[4.4 * u, by - 1.6 * u], [8.6 * u, by - 3.6 * u], [10 * u, by + .2 * u], [8.2 * u, by - .2 * u], [7.6 * u, by + 1.8 * u], [5.8 * u, by + .6 * u], [4.6 * u, by + 1.4 * u]]), part(C.wing));
    // kuyruk
    paint(ribbon([[3.6 * u, -1.6 * u], [7.6 * u, -1 * u], [9.6 * u, -3.4 * u], [9.2 * u, -5.6 * u]], 1 * u, .6 * u), part(C.redDk));
    paint([[8.2 * u, -5.2 * u], [9.4 * u, -7.6 * u], [10.6 * u, -5 * u]], part(C.redDk));
    // ayaklar, gövde, boynuzlar
    paint(rrPts(-3.4 * u, -1.5 * u, 2.6 * u, 1.6 * u, .8 * u, .4), part(C.redFoot));
    paint(rrPts(.8 * u, -1.5 * u, 2.6 * u, 1.6 * u, .8 * u, .4), part(C.redFoot));
    paint(bodyPts(0, by, u), body);
    paint(through([[-2.4 * u, by - 5.6 * u], [-4.6 * u, by - 7.6 * u], [-5 * u, by - 10.4 * u], [-3.2 * u, by - 8.6 * u], [-1.2 * u, by - 6.6 * u]]), part(C.horn));
    paint(through([[2.4 * u, by - 5.6 * u], [4.6 * u, by - 7.6 * u], [5 * u, by - 10.4 * u], [3.2 * u, by - 8.6 * u], [1.2 * u, by - 6.6 * u]]), part(C.horn));
    if (sil) {
      if (o.glow) for (const s of [-1, 1]) {
        glow(s * 1.9 * u, by - 1 * u, 3.4 * u, C.glowY, o.glow);
        paint(through([[s * 1.9 * u - 1.4 * u, by - .9 * u], [s * 1.9 * u, by - 1.7 * u], [s * 1.9 * u + 1.4 * u, by - .9 * u], [s * 1.9 * u, by - .2 * u]]), { wash: C.glowY, ink: null });
        paint(rrPts(s * 1.9 * u - .14 * u, by - 1.6 * u, .28 * u, 1.3 * u, .14 * u), { wash: '#2A0710', ink: null });
      }
    } else {
      paint(ellPts(-1.8 * u, by - 3.6 * u, 1.8 * u, 1 * u, 16, .3, -.3), { wash: C.redLt, washOp: 150, ink: null });
      for (const s of [-1, 1]) {
        paint(ellPts(s * 1.8 * u, by - .8 * u, 1.3 * u, 1.4 * u, 18, .2), { wash: PAL.cream, ink: PAL.ink, sw: .8 });
        paint(ellPts(s * 1.8 * u + .45 * u, by - .5 * u, .6 * u, .62 * u, 14, .15), { wash: PAL.ink, ink: null });
        paint(ellPts(s * 1.8 * u + .25 * u, by - .8 * u, .18 * u, .18 * u, 8), { wash: PAL.cream, ink: null });
        // sinsi göz kapağı
        paint([[s * 1.8 * u - 1.45 * u, by - 2.4 * u], [s * 1.8 * u + 1.45 * u, by - 2.4 * u], [s * 1.8 * u + 1.45 * u, by - (s < 0 ? .7 : 1) * u], [s * 1.8 * u - 1.45 * u, by - (s < 0 ? 1 : .7) * u]], { wash: '#C2343A', ink: null });
        inkLine([[s * 1.8 * u - 1.4 * u, by - (s < 0 ? 1 : .7) * u], [s * 1.8 * u + 1.4 * u, by - (s < 0 ? .7 : 1) * u]], .9, PAL.ink, 'ink', 0);
        inkLine([[s * 1.8 * u - 1.3 * u, by - (s < 0 ? 2.6 : 3) * u], [s * 1.8 * u + 1.3 * u, by - (s < 0 ? 3 : 2.6) * u]], 1.1, C.redFoot, 'ink', 0);
        paint(ellPts(s * 3.6 * u, by + 1.6 * u, .8 * u, .45 * u, 12), { fill: PAL.rose, fillOp: 150, bleed: .2, ink: null });
      }
      inkLine([[-1.4 * u, by + 2.6 * u], [.4 * u, by + 3.3 * u], [2 * u, by + 2.1 * u]], 1.1, PAL.ink, 'ink', .7);
      paint([[1.2 * u, by + 2.55 * u], [1.45 * u, by + 3.3 * u], [1.75 * u, by + 2.4 * u]], { wash: PAL.cream, ink: PAL.ink, sw: .5 });
    }
    pop();
  }

  // ---------- kareler ----------
  function kare1(t) { room(t, { clock: '23:59' }); seytan(330, 1000, 15, { silhouette: true }); bedAndSleeper(t); }
  function kare2(t) {
    room(t, { clock: '03:04' }); seytan(330, 1010, 34, { silhouette: true, glow: 1 }); bedAndSleeper(t);
    tik(600, 1012, 15, { eyes: 'wide', mouth: 'o', lookX: -.9, lookY: -.4, aL: 1.1, aR: .1, key: 'k2' });
  }
  function kare3(t) {
    room(t, { clock: '03:04' }); bedAndSleeper(t);
    glow(360, 840, 380, '#FF6A4A', .35);
    seytan(360, 1015, 25, { key: 'k3' });
    tik(640, 1012, 15, { eyes: 'wide', mouth: 'o', lookX: -.9, lookY: -.3, aL: -.2, aR: -.2, sq: -.06, key: 'k3' });
  }
  shots([[0, kare1], [1, kare2], [2, kare3]]);
})();
