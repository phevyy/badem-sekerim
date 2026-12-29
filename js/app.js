(function () {
  const S = window.SITE, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  document.querySelectorAll("[data-hitap]").forEach(el => el.textContent = S.hitap);

  /* ================= KİLİT ================= */
  const input = $("lockInput"), form = $("lockForm"), hint = $("lockHint");
  $("lockQ").textContent = S.sifreSoru;
  let tries = 0;
  input.addEventListener("input", () => {
    const d = input.value.replace(/\D/g, "").slice(0, 8);
    input.value = d.length > 4 ? `${d.slice(0, 2)}.${d.slice(2, 4)}.${d.slice(4)}` : d.length > 2 ? `${d.slice(0, 2)}.${d.slice(2)}` : d;
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = input.value.replace(/\D/g, "");
    if (S.sifreler.includes(d)) return unlock();
    tries++;
    const card = document.querySelector(".lock-card");
    card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
    hint.textContent = tries >= 2 ? S.sifreIpucu : "Olmadı... bir daha dene 🥺";
  });

  function unlock() {
    input.blur();
    FX.hearts(10);
    $("lock").classList.add("fade");
    setTimeout(() => { $("lock").classList.add("hidden"); $("gift").classList.remove("hidden"); }, 900);
  }

  /* ================= HEDİYE KUTUSU ================= */
  $("giftBox").addEventListener("click", function () {
    if (this.classList.contains("open")) return;
    this.classList.add("open");
    const r = this.getBoundingClientRect();
    setTimeout(() => { FX.confetti(r.left + r.width / 2, r.top + r.height / 3, 160); FX.hearts(16); }, 250);
    setTimeout(() => { $("gift").classList.add("fade"); openSite(); }, 1500);
    setTimeout(() => $("gift").classList.add("hidden"), 2400);
  });

  function openSite() {
    $("site").classList.remove("hidden");
    document.body.classList.remove("locked");
    scrollTo(0, 0);
    FX.ambientHearts(true);
    setTimeout(() => FX.rain(140), 400);
    initReveal();
    if (window.L && !mapReady) setTimeout(initMap, 300);
  }

  /* ================= MENÜ ================= */
  const menu = document.querySelector(".menu");
  $("menuBtn").addEventListener("click", e => { e.stopPropagation(); menu.classList.toggle("open"); });
  document.addEventListener("click", () => menu.classList.remove("open"));

  /* ================= REVEAL ================= */
  let io;
  function initReveal() {
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal, .ph, .tl li").forEach(el => io.observe(el));
  }
  const observe = el => io ? io.observe(el) : null;

  /* ================= BİRLİKTE + GERİ SAYIM ================= */
  const start = new Date(S.baslangic), ny = new Date(S.yeniYil);
  $("togetherSince").textContent = start.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) + "'dan beri";
  let celebrated = false;
  function tick() {
    const now = new Date();
    $("togetherDays").textContent = Math.max(0, Math.floor((now - start) / 864e5));
    let diff = ny - now;
    if (diff <= 0) {
      $("cd").classList.add("hidden"); $("cdDone").classList.remove("hidden");
      if (!celebrated && !document.body.classList.contains("locked")) { celebrated = true; FX.fireworks(14); FX.rain(120); }
      return;
    }
    const s = Math.floor(diff / 1000);
    $("cdD").textContent = Math.floor(s / 86400);
    $("cdH").textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, "0");
    $("cdM").textContent = String(Math.floor(s % 3600 / 60)).padStart(2, "0");
    $("cdS").textContent = String(s % 60).padStart(2, "0");
  }
  tick(); setInterval(tick, 1000);

  /* ================= ZAMAN ÇİZELGESİ ================= */
  $("tl").innerHTML = S.zamanCizelgesi.map(t => `
    <li class="reveal"><span class="tl-dot">${t.ikon || "💗"}</span>
      <div class="tl-card"><span class="tl-date">${esc(t.tarih)}</span><h3>${esc(t.baslik)}</h3><p>${esc(t.metin)}</p></div></li>`).join("");

  /* ================= GALERİ ================= */
  const G = S.galeri, photos = [];
  for (let i = 1; i <= G.adet; i++) photos.push({ src: G.klasor + i + G.uzanti, cap: G.aciklamalar[i] || "", n: i, ok: true });
  let shown = 0;
  const masonry = $("masonry"), moreBtn = $("moreBtn");
  const ratios = [1.25, .8, 1, 1.4, .75, 1.1];
  /* Sütunlar sabit: yeni fotoğraf en kısa sütuna eklenir, eskiler yer değiştirmez */
  let cols = [], heights = [];
  const colCount = () => innerWidth >= 1050 ? 4 : innerWidth >= 700 ? 3 : 2;
  function place(el, ratio) {
    const c = heights.indexOf(Math.min(...heights));
    cols[c].appendChild(el); heights[c] += ratio;
  }
  function buildCols() {
    const items = [...masonry.querySelectorAll(".ph")].sort((a, b) => a.dataset.i - b.dataset.i);
    cols = Array.from({ length: colCount() }, () => Object.assign(document.createElement("div"), { className: "col" }));
    heights = cols.map(() => 0);
    masonry.replaceChildren(...cols);
    items.forEach(el => place(el, +el.dataset.ratio));
  }
  buildCols();
  addEventListener("resize", () => { if (cols.length !== colCount()) buildCols(); });
  function addPhotos(k) {
    const end = Math.min(photos.length, shown + k);
    for (; shown < end; shown++) {
      const p = photos[shown], idx = shown, el = document.createElement("div");
      el.className = "ph";
      const known = G.oranlar && G.oranlar[idx], ratio = known || 1;
      el.dataset.i = idx; el.dataset.ratio = ratio;
      const img = new Image();
      if (known) { img.width = 1000; img.height = Math.round(1000 * ratio); }
      img.onload = () => img.classList.add("loaded");
      img.loading = "lazy"; img.alt = p.cap || `Fotoğraf ${p.n}`; img.src = p.src;
      img.onerror = () => {
        p.ok = false;
        el.innerHTML = `<div class="ph-empty" style="aspect-ratio:1/${ratios[p.n % ratios.length]}"><div>💗<br>Fotoğraf ${p.n}<small>${esc(p.src)}</small></div></div>`;
      };
      el.appendChild(img);
      if (p.cap) el.insertAdjacentHTML("beforeend", `<div class="ph-cap">${esc(p.cap)}</div>`);
      el.addEventListener("click", () => openLB(idx));
      place(el, ratio); observe(el);
    }
    moreBtn.classList.toggle("hidden", shown >= photos.length);
  }
  addPhotos(G.ilkGosterilen);
  moreBtn.addEventListener("click", () => addPhotos(18));

  /* Lightbox */
  const lb = $("lightbox"); let cur = 0;
  function showLB() {
    const p = photos[cur];
    $("lbMedia").innerHTML = p.ok ? `<img src="${esc(p.src)}" alt="">` :
      `<div class="ph-empty" style="width:min(80vw,420px);aspect-ratio:1;border-radius:12px;background:#f3dfe2">Fotoğraf ${p.n}</div>`;
    $("lbCap").textContent = p.cap || `${cur + 1} / ${photos.length}`;
  }
  function openLB(i) { cur = i; showLB(); lb.classList.remove("hidden"); document.body.style.overflow = "hidden"; }
  function closeLB() { lb.classList.add("hidden"); document.body.style.overflow = ""; }
  const step = d => { cur = (cur + d + photos.length) % photos.length; showLB(); };
  $("lbClose").onclick = closeLB; $("lbPrev").onclick = () => step(-1); $("lbNext").onclick = () => step(1);
  lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
  addEventListener("keydown", e => {
    if (lb.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLB(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1);
  });
  let tx = null;
  lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); tx = null; });

  /* ================= VİDEOLAR ================= */
  const vr = $("videoRow");
  S.videolar.forEach(v => {
    const c = document.createElement("div"); c.className = "vcard reveal";
    c.innerHTML = `<video controls playsinline preload="metadata" src="${esc(v.src)}#t=0.1"></video><p>${esc(v.baslik)}</p>`;
    c.querySelector("video").addEventListener("error", function () {
      this.outerHTML = `<div class="v-empty">🎬<br>Video buraya gelecek<br><small>${esc(v.src)}</small></div>`;
    });
    c.querySelector("video").addEventListener("play", function () {
      vr.querySelectorAll("video").forEach(o => { if (o !== this) o.pause(); });
    });
    vr.appendChild(c);
  });

  /* ================= HARİTA ================= */
  let mapReady = false;
  const list = $("mapList");
  function initMap() {
    mapReady = true;
    const H = S.harita;
    const map = L.map("leaflet", { scrollWheelZoom: false, tap: true }).setView(H.merkez, H.zoom);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19, className: "map-tiles" }).addTo(map);
    const icon = L.divIcon({ className: "", html: '<div class="heart-pin">💗</div>', iconSize: [30, 30], iconAnchor: [15, 28], popupAnchor: [0, -26] });
    const markers = H.anilar.map((a, i) => L.marker(a.konum, { icon }).addTo(map)
      .bindPopup(`<b>${esc(a.ad)}</b><br><small>${esc(a.tarih)}</small><br>${esc(a.not)}`));
    if (markers.length > 1) map.fitBounds(L.featureGroup(markers).getBounds().pad(.25));
    list.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => {
      list.querySelectorAll("button").forEach(x => x.classList.remove("active")); b.classList.add("active");
      map.flyTo(S.harita.anilar[i].konum, 15, { duration: 1.2 }); setTimeout(() => markers[i].openPopup(), 1200);
    }));
    setTimeout(() => map.invalidateSize(), 400);
  }
  list.innerHTML = S.harita.anilar.map(a => `<li><button><b>📍 ${esc(a.ad)}</b><small>${esc(a.tarih)}</small></button></li>`).join("");
  if (!window.L) $("leaflet").innerHTML = '<div class="ph-empty" style="height:100%">Harita yüklenemedi (internet bağlantısı gerekli)</div>';

  /* ================= NEDENLER ================= */
  const N = S.nedenler, grid = $("reasonGrid");
  $("reasonCount").textContent = N.length;
  grid.innerHTML = N.map((r, i) => `<button class="rcard" aria-label="Neden ${i + 1}"><span class="rcard-in">
    <span class="rface rfront"><b>${i + 1}</b><span>💗</span></span><span class="rface rback">${esc(r)}</span></span></button>`).join("");
  const cards = [...grid.children];
  cards.forEach(c => c.addEventListener("click", () => {
    c.classList.toggle("flip");
    if (c.classList.contains("flip")) { const r = c.getBoundingClientRect(); FX.heart(r.left + r.width / 2); }
    if (cards.every(x => x.classList.contains("flip"))) { FX.confetti(innerWidth / 2, innerHeight / 2, 150); FX.hearts(12); }
  }));
  $("randomReason").addEventListener("click", () => {
    const closed = cards.filter(c => !c.classList.contains("flip"));
    const c = (closed.length ? closed : cards)[Math.floor(Math.random() * (closed.length || cards.length))];
    c.scrollIntoView({ behavior: "smooth", block: "center" });
    c.classList.add("pop");
    setTimeout(() => { c.classList.remove("pop"); c.click(); }, 600);
  });

  /* ================= QUIZ ================= */
  const qc = $("quizCard"); let qi = 0, score = 0;
  function renderQ() {
    if (qi >= S.quiz.length) return renderEnd();
    const q = S.quiz[qi];
    qc.innerHTML = `<p class="q-prog">Soru ${qi + 1} / ${S.quiz.length}</p><p class="q-text">${esc(q.soru)}</p>
      <div class="q-opts">${q.secenekler.map((o, i) => `<button class="q-opt" data-i="${i}">${esc(o)}</button>`).join("")}</div>
      <p class="q-feed" id="qFeed"></p>`;
    qc.querySelectorAll(".q-opt").forEach(b => b.addEventListener("click", () => answer(+b.dataset.i, b)));
  }
  function answer(i, btn) {
    const q = S.quiz[qi], ok = q.dogru === -1 || i === q.dogru, btns = qc.querySelectorAll(".q-opt");
    btns.forEach(b => b.disabled = true);
    if (q.dogru === -1) btns.forEach(b => b.classList.add("ok"));
    else { btns[q.dogru].classList.add("ok"); if (!ok) { btn.classList.add("no"); qc.classList.remove("shake"); void qc.offsetWidth; qc.classList.add("shake"); } }
    if (ok) { score++; const r = btn.getBoundingClientRect(); FX.confetti(r.left + r.width / 2, r.top, 50); }
    $("qFeed").textContent = ok ? q.evet : q.hayir;
    qc.insertAdjacentHTML("beforeend", `<button class="btn btn-gold q-next">${qi + 1 < S.quiz.length ? "Sonraki soru →" : "Sonucu gör 💗"}</button>`);
    qc.querySelector(".q-next").addEventListener("click", () => { qi++; renderQ(); });
  }
  function renderEnd() {
    const all = score === S.quiz.length;
    qc.innerHTML = `<p class="q-prog">Sonuç</p><p class="q-score">${score} / ${S.quiz.length}</p>
      <p class="q-text">${all ? "Beni benden iyi tanıyorsun! 💗" : score >= S.quiz.length / 2 ? "Fena değil, ama biraz daha zaman geçirmemiz lazım 😏" : "Hmm... bu akşam uzun bir konuşma yapacağız 😂"}</p>
      <button class="btn btn-rose" id="qAgain">Tekrar oyna</button>`;
    if (all) { FX.fireworks(6); FX.hearts(14); } else FX.confetti(innerWidth / 2, innerHeight / 2, 80);
    $("qAgain").addEventListener("click", () => { qi = 0; score = 0; renderQ(); });
  }
  renderQ();

  /* ================= MEKTUP ================= */
  const M = S.mektup, body = $("letterBody");
  body.innerHTML = `<h3>${esc(M.baslik)}</h3>${M.paragraflar.map(p => `<p>${esc(p)}</p>`).join("")}<p class="sign">${esc(M.imza)}</p>`;
  $("envelope").addEventListener("click", function () {
    if (this.classList.contains("open")) return;
    this.classList.add("open"); $("envTip").classList.add("hidden");
    FX.hearts(10);
    setTimeout(() => {
      body.classList.remove("hidden");
      body.scrollIntoView({ behavior: "smooth", block: "start" });
      body.querySelectorAll("p").forEach((p, i) => setTimeout(() => p.classList.add("in"), 500 + i * 700));
    }, 1500);
  });

  /* ================= FİNAL ================= */
  $("wish").textContent = S.dilek;
  $("signature").textContent = "— " + S.gonderen;
  $("fireBtn").addEventListener("click", () => { FX.fireworks(12, 280); setTimeout(() => FX.hearts(16), 1200); });
  // Final bölümü görünür olunca bir kez kendiliğinden havai fişek
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { FX.fireworks(5, 400); o.disconnect(); } }), { threshold: .5 })
    .observe($("final"));
})();
