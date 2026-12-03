/* Navigasi dan halaman utama */
(function () {
  const P = window.PIPPOP;
  const $ = (s, el = document) => el.querySelector(s);
  const view = $("#view");
  const dialog = $("#sheet-dialog");
  const search = $("#search");
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const NAV = [
    { id: "beranda", label: "Beranda", icon: "home" },
    { id: "coret",   label: "Coret",   icon: "sheet" },
    { id: "logika",  label: "Logika",  icon: "code" },
    { id: "dongeng", label: "Dongeng", icon: "book" },
    { id: "main",    label: "Main",    icon: "game" }
  ];

  const filter = { age: "", cat: "", q: "", fav: false };
  let timers = [];
  const ctx = {
    later(fn, ms) { timers.push(setTimeout(fn, ms)); },
    refresh: updateTop,
    theme
  };
  function theme() {
    const night = !!P.store.get().night;
    document.body.classList.toggle("night", night);
    $('meta[name="theme-color"]', document).content = night ? "#1d1836" : "#f3e6ec";
    const b = $("#dark");
    b.innerHTML = P.icon(night ? "sun" : "moon"); b.setAttribute("aria-pressed", night);
  }

  $("#nav").innerHTML = NAV.map((n) => `<a href="#/${n.id}" data-nav="${n.id}">${P.fun(n.id)}<span>${n.label}</span></a>`).join("");
  $("#search-icon").innerHTML = P.icon("search");
  $("#profile-link").innerHTML = P.fun("profil");
  $("#side-progress").innerHTML = P.fun("progres") + "<span>Progres</span>";
  $("#side-profile").innerHTML = P.fun("profil") + "<span>Profil anak</span>";
  $("#dark").addEventListener("click", () => { P.store.set({ night: !P.store.get().night }); theme(); P.music.sync(); P.sound.fx("tap"); });

  function updateTop() {
    const s = P.store.get();
    const on = s.sound !== false;
    const mus = $("#music"), playMusic = on && s.music !== false;
    mus.innerHTML = P.icon(playMusic ? "music" : "musicoff"); mus.setAttribute("aria-pressed", playMusic); mus.disabled = !on;
    const snd = $("#sound");
    snd.innerHTML = P.icon(on ? "sound" : "mute"); snd.setAttribute("aria-pressed", on);
    $("#stars").innerHTML = `${P.fun("progres")}<strong>${s.stars}</strong><span class="sr-only"> bintang</span>`;
  }

  const greeting = () => {
    const h = new Date().getHours();
    return h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 18 ? "Selamat sore" : "Selamat malam";
  };
  const cat = (id) => P.categories.find((c) => c.id === id);
  const ageLabel = (id) => (P.ages.find((a) => a.id === id) || {}).label || "";

  const done = (id) => P.store.get().drawn.filter((d) => d.startsWith(id + "#")).length;
  function sheetCard(ws) {
    const c = cat(ws.cat), s = P.store.get(), fav = s.favorites.includes(ws.id);
    return `<article class="ws-card ${c.color}">
      <button type="button" class="ws-open" data-open="${ws.id}">
        <span class="tags"><span class="tag">${c.label}</span><span class="tag">${ageLabel(ws.age)}</span></span>
        <span class="thumb">${P.thumbSVG(ws)}</span>
        <span class="ws-title">${ws.title}</span>
        <span class="ws-meta">${done(ws.id) ? `${done(ws.id)}/${P.SHEETS} dikerjakan` : s.printed.includes(ws.id) ? "Sudah disimpan" : `${P.SHEETS} lembar`}</span>
      </button>
      <button type="button" class="fav ${fav ? "on" : ""}" data-fav="${ws.id}" aria-pressed="${fav}" aria-label="Favorit: ${ws.title}">${P.icon("heart")}</button>
    </article>`;
  }

  const badge = (name) => name ? `<span class="badge">${P.fun(name)}</span>` : "";
  const artCard = (href, art, mascot, title, sub, icon) => `
    <a class="art-card art-${art}" href="${href}">
      ${badge(icon)}<img src="${P.mascots[mascot].img}" alt="">
      <span class="art-label"><span><strong>${title}</strong><small>${sub}</small></span><span class="go">${P.icon("arrow")}</span></span>
    </a>`;

  $("#sound").addEventListener("click", () => {
    P.store.set({ sound: P.store.get().sound === false });
    if (P.store.get().sound === false) P.sound.hush(); else P.sound.fx("tap");
    P.music.sync(); updateTop();
  });
  $("#music").addEventListener("click", () => {
    P.store.set({ music: P.store.get().music === false });
    P.music.sync(); updateTop();
  });

  /* ---------- Halaman ---------- */
  const zoneCards = () => P.zones.map((z) => artCard("#/" + z.id, z.art, z.mascot, z.title.replace("PipPop ", ""), z.sub, z.id)).join("");

  function home() {
    const s = P.store.get();
    view.innerHTML = `
      <img class="home-logo" src="assets/logo-full.svg" alt="PipPop, bermain sambil belajar">
      <div class="hello glass">
        <img src="${P.mascots.pip.img}" alt="${P.mascots.pip.alt}">
        <div><p>${greeting()}${s.child ? ", " + esc(s.child) : ""}!</p><h1><strong>Mau main apa?</strong></h1></div>
      </div>
      <section class="art-grid home-zones" aria-label="Empat zona PipPop">${zoneCards()}</section>`;
  }

  const zoneHead = (icon, title) => `<div class="page-head zone-head">${P.fun(icon, "big")}<h1>${title}</h1></div>`;

  function worksheetPage() {
    view.innerHTML = `
      ${zoneHead("coret", "Coret")}
      <div class="chips" role="group" aria-label="Filter usia">
        <button type="button" class="chip ${!filter.age ? "on" : ""}" aria-pressed="${!filter.age}" data-age="">Semua usia</button>
        ${P.ages.map((a) => `<button type="button" class="chip ${filter.age === a.id ? "on" : ""}" aria-pressed="${filter.age === a.id}" data-age="${a.id}">${a.label}</button>`).join("")}
      </div>
      <div class="cats" role="group" aria-label="Filter kategori">
        ${P.categories.map((c) => `<button type="button" class="cat ${c.color} ${filter.cat === c.id ? "on" : ""}" aria-pressed="${filter.cat === c.id}" data-cat="${c.id}"><img src="${P.mascots[c.mascot].img}" alt=""><span>${c.label}</span></button>`).join("")}
        <button type="button" class="cat plain ${filter.fav ? "on" : ""}" aria-pressed="${filter.fav}" data-onlyfav>${P.icon("heart")}<span>Favorit</span></button>
      </div>
      <p class="count" role="status"></p>
      <div class="ws-grid" id="ws-list"></div>`;
    listSheets();
  }

  function listSheets() {
    const box = $("#ws-list");
    if (!box) return;
    const q = filter.q.trim().toLowerCase();
    const favs = P.store.get().favorites;
    const out = P.worksheets.filter((w) =>
      (!filter.age || w.age === filter.age) &&
      (!filter.cat || w.cat === filter.cat) &&
      (!filter.fav || favs.includes(w.id)) &&
      (!q || (w.title + " " + cat(w.cat).label).toLowerCase().includes(q)));
    $(".count").textContent = `${out.length} paket · ${out.length * P.SHEETS} lembar`;
    box.innerHTML = out.length ? out.map(sheetCard).join("") :
      `<div class="empty-state glass"><img src="${P.mascots.gajo.img}" alt=""><p>Belum ada worksheet yang cocok.</p><button type="button" class="btn soft" data-reset-filter>Hapus filter</button></div>`;
  }

  const doneStar = (label = "Selesai") => `<span class="done-star">${P.fun("progres")}<span class="sr-only">${label}</span></span>`;

  function logicPage() {
    const s = P.store.get();
    const levels = P.codingLevels.filter((l) => s.levels.includes(l.id)).length;
    view.innerHTML = `${zoneHead("logika", "Logika")}
      <div class="lgrid">${P.logicCards.map(([id, name, color, art]) => `<a class="lcard ${color} ${id === "panah" ? "wide" : ""}" href="#/logika/${id}">
        <span class="lcard-art">${art()}</span><strong>${name}</strong>
        ${id === "panah" ? `<span class="count-badge">${levels}/${P.codingLevels.length}<span class="sr-only"> level selesai</span></span>` : s.logic.includes(id) ? doneStar() : ""}</a>`).join("")}</div>`;
  }

  function arrowPage() {
    const s = P.store.get();
    const next = P.codingLevels.find((l) => !s.levels.includes(l.id));
    const groups = [["mudah", "Mudah", "green", 1], ["sedang", "Sedang", "yellow", 2], ["sulit", "Hebat", "pink", 3]];
    view.innerHTML = `
      <div class="play-head"><a class="round-btn" href="#/logika" aria-label="Kembali ke Logika">${P.icon("back")}</a><div><h1>Jalan Panah</h1></div></div>
      ${groups.map(([id, name, color, n]) => `<section class="lvl-row ${color}">
        <h2><span class="lvl-stars" aria-hidden="true">${P.fun("progres").repeat(n)}</span>${name}</h2>
        <div class="lvl-btns">${P.codingLevels.filter((l) => l.group === id).map((l) => {
          const ok = s.levels.includes(l.id);
          return `<a class="lvl ${ok ? "ok" : ""} ${next && next.id === l.id ? "next-up" : ""}" href="#/logika/${l.id}" aria-label="Level ${l.id}: ${l.title}${ok ? ", selesai" : ""}">${l.id}${ok ? `<span class="done-star">${P.fun("progres")}</span>` : ""}</a>`;
        }).join("")}</div></section>`).join("")}`;
  }

  function storyPage() {
    const s = P.store.get();
    const read = (id) => s.stories.includes(id) ? doneStar("Sudah dibaca") : "";
    view.innerHTML = `
      ${zoneHead("dongeng", "Dongeng")}
      <section><div class="sec-head"><h2 class="with-icon">${P.fun("dongeng")}Buku bergambar</h2></div>
        <div class="shelf">${P.books.map((b) => `<a class="cover ${b.color}" href="#/dongeng/${b.id}">
            <span class="cover-art">${b.cover ? `<img src="${b.cover}" alt="">` : `<img class="stand-in" src="${P.mascots[b.mascot].img}" alt="">`}</span>
            <strong>${b.title}</strong>${read("buku-" + b.id)}</a>`).join("")}</div></section>
      <section><div class="sec-head"><h2 class="with-icon">${P.fun("suara")}Cerita bersuara</h2></div>
        <div class="game-grid">${P.stories.map((st) => `<a class="art-card art-${st.art}" href="#/dongeng/${st.id}">
          <img src="${P.mascots[st.mascot].img}" alt=""><span class="art-label"><span><strong>${st.title}</strong></span><span class="go">${P.icon("play")}</span></span>${read(st.id)}</a>`).join("")}</div></section>`;
  }

  function gamePage() {
    view.innerHTML = `
      ${zoneHead("main", "Main")}
      <div class="game-grid">${P.games.map((g) => artCard("#/main/" + g.id, g.art, g.mascot, g.title, g.ages + " · " + g.desc, g.id)).join("")}</div>`;
  }

  function progressPage() {
    const s = P.store.get();
    const open = P.codingLevels.length + P.logicEasy.length + P.logicMore.length;
    const plays = Object.values(s.plays).reduce((a, b) => a + b, 0);
    const stat = (color, num, label) => `<div class="stat ${color}"><strong>${num}</strong><span>${label}</span></div>`;
    const favs = P.worksheets.filter((w) => s.favorites.includes(w.id));
    view.innerHTML = `
      <div class="page-head"><div><h1>Progres ${s.child ? esc(s.child) : "Si Kecil"}</h1><p>Tersimpan di perangkat ini.</p></div></div>
      <div class="stats">
        ${stat("yellow", s.stars, "Bintang")}
        ${stat("pink", s.drawn.filter((d) => d.includes("#")).length, "Lembar dikerjakan")}
        ${stat("purple", `${s.levels.length + s.logic.length}/${open}`, "Tantangan logika")}
        ${stat("green", s.stories.length, "Dongeng dibaca")}
        ${stat("blue", plays, "Game selesai")}
      </div>
      <section>
        <div class="sec-head"><h2>Lembar favorit</h2></div>
        ${favs.length ? `<div class="ws-grid">${favs.map(sheetCard).join("")}</div>` : '<p class="note glass">Belum ada favorit. Tekan tombol hati pada lembar di PipPop Coret.</p>'}
      </section>`;
  }

  function profilePage() {
    const s = P.store.get();
    view.innerHTML = `
      <div class="page-head"><div><h1>Profil anak</h1><p>Dipakai untuk sapaan dan saran materi. Tidak dikirim ke mana pun.</p></div></div>
      <form class="form glass" id="profile">
        <label>Nama Bunda<input name="parent" maxlength="24" autocomplete="off" value="${esc(s.parent)}"></label>
        <label>Nama anak<input name="child" maxlength="24" autocomplete="off" value="${esc(s.child)}"></label>
        <fieldset><legend>Usia anak</legend><div class="chips">
          ${P.ages.map((a) => `<label class="radio"><input type="radio" name="age" value="${a.id}" ${s.age === a.id ? "checked" : ""}><span class="chip">${a.label}</span></label>`).join("")}
        </div></fieldset>
        <div class="row"><button class="btn primary" type="submit">Simpan</button><span class="status" role="status"></span></div>
        <hr>
        <a class="parent-link" href="promo.html">Lihat halaman promo</a>
        <button type="button" class="link-danger" id="reset">Hapus semua data di perangkat ini</button>
      </form>
      <section class="form glass sound-test" aria-labelledby="st-title">
        <h2 id="st-title">Tes suara</h2>
        <p>Tekan satu per satu. Besarkan volume perangkat dan matikan mode senyap.</p>
        ${[["music", "Tes musik"], ["fx", "Tes bunyi"], ["voice", "Tes narasi"]].map(([k, label]) => `<div class="test-row"><button type="button" class="btn soft" data-test="${k}">${P.icon(k === "music" ? "music" : "sound")}${label}</button><span class="status" role="status" id="t-${k}"></span></div>`).join("")}
      </section>`;
    $(".sound-test").addEventListener("click", (e) => {
      const b = e.target.closest("[data-test]");
      if (!b) return;
      const kind = b.dataset.test, out = $("#t-" + kind);
      const say = (t, k = "") => { out.textContent = t; out.dataset.kind = k; };
      P.store.set({ sound: true }); updateTop();
      if (kind === "fx") {
        P.sound.fx("good");
        ctx.later(() => P.sound.contextState() === "running" ? say("Bunyi sudah dikirim. Terdengar tiga nada naik?", "good") : say("Browser ini menahan bunyi.", "bad"), 400);
      } else if (kind === "music") {
        P.store.set({ music: true }); updateTop(); P.music.sync(); say("Memutar...");
        const from = P.music.state().time;
        ctx.later(() => { const m = P.music.state(); m.playing && m.time !== from ? say("Musik sedang diputar. Kalau tidak terdengar, tab atau perangkat sedang dibisukan.", "good") : say("Musik tidak bisa diputar di browser ini.", "bad"); }, 1800);
      } else {
        say("Mencoba bicara...");
        P.sound.speak("Halo, ini suara PipPop.", { force: true, quiet: true, onend: () => say("Narasi berjalan di browser ini.", "good"), onfail: () => say("Narasi tidak bisa berbunyi di browser ini. Buka PipPop di Chrome atau Safari.", "bad") });
      }
    });
    $("#profile").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      P.store.set({ parent: f.get("parent").trim(), child: f.get("child").trim(), age: f.get("age") || "" });
      filter.age = P.store.get().age;
      $(".status", e.target).textContent = "Tersimpan.";
      $(".status", e.target).dataset.kind = "good";
    });
    $("#reset").addEventListener("click", () => {
      if (!confirm("Hapus profil, bintang, dan favorit di perangkat ini?")) return;
      P.store.reset(); filter.age = ""; P.music.sync(); theme(); updateTop(); profilePage();
    });
  }

  /* ---------- Dialog worksheet ---------- */
  function openSheet(id) {
    const ws = P.worksheets.find((w) => w.id === id);
    let page = 0, busy = false;
    dialog.innerHTML = `
      <div class="dlg">
        <div class="dlg-view">
          <div class="dlg-paper"></div>
          <div class="pages" role="group" aria-label="Pilih lembar">${Array.from({ length: P.SHEETS }, (_, i) => `<button type="button" data-p="${i}" aria-label="Lembar ${i + 1}">${P.sheetSVG(ws, i)}<span>${i + 1}</span></button>`).join("")}</div>
        </div>
        <div class="dlg-side">
          <button type="button" class="round-btn dlg-close" aria-label="Tutup">${P.icon("close")}</button>
          <span class="tags"><span class="tag ${cat(ws.cat).color}">${cat(ws.cat).label}</span><span class="tag">${ageLabel(ws.age)}</span><span class="tag">${P.SHEETS} lembar</span></span>
          <h2 id="dlg-title">${ws.title}</h2>
          <p>${P.instruction(ws)}</p>
          <a class="btn primary" id="do-draw">${P.icon("sheet")}<span></span></a>
          <button type="button" class="btn soft" id="do-pdf">${P.icon("download")}Unduh PDF ${P.SHEETS} lembar</button>
          <button type="button" class="btn soft" id="do-print">${P.icon("print")}Cetak ${P.SHEETS} lembar</button>
          <small class="dlg-status" role="status">Ukuran kertas A4.</small>
        </div>
      </div>`;
    const show = (p) => {
      page = p;
      $(".dlg-paper", dialog).innerHTML = P.sheetSVG(ws, p);
      dialog.querySelectorAll("[data-p]").forEach((b) => b.setAttribute("aria-pressed", Number(b.dataset.p) === p));
      $("#do-draw", dialog).href = `#/coret/${ws.id}/${p + 1}`;
      $("#do-draw span", dialog).textContent = `Kerjakan lembar ${p + 1}`;
    };
    show(0);
    dialog.showModal();
    $(".pages", dialog).addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) show(Number(b.dataset.p)); });
    $(".dlg-close", dialog).addEventListener("click", () => dialog.close());
    $("#do-pdf", dialog).addEventListener("click", async () => {
      if (busy) return;
      const st = $(".dlg-status", dialog), btn = $("#do-pdf", dialog);
      busy = true; btn.disabled = true;
      try {
        await P.downloadPDF(ws, (n) => (st.textContent = `Menyiapkan lembar ${n} dari ${P.SHEETS}...`));
        P.store.markPrinted(ws.id); st.textContent = "PDF diunduh.";
      } catch (e) { st.textContent = "PDF gagal dibuat. Pakai tombol Cetak."; }
      busy = false; btn.disabled = false;
    });
    $("#do-print", dialog).addEventListener("click", () => {
      $("#print-area").innerHTML = Array.from({ length: P.SHEETS }, (_, i) => P.sheetSVG(ws, i)).join("");
      P.store.markPrinted(ws.id);
      window.print();
    });
  }
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { if (/^(#\/(coret|beranda|progres)?)?$/.test(location.hash)) route(true); });

  /* ---------- Interaksi umum ---------- */
  view.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    const d = t.dataset;
    if (d.open) openSheet(d.open);
    else if (d.fav) {
      const on = P.store.toggleFavorite(d.fav);
      t.classList.toggle("on", on); t.setAttribute("aria-pressed", on);
      if (location.hash === "#/progres") progressPage();
      else if (filter.fav) listSheets();
    }
    else if (d.goAge) { filter.age = d.goAge; filter.cat = ""; filter.fav = false; location.hash = "#/coret"; }
    else if ("age" in d) { filter.age = d.age; worksheetPage(); $(`[data-age="${d.age}"]`).focus(); }
    else if (d.cat) { filter.cat = filter.cat === d.cat ? "" : d.cat; worksheetPage(); $(`[data-cat="${d.cat}"]`).focus(); }
    else if ("onlyfav" in d) { filter.fav = !filter.fav; worksheetPage(); $("[data-onlyfav]").focus(); }
    else if ("resetFilter" in d) { Object.assign(filter, { age: "", cat: "", q: "", fav: false }); search.value = ""; worksheetPage(); }
  });

  search.addEventListener("input", () => {
    filter.q = search.value;
    if (location.hash !== "#/coret") { filter.age = ""; filter.cat = ""; filter.fav = false; location.hash = "#/coret"; }
    else listSheets();
  });
  $("#search-form").addEventListener("submit", (e) => { e.preventDefault(); search.blur(); });

  /* ---------- Router ---------- */
  const PAGES = {
    beranda: [home, "Beranda"], coret: [worksheetPage, "PipPop Coret"], logika: [logicPage, "PipPop Logika"],
    dongeng: [storyPage, "PipPop Dongeng"], main: [gamePage, "PipPop Main"], progres: [progressPage, "Progres"], profil: [profilePage, "Profil anak"]
  };
  function detail(page, sub, extra) {
    if (page === "coret") { const w = P.worksheets.find((x) => x.id === sub); if (w) { P.renderDraw(view, w, ctx, Math.min(P.SHEETS, Math.max(1, parseInt(extra, 10) || 1)) - 1); return w.title; } }
    if (page === "logika") {
      if (sub === "panah") { arrowPage(); return "Jalan Panah"; }
      const l = P.codingLevels.find((x) => String(x.id) === sub && !x.soon);
      if (l) { P.renderLevel(view, l, ctx); return l.title; }
      if (Object.hasOwn(P.logic, sub)) { P.logic[sub](view, ctx); return P.logicEasy.concat(P.logicMore).find((a) => a[0] === sub)[1]; }
    }
    if (page === "dongeng") { const bk = P.books.find((x) => x.id === sub); if (bk) { P.renderBook(view, bk, ctx); return bk.title; } }
    if (page === "dongeng") { const st = P.stories.find((x) => x.id === sub && !x.soon); if (st) { P.renderStory(view, st, ctx); return st.title; } }
    if (page === "main" && Object.hasOwn(P.playGame, sub)) { P.playGame[sub](view, ctx); return P.games.find((g) => g.id === sub).title; }
    return "";
  }
  function route(keepScroll) {
    timers.forEach(clearTimeout); timers = [];
    P.sound.hush();
    if (dialog.open) dialog.close();
    let [page = "beranda", sub, extra] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    if (!Object.hasOwn(PAGES, page)) { page = "beranda"; sub = undefined; }
    if (page !== "coret") { filter.q = ""; search.value = ""; }
    view.innerHTML = "";
    document.body.dataset.page = page;
    P.music.zone(page === "dongeng" ? "dongeng" : "umum");
    let title = sub ? detail(page, sub, extra) : "";
    /* layar bermain tampil penuh tanpa menu, supaya anak tidak salah pencet */
    document.body.dataset.playing = title && !(page === "logika" && sub === "panah") ? "1" : "";
    if (!title) { PAGES[page][0](); title = PAGES[page][1]; }
    document.querySelectorAll("[data-nav]").forEach((a) => {
      if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = `${title} · PipPop`;
    if (keepScroll !== true) window.scrollTo(0, 0);
    theme(); updateTop();
  }

  filter.age = P.store.get().age;
  window.addEventListener("hashchange", () => route());
  route();
})();
