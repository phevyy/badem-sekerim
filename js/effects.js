/* Kar, konfeti, havai fişek ve uçan kalp efektleri */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const PINK = ["#f3d3d8", "#e8b4bc", "#ffffff", "#f0dcae", "#d9b779", "#c4506d", "#ffc2d1"];

  function setup(id) {
    const c = document.getElementById(id), ctx = c.getContext("2d");
    const fit = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit(); addEventListener("resize", fit);
    return ctx;
  }

  /* ---------- KAR ---------- */
  const sctx = setup("snow");
  const flakes = [];
  const flakeCount = () => Math.round((innerWidth * innerHeight) / (reduce ? 60000 : 16000));
  function newFlake(top) {
    return { x: Math.random() * innerWidth, y: top ? -10 : Math.random() * innerHeight,
      r: Math.random() * 2.4 + .8, vy: Math.random() * .6 + .35, sway: Math.random() * 2 * Math.PI, sw: Math.random() * .02 + .005,
      a: Math.random() * .5 + .45 };
  }
  for (let i = 0; i < flakeCount(); i++) flakes.push(newFlake(false));
  function snow() {
    sctx.clearRect(0, 0, innerWidth, innerHeight);
    const target = flakeCount();
    while (flakes.length < target) flakes.push(newFlake(true));
    for (const f of flakes) {
      f.sway += f.sw; f.y += f.vy; f.x += Math.sin(f.sway) * .5;
      if (f.y > innerHeight + 5) Object.assign(f, newFlake(true));
      sctx.beginPath(); sctx.arc(f.x, f.y, f.r, 0, 7);
      sctx.fillStyle = `rgba(255,255,255,${f.a})`; sctx.fill();
      sctx.lineWidth = .6; sctx.strokeStyle = `rgba(200,120,145,${f.a * .45})`; sctx.stroke();
    }
    requestAnimationFrame(snow);
  }
  snow();

  /* ---------- KONFETİ + HAVAİ FİŞEK (tek canvas) ---------- */
  const ctx = setup("fx");
  let parts = [], rockets = [], running = false;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[(Math.random() * a.length) | 0];

  function loop() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    rockets = rockets.filter(r => {
      r.x += r.vx; r.y += r.vy; r.vy += .05;
      ctx.fillStyle = r.c; ctx.beginPath(); ctx.arc(r.x, r.y, 2.2, 0, 7); ctx.fill();
      if (r.vy >= -1 || r.y <= r.ty) { burst(r.x, r.y, r.c); return false; }
      return true;
    });
    parts = parts.filter(p => {
      p.life--; p.vx *= p.drag; p.vy = p.vy * p.drag + p.g; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      const a = Math.max(0, Math.min(1, p.life / p.fade));
      ctx.globalAlpha = a; ctx.fillStyle = p.c;
      if (p.type === "c") {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.rot * 2)), p.w, p.h * Math.abs(Math.cos(p.rot * 2)) + .5);
        ctx.restore();
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill();
      }
      return p.life > 0 && p.y < innerHeight + 30;
    });
    ctx.globalAlpha = 1;
    if (parts.length || rockets.length) requestAnimationFrame(loop); else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  const kick = () => { if (!running) { running = true; requestAnimationFrame(loop); } };

  function confetti(x = innerWidth / 2, y = innerHeight / 2, n = 120) {
    n = reduce ? n / 4 : n;
    for (let i = 0; i < n; i++) {
      const ang = rnd(0, Math.PI * 2), sp = rnd(3, 11);
      parts.push({ type: "c", x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - rnd(2, 6), g: .18, drag: .97,
        w: rnd(5, 10), h: rnd(8, 14), rot: rnd(0, 6), vr: rnd(-.2, .2), c: pick(PINK), life: rnd(110, 170), fade: 40 });
    }
    kick();
  }
  function rain(n = 160) {
    n = reduce ? n / 4 : n;
    for (let i = 0; i < n; i++)
      parts.push({ type: "c", x: rnd(0, innerWidth), y: rnd(-innerHeight * .5, -10), vx: rnd(-1, 1), vy: rnd(2, 4), g: .04, drag: .995,
        w: rnd(5, 10), h: rnd(8, 14), rot: rnd(0, 6), vr: rnd(-.15, .15), c: pick(PINK), life: rnd(220, 320), fade: 50 });
    kick();
  }
  function burst(x, y, base) {
    const n = reduce ? 30 : 80, cols = [base, pick(PINK), "#fff"];
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2, sp = rnd(1.5, 5.5);
      parts.push({ type: "s", x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: .045, drag: .985, s: rnd(1.4, 2.6),
        c: pick(cols), life: rnd(60, 100), fade: 35, rot: 0, vr: 0 });
    }
  }
  function rocket() {
    const x = rnd(innerWidth * .15, innerWidth * .85);
    rockets.push({ x, y: innerHeight + 5, vx: rnd(-1, 1), vy: -rnd(9, 12.5) * Math.sqrt(innerHeight / 800), ty: rnd(innerHeight * .12, innerHeight * .4), c: pick(PINK) });
    kick();
  }
  function fireworks(count = 10, gap = 320) {
    for (let i = 0; i < count; i++) setTimeout(rocket, i * gap + rnd(0, 150));
  }

  /* ---------- UÇAN KALPLER ---------- */
  const layer = document.getElementById("hearts");
  const HEARTS = ["💗", "💖", "💕", "🤍", "💞", "✨"];
  function heart(x) {
    const h = document.createElement("span");
    h.className = "fh"; h.textContent = pick(HEARTS);
    h.style.left = (x ?? rnd(0, innerWidth)) + "px";
    h.style.fontSize = rnd(14, 30) + "px";
    h.style.setProperty("--dx", rnd(-80, 80) + "px");
    h.style.setProperty("--rot", rnd(-40, 40) + "deg");
    h.style.animationDuration = rnd(6, 11) + "s";
    layer.appendChild(h);
    h.addEventListener("animationend", () => h.remove());
  }
  function hearts(n = 14) { for (let i = 0; i < n; i++) setTimeout(heart, i * 120); }
  let ambient = null;
  function ambientHearts(on) {
    clearInterval(ambient);
    if (on && !reduce) ambient = setInterval(() => { if (!document.hidden) heart(); }, 2200);
  }

  window.FX = { confetti, rain, fireworks, hearts, heart, ambientHearts, reduce };
})();
