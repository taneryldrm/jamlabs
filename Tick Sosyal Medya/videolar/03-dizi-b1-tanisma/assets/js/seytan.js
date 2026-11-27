/* Erteleme Canavarı (kırmızı Şeytancık) rig'i: marka/canavar-kirmizi.html tasarım 2 ile aynı çizim.
 * Seytan.svg({...}) -> SVG string. viewBox "0 0 400 450", merkez x=200, zemin y=408.
 * opts: eyes "lazy"|"open"|"sly"|"closed"|"wide", mouth "smirk"|"grin"|"o"|"laugh"|"flat",
 *       look:[x,y] (-1..1), wing (derece, + yukarı çırpar), tail (derece salınım), squash (1 normal),
 *       silhouette (true: duvardaki gölge), glow (0..1 gölgede sarı gözler), uid (gradyan kimliği için sayı).
 * Deterministik: aynı parametre = aynı çizim.
 */
(function (root) {
  let n = 0;
  function svg(o = {}) {
    const p = Object.assign({ eyes: "lazy", mouth: "smirk", look: [0, 0], wing: 0, tail: 0, squash: 1, silhouette: false, glow: 0, shadow: true }, o);
    const id = "sy" + (++n);
    const S = p.silhouette, ink = "#05070F";
    const red = S ? ink : `url(#${id}r)`, dark = S ? ink : "#7E1424", tailC = S ? ink : "#9E1B2A", hornC = S ? ink : `url(#${id}h)`;
    const lx = p.look[0] * 8, ly = p.look[1] * 6;
    const sx = (1 / Math.sqrt(p.squash)).toFixed(3), sy = p.squash.toFixed(3);

    const defs = S ? `<filter id="${id}b" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter>
        <radialGradient id="${id}g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE45C" stop-opacity=".9"/><stop offset="1" stop-color="#FFC21A" stop-opacity="0"/></radialGradient>` :
      `<radialGradient id="${id}r" cx="36%" cy="28%" r="85%"><stop offset="0" stop-color="#FF7A6B"/><stop offset=".5" stop-color="#E2363A"/><stop offset="1" stop-color="#9E1B2A"/></radialGradient>
       <linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7A8"/><stop offset="1" stop-color="#E8B04B"/></linearGradient>
       <radialGradient id="${id}s" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;

    const wingL = `<g transform="rotate(${-p.wing} 118 226)"><path d="M110 200 C60 170 40 210 50 250 C70 236 84 240 96 256 C104 236 112 228 122 232 Z" fill="${dark}"/></g>`;
    const wingR = `<g transform="rotate(${p.wing} 282 226)"><path d="M290 200 C340 170 360 210 350 250 C330 236 316 240 304 256 C296 236 288 228 278 232 Z" fill="${dark}"/></g>`;
    const tail = `<g transform="rotate(${p.tail} 286 352)"><path d="M290 360 C340 380 368 350 352 316" fill="none" stroke="${tailC}" stroke-width="12" stroke-linecap="round"/><path d="M344 306 L370 300 L356 326 Z" fill="${tailC}"/></g>`;
    const body = `<path d="M200 112 C270 112 300 170 304 240 C310 330 262 396 200 396 C138 396 90 330 96 240 C100 170 130 112 200 112 Z" fill="${red}"/>`;
    const horns = `<path d="M138 140 C108 112 96 78 104 44 C124 70 148 92 168 118 Z" fill="${hornC}"/><path d="M262 140 C292 112 304 78 296 44 C276 70 252 92 232 118 Z" fill="${hornC}"/>`;
    const feet = `<rect x="150" y="384" width="36" height="24" rx="12" fill="${dark}"/><rect x="214" y="384" width="36" height="24" rx="12" fill="${dark}"/>`;

    let face = "";
    if (S) {
      if (p.glow > 0) face = `<g opacity="${p.glow.toFixed(2)}"><circle cx="166" cy="232" r="46" fill="url(#${id}g)"/><circle cx="234" cy="232" r="46" fill="url(#${id}g)"/>
        <path d="M140 234 Q166 212 192 230 Q166 250 140 234 Z" fill="#FFE45C"/><path d="M208 230 Q234 212 260 234 Q234 250 208 230 Z" fill="#FFE45C"/>
        <rect x="${163 + lx}" y="221" width="6" height="22" rx="3" fill="#2A0710"/><rect x="${231 + lx}" y="221" width="6" height="22" rx="3" fill="#2A0710"/></g>`;
    } else {
      const eye = (cx, side) => {
        if (p.eyes === "closed") return `<path d="M${cx - 24} 232 Q${cx} 248 ${cx + 24} 232" fill="none" stroke="#3B0A12" stroke-width="7" stroke-linecap="round"/>`;
        const ry = p.eyes === "wide" ? 32 : 28;
        let e = `<ellipse cx="${cx}" cy="230" rx="${p.eyes === "wide" ? 29 : 26}" ry="${ry}" fill="#fff"/><circle cx="${cx + 8 + lx}" cy="${236 + ly}" r="${p.eyes === "wide" ? 10 : 12}" fill="#2A0710"/><circle cx="${cx + 4 + lx}" cy="${231 + ly}" r="3.5" fill="#fff"/>`;
        if (p.eyes === "lazy") e += `<path d="M${cx - 28} 206 H${cx + 28} V${side < 0 ? 222 : 226} Q${cx} 214 ${cx - 28} ${side < 0 ? 226 : 222} Z" fill="#C42733"/>`;
        if (p.eyes === "sly") e += `<path d="M${cx - 30} 204 H${cx + 30} V232 Q${cx} ${side < 0 ? 220 : 226} ${cx - 30} 232 Z" fill="#C42733"/><path d="M${cx - 26} ${side < 0 ? 196 : 202} L${cx + 26} ${side < 0 ? 204 : 194}" stroke="#7E1424" stroke-width="7" stroke-linecap="round"/>`;
        return e;
      };
      const mouths = {
        smirk: `<path d="M168 300 Q206 318 238 290" fill="none" stroke="#3B0A12" stroke-width="9" stroke-linecap="round"/><path d="M226 296 l6 12 l6 -14 Z" fill="#fff"/>`,
        grin: `<path d="M150 284 Q200 342 252 284 Q200 304 150 284 Z" fill="#3B0A12"/><path d="M174 291 l8 15 l8 -13 Z M212 291 l8 13 l8 -15 Z" fill="#fff"/>`,
        o: `<ellipse cx="204" cy="300" rx="16" ry="18" fill="#3B0A12"/>`,
        laugh: `<path d="M156 282 Q200 352 248 282 Z" fill="#3B0A12"/><ellipse cx="202" cy="318" rx="20" ry="10" fill="#FF6B8A"/><path d="M176 284 l7 13 l7 -12 Z M212 284 l7 12 l7 -13 Z" fill="#fff"/>`,
        flat: `<path d="M176 302 H230" stroke="#3B0A12" stroke-width="9" stroke-linecap="round"/>`,
      };
      face = `<ellipse cx="166" cy="168" rx="40" ry="22" fill="url(#${id}s)"/>${eye(166, -1)}${eye(234, 1)}${mouths[p.mouth] || mouths.smirk}
        <ellipse cx="128" cy="272" rx="16" ry="9" fill="#FF8A8A" opacity=".5"/><ellipse cx="272" cy="272" rx="16" ry="9" fill="#FF8A8A" opacity=".5"/>`;
    }
    const shadow = !S && p.shadow ? `<ellipse cx="200" cy="410" rx="120" ry="14" fill="#000" opacity=".25"/>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450"><defs>${defs}</defs>${shadow}
      <g ${S ? `filter="url(#${id}b)"` : ""} transform="translate(200 408) scale(${sx} ${sy}) translate(-200 -408)">${wingL}${wingR}${tail}${body}${horns}${feet}${S ? "" : face}</g>${S ? face : ""}</svg>`;
  }
  root.Seytan = { svg };
})(typeof window !== "undefined" ? window : globalThis);
