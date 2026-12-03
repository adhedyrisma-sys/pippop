/* PipPop Dongeng: cerita bersuara, ketuk tokoh, dan mode malam. */
(function () {
  const P = window.PIPPOP;

  P.renderStory = function (root, story, ctx) {
    const view = document.createElement("div");
    view.className = "story";
    root.append(view);
    let page = 0, reading = false;
    function draw() {
      const night = P.store.get().night, pg = story.pages[page], end = page === story.pages.length - 1;
      view.innerHTML = `
        <div class="play-head">
          <a class="round-btn" href="#/dongeng" aria-label="Kembali ke daftar cerita">${P.icon("back")}</a>
          <div><h1>${story.title}</h1>${P.dots(page, story.pages.length)}</div>
          <button type="button" class="round-btn night-btn ${night ? "on" : ""}" aria-pressed="${night}" aria-label="Mode malam">${P.icon("moon")}</button>
        </div>
        <div class="book">
          <div class="scene scene-${pg.scene} ${P.illustrations.scenes.includes(pg.scene) ? "has-art" : ""}">
            ${P.illustrations.scenes.includes(pg.scene) ? `<img class="scene-bg" src="assets/scenes/${pg.scene}.jpg" alt="">` : ""}
            <span class="sky-orb" aria-hidden="true"></span><span class="hill h1" aria-hidden="true"></span><span class="hill h2" aria-hidden="true"></span>
            ${pg.cast.map((id) => `<button type="button" class="actor" data-actor="${id}" aria-label="Ketuk ${P.mascots[id].name}"><span class="bubble" hidden></span><img src="${P.mascots[id].img}" alt=""></button>`).join("")}
          </div>
          <div class="story-bar glass">
            <button type="button" class="round-btn" data-go="-1" aria-label="Halaman sebelumnya" ${page ? "" : "disabled"}>${P.icon("back")}</button>
            <p class="story-text">${pg.text}</p>
            <button type="button" class="btn soft read" aria-label="Bacakan halaman ini">${P.icon("sound")}<span>Bacakan</span></button>
            <button type="button" class="btn primary" data-go="1">${end ? "Selesai" : "Lanjut"}${P.icon(end ? "check" : "right")}</button>
          </div>
        </div>`;
    }
    const read = () => {
      const night = P.store.get().night;
      P.sound.speak(story.pages[page].text, night ? { rate: 0.72, pitch: 1, volume: 0.7, force: true } : { force: true });
    };
    const onClick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.actor) {
        const id = b.dataset.actor, bubble = b.querySelector(".bubble");
        bubble.textContent = P.animals[id]; bubble.hidden = false;
        b.classList.remove("react"); void b.offsetWidth; b.classList.add("react");
        P.sound.hush(); P.sound.fx(id);
        ctx.later(() => (bubble.hidden = true), 1400);
      } else if (b.classList.contains("night-btn")) {
        P.store.set({ night: !P.store.get().night }); ctx.theme(); P.music.sync(); draw();
        view.querySelector(".night-btn").focus();
      } else if (b.classList.contains("read")) { reading = true; read(); }
      else if (b.dataset.go) {
        const n = page + Number(b.dataset.go);
        if (n >= story.pages.length) {
          if (P.store.finishStory(story.id)) ctx.refresh();
          location.hash = "#/dongeng";
          return;
        }
        page = Math.max(0, n); P.sound.hush(); draw(); if (reading) read();
      }
    };
    view.addEventListener("click", onClick);
    draw();
  };

  /* Buku cerita bergambar: sampul, lalu dua halaman setiap tampilan */
  const picture = (src, label, brief, book) => src
    ? `<img class="art" src="${src}" alt="${brief}">`
    : `<div class="art-ph ${book.color}"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="12" width="52" height="40" rx="9" fill="#fff"/><circle cx="22" cy="26" r="6" fill="#F4B20A"/><path d="M10 48 27 33l9 8 8-9 11 14q-2 4-8 4H18q-6 0-8-2Z" fill="#9DB83A"/></svg><strong>${label}</strong><span>${brief}</span></div>`;

  P.renderBook = function (root, book, ctx) {
    const view = document.createElement("div");
    view.className = "story";
    root.append(view);
    const total = book.pages.length, spreads = Math.ceil(total / 2);
    let spread = -1, auto = false, startX = null, session = 0;

    const leaf = (i) => {
      const pg = book.pages[i];
      if (!pg) return '<div class="leaf blank-leaf"></div>';
      return `<div class="leaf page-leaf" data-leaf="${i}">
        <div class="leaf-art">${picture(pg.art, `Gambar halaman ${i + 1} (menyusul)`, pg.brief, book)}</div>
        <p class="words">${pg.text}</p><span class="folio">${i + 1}</span></div>`;
    };
    const cover = () => `<div class="leaf leaf-art">${picture(book.cover, "Sampul (gambar menyusul)", book.coverBrief, book)}</div>
      <div class="leaf leaf-text"><img class="leaf-mascot" src="${P.mascots[book.mascot].img}" alt=""><h2>${book.title}</h2><p class="small">${total} halaman · geser atau tekan Lanjut</p></div>`;

    function draw(dir = 0, focus = "") {
      const night = P.store.get().night, isCover = spread < 0, end = spread === spreads - 1;
      const first = spread * 2;
      view.innerHTML = `
        <div class="play-head">
          <a class="round-btn" href="#/dongeng" aria-label="Kembali ke rak buku">${P.icon("back")}</a>
          <div><h1>${book.title}</h1><p class="sr-only">${isCover ? "Sampul" : `Halaman ${first + 1}–${Math.min(total, first + 2)} dari ${total}`}</p></div>
          <button type="button" class="round-btn night-btn ${night ? "on" : ""}" aria-pressed="${night}" aria-label="Mode malam">${P.icon("moon")}</button>
        </div>
        <div class="book">
          <div class="spread ${isCover ? "is-cover" : "is-open"} ${dir > 0 ? "turn-next" : dir < 0 ? "turn-prev" : ""}">${isCover ? cover() : leaf(first) + leaf(first + 1)}</div>
          <div class="story-bar glass">
            <button type="button" class="round-btn" data-turn="-1" aria-label="Halaman sebelumnya" ${isCover ? "disabled" : ""}>${P.icon("back")}</button>
            <div class="story-text dots" aria-hidden="true">${Array.from({ length: spreads }, (_, i) => `<i class="${i === spread ? "on" : ""}"></i>`).join("")}</div>
            <button type="button" class="btn soft read" aria-label="Bacakan">${P.icon("sound")}<span>Bacakan</span></button>
            <button type="button" class="btn primary" data-turn="1">${isCover ? "Mulai baca" : end ? "Tamat" : "Lanjut"}${P.icon(end ? "check" : "right")}</button>
          </div>
        </div>`;
      if (focus) { const el = view.querySelector(focus); if (el && !el.disabled) el.focus({ preventScroll: true }); }
    }
    /* membacakan halaman kiri lalu kanan, sambil menandainya */
    function read() {
      const night = P.store.get().night, mine = ++session;
      const voice = night ? { rate: 0.72, pitch: 1, volume: 0.7, force: true } : { force: true };
      if (spread < 0) return P.sound.speak(book.title, voice);
      const ids = [spread * 2, spread * 2 + 1].filter((i) => book.pages[i]);
      const say = (k) => {
        if (mine !== session || !view.isConnected) return;
        view.querySelectorAll("[data-leaf]").forEach((el) => el.classList.toggle("reading", Number(el.dataset.leaf) === ids[k]));
        if (k >= ids.length) return;
        P.sound.speak(book.pages[ids[k]].text, Object.assign({ onend: () => ctx.later(() => say(k + 1), 350), onfail: () => { auto = false; say(ids.length); } }, voice));
      };
      say(0);
    }
    function turn(step, focus) {
      const n = spread + step;
      if (n >= spreads) {
        if (P.store.finishStory("buku-" + book.id)) ctx.refresh();
        location.hash = "#/dongeng";
        return;
      }
      if (n < -1) return;
      session++; spread = n; P.sound.hush(); P.sound.fx("tap"); draw(step, focus); if (auto) read();
    }
    view.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.turn) turn(Number(b.dataset.turn), `[data-turn="${b.dataset.turn}"]`);
      else if (b.classList.contains("read")) { auto = true; read(); }
      else if (b.classList.contains("night-btn")) { session++; P.sound.hush(); P.store.set({ night: !P.store.get().night }); ctx.theme(); P.music.sync(); draw(0, ".night-btn"); }
    });
    view.addEventListener("pointerdown", (e) => { startX = e.target.closest(".spread") ? e.clientX : null; });
    view.addEventListener("pointercancel", () => (startX = null));
    view.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX; startX = null;
      /* geser tidak menamatkan buku; pakai tombol Tamat */
      if (dx < -60 && spread < spreads - 1) turn(1);
      if (dx > 60) turn(-1);
    });
    draw();
  };
})();
