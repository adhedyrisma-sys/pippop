/* Game edukasi */
(function () {
  const P = window.PIPPOP;
  const shuffle = (a) => {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const ROUNDS = 5;
  const COLORS = [
    { name: "Merah", hex: "#f4605f" }, { name: "Kuning", hex: "#ffd24a" }, { name: "Biru", hex: "#58a8f5" },
    { name: "Hijau", hex: "#7cc95a" }, { name: "Ungu", hex: "#9d7ae8" }, { name: "Oranye", hex: "#ff9a45" }
  ];

  const speak = (text, force) => P.sound.speak(text, { force });

  /* teman untuk isi permainan: acak, tanpa si pemandu supaya tidak kembar */
  const friends = (guide) => shuffle(Object.keys(P.mascots).filter((id) => id !== guide));

  function frame(view, title, mascot) {
    view.innerHTML = `
      <div class="play-head">
        <a class="round-btn" href="#/main" aria-label="Kembali ke PipPop Main">${P.icon("back")}</a>
        <div><h1>${title}</h1><div class="progress"></div></div>
      </div>
      <div class="game-stage glass">
        <div class="game-guide">
          <img src="${P.mascots[mascot].img}" alt="${P.mascots[mascot].alt}">
          <p class="prompt"></p>
          <button type="button" class="btn soft listen">${P.icon("sound")}Dengarkan</button>
          <p class="status" role="status"></p>
        </div>
        <div class="game-area"></div>
      </div>`;
    const el = (s) => view.querySelector(s);
    let line = "";
    el(".listen").addEventListener("click", () => (cfgSound ? cfgSound() : speak(line, true)));
    let cfgSound = null;
    return {
      area: el(".game-area"),
      progress: (t) => (el(".progress").innerHTML = t),
      prompt(html) { el(".prompt").innerHTML = html; line = el(".prompt").textContent; speak(line); },
      replay(fn) { cfgSound = fn; },
      status(t, kind = "") { el(".status").textContent = t; el(".status").dataset.kind = kind; if (kind) P.sound.fx(kind === "good" ? "good" : "soft"); }
    };
  }

  function finish(ui, id, ctx, again) {
    P.store.finishGame(id); ctx.refresh();
    ui.progress("Selesai");
    ui.prompt("Hebat sekali!");
    ui.status("Kamu dapat 1 bintang.", "good");
    ui.area.innerHTML = `<div class="done">${P.icon("star", "big-star")}<h2>Permainan selesai</h2>
      <div class="row center"><button type="button" class="btn primary again">Main lagi</button><a class="btn soft" href="#/main">Game lain</a></div></div>`;
    ui.area.querySelector(".again").addEventListener("click", again);
  }

  /* Kuis tiga pilihan, dipakai Tebak Warna dan Hitung Yuk */
  function quiz(view, ctx, cfg) {
    const ui = frame(view, cfg.title, cfg.mascot);
    let round = 0;
    function next() {
      if (round >= ROUNDS) return finish(ui, cfg.id, ctx, () => quiz(view, ctx, cfg));
      const q = cfg.make();
      let locked = false;
      ui.progress(P.dots(round, ROUNDS));
      ui.prompt(q.prompt); ui.status("");
      ui.area.innerHTML = q.html;
      if (q.sound) {
        const play = () => P.sound.fx(q.sound);
        ui.replay(play); ctx.later(play, 2900);
        ui.area.querySelector(".play-sound").addEventListener("click", play);
      }
      ui.area.querySelectorAll("[data-ok]").forEach((b) => b.addEventListener("click", () => {
        if (locked) return;
        if (b.dataset.ok === "1") {
          locked = true; b.classList.add("right"); ui.status("Benar! Pintar.", "good"); speak("Benar! Pintar."); round++;
          ctx.later(next, 2100);
        } else { b.classList.add("wrong"); b.disabled = true; ui.status("Coba yang lain, yuk.", "bad"); speak("Coba yang lain, yuk."); }
      }));
    }
    next();
  }

  function colorGame(view, ctx) {
    let last = "";
    quiz(view, ctx, {
      id: "warna", title: "Tebak Warna", mascot: "pino",
      make() {
        const target = shuffle(COLORS.filter((c) => c.name !== last))[0];
        last = target.name;
        const opts = shuffle([target, ...shuffle(COLORS.filter((c) => c !== target)).slice(0, 2)]);
        return {
          prompt: `Pilih balon warna <strong>${target.name}</strong>`,
          html: `<div class="choices">${opts.map((c) => `<button type="button" class="choice" data-ok="${c === target ? 1 : 0}" aria-label="Balon ${c.name}">
            <svg viewBox="0 0 100 140" aria-hidden="true"><path d="M50 104q-10 14 2 32" fill="none" stroke="#8d8497" stroke-width="2"/><ellipse cx="50" cy="54" rx="40" ry="48" fill="${c.hex}"/><path d="m44 108 6-8 6 8Z" fill="${c.hex}"/><ellipse cx="35" cy="36" rx="9" ry="15" transform="rotate(30 35 36)" fill="#fff" opacity=".55"/></svg></button>`).join("")}</div>`
        };
      }
    });
  }

  function countGame(view, ctx) {
    const age = P.store.get().age;
    const max = age === "4-5" || age === "5-6" ? 9 : 5;
    let last = 0;
    quiz(view, ctx, {
      id: "hitung", title: "Hitung Yuk", mascot: "leo",
      make() {
        let n; do n = 1 + Math.floor(Math.random() * max); while (n === last);
        last = n;
        const others = shuffle([...Array(max)].map((_, i) => i + 1).filter((v) => v !== n)).slice(0, 2);
        const apple = `<svg viewBox="-56 -56 112 112" aria-hidden="true">${P.shape("apple", 0, 0, 50, 'fill="#f4605f"')}</svg>`;
        return {
          prompt: "Ada berapa <strong>apel</strong>?",
          html: `<div class="fruits" aria-label="${n} apel">${apple.repeat(n)}</div>
            <div class="choices">${shuffle([n, ...others]).map((v) => `<button type="button" class="choice num" data-ok="${v === n ? 1 : 0}">${v}</button>`).join("")}</div>`
        };
      }
    });
  }

  function memoryGame(view, ctx) {
    const ui = frame(view, "Cari Pasangan", "lulu");
    const young = ["1-2", "2-3"].includes(P.store.get().age);
    const ids = friends("lulu").slice(0, young ? 3 : 4);
    const deck = shuffle(ids.concat(ids));
    let open = [], found = 0, moves = 0;
    ui.prompt("Temukan <strong>teman kembar</strong>");
    ui.progress(P.dots(0, ids.length));
    ui.area.innerHTML = `<div class="memory n${deck.length}">${deck.map((id, i) => `<button type="button" class="card-flip" data-i="${i}" aria-label="Kartu ${i + 1}, tertutup"><span class="back"></span><span class="front"><img src="${P.mascots[id].img}" alt=""></span></button>`).join("")}</div>`;
    const cards = [...ui.area.querySelectorAll(".card-flip")];
    cards.forEach((c, i) => c.addEventListener("click", () => {
      if (open.length === 2 || c.classList.contains("up")) return;
      c.classList.add("up"); c.setAttribute("aria-label", `Kartu ${i + 1}, ${P.mascots[deck[i]].name}`);
      open.push(i);
      if (open.length < 2) return;
      moves++;
      const [a, b] = open;
      if (deck[a] === deck[b]) {
        found++; open = [];
        cards[a].classList.add("right"); cards[b].classList.add("right");
        ui.status("Ketemu pasangannya!", "good"); speak("Ketemu pasangannya!");
        ui.progress(P.dots(found, ids.length));
        if (found === ids.length) ctx.later(() => finish(ui, "pasangan", ctx, () => memoryGame(view, ctx)), 1900);
      } else {
        ui.status("Beda teman. Ingat tempatnya, ya.");
        ctx.later(() => {
          [a, b].forEach((k) => { cards[k].classList.remove("up"); cards[k].setAttribute("aria-label", `Kartu ${k + 1}, tertutup`); });
          open = [];
        }, 900);
      }
    }));
  }

  function sortGame(view, ctx) {
    const bins = COLORS.slice(0, 3);
    const shapes = ["circle", "star", "heart", "square", "triangle"];
    let last = "";
    quiz(view, ctx, {
      id: "sortir", title: "Sortir Warna", mascot: "nino",
      make() {
        const target = shuffle(bins.filter((c) => c.name !== last))[0];
        last = target.name;
        const sh = shuffle(shapes)[0];
        return {
          prompt: "Masukkan ke keranjang yang <strong>warnanya sama</strong>",
          html: `<svg class="sort-item" viewBox="-56 -56 112 112" role="img" aria-label="Benda warna ${target.name}">${P.shape(sh, 0, 0, 48, `fill="${target.hex}"`)}</svg>
            <div class="choices">${bins.map((c) => `<button type="button" class="choice basket" data-ok="${c === target ? 1 : 0}" aria-label="Keranjang ${c.name}">
              <svg viewBox="0 0 120 90" aria-hidden="true"><path d="M30 30C34 2 86 2 90 30" fill="none" stroke="${c.hex}" stroke-width="7"/><path d="M8 32h104L98 86H22Z" fill="${c.hex}"/><rect x="3" y="26" width="114" height="14" rx="7" fill="${c.hex}"/><path d="M38 48v28M60 48v28M82 48v28" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/></svg></button>`).join("")}</div>`
        };
      }
    });
  }

  function soundGame(view, ctx) {
    const ids = ["pip", "pop", "koko", "bobo"];
    let last = "";
    quiz(view, ctx, {
      id: "suara", title: "Tebak Suara", mascot: "gajo",
      make() {
        const target = shuffle(ids.filter((i) => i !== last))[0];
        last = target;
        const opts = shuffle([target, ...shuffle(ids.filter((i) => i !== target)).slice(0, 2)]);
        return {
          sound: target,
          prompt: "Dengarkan. <strong>Siapa</strong> yang bersuara?",
          html: `<button type="button" class="btn soft play-sound">${P.icon("sound")}Putar suara</button>
            ${P.store.get().sound === false ? `<p class="caption">Suara sedang mati. Bunyinya: ${P.animals[target]}</p>` : ""}
            <div class="choices">${opts.map((i) => `<button type="button" class="choice animal" data-ok="${i === target ? 1 : 0}" aria-label="${P.mascots[i].name}"><img src="${P.mascots[i].img}" alt=""></button>`).join("")}</div>`
        };
      }
    });
  }

  function puzzleGame(view, ctx) {
    const ui = frame(view, "Puzzle Teman", "ruru");
    const young = ["1-2", "2-3"].includes(P.store.get().age);
    const cols = young ? 2 : 3, rows = 2, n = cols * rows;
    const id = friends("ruru")[0];
    let order;
    do order = shuffle([...Array(n).keys()]); while (order.every((v, i) => v === i));
    let pick = null, over = false;
    ui.prompt("Ketuk dua kotak untuk <strong>menukarnya</strong>");
    ui.progress(`Susun gambar ${P.mascots[id].name}`);
    const piece = (v) => {
      const x = v % cols, y = Math.floor(v / cols);
      return `<svg viewBox="${(x * 300) / cols} ${(y * 300) / rows} ${300 / cols} ${300 / rows}" preserveAspectRatio="none" aria-hidden="true"><rect width="300" height="300" fill="#fdf0f4"/><image href="${P.mascots[id].img}" x="15" y="10" width="270" height="280"/></svg>`;
    };
    const draw = () => {
      ui.area.innerHTML = `<div class="puzzle-wrap"><div class="puzzle" style="--cols:${cols}">${order.map((v, i) => `<button type="button" class="tile ${pick === i ? "on" : ""} ${v === i ? "ok" : ""}" data-i="${i}" aria-label="Kotak ${i + 1}${v === i ? ", sudah pas" : ""}">${piece(v)}</button>`).join("")}</div>
        <figure><img src="${P.mascots[id].img}" alt="Contoh gambar utuh"><figcaption>Contoh</figcaption></figure></div>`;
      ui.area.querySelectorAll(".tile").forEach((t) => t.addEventListener("click", () => tap(Number(t.dataset.i))));
    };
    function tap(i) {
      if (over) return;
      if (pick === null) { pick = i; P.sound.fx("tap"); }
      else {
        [order[pick], order[i]] = [order[i], order[pick]]; pick = null; P.sound.fx("tap");
        if (order.every((v, k) => v === k)) {
          over = true; draw(); ui.status("Gambarnya utuh!", "good"); speak("Gambarnya utuh!");
          return ctx.later(() => finish(ui, "puzzle", ctx, () => puzzleGame(view, ctx)), 2000);
        }
      }
      draw();
    }
    draw();
  }

  P.playGame = { warna: colorGame, hitung: countGame, pasangan: memoryGame, sortir: sortGame, suara: soundGame, puzzle: puzzleGame };
})();
