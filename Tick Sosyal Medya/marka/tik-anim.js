/* tik animasyon yardımcıları: zamanın saf fonksiyonu olarak anahtar kare (keyframe) izleri.
 * HyperFrames her kareyi bağımsız seek ettiği için hiçbir şey önceki kareye bağlı değildir.
 *   const y = TikAnim.track([[0, 2300], [0.5, 800, "outCubic"], [0.62, 880, "inQuad"]]);
 *   y(t) -> sayı
 *   const eyes = TikAnim.step([[0, "open"], [0.6, "happy"]]);  eyes(t) -> son geçilen değer
 */
(function (root) {
  const E = {
    linear: (x) => x,
    inQuad: (x) => x * x,
    outQuad: (x) => 1 - (1 - x) * (1 - x),
    inOut: (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2),
    outCubic: (x) => 1 - Math.pow(1 - x, 3),
    inCubic: (x) => x * x * x,
    outBack: (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
    outElastic: (x) => (x === 0 || x === 1 ? x : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1),
  };

  // keys: [[t, v, easeToHere?], ...] (t artan sırada)
  function track(keys) {
    return (t) => {
      if (t <= keys[0][0]) return keys[0][1];
      for (let i = 1; i < keys.length; i++) {
        const [t1, v1, e] = keys[i];
        if (t <= t1) {
          const [t0, v0] = keys[i - 1];
          const x = (t - t0) / (t1 - t0 || 1);
          return v0 + (v1 - v0) * (E[e || "inOut"] || E.inOut)(x);
        }
      }
      return keys[keys.length - 1][1];
    };
  }

  function step(keys) {
    return (t) => {
      let v = keys[0][1];
      for (const [k, val] of keys) if (t >= k) v = val;
      return v;
    };
  }

  // Belirli anlarda kısa göz kırpma
  function blink(times, dur = 0.1) {
    return (t) => times.some((b) => t >= b && t < b + dur);
  }

  // t0'dan sonra yerçekimli konfeti patlaması (SVG string). Deterministik.
  function confetti(t, t0, opts = {}) {
    const dt = t - t0;
    if (dt < 0 || dt > (opts.life || 3.2)) return "";
    const { x = 540, y = 900, n = 70, seed = 11, w = 1080, h = 1920 } = opts;
    const cols = ["#FFC93C", "#2ECC71", "#FFFFFF", "#FF7FA6", "#3C82E6"];
    let s = 1 + seed, r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    let out = "";
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (r() - 0.5) * 2.6, sp = 900 + r() * 1300;
      const vx = Math.cos(a) * sp, vy = Math.sin(a) * sp;
      const drag = 1.6;
      const k = (1 - Math.exp(-drag * dt)) / drag;
      const px = x + vx * k + Math.sin(dt * 6 + i) * 18;
      const py = y + vy * k + 900 * dt * dt * 0.6;
      const rot = (i * 47 + dt * (200 + r() * 500)) % 360;
      const op = Math.max(0, Math.min(1, ((opts.life || 3.2) - dt) / 0.6));
      const c = cols[i % cols.length], sz = 12 + r() * 12;
      out += i % 3 === 0
        ? `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(sz / 2.4).toFixed(1)}" fill="${c}" opacity="${op.toFixed(2)}"/>`
        : `<rect x="${(px - sz / 2).toFixed(1)}" y="${(py - sz / 4).toFixed(1)}" width="${sz.toFixed(1)}" height="${(sz / 2).toFixed(1)}" rx="2" fill="${c}" opacity="${op.toFixed(2)}" transform="rotate(${rot.toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})"/>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${out}</svg>`;
  }

  root.TikAnim = { track, step, blink, confetti, ease: E };
})(typeof window !== "undefined" ? window : globalThis);
