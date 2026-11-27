/* tik poz kütüphanesi: plandaki 8 poz + profil + telefon + Erteleme Canavarı.
 * Her poz Tik.svg(...) parametreleri + prop katmanlarıdır. Videolarda da aynı pozlar kullanılır.
 */
(function (root) {
  const C = Tik.colors;
  const ink = C.ink;

  const soundWaves = `<g transform="translate(150 -40)" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="9">
    <path d="M0 -26 Q16 0 0 26" opacity=".95"/><path d="M22 -44 Q48 0 22 44" opacity=".7"/><path d="M46 -62 Q80 0 46 62" opacity=".45"/></g>`;
  const soundWavesBlue = soundWaves.replace('stroke="#fff"', `stroke="${C.blue}"`);

  function confetti(seed = 3, n = 34, spread = 210) {
    const r = Tik.rng(seed);
    const cols = [C.yellow, C.green, "#fff", C.blush, C.blueLight, C.yellow];
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = (r() - 0.5) * 2 * spread, y = -250 + r() * 300, rot = r() * 180, c = cols[i % cols.length];
      if (i % 3 === 0) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(5 + r() * 5).toFixed(1)}" fill="${c}"/>`;
      else s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(10 + r() * 8).toFixed(1)}" height="${(5 + r() * 4).toFixed(1)}" rx="2" fill="${c}" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    }
    return `<g>${s}</g>`;
  }

  const check = (x, y, s = 1, col = C.green) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><circle r="11" fill="${col}"/><path d="M-5 0 L-1.5 4 L5.5 -4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  // Uzun liste (yere kadar sarkıyor)
  const longList = (() => {
    let rows = "";
    for (let i = 0; i < 7; i++) {
      const y = 0 + i * 30;
      rows += check(-62, y + 14, 0.95) + `<rect x="-44" y="${y + 9}" width="${70 + ((i * 37) % 40)}" height="9" rx="4.5" fill="#C9D3E6"/>`;
    }
    return `<g transform="translate(0 -6)">
      <path d="M-86 -4 H86 V214 Q60 232 86 250 Q40 262 -10 252 Q-60 244 -86 260 Z" fill="#fff" stroke="#DCE3F0" stroke-width="3"/>
      <rect x="-86" y="-14" width="172" height="20" rx="10" fill="#EEF2F9"/>
      ${rows}
      <path d="M-86 252 Q-120 262 -150 252 Q-176 244 -168 228 Q-156 214 -132 226" fill="#F4F6FB" stroke="#DCE3F0" stroke-width="3"/>
    </g>`;
  })();

  const handsHoldingList = `<g>
    <circle cx="-66" cy="72" r="20" fill="#1659C4" ${`stroke="${C.blueDark}" stroke-width="3"`}/><circle cx="66" cy="72" r="20" fill="#1659C4" ${`stroke="${C.blueDark}" stroke-width="3"`}/>
    <circle cx="-71" cy="66" r="7" fill="${C.blueLight}" opacity=".45"/><circle cx="61" cy="66" r="7" fill="${C.blueLight}" opacity=".45"/></g>`;

  const nightcap = `<g transform="translate(-30 -112) rotate(-18)">
    <path d="M-70 10 Q-10 -110 90 -60 Q40 -40 64 6 Z" fill="#2F5FB4"/>
    <path d="M-40 -34 Q10 -64 70 -50" fill="none" stroke="#fff" stroke-width="10" opacity=".55"/>
    <path d="M-62 -6 Q0 -40 66 -14" fill="none" stroke="#fff" stroke-width="10" opacity=".55"/>
    <rect x="-80" y="0" width="156" height="26" rx="13" fill="#fff"/>
    <circle cx="96" cy="-60" r="18" fill="#fff"/></g>`;

  const zz = `<g fill="#fff" font-family="Nunito, Arial, sans-serif" font-weight="900" opacity=".9">
    <text x="128" y="-150" font-size="44">Z</text><text x="168" y="-196" font-size="32">z</text><text x="196" y="-228" font-size="22">z</text></g>`;

  const phoneInHand = `<g transform="translate(96 70) rotate(-14)">
    <ellipse cx="0" cy="-20" rx="70" ry="90" fill="#9FC4FF" opacity=".25"/>
    <rect x="-30" y="-58" width="60" height="104" rx="12" fill="#1E1F25" stroke="#3A3C45" stroke-width="3"/>
    <rect x="-24" y="-50" width="48" height="86" rx="7" fill="${C.dark}"/>
    <circle cx="0" cy="-4" r="13" fill="${C.blue}"/><rect x="-3" y="-11" width="6" height="11" rx="3" fill="#fff"/>
    <circle cx="20" cy="30" r="20" fill="${C.blue}"/></g>`;

  const coffee = `<g transform="translate(-168 30)">
    <path d="M-26 -30 H26 L20 30 Q0 38 -20 30 Z" fill="#fff"/><path d="M26 -16 q22 0 16 20 q-6 14 -20 10" fill="none" stroke="#fff" stroke-width="7"/>
    <rect x="-26" y="-36" width="52" height="10" rx="5" fill="#E8ECF5"/>
    <path d="M-8 -48 q-8 -12 0 -24 M8 -50 q-8 -12 0 -24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/></g>`;

  const steam = `<g fill="#fff" opacity=".85">
    <circle cx="-150" cy="-140" r="16"/><circle cx="-172" cy="-160" r="11"/><circle cx="-160" cy="-186" r="8"/>
    <circle cx="150" cy="-140" r="16"/><circle cx="172" cy="-160" r="11"/><circle cx="160" cy="-186" r="8"/></g>`;

  const armSt = `stroke="${C.blueDark}" stroke-width="3"`;
  const crossedArms = `<g transform="translate(0 6)">
    <rect x="-112" y="62" width="176" height="38" rx="19" fill="#1659C4" ${armSt} transform="rotate(-8 -24 81)"/>
    <rect x="-64" y="66" width="176" height="38" rx="19" fill="#0E4DB0" ${armSt} transform="rotate(8 24 85)"/>
    <ellipse cx="-16" cy="80" rx="60" ry="8" fill="${C.blueDark}" opacity=".25"/>
    <circle cx="74" cy="68" r="19" fill="#1659C4" ${armSt}/><circle cx="-74" cy="72" r="19" fill="#0E4DB0" ${armSt}/></g>`;

  const cheekHands = `<g><circle cx="-90" cy="30" r="22" fill="#1659C4" ${armSt}/><circle cx="90" cy="30" r="22" fill="#1659C4" ${armSt}/>
    <circle cx="-96" cy="24" r="7" fill="${C.blueLight}" opacity=".45"/><circle cx="96" cy="24" r="7" fill="${C.blueLight}" opacity=".45"/></g>`;

  const surpriseMarks = `<g stroke="#fff" stroke-width="9" stroke-linecap="round">
    <path d="M-150 -170 L-176 -206"/><path d="M-120 -196 L-128 -238"/><path d="M150 -170 L176 -206"/><path d="M120 -196 L128 -238"/></g>`;

  const stars = `<g fill="${C.yellow}">${[[-120, -160, 1], [110, -190, 0.8], [0, -230, 0.7], [160, -110, 0.6]]
    .map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -18 L5 -5 L18 -5 L8 3 L12 17 L0 8 L-12 17 L-8 3 L-18 -5 L-5 -5Z"/>`).join("")}</g>`;

  // Dev telefon (koyu tema uygulaması + büyük mavi mikrofon)
  const giantPhone = `<g transform="translate(0 36)">
    <rect x="-150" y="-10" width="300" height="250" rx="34" fill="#1E1F25" stroke="#3A3C45" stroke-width="5"/>
    <rect x="-136" y="4" width="272" height="236" rx="24" fill="${C.dark}"/>
    <text x="-112" y="44" fill="${C.blue}" font-family="Nunito, Arial, sans-serif" font-weight="900" font-size="26">tik</text>
    <text x="-66" y="44" fill="#fff" font-family="Nunito, Arial, sans-serif" font-weight="700" font-size="20">· Bugün</text>
    <rect x="-112" y="62" width="224" height="8" rx="4" fill="${C.blue}"/>
    <circle cx="0" cy="140" r="56" fill="${C.blue}" opacity=".22"/><circle cx="0" cy="140" r="42" fill="${C.blue}"/>
    <rect x="-9" y="116" width="18" height="30" rx="9" fill="#fff"/><path d="M-17 138 q17 22 34 0 M0 156 v10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    </g>`;

  const P = {
    "01-profil-el-salliyor": { label: "Profil · el sallıyor", tik: { eyes: "open", mouth: "grin", armR: 138, armL: 22, look: [0.1, 0] }, bg: C.blue },
    "02-dinliyor": { label: "Dinliyor", tik: { eyes: "open", mouth: "o", armR: 128, armL: 18, lean: 7, look: [0.8, -0.2], front: soundWaves } },
    "03-saskin": { label: "Şaşkın", tik: { eyes: "wide", mouth: "o", armL: 0, armR: 0, tuftStretch: 1.35, squash: 1.06, hands: cheekHands, front: surpriseMarks } },
    "04-liste": { label: "Uzun liste, gururlu", tik: { eyes: "happy", mouth: "grin", armL: 30, armR: 30, tuftStretch: 1.1, bodyFront: `<g transform="translate(0 80) scale(.62)">${longList}</g>`, hands: handsHoldingList, look: [0, 0] } },
    "05-bayilmis": { label: "Bayılmış (\"yarın yaparım\")", tik: { eyes: "spiral", mouth: "wavy", armL: 160, armR: 120, lean: -84, x: 140, lift: 100, legs: "stand", front: stars, shadow: false } },
    "06-sinirli": { label: "Sinirli, kollar kavuşturulmuş", tik: { eyes: "angry", mouth: "frown", armL: 0, armR: 0, hands: crossedArms, front: steam, squash: 0.97 } },
    "07-uykulu": { label: "Uykulu, pijamalı", tik: { eyes: "sleepy", mouth: "yawn", armL: 10, armR: 60, back: zz, bodyFront: nightcap, hands: phoneInHand, look: [0.4, 0.5] }, bg: "#1A2340" },
    "08-kutlama": { label: "Kutlama · tik!", tik: { eyes: "happy", mouth: "grin", armL: 160, armR: 165, lift: 70, legs: "tuck", glow: 1, squash: 1.08, back: confetti(5) } },
    "09-telefonla": { label: "Dev telefonun üstünde", tik: { eyes: "open", mouth: "grin", armL: 40, armR: 132, lift: 126, legs: "tuck", look: [0.3, 0.5], back: "", shadow: false, squash: 0.94 }, scene: giantPhone, viewBox: "-220 -300 440 600" },
    "10-kahveli": { label: "Kahveli, Pazartesi sabahı", tik: { eyes: "happy", mouth: "smile", armL: 48, armR: 24, front: coffee } },
    "canavar": { label: "Erteleme Canavarı", monster: { eyes: "droopy", mouth: "lazy" } },
  };

  function render(name, opts = {}) {
    const p = P[name];
    if (!p) throw new Error("poz yok: " + name);
    if (p.monster) return Tik.monster(Object.assign({}, p.monster, opts));
    const o = Object.assign({}, p.tik, opts);
    if (p.scene) {
      o.viewBox = p.viewBox;
      o.back = p.scene + (o.back || "");
    }
    return Tik.svg(o);
  }

  root.TikPoz = { poses: P, render, confetti, soundWaves, soundWavesBlue, longList, check, giantPhone, coffee, stars };
})(typeof window !== "undefined" ? window : globalThis);
