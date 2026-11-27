/* tik maskot rig'i: parametreli SVG karakter.
 * Tarayıcıda: <script src="tik.js"></script> sonra Tik.svg({...}) veya Tik.monster({...}).
 * Tüm çizim deterministik: aynı parametre = aynı görüntü (video render'ı için şart).
 * Koordinatlar: karakterin merkezi (0,0), zemin y=GROUND. viewBox "-220 -260 440 480".
 */
(function (root) {
  const C = {
    blue: "#0A4FB8", blueLight: "#3C82E6", blueDark: "#06337A",
    white: "#FFFFFF", ink: "#0B1530", dark: "#16171B",
    green: "#2ECC71", yellow: "#FFC93C", blush: "#FF7FA6", tongue: "#FF6B8A",
    monster: "#8E80B0", monsterDark: "#62567F", monsterLight: "#B3A7CF",
  };
  const A = 120, B = 112, GROUND = 168; // gövde yarı-genişlik/yükseklik, zemin

  let uid = 0;
  const f = (n) => Math.round(n * 100) / 100;

  // Süperelips (squircle) gövde yolu: logodaki uygulama ikonu formu
  function squircle(a, b, n = 4.2, steps = 72) {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const c = Math.cos(t), s = Math.sin(t);
      const x = a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      const y = b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
      d += (i ? "L" : "M") + f(x) + " " + f(y);
    }
    return d + "Z";
  }

  // Deterministik sahte-rastgele (seed'li)
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }

  function capsule(len, w, color, extra = "") {
    // aşağı doğru uzanan kapsül; pivot (0,0)
    return `<rect x="${-w / 2}" y="${-w / 2}" width="${w}" height="${len + w / 2}" rx="${w / 2}" fill="${color}" ${extra}/>`;
  }

  function eye(state, x, look, side) {
    const [lx, ly] = look;
    const g = (inner) => `<g transform="translate(${x} -12)">${inner}</g>`;
    const px = f(lx * 9), py = f(ly * 9);
    const pupil = (r) => `<circle cx="${px}" cy="${py}" r="${r}" fill="${C.ink}"/>
      <circle cx="${f(px - r * 0.38)}" cy="${f(py - r * 0.45)}" r="${f(r * 0.36)}" fill="#fff"/>
      <circle cx="${f(px + r * 0.35)}" cy="${f(py + r * 0.3)}" r="${f(r * 0.15)}" fill="#fff" opacity=".8"/>`;
    const white = (rx, ry) => `<ellipse rx="${rx}" ry="${ry}" fill="#fff"/>`;
    switch (state) {
      case "happy":
        return g(`<path d="M-20 6 Q0 -18 20 6" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>`);
      case "closed":
        return g(`<path d="M-20 0 Q0 12 20 0" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>`);
      case "wide":
        return g(white(34, 40) + `<circle cx="${px}" cy="${py}" r="11" fill="${C.ink}"/><circle cx="${f(px - 3)}" cy="${f(py - 4)}" r="3.5" fill="#fff"/>`);
      case "spiral": {
        let d = "", r0 = 2;
        for (let i = 0; i <= 40; i++) {
          const t = i * 0.42, r = r0 + i * 0.62;
          d += (i ? "L" : "M") + f(Math.cos(t * side) * r) + " " + f(Math.sin(t) * r);
        }
        return g(white(28, 32) + `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linecap="round"/>`);
      }
      case "sleepy":
        return g(white(28, 32) + pupil(15) +
          `<path d="M-32 -36 H32 V2 Q0 -4 -32 2 Z" fill="${C.blue}"/>
           <path d="M-29 2 Q0 -4 29 2" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`);
      case "angry": {
        const s = side; // iç taraf aşağı
        return g(white(28, 32) + pupil(15) +
          `<path d="M${-34 * s} -40 L${34 * s} -40 L${34 * s} -6 L${-34 * s} -24 Z" fill="${C.blue}"/>
           <path d="M${-30 * s} -22 L${30 * s} -6" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`);
      }
      case "heart":
        return g(`<path d="M0 14 C-28 -6 -18 -30 0 -14 C18 -30 28 -6 0 14Z" fill="${C.tongue}" stroke="${C.ink}" stroke-width="3"/>`);
      default: // open
        return g(white(28, 32) + pupil(16));
    }
  }

  function mouth(state) {
    const g = (inner) => `<g transform="translate(0 46)">${inner}</g>`;
    const st = `fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`;
    switch (state) {
      case "grin":
        return g(`<path d="M-24 -6 Q0 34 24 -6 Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-12 14 Q0 6 12 14 Q0 24 -12 14Z" fill="${C.tongue}"/>`);
      case "o":
        return g(`<ellipse rx="10" ry="13" fill="${C.ink}"/><ellipse cy="6" rx="6" ry="4" fill="${C.tongue}"/>`);
      case "yawn":
        return g(`<ellipse rx="14" ry="18" fill="${C.ink}"/><ellipse cy="8" rx="9" ry="6" fill="${C.tongue}"/>`);
      case "flat":
        return g(`<path d="M-14 2 H14" ${st}/>`);
      case "frown":
        return g(`<path d="M-16 10 Q0 -6 16 10" ${st}/>`);
      case "wavy":
        return g(`<path d="M-20 4 Q-13 -4 -7 4 T7 4 T20 4" ${st}/>`);
      case "smirk":
        return g(`<path d="M-14 2 Q4 12 18 -6" ${st}/>`);
      default: // smile
        return g(`<path d="M-18 -2 Q0 16 18 -2" ${st}/>`);
    }
  }

  // ✓ perçem: logodaki tik işareti
  function tuft(glow, stretch) {
    const id = "tg" + (++uid);
    const glowDef = glow > 0
      ? `<filter id="${id}" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="${f(6 + glow * 10)}"/></filter>`
      : "";
    const path = "M-30 -6 L-10 16 L30 -30";
    return `<g transform="translate(14 ${-B - 2}) scale(1 ${stretch}) rotate(-6)">
      ${glowDef}
      ${glow > 0 ? `<path d="${path}" fill="none" stroke="#fff" stroke-width="34" stroke-linecap="round" stroke-linejoin="round" opacity="${f(glow * 0.85)}" filter="url(#${id})"/>` : ""}
      <path d="${path}" transform="translate(0 4)" fill="none" stroke="${C.blueDark}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" opacity=".35"/>
      <path d="${path}" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
    </g>`;
  }

  /**
   * tik'i çizer.
   * opts: eyes, mouth, look:[x,y] (-1..1), armL/armR: derece (0=aşağı, 90=yana, 170=yukarı),
   * armsFront: kollar gövdenin önünde mi, squash (1=normal, <1 basık, >1 uzamış),
   * lean: derece, lift: zeminden yükseklik (px), legs: "stand"|"tuck"|"none",
   * glow: perçem parlaması 0..1, tuftStretch, blush, back/front: ek SVG katmanları,
   * outline: sticker için beyaz kontur (px, 0=yok), shadow: zemin gölgesi.
   */
  function svg(o = {}) {
    const p = Object.assign({
      eyes: "open", mouth: "smile", look: [0, 0], armL: 20, armR: 20, armsFront: false,
      squash: 1, lean: 0, lift: 0, x: 0, legs: "stand", glow: 0, tuftStretch: 1, blush: true,
      back: "", front: "", outline: 0, shadow: true, width: null, height: null, viewBox: "-220 -260 440 480",
      bodyFront: "", hands: null,
    }, o);
    const id = ++uid;
    const sx = f(1 / Math.sqrt(p.squash)), sy = f(p.squash);
    const shoulder = (side, ang) => {
      // side: -1 sol, +1 sağ. Kol açısı dışa doğru pozitif
      const rot = f(-side * ang);
      return `<g transform="translate(${side * (A - 18)} 14) rotate(${rot})">
        ${capsule(70, 32, `url(#bg${id})`, `stroke="${C.blueDark}" stroke-opacity=".5" stroke-width="2"`)}
        <circle cx="0" cy="70" r="20" fill="${C.blue}" stroke="${C.blueDark}" stroke-opacity=".5" stroke-width="2"/>
        <circle cx="${-side * 5}" cy="64" r="7" fill="${C.blueLight}" opacity=".45"/>
      </g>`;
    };
    const arms = shoulder(-1, p.armL) + shoulder(1, p.armR);
    let legs = "";
    if (p.legs === "stand") {
      legs = [-1, 1].map((s) => `<g transform="translate(${s * 46} ${B - 26})">
        ${capsule(48, 36, C.blueDark)}
        <ellipse cx="${s * 6}" cy="${50}" rx="26" ry="15" fill="${C.blueDark}"/></g>`).join("");
    } else if (p.legs === "tuck") {
      legs = [-1, 1].map((s) => `<g transform="translate(${s * 52} ${B - 22}) rotate(${s * -40})">
        ${capsule(30, 34, C.blueDark)}<ellipse cy="32" rx="22" ry="14" fill="${C.blueDark}"/></g>`).join("");
    }
    const body = `<path d="${squircle(A, B)}" fill="url(#bg${id})"/>
      <path d="${squircle(A - 8, B - 8)}" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="6"/>
      <ellipse cx="-52" cy="-62" rx="44" ry="26" fill="#fff" opacity=".16" transform="rotate(-24 -52 -62)"/>
      <ellipse cx="0" cy="${B - 14}" rx="${A - 26}" ry="18" fill="${C.blueDark}" opacity=".35"/>`;
    const face = `${eye(p.eyes, -44, p.look, -1)}${eye(p.eyes, 44, p.look, 1)}
      ${p.blush ? `<ellipse cx="-78" cy="30" rx="16" ry="9" fill="${C.blush}" opacity=".45"/><ellipse cx="78" cy="30" rx="16" ry="9" fill="${C.blush}" opacity=".45"/>` : ""}
      ${mouth(p.mouth)}`;
    const groundY = GROUND - 22; // ayak tabanı
    const char = `<g transform="translate(${p.x} ${-p.lift}) translate(0 ${groundY}) rotate(${p.lean}) scale(${sx} ${sy}) translate(0 ${-groundY})">
        ${legs}
        ${p.armsFront ? "" : arms}
        ${body}
        ${tuft(p.glow, p.tuftStretch)}
        ${face}
        ${p.bodyFront}
        ${p.armsFront ? arms : ""}
        ${p.hands || ""}
      </g>`;
    const shadow = p.shadow
      ? `<ellipse cx="0" cy="${GROUND - 2}" rx="${f(110 * (1 - Math.min(p.lift, 160) / 320) * sx)}" ry="14" fill="#000" opacity="${f(0.18 * (1 - Math.min(p.lift, 160) / 260))}"/>`
      : "";
    const outlineFilter = p.outline
      ? `<filter id="ol${id}" x="-20%" y="-20%" width="140%" height="140%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="${p.outline}" result="d"/>
          <feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/>
          <feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`
      : "";
    const size = (p.width ? ` width="${p.width}"` : "") + (p.height ? ` height="${p.height}"` : "");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${p.viewBox}"${size}>
      <defs>
        <radialGradient id="bg${id}" cx="35%" cy="28%" r="80%">
          <stop offset="0" stop-color="${C.blueLight}"/><stop offset=".55" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.blueDark}"/>
        </radialGradient>${outlineFilter}
      </defs>
      ${shadow}
      <g ${p.outline ? `filter="url(#ol${id})"` : ""}>${p.back}${char}${p.front}</g>
    </svg>`;
  }

  /** Erteleme Canavarı: gri-mor, tüylü, tembel. */
  function monster(o = {}) {
    const p = Object.assign({
      eyes: "droopy", mouth: "lazy", lean: 0, squash: 1, seed: 7, back: "", front: "",
      outline: 0, shadow: true, width: null, height: null, viewBox: "-260 -260 520 480", look: [0, 0],
    }, o);
    const id = ++uid;
    const r = rng(p.seed);
    // tüylü kenar: dalgalı blob
    const n = 46; let d = "";
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2;
      const bump = i % 2 ? 0 : 10 + r() * 8;
      const rx = 170 + bump, ry = 138 + bump * 0.9;
      const x = Math.cos(t) * rx, y = Math.sin(t) * ry * (Math.sin(t) > 0 ? 0.92 : 1);
      d += (i ? "L" : "M") + f(x) + " " + f(y);
    }
    d += "Z";
    const lx = p.look[0] * 7, ly = p.look[1] * 7;
    const eyeAt = (x) => {
      if (p.eyes === "closed") return `<path d="M${x - 24} -8 Q${x} 6 ${x + 24} -8" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`;
      if (p.eyes === "wide") return `<ellipse cx="${x}" cy="-14" rx="30" ry="34" fill="#F4F0FA"/><circle cx="${x + lx}" cy="${-12 + ly}" r="10" fill="${C.ink}"/>`;
      if (p.eyes === "sly") return `<ellipse cx="${x}" cy="-12" rx="28" ry="24" fill="#F4F0FA"/><circle cx="${x + 8 + lx}" cy="${-6 + ly}" r="12" fill="${C.ink}"/>
        <path d="M${x - 34} -40 H${x + 34} V-14 Q${x} -20 ${x - 34} -6Z" fill="${C.monster}"/>
        <path d="M${x - 30} -8 Q${x} -20 ${x + 30} -14" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
      // droopy: ağır göz kapakları
      return `<ellipse cx="${x}" cy="-12" rx="28" ry="26" fill="#F4F0FA"/>
        <circle cx="${x + lx}" cy="${-2 + ly}" r="13" fill="${C.ink}"/><circle cx="${x - 4 + lx}" cy="${-6 + ly}" r="4" fill="#fff"/>
        <path d="M${x - 34} -42 H${x + 34} V-10 Q${x} -2 ${x - 34} -10Z" fill="${C.monster}"/>
        <path d="M${x - 29} -10 Q${x} -2 ${x + 29} -10" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`;
    };
    const mouths = {
      lazy: `<path d="M-30 52 Q0 66 34 48" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`,
      grin: `<path d="M-40 40 Q0 92 40 40 Z" fill="${C.ink}"/><path d="M-24 44 h12 v10 h-12z M12 44 h12 v10 h-12z" fill="#F4F0FA"/>`,
      yawn: `<ellipse cx="0" cy="56" rx="26" ry="30" fill="${C.ink}"/><ellipse cx="0" cy="72" rx="16" ry="10" fill="${C.tongue}"/>`,
      o: `<ellipse cx="0" cy="54" rx="14" ry="16" fill="${C.ink}"/>`,
      frown: `<path d="M-28 64 Q0 40 28 64" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>`,
    };
    const sx = f(1 / Math.sqrt(p.squash)), sy = f(p.squash);
    const fur = Array.from({ length: 26 }, (_, i) => {
      const t = r() * Math.PI * 2, rr = 60 + r() * 90;
      return `<path d="M${f(Math.cos(t) * rr)} ${f(Math.sin(t) * rr * 0.8)} q6 -10 12 0" fill="none" stroke="${C.monsterLight}" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
    }).join("");
    const size = (p.width ? ` width="${p.width}"` : "") + (p.height ? ` height="${p.height}"` : "");
    const outlineFilter = p.outline
      ? `<filter id="ol${id}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="${p.outline}" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`
      : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${p.viewBox}"${size}>
      <defs><radialGradient id="mg${id}" cx="38%" cy="30%" r="85%">
        <stop offset="0" stop-color="${C.monsterLight}"/><stop offset=".6" stop-color="${C.monster}"/><stop offset="1" stop-color="${C.monsterDark}"/>
      </radialGradient>${outlineFilter}</defs>
      ${p.shadow ? `<ellipse cx="0" cy="196" rx="190" ry="18" fill="#000" opacity=".18"/>` : ""}
      <g ${p.outline ? `filter="url(#ol${id})"` : ""}>
      ${p.back}
      <g transform="translate(0 190) rotate(${p.lean}) scale(${sx} ${sy}) translate(0 -190) translate(0 40)">
        <ellipse cx="-110" cy="140" rx="46" ry="24" fill="${C.monsterDark}"/>
        <ellipse cx="110" cy="140" rx="46" ry="24" fill="${C.monsterDark}"/>
        <path d="${d}" fill="url(#mg${id})"/>
        ${fur}
        <path d="M-120 -120 q-20 -50 10 -60 q8 30 22 40Z" fill="${C.monster}"/>
        <path d="M120 -120 q20 -50 -10 -60 q-8 30 -22 40Z" fill="${C.monster}"/>
        ${eyeAt(-56)}${eyeAt(56)}
        <ellipse cx="-104" cy="26" rx="18" ry="10" fill="${C.blush}" opacity=".3"/>
        <ellipse cx="104" cy="26" rx="18" ry="10" fill="${C.blush}" opacity=".3"/>
        ${mouths[p.mouth] || mouths.lazy}
      </g>
      ${p.front}
      </g>
    </svg>`;
  }

  root.Tik = { svg, monster, colors: C, GROUND, squircle, rng };
})(typeof window !== "undefined" ? window : globalThis);
