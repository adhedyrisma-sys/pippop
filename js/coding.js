/* Coding dasar: susun panah, lalu jalankan. */
(function () {
  const P = window.PIPPOP;
  const DIRS = {
    up:    { dx: 0, dy: -1, label: "Atas" },
    down:  { dx: 0, dy: 1,  label: "Bawah" },
    left:  { dx: -1, dy: 0, label: "Kiri" },
    right: { dx: 1, dy: 0,  label: "Kanan" }
  };
  const MAX = 14;
  /* penunjuk ronde berupa titik, bukan angka */
  P.dots = (done, total) => `<span class="steps" role="img" aria-label="${done} dari ${total} selesai">${Array.from({ length: total }, (_, i) => `<i class="${i < done ? "on" : i === done ? "now" : ""}"></i>`).join("")}</span>`;

  P.renderLevel = function (view, level, ctx) {
    const rows = level.map.length, cols = level.map[0].length;
    const find = (ch) => {
      for (let y = 0; y < rows; y++) { const x = level.map[y].indexOf(ch); if (x >= 0) return { x, y }; }
    };
    const start = find("S"), goal = find("G");
    const stars = level.map.join("").split("*").length - 1;
    let queue = [], pos = { ...start }, running = false, solved = false, got = new Set();

    let cells = "";
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const c = level.map[y][x];
      let inner = "";
      if (c === "#") inner = '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#8fce7a"><circle cx="34" cy="60" r="24"/><circle cx="66" cy="60" r="24"/><circle cx="50" cy="40" r="26"/></g><g fill="#b6e3a4"><circle cx="43" cy="36" r="8"/><circle cx="68" cy="56" r="6"/></g></svg>';
      if (c === "G") inner = `<svg viewBox="-62 -62 124 124" aria-hidden="true">${P.shape("apple", 0, 2, 44, 'fill="#f4605f"')}<ellipse cx="18" cy="-40" rx="13" ry="7" transform="rotate(-25 18 -40)" fill="#7cc95a"/></svg>`;
      if (c === "*") inner = `<svg class="coin" viewBox="-62 -62 124 124" aria-hidden="true">${P.shape("star", 0, 0, 40, 'fill="#ffc928"')}</svg>`;
      cells += `<div class="cell" data-xy="${x},${y}">${inner}</div>`;
    }

    const next = P.codingLevels.find((l) => l.id === level.id + 1);
    view.innerHTML = `
      <div class="play-head">
        <a class="round-btn" href="#/logika/panah" aria-label="Kembali ke Jalan Panah">${P.icon("back")}</a>
        <div><h1>Level ${level.id}</h1><p class="sr-only">${level.title}. ${level.hint}</p></div>
        <button type="button" class="round-btn listen" aria-label="Dengarkan petunjuk">${P.icon("sound")}</button>
      </div>
      <div class="coding">
        <div class="board-wrap glass">
          <div class="board" style="--cols:${cols};--rows:${rows}" role="img" aria-label="Papan ${cols} kolom ${rows} baris">
            ${cells}
            <img class="runner" src="${P.mascots.pop.img}" alt="">
          </div>
        </div>
        <div class="controls glass">
          <h2 class="sr-only">Langkahku</h2>
          <ol class="queue" aria-label="Urutan perintah"></ol>
          <p class="status sr-only" role="status">Tekan panah untuk menyusun langkah.</p>
          <div class="pad">
            ${Object.keys(DIRS).map((d) => `<button type="button" class="arrow-btn a-${d}" data-dir="${d}" aria-label="Tambah langkah ${DIRS[d].label}">${P.icon(d)}</button>`).join("")}
          </div>
          <div class="row">
            <button type="button" class="round-btn" data-act="undo" aria-label="Hapus langkah terakhir">${P.icon("undo")}</button>
            <button type="button" class="round-btn" data-act="clear" aria-label="Hapus semua langkah">${P.icon("trash")}</button>
            <button type="button" class="btn grow run" data-act="run" aria-label="Jalankan">${P.icon("play")}<span>Jalan!</span></button>
          </div>
          <a class="btn primary next" href="#/logika/${next ? next.id : "panah"}" hidden>${next ? "Lanjut" : "Semua level"}${P.icon("right")}</a>
        </div>
      </div>`;

    const runner = view.querySelector(".runner");
    const list = view.querySelector(".queue");
    const status = view.querySelector(".status");
    const say = (t, kind = "") => {
      status.textContent = t; status.dataset.kind = kind; status.classList.toggle("sr-only", !kind);
      if (kind) { P.sound.fx(kind === "good" ? "good" : "soft"); P.sound.speak(t); }
    };
    const place = () => {
      runner.style.left = `${(pos.x / cols) * 100}%`;
      runner.style.top = `${(pos.y / rows) * 100}%`;
    };
    const draw = (active = -1) => {
      list.innerHTML = queue.length
        ? queue.map((d, i) => `<li class="q-${d} ${i === active ? "on" : ""}" aria-label="${DIRS[d].label}">${P.icon(d)}</li>`).join("")
        : '<li class="slot"><span class="sr-only">Belum ada langkah</span></li><li class="slot" aria-hidden="true"></li><li class="slot" aria-hidden="true"></li>';
    };
    const lock = (v) => {
      running = v;
      view.querySelectorAll(".controls button").forEach((b) => (b.disabled = v));
    };
    const rewind = () => { pos = { ...start }; got = new Set(); view.querySelectorAll(".coin").forEach((e) => e.classList.remove("taken")); runner.classList.remove("bump", "win"); place(); };

    function run() {
      if (!queue.length) return say("Pencet panah dulu, ya.", "bad");
      rewind(); lock(true); say("Pop sedang berjalan...");
      let i = 0;
      const step = () => {
        if (i >= queue.length) { lock(false); draw(); return say(got.size < stars ? "Ambil semua bintang, lalu ke apel." : "Belum sampai apel. Tambah atau ubah langkahnya.", "bad"); }
        draw(i);
        const d = DIRS[queue[i]], nx = pos.x + d.dx, ny = pos.y + d.dy;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || level.map[ny][nx] === "#") {
          runner.classList.add("bump"); lock(false);
          return say("Ups, mentok. Coba ubah, ya.", "bad");
        }
        pos = { x: nx, y: ny }; place(); i++;
        if (level.map[ny][nx] === "*") { got.add(nx + "," + ny); view.querySelector(`[data-xy="${nx},${ny}"] .coin`).classList.add("taken"); P.sound.fx("tap"); }
        if (pos.x === goal.x && pos.y === goal.y && got.size === stars) {
          solved = true; lock(false); runner.classList.add("win");
          const fresh = P.store.finishLevel(level.id);
          ctx.refresh();
          view.querySelector(".next").hidden = false;
          return say(fresh ? "Hore, berhasil! Kamu dapat satu bintang." : "Hore, berhasil lagi!", "good");
        }
        ctx.later(step, 480);
      };
      ctx.later(step, 250);
    }

    view.querySelector(".controls").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || running) return;
      if (b.dataset.dir) {
        if (queue.length >= MAX) return say("Langkahnya sudah penuh.", "bad");
        if (solved) solved = false;
        P.sound.fx("tap"); queue.push(b.dataset.dir); rewind(); draw(); say(`${queue.length} langkah tersusun.`);
      } else if (b.dataset.act === "undo") { queue.pop(); rewind(); draw(); say(`${queue.length} langkah tersusun.`); }
      else if (b.dataset.act === "clear") { queue = []; rewind(); draw(); say("Mulai dari awal."); }
      else if (b.dataset.act === "run") run();
    });

    view.querySelector(".listen").addEventListener("click", () => P.sound.speak(level.hint, { force: true }));
    place(); draw();
    ctx.later(() => P.sound.speak(level.hint), 300);
  };

  /* Pola: pilih bentuk berikutnya */
  const ITEMS = [["circle", "#f4605f"], ["star", "#ffd24a"], ["square", "#58a8f5"], ["triangle", "#7cc95a"], ["heart", "#9d7ae8"]];
  const pic = (it) => `<svg viewBox="-56 -56 112 112" aria-hidden="true">${P.shape(it[0], 0, 0, 48, `fill="${it[1]}"`)}</svg>`;
  const NAMES = { circle: "lingkaran", star: "bintang", square: "kotak", triangle: "segitiga", heart: "hati" };
  const head = (title, sub) => `<div class="play-head"><a class="round-btn" href="#/logika" aria-label="Kembali ke PipPop Logika">${P.icon("back")}</a>
    <div><h1>${title}</h1><p class="sub">${sub}</p></div><button type="button" class="round-btn listen" aria-label="Dengarkan petunjuk">${P.icon("sound")}</button></div>`;

  function pattern(view, ctx, hard = false) {
    const TOTAL = hard ? 6 : 5, line = "Gambar apa yang datang berikutnya?", id = hard ? "pola2" : "pola", title = hard ? "Pola Seru" : "Pola Mudah";
    let round = 0;
    function next() {
      const done = round >= TOTAL;
      const pool = ITEMS.slice().sort(() => Math.random() - 0.5);
      const unit = !hard ? [pool[0], pool[1]] : [[pool[0], pool[0], pool[1]], [pool[0], pool[1], pool[1]], [pool[0], pool[1], pool[2]]][round % 3];
      const len = hard ? 7 : round < 2 ? 4 : 5;
      const seq = Array.from({ length: len }, (_, i) => unit[i % unit.length]);
      const answer = unit[len % unit.length];
      const opts = [pool[0], pool[1], pool[2]].sort(() => Math.random() - 0.5);
      view.innerHTML = head(title, P.dots(round, TOTAL)) + `<div class="logic-stage glass">` + (done
        ? `<div class="done">${P.icon("star", "big-star")}<h2>Semua pola selesai</h2><div class="row center"><button type="button" class="btn primary again">Main lagi</button><a class="btn soft" href="#/logika">Zona Logika</a></div></div>`
        : `<div class="pattern">${seq.map((it) => `<span>${pic(it)}</span>`).join("")}<span class="blank">?</span></div>
           <div class="choices">${opts.map((it) => `<button type="button" class="choice shape-choice" data-v="${it[0]}" aria-label="${NAMES[it[0]]}">${pic(it)}</button>`).join("")}</div>
           <p class="status" role="status"></p>`) + `</div>`;
      view.querySelector(".listen").addEventListener("click", () => P.sound.speak(done ? "Hebat, semua selesai" : line, { force: true }));
      if (done) {
        P.sound.speak("Hebat, semua selesai");
        P.store.finishLogic(id); ctx.refresh();
        view.querySelector(".again").addEventListener("click", () => { round = 0; next(); });
        return;
      }
      let locked = false;
      view.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
        if (locked) return;
        const st = view.querySelector(".status");
        if (b.dataset.v === answer[0]) {
          locked = true; b.classList.add("right"); view.querySelector(".blank").innerHTML = pic(answer);
          st.textContent = "Benar!"; st.dataset.kind = "good"; P.sound.fx("good"); P.sound.speak("Benar! Pintar."); round++; ctx.later(next, 2100);
        } else { b.classList.add("wrong"); b.disabled = true; st.textContent = "Coba yang lain, yuk."; P.sound.fx("soft"); P.sound.speak(st.textContent); }
      }));
      if (round === 0) ctx.later(() => P.sound.speak(line), 300);
    }
    next();
  }

  /* Sebab-akibat: air dan matahari menumbuhkan tanaman */
  function garden(view, ctx) {
    let stage = 0;
    const need = ["water", "sun", "water", "sun"];
    const lines = ["Benih ini haus. Beri apa, ya?", "Tunas muncul! Tunas butuh cahaya.", "Daunnya tumbuh. Sekarang haus lagi.", "Hampir mekar. Butuh cahaya hangat.", "Bunganya mekar! Kamu hebat."];
    const plant = (n) => `<svg class="plant" viewBox="0 0 200 220" role="img" aria-label="Tanaman tahap ${n + 1}">
      ${n >= 1 ? `<path d="M100 170V${[0, 135, 105, 80, 72][n]}" stroke="#5cae4c" stroke-width="9" stroke-linecap="round"/><path d="M100 150q-34 2-40-26 32-4 40 26ZM100 142q34 2 40-26-32-4-40 26Z" fill="#8fd06f"/>` : '<ellipse cx="100" cy="164" rx="13" ry="9" fill="#a8764c"/>'}
      ${n === 3 ? '<ellipse cx="100" cy="72" rx="17" ry="23" fill="#fd8fb8"/>' : ""}
      ${n === 4 ? [0, 60, 120, 180, 240, 300].map((d) => `<ellipse cx="100" cy="40" rx="18" ry="30" fill="#fd8fb8" transform="rotate(${d} 100 70)"/>`).join("") + '<circle cx="100" cy="70" r="19" fill="#ffd24a"/>' : ""}
      <path d="M52 168h96l-12 46H64Z" fill="#e58a62"/><rect x="45" y="160" width="110" height="17" rx="7" fill="#f0a07a"/></svg>`;
    view.innerHTML = head("Taman Ajaib", "") + `<div class="logic-stage glass">
      <div class="garden"></div><p class="status" role="status"></p>
      <div class="choices">
        <button type="button" class="choice cause water" data-c="water" aria-label="Beri air">${P.icon("drop")}</button>
        <button type="button" class="choice cause sun" data-c="sun" aria-label="Beri matahari">${P.icon("sun")}</button>
      </div></div>`;
    const box = view.querySelector(".garden"), st = view.querySelector(".status");
    const show = (t) => { box.innerHTML = plant(stage); st.textContent = t; };
    show(lines[0]);
    view.querySelector(".listen").addEventListener("click", () => P.sound.speak(lines[stage], { force: true }));
    view.querySelectorAll("[data-c]").forEach((b) => b.addEventListener("click", () => {
      if (stage >= 4) { stage = 0; show(lines[0]); return P.sound.speak(lines[0]); }
      if (b.dataset.c === need[stage]) {
        stage++; show(lines[stage]); P.sound.fx("good"); P.sound.speak(lines[stage]);
        if (stage === 4) { P.store.finishLogic("taman"); ctx.refresh(); st.textContent += " Tekan lagi untuk menanam ulang."; }
      } else {
        const t = b.dataset.c === "water" ? "Airnya sudah cukup. Coba matahari." : "Sudah cukup hangat. Coba air.";
        st.textContent = t; P.sound.fx("soft"); P.sound.speak(t);
      }
    }));
    ctx.later(() => P.sound.speak(lines[0]), 300);
  }

  P.logic = { pola: (v, c) => pattern(v, c), pola2: (v, c) => pattern(v, c, true), taman: garden };
})();
