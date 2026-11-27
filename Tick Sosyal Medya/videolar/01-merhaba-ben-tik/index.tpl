<!doctype html>
<html lang="tr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <!-- ÜRETİLMİŞ DOSYA: index.tpl'i düzenle, sonra `python -I build.py` -->
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <script src="assets/js/tik.js"></script>
    <script src="assets/js/pozlar.js"></script>
    <script src="assets/js/tik-anim.js"></script>
    <style>
      :root {
        --ground: #16171b; --card: #22242b; --card2: #2a2d35; --ink: #ffffff; --mute: #9aa0ae;
        --blue: #0a4fb8; --blue-ui: #2f6fe0; --green: #2ecc71; --yellow: #ffc93c; --font: "Nunito", sans-serif;
      }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { width: 1080px; height: 1920px; overflow: hidden; background: var(--ground); }
      #root { position: relative; width: 100%; height: 100%; font-family: var(--font); color: var(--ink); overflow: hidden; }

      #bg { position: absolute; inset: 0; background:
          radial-gradient(900px 700px at 50% 30%, rgba(10, 79, 184, 0.42), transparent 70%),
          radial-gradient(700px 600px at 50% 105%, rgba(10, 79, 184, 0.25), transparent 70%), var(--ground); }
      #dots { position: absolute; inset: 0; opacity: 0.25;
        background-image: radial-gradient(rgba(255,255,255,0.35) 1.5px, transparent 1.6px); background-size: 44px 44px; }
      #bluewash { position: absolute; inset: 0; background: var(--blue); }

      #hook { position: absolute; left: 0; right: 0; top: 370px; text-align: center; }
      .hook-line { display: block; font-weight: 900; font-size: 150px; line-height: 1; letter-spacing: -0.03em; }
      #hook-2 { color: #5b9bff; }

      #tik { position: absolute; left: 0; top: 0; width: 600px; height: 655px; transform-origin: 50% 50%; }
      #tik svg { width: 100%; height: 100%; overflow: visible; }
      #confetti { position: absolute; inset: 0; pointer-events: none; }

      #phone { position: absolute; left: 290px; top: 300px; width: 500px; height: 960px; }
      .phone-frame { position: absolute; inset: 0; border-radius: 56px; background: #0e0f12;
        box-shadow: 0 40px 90px rgba(0,0,0,0.55), 0 0 0 3px #34363f inset; }
      .screen { position: absolute; inset: 12px; border-radius: 46px; background: var(--ground); overflow: hidden; }
      .p-head { position: absolute; left: 30px; right: 30px; top: 28px; display: flex; align-items: center; justify-content: space-between; }
      .p-brand { font-weight: 900; font-size: 34px; color: var(--blue-ui); }
      .p-brand span { color: #fff; font-weight: 800; font-size: 30px; }
      #timer { font-weight: 800; font-size: 28px; color: #fff; background: var(--card2); padding: 6px 16px; border-radius: 999px; }
      .p-date { position: absolute; left: 30px; top: 96px; font-size: 28px; font-weight: 700; color: var(--mute); letter-spacing: 0.04em; }
      .p-hello { position: absolute; left: 30px; top: 132px; font-size: 54px; font-weight: 900; }
      #p-count { position: absolute; left: 30px; top: 202px; font-size: 28px; color: #cfd4df; font-weight: 600; }
      .p-bar { position: absolute; left: 30px; right: 30px; top: 252px; height: 10px; border-radius: 5px; background: #2b2e36; overflow: hidden; }
      #p-bar-fill { width: 100%; height: 100%; background: var(--blue-ui); transform-origin: 0 50%; }
      #mic-wrap { position: absolute; left: 50%; top: 300px; width: 180px; height: 180px; margin-left: -90px; }
      .ring { position: absolute; inset: 0; border-radius: 50%; background: rgba(47, 111, 224, 0.28); }
      #mic { position: absolute; inset: 22px; border-radius: 50%; background: var(--blue); display: grid; place-items: center;
        box-shadow: 0 10px 30px rgba(10,79,184,0.6); }
      #wave { position: absolute; left: 60px; right: 60px; top: 500px; height: 60px; display: flex; align-items: center; justify-content: space-between; }
      #wave i { display: block; width: 10px; border-radius: 5px; background: var(--blue-ui); height: 8px; }
      #transcript { position: absolute; left: 26px; right: 26px; top: 400px; font-size: 29px; line-height: 1.3; font-weight: 700; color: #fff; text-align: center; }
      #transcript .w { opacity: 0; border-radius: 8px; padding: 0 3px; }
      #transcript .w.hl { background: rgba(47, 111, 224, 0.45); color: #fff; }
      #tasks { position: absolute; left: 22px; right: 22px; top: 590px; }
      .task { position: absolute; left: 0; right: 0; height: 88px; border-radius: 22px; background: var(--card);
        display: flex; align-items: center; padding: 0 20px; gap: 18px; }
      .task .c { width: 42px; height: 42px; border-radius: 50%; border: 4px solid #5d6270; flex: none; display: grid; place-items: center; }
      .task .c b { width: 42px; height: 42px; border-radius: 50%; background: var(--green); display: grid; place-items: center; }
      .task .t1 { font-size: 30px; font-weight: 800; line-height: 1.1; }
      .task .t2 { font-size: 28px; color: var(--mute); font-weight: 600; line-height: 1.15; }
      .task .t2 em { color: #6fa3ff; font-style: normal; }

      #logo { position: absolute; left: 0; right: 0; top: 360px; text-align: center; }
      #logo-word { position: relative; display: inline-block; font-weight: 900; font-size: 260px; line-height: 1; letter-spacing: -0.02em; color: #fff; }
      #logo-check { position: absolute; left: 92px; top: -46px; width: 120px; height: 110px; }
      #tagline { position: absolute; left: 0; right: 0; top: 650px; text-align: center; font-weight: 800; font-size: 60px; }

      #caps { position: absolute; left: 0; right: 0; top: 0; height: 1920px; }
      .cap { position: absolute; left: 150px; right: 150px; top: 1130px; text-align: center; font-weight: 900; font-size: 64px; line-height: 1.05;
        letter-spacing: -0.01em; text-shadow: 0 6px 24px rgba(0,0,0,0.55); opacity: 0; overflow: visible; }
      .cap .w { display: inline-block; margin: 0 8px; }
      .cap .w.on { color: var(--yellow); }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{{TOTAL}}" data-width="1080" data-height="1920">
      <div id="bg" class="clip" data-start="0" data-duration="{{TOTAL}}" data-track-index="0"></div>
      <div id="dots" class="clip" data-start="0" data-duration="{{TOTAL}}" data-track-index="1"></div>

      <div id="hook" class="clip" data-start="0" data-duration="{{HOOK_DUR}}" data-track-index="2">
        <span id="hook-1" class="hook-line">YAZMA.</span>
        <span id="hook-2" class="hook-line">SÖYLE.</span>
      </div>

      <div id="phone" class="clip" data-start="{{PH_IN}}" data-duration="{{PHONE_DUR}}" data-track-index="2">
        <div class="phone-frame"></div>
        <div class="screen">
          <div class="p-head"><div class="p-brand">tik <span>· Bugün</span></div><div id="timer">0,0 sn</div></div>
          <div class="p-date">24 KASIM, SALI</div>
          <div class="p-hello">Günaydın</div>
          <div id="p-count">Bugün 0 görevin var.</div>
          <div class="p-bar"><div id="p-bar-fill"></div></div>
          <div id="mic-wrap">
            <div class="ring" id="ring1"></div><div class="ring" id="ring2"></div>
            <div id="mic">
              <svg width="56" height="72" viewBox="0 0 56 72"><rect x="16" y="2" width="24" height="42" rx="12" fill="#fff"/>
                <path d="M6 32 q22 30 44 0 M28 54 v14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>
            </div>
          </div>
          <div id="wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div id="transcript"></div>
          <div id="tasks">
            <div class="task" id="task1" style="top:0">
              <div class="c"><b><svg width="24" height="20" viewBox="0 0 24 20"><path d="M3 10 L9 16 L21 3" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></b></div>
              <div><div class="t1">Dişçi</div><div class="t2"><em>Yarın 09:00</em> · Sağlık</div></div>
            </div>
            <div class="task" id="task2" style="top:102px">
              <div class="c"><b><svg width="24" height="20" viewBox="0 0 24 20"><path d="M3 10 L9 16 L21 3" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></b></div>
              <div><div class="t1">Koşu</div><div class="t2"><em>Yarın</em> · dişçiden sonra</div></div>
            </div>
            <div class="task" id="task3" style="top:204px">
              <div class="c"><b><svg width="24" height="20" viewBox="0 0 24 20"><path d="M3 10 L9 16 L21 3" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></b></div>
              <div><div class="t1">Raporu teslim et</div><div class="t2"><em>Cuma</em> · Öncelikli</div></div>
            </div>
          </div>
        </div>
      </div>

      <div id="bluewash" class="clip" data-start="{{END}}" data-duration="{{END_DUR}}" data-track-index="3"></div>
      <div id="logo" class="clip" data-start="{{END}}" data-duration="{{END_DUR}}" data-track-index="4">
        <div id="logo-word">tık
          <svg id="logo-check" viewBox="0 0 120 110"><path d="M18 58 L44 84 L102 18" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      </div>
      <div id="tagline" class="clip" data-start="{{END}}" data-duration="{{END_DUR}}" data-track-index="5">Konuş, tik planlasın.</div>

      <div id="tik" class="clip" data-start="0" data-duration="{{TOTAL}}" data-track-index="6" data-layout-ignore></div>
      <div id="confetti" class="clip" data-start="0" data-duration="{{TOTAL}}" data-track-index="7" data-layout-ignore></div>

      <div id="caps" class="clip" data-start="0" data-duration="{{TOTAL}}" data-track-index="8" data-track-kind="captions">
{{CAPTIONS}}
      </div>

{{AUDIO}}
    </div>

    <script>
      const T = {{T}};
      const TR = TikAnim.track, ST = TikAnim.step;

      /* Kullanıcının doğal konuşması: kelime kelime transkript */
      const userWords = {{USER_WORDS}};
      const HL = {{HL}}; // [ilk kelime, son kelime, vurgu anı]: görevin geldiği cümle parçası
      document.getElementById("transcript").innerHTML = userWords.map(([w], i) => `<span class="w" id="tw${i}">${w}</span>`).join(" ");
      const waveBars = Array.from(document.querySelectorAll("#wave i"));

      /* tik'in hareket izleri */
      const P1 = T.PH_IN, P2 = T.PH_OUT;
      const tk = {
        cx: TR([[0, 540], [P1, 540], [P1 + 0.5, 880, "inOut"], [P2, 880], [P2 + 0.45, 540, "outCubic"], [T.END, 540], [T.END + 0.35, 540]]),
        cy: TR([[0, 2400], [0.15, 2400], [0.48, 790, "outCubic"], [0.62, 880, "inQuad"], [P1, 880], [P1 + 0.5, 1240, "inOut"], [P2, 1240], [P2 + 0.45, 900, "outCubic"], [T.END, 900], [T.END + 0.35, 900, "inOut"]]),
        sc: TR([[0, 1], [P1, 1], [P1 + 0.5, 0.42, "inOut"], [P2, 0.42], [P2 + 0.45, 1, "outBack"], [T.END, 1], [T.END + 0.35, 0.52, "inOut"]]),
        squash: TR([[0, 1.12], [0.6, 1.12], [0.66, 0.78, "outQuad"], [0.82, 1.07, "outQuad"], [0.95, 1], [T.TIKW - 0.17, 1], [T.TIKW - 0.07, 0.82], [T.TIKW + 0.03, 1.12, "outQuad"], [T.TIKW + 0.38, 1.05], [T.TIKW + 0.5, 0.85], [T.TIKW + 0.63, 1]]),
        lift: TR([[0, 0], [T.TIKW - 0.07, 0], [T.TIKW + 0.2, 120, "outQuad"], [T.TIKW + 0.5, 0, "inQuad"], [T.VO4 + 0.4, 0], [T.VO4 + 0.62, 70, "outQuad"], [T.VO4 + 0.84, 0, "inQuad"], [T.VO4 + 1.8, 0], [T.VO4 + 2.02, 70, "outQuad"], [T.VO4 + 2.24, 0, "inQuad"]]),
        armR: TR([[0, 150], [0.62, 150], [0.8, 138], [2.6, 138], [2.9, 22], [T.VO2 - 0.1, 22], [T.VO2 + 0.1, 128], [P1 + 0.1, 128], [P1 + 0.35, 30], [T.TIKW - 0.12, 30], [T.TIKW, 165, "outBack"], [99, 165]]),
        armL: TR([[0, 150], [0.62, 150], [0.85, 22], [T.TIKW - 0.12, 22], [T.TIKW, 160, "outBack"], [99, 160]]),
        lean: TR([[0, 0], [T.VO2 - 0.1, 0], [T.VO2 + 0.1, 7], [P1 + 0.1, 7], [P1 + 0.3, 0], [99, 0]]),
        glow: TR([[0, 0], [T.TIKW - 0.04, 0], [T.TIKW + 0.03, 1, "outQuad"], [T.TIKW + 1.1, 0.55], [99, 0.55]]),
        legs: ST([[0, "tuck"], [0.6, "stand"], [T.TIKW - 0.07, "tuck"], [T.TIKW + 0.5, "stand"]]),
        eyes: ST([[0, "happy"], [0.95, "open"], [T.TASK1, "happy"], [T.TASK1 + 0.3, "open"], [T.TASK2, "happy"], [T.TASK2 + 0.3, "open"],
                  [T.USER + 3.4, "sleepy"], [T.USER + 4.4, "open"], [T.TASK3, "wide"], [T.TASK3 + 0.6, "happy"], [P2, "open"], [T.VO3, "happy"]]),
        mouth: ST([[0, "grin"], [3.4, "smile"], [T.VO2, "o"], [P1 + 0.1, "smile"], [T.USER + 3.4, "flat"], [T.USER + 4.4, "smile"], [T.TASK3, "o"], [T.TASK3 + 0.6, "grin"]]),
        look: (t) => (t > P1 + 0.45 && t < P2 ? [-0.85, -0.35] : t > T.VO2 && t < P1 + 0.1 ? [0.8, -0.2] : [0, 0]),
        blink: TikAnim.blink([2.2, 3.7, T.USER + 0.9, T.USER + 2.6, T.VO4 + 1.2]),
      };
      const tikEl = document.getElementById("tik");
      const confEl = document.getElementById("confetti");
      const timerEl = document.getElementById("timer");
      const countEl = document.getElementById("p-count");

      function renderAt(t) {
        let armR = tk.armR(t);
        if (t > 0.8 && t < 2.6) armR += Math.sin((t - 0.8) * 15) * 16;
        const bob = t > 0.95 ? Math.sin(t * 3.4) * 7 : 0;
        let eyes = tk.eyes(t);
        if (tk.blink(t) && eyes === "open") eyes = "closed";
        const listening = t > T.VO2 + 0.1 && t < P1 + 0.1;
        const back = t > T.TIKW && t < T.TIKW + 0.65 ? TikPoz.confetti(9, 26, 230) : "";
        tikEl.innerHTML = Tik.svg({
          eyes, mouth: tk.mouth(t), look: tk.look(t), armL: tk.armL(t), armR,
          lean: tk.lean(t) + (t > 0.95 && t < P1 ? Math.sin(t * 2.2) * 2 : 0),
          squash: tk.squash(t), lift: tk.lift(t), legs: tk.legs(t), glow: tk.glow(t),
          front: listening ? TikPoz.soundWaves : "", back, outline: t >= T.END ? 9 : 0, shadow: t < T.END,
        });
        tikEl.style.transform = `translate(${tk.cx(t) - 300}px, ${tk.cy(t) - 327 + bob}px) scale(${tk.sc(t)})`;
        confEl.innerHTML = TikAnim.confetti(t, T.TIKW, { x: 540, y: 820, n: 90, seed: 4 });

        const el = Math.max(0, Math.min(t, T.USER_END) - T.USER);
        timerEl.textContent = el.toFixed(1).replace(".", ",") + " sn";
        timerEl.style.background = t >= T.USER_END + 0.1 ? "#1f7a4a" : "";
        const speaking = userWords.some(([w, s], i) => {
          const a = T.USER + s, b = i + 1 < userWords.length ? T.USER + userWords[i + 1][1] : T.USER_END;
          return t >= a && t <= Math.min(b, a + 0.6);
        });
        waveBars.forEach((b, i) => {
          const amp = speaking ? 0.35 + 0.65 * Math.abs(Math.sin(t * 13 + i * 1.7) * Math.cos(t * 7.3 + i * 0.6)) : 0.08;
          b.style.height = Math.round(8 + amp * 52) + "px";
        });
        const n = t >= T.TASK3 ? 3 : t >= T.TASK2 ? 2 : t >= T.TASK1 ? 1 : 0;
        countEl.textContent = n ? `Bugün ${n} görev planlandı ✓` : "Bugün 0 görevin var.";
      }
      window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
      renderAt(0);

      const tl = gsap.timeline({ paused: true });

      tl.fromTo("#hook-1", { y: 0, opacity: 1 }, { y: -12, duration: 0.4, ease: "power2.out" }, 0);
      tl.fromTo("#hook-2", { scale: 1, opacity: 1 }, { scale: 1.08, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, 1.85);
      tl.to("#hook", { y: -260, opacity: 0, duration: 0.45, ease: "power3.in" }, T.VO2 - 0.2);

      tl.fromTo("#phone", { y: 1500, rotation: 6 }, { y: 0, rotation: 0, duration: 0.6, ease: "power3.out" }, P1);
      tl.to("#phone", { y: 1600, rotation: -5, duration: 0.5, ease: "power3.in" }, P2);
      tl.fromTo("#mic", { scale: 1 }, { scale: 0.86, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out" }, T.MIC);
      const rings = Math.max(1, Math.floor((T.USER_END - T.MIC) / 0.7));
      tl.fromTo("#ring1", { scale: 1, opacity: 0 }, { scale: 1.5, opacity: 0, duration: 0.7, ease: "power1.out", repeat: rings - 1, keyframes: { opacity: [0.9, 0] } }, T.MIC + 0.05);
      tl.fromTo("#ring2", { scale: 1, opacity: 0 }, { scale: 1.5, opacity: 0, duration: 0.7, ease: "power1.out", repeat: rings - 2 > 0 ? rings - 2 : 0, keyframes: { opacity: [0.9, 0] } }, T.MIC + 0.4);
      tl.fromTo("#p-bar-fill", { scaleX: 0 }, { scaleX: 0, duration: 0.01 }, P1);
      tl.fromTo("#wave", { opacity: 0 }, { opacity: 1, duration: 0.2 }, T.MIC + 0.05);
      tl.to("#wave", { opacity: 0, duration: 0.2 }, T.USER + 0.4);
      tl.to("#mic-wrap", { scale: 0.55, y: -70, duration: 0.4, ease: "power2.inOut" }, T.USER + 0.2);
      userWords.forEach(([w, s], i) => {
        tl.fromTo(`#tw${i}`, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" }, T.USER + s);
      });
      // tik cümleden görevi "çekip çıkarır": ilgili kelimeler mavi vurgulanır, görev kartı düşer
      HL.forEach(([a, b, at]) => { for (let i = a; i <= b; i++) tl.set(`#tw${i}`, { className: "w hl" }, at - 0.1); });
      tl.to("#transcript", { opacity: 0.6, duration: 0.3 }, T.TASK3 + 0.2);
      [["#task1", T.TASK1, 1 / 3], ["#task2", T.TASK2, 2 / 3], ["#task3", T.TASK3, 1]].forEach(([id, t, f]) => {
        tl.fromTo(id, { y: -60, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 0.32, ease: "back.out(2)" }, t - 0.12);
        tl.fromTo(`${id} .c b`, { scale: 0 }, { scale: 1, duration: 0.22, ease: "back.out(3)" }, t);
        tl.to("#p-bar-fill", { scaleX: f, duration: 0.3, ease: "power2.out" }, t);
      });

      tl.fromTo("#bluewash", { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 0.45, ease: "power3.inOut" }, T.END);
      tl.fromTo("#logo-word", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.8)" }, T.END + 0.1);
      tl.fromTo("#logo-check", { scale: 0, rotation: -20, transformOrigin: "40% 80%" }, { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(3)" }, T.END + 0.35);
      tl.fromTo("#tagline", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, T.END + 0.45);

      document.querySelectorAll(".cap").forEach((g) => {
        const [s, e] = g.dataset.t.split(",").map(Number);
        tl.fromTo(g, { opacity: 0, scale: 0.85, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.14, ease: "back.out(2.5)" }, s - 0.04);
        g.querySelectorAll(".w").forEach((w) => tl.set(w, { className: "w on" }, +w.dataset.s));
        tl.to(g, { opacity: 0, duration: 0.1, ease: "power2.in" }, e - 0.02);
        tl.set(g, { opacity: 0, visibility: "hidden" }, e + 0.08);
      });

      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
