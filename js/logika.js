/* Permainan logika tambahan. Tanpa harus membaca: petunjuk dibacakan, jawaban berupa gambar. */
(function () {
  const P = window.PIPPOP;
  const INK = "#3b3442";
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sample = (a, n) => shuffle(a).slice(0, n);
  const pic = (n, mode) => P.picSVG(n, mode);
  const svg = (body) => `<svg viewBox="-54 -54 108 108" aria-hidden="true">${body}</svg>`;
  const g = (n, x = 0, y = 0, s = 100) => P.pic(n, x, y, s, "asli");
  const card = (inner, attrs, label, cls = "") => `<button type="button" class="pick-card ${cls}" ${attrs} aria-label="${label}">${inner}</button>`;

  const head = (title, sub) => `<div class="play-head"><a class="round-btn" href="#/logika" aria-label="Kembali ke PipPop Logika">${P.icon("back")}</a>
    <div><h1>${title}</h1><p>${sub}</p></div><button type="button" class="round-btn listen" aria-label="Dengarkan petunjuk">${P.icon("sound")}</button></div>`;

  /* kerangka beberapa ronde; make() memberi { line, html, ordered } */
  function rounds(view, ctx, cfg) {
    let round = 0, last = null, said = "";
    function next() {
      if (round >= cfg.total) {
        view.innerHTML = head(cfg.title, P.dots(cfg.total, cfg.total)) + `<div class="logic-stage glass"><div class="done">${P.icon("star", "big-star")}<h2>Hebat, semua selesai</h2>
          <div class="row center"><button type="button" class="btn primary again">Main lagi</button><a class="btn soft" href="#/logika">Zona Logika</a></div></div></div>`;
        P.store.finishLogic(cfg.id); ctx.refresh();
        view.querySelector(".listen").addEventListener("click", () => P.sound.speak("Hebat, semua selesai", { force: true }));
        view.querySelector(".again").addEventListener("click", () => { round = 0; next(); });
        P.sound.fx("good"); P.sound.speak("Hebat, semua selesai");
        return;
      }
      const q = cfg.make(round, last); last = q.key;
      view.innerHTML = head(cfg.title, P.dots(round, cfg.total)) + `<div class="logic-stage glass"><p class="ask">${q.line}</p>${q.html}<p class="status" role="status"></p></div>`;
      const st = view.querySelector(".status");
      view.querySelector(".listen").addEventListener("click", () => P.sound.speak(q.line, { force: true }));
      let step = 0, locked = false;
      const need = view.querySelectorAll("[data-order]").length;
      const win = () => { locked = true; round++; st.textContent = "Benar!"; st.dataset.kind = "good"; P.sound.fx("good"); P.sound.speak("Benar! Pintar."); ctx.later(next, 2100); };
      view.querySelectorAll(".pick-card[data-ok], .pick-card[data-order]").forEach((b) => b.addEventListener("click", () => {
        if (locked || b.classList.contains("right")) return;
        const ordered = b.dataset.order !== undefined;
        if (ordered ? Number(b.dataset.order) === step : b.dataset.ok === "1") {
          b.classList.add("right");
          if (!ordered) return win();
          b.insertAdjacentHTML("beforeend", `<span class="num">${++step}</span>`);
          if (step === need) return win();
          st.textContent = "Lanjut!"; st.dataset.kind = "good"; P.sound.fx("tap");
        } else {
          b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong");
          st.textContent = "Coba yang lain, yuk."; st.dataset.kind = ""; P.sound.fx("soft"); P.sound.speak("Coba yang lain, yuk.");
        }
      }));
      /* dibacakan di awal dan setiap kali pertanyaannya berganti */
      if (round === 0 || q.line !== said) ctx.later(() => P.sound.speak(q.line), 300);
      said = q.line;
    }
    next();
  }

  const FRUIT = ["apel", "jeruk", "pisang", "anggur", "semangka", "stroberi", "pir", "ceri", "nanas"];
  const ANIMAL = ["kucing", "anjing", "ikan", "bebek", "kelinci", "beruang", "gajah", "kura", "kupu", "katak"];
  const RIDE = ["mobil", "bus", "kapal", "roket", "pesawat", "kereta", "truk", "sepeda", "heli", "balonudara"];
  const ALL = FRUIT.concat(ANIMAL, RIDE);

  const beda = (view, ctx) => rounds(view, ctx, {
    id: "beda", title: "Cari yang Beda", total: 6,
    make() {
      const [a, b] = sample(ALL, 2), at = Math.floor(Math.random() * 4);
      return { line: "Mana yang berbeda?", html: `<div class="picks four">${[0, 1, 2, 3].map((i) => card(pic(i === at ? b : a), `data-ok="${i === at ? 1 : 0}"`, P.picName(i === at ? b : a))).join("")}</div>` };
    }
  });

  const bayang = (view, ctx) => rounds(view, ctx, {
    id: "bayang", title: "Cocokkan Bayangan", total: 6,
    make(i, last) {
      const [a, b, c] = sample(ALL.filter((n) => n !== last), 3);
      return { key: a, line: "Mana bayangannya?", html: `<div class="target">${pic(a)}</div><div class="picks">${shuffle([a, b, c]).map((n) => card(pic(n, "bayang"), `data-ok="${n === a ? 1 : 0}"`, "Bayangan " + P.picName(n))).join("")}</div>` };
    }
  });

  const besar = (view, ctx) => rounds(view, ctx, {
    id: "besar", title: "Kecil ke Besar", total: 4,
    make(i) {
      const n = sample(ALL, 1)[0], up = i < 3;
      return { line: up ? "Ketuk dari yang paling kecil." : "Sekarang ketuk dari yang paling besar.", html: `<div class="picks">${shuffle([0, 1, 2]).map((k) => card(`<span class="sized s${k}">${pic(n)}</span>`, `data-order="${up ? k : 2 - k}"`, ["kecil", "sedang", "besar"][k])).join("")}</div>` };
    }
  });

  const kelompok = (view, ctx) => rounds(view, ctx, {
    id: "kelompok", title: "Masuk Kelompok Mana", total: 6,
    make(i, last) {
      const groups = [["Buah", FRUIT], ["Hewan", ANIMAL], ["Kendaraan", RIDE]];
      const k = Math.floor(Math.random() * 3), item = sample(groups[k][1].filter((n) => n !== last), 1)[0];
      const examples = groups.map(([, list]) => sample(list.filter((n) => n !== item), 2));
      return { key: item, line: `${P.picName(item)} masuk kelompok mana?`, html: `<div class="target">${pic(item)}</div><div class="picks">${groups.map(([title], j) => card(`<span class="duo">${examples[j].map((n) => pic(n)).join("")}</span><strong>${title}</strong>`, `data-ok="${j === k ? 1 : 0}"`, "Kelompok " + title, "group")).join("")}</div>` };
    }
  });

  /* gambar bertahap */
  const drops = (xs) => xs.map(([x, y]) => `<path d="M${x} ${y}q9 13 0 18-9-5 0-18Z" fill="#58a8f5" stroke="${INK}" stroke-width="1.5"/>`).join("");
  const cup = (level) => `<path d="M-30-34H30L23 42H-23Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + (level ? `<path d="M${-30 + 7 * (1 - level)} ${-34 + 76 * (1 - level)}H${30 - 7 * (1 - level)}L23 42H-23Z" fill="#7fc4f5" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` : "");
  const house = (n) => `<path d="M-46 44H46" stroke="${INK}" stroke-width="4"/><rect x="-32" y="32" width="64" height="12" fill="#b9b2c4" stroke="${INK}" stroke-width="2.5"/>` + (n > 0 ? `<rect x="-32" y="-8" width="64" height="40" fill="#ffd84d" stroke="${INK}" stroke-width="2.5"/><rect x="-8" y="8" width="16" height="24" fill="#fff" stroke="${INK}" stroke-width="2"/>` : "") + (n > 1 ? `<path d="M-44-8 0-46 44-8Z" fill="#f4605f" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` : "");
  const eggCrack = g("telur") + `<path d="M-33 6-18-6-8 12 6-4 18 12 33 2" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  const scoops = (n) => `<path d="M-24 6H24L0 48Z" fill="#f6dcb4" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` + [["#f7a8c4", -6], ["#ffe066", -24], ["#8fd06f", -40]].slice(0, n).map(([c, y]) => `<circle cx="0" cy="${y}" r="${y < -30 ? 12 : 18}" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`).join("");
  const moon = (n) => `<circle r="44" fill="#39346b"/>` + (n === 2 ? '<circle r="34" fill="#ffe9a0"/>' : n === 1 ? '<path d="M0-34A34 34 0 0 1 0 34Z" fill="#ffe9a0"/>' : '<path d="M0-34A34 34 0 0 1 0 34C22 18 22-18 0-34Z" fill="#ffe9a0"/>');
  const STORIES = [
    ["Tanaman tumbuh", [g("benih"), g("tunas"), g("bunga")]],
    ["Telur menetas", [g("telur"), eggCrack, g("anakayam")]],
    ["Mengisi gelas", [cup(0), cup(0.45), cup(0.9)]],
    ["Membangun rumah", [house(0), house(1), house(2)]],
    ["Menumpuk es krim", [scoops(1), scoops(2), scoops(3)]],
    ["Bulan makin penuh", [moon(0), moon(1), moon(2)]]
  ];
  const urutkan = (view, ctx) => {
    const list = sample(STORIES, 4);
    rounds(view, ctx, {
      id: "urutkan", title: "Urutkan Cerita", total: 4,
      make(i) {
        const [title, frames] = list[i];
        return { line: `${title}. Ketuk gambarnya dari yang pertama.`, html: `<div class="picks">${shuffle([0, 1, 2]).map((k) => card(svg(frames[k]), `data-order="${k}"`, "Gambar tahap")).join("")}</div>` };
      }
    });
  };

  const rain = g("awan", 0, -16, 90) + drops([[-26, 12], [-4, 20], [18, 12]]);
  const melt = `<path d="M-40 40Q-20 18 0 30T40 40Q30 48 0 48T-40 40Z" fill="#f7a8c4" stroke="${INK}" stroke-width="2.5"/><path d="M-12 28 0-6 12 28Z" fill="#f6dcb4" stroke="${INK}" stroke-width="2.5"/>`;
  const popped = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path transform="rotate(${a})" d="M-4-22 0-46 4-22Z" fill="#ff9a45" stroke="${INK}" stroke-width="2"/>`).join("");
  const muddy = `<path d="M-46 30Q-30 8-10 24T24 20 46 34Q30 48 0 46T-46 30Z" fill="#a8764c" stroke="${INK}" stroke-width="2.5"/>`;
  const CAUSES = [
    ["Hujan turun. Kita butuh apa?", rain, g("payung"), g("topi"), g("balon")],
    ["Benih disiram air. Jadi apa?", g("benih", -4, 4, 80) + drops([[22, -42], [34, -20]]), g("tunas"), g("bola"), g("telur")],
    ["Telur menetas. Keluar apa?", eggCrack, g("anakayam"), g("ikan"), g("kupu")],
    ["Es krim kena matahari panas. Jadi bagaimana?", g("matahari", -26, -22, 52) + `<g transform="translate(16 10) scale(.8)">${scoops(1)}</g>`, melt, scoops(3), g("bunga")],
    ["Balon tertusuk duri. Jadi bagaimana?", g("balon", -8, 0, 90) + `<path d="M46-30 20-18 40-14Z" fill="${INK}"/>`, popped, g("balon"), g("matahari")],
    ["Tanah kering disiram banyak air. Jadi apa?", cup(0.9), muddy, g("bulan"), g("buku")],
    ["Malam sudah datang. Apa yang tampak di langit?", moon(2), g("bintang"), g("matahari"), g("pesawat")]
  ];
  const akibat = (view, ctx) => {
    const list = sample(CAUSES, 5);
    rounds(view, ctx, {
      id: "akibat", title: "Apa Akibatnya", total: 5,
      make(i) {
        const [line, scene, ok, a, b] = list[i];
        return { line, html: `<div class="target">${svg(scene)}</div><div class="picks">${shuffle([[ok, 1], [a, 0], [b, 0]]).map(([body, v]) => card(svg(body), `data-ok="${v}"`, "Pilihan jawaban")).join("")}</div>` };
      }
    });
  };

  /* Ingat urutan lampu: 2 sampai 4 langkah */
  function ingat(view, ctx) {
    const pads = [["Merah", "#f4605f", 330], ["Kuning", "#ffd13b", 440], ["Biru", "#4a9cf0", 550], ["Hijau", "#62bd55", 660]];
    const line = "Perhatikan lampu yang menyala, lalu ketuk urutan yang sama.";
    let level = 0, seq = [], at = 0, busy = true, run = 0;
    const lengths = [2, 2, 3, 3, 4];
    view.innerHTML = head("Ingat Urutan", "") + `<div class="logic-stage glass"><p class="ask">${line}</p><div class="pads">${pads.map(([n, c], i) => `<button type="button" class="pad-btn" style="--c:${c}" data-i="${i}" aria-label="Lampu ${n}"></button>`).join("")}</div><p class="status" role="status"></p><div class="row center"><button type="button" class="btn soft replay">${P.icon("play")}Lihat lagi</button></div></div>`;
    const st = view.querySelector(".status"), sub = view.querySelector(".play-head p"), btns = [...view.querySelectorAll(".pad-btn")];
    const light = (i, ms = 480) => { const b = btns[i]; b.classList.add("lit"); P.sound.fx("tap"); ctx.later(() => b.classList.remove("lit"), ms); };
    function show() {
      const mine = ++run; busy = true; at = 0; st.textContent = "Lihat dulu...";
      seq.forEach((v, k) => ctx.later(() => { if (mine === run) light(v); }, 700 + k * 750));
      ctx.later(() => { if (mine === run) { busy = false; st.textContent = "Sekarang giliranmu."; } }, 700 + seq.length * 750);
    }
    function start() {
      if (level >= lengths.length) {
        P.store.finishLogic("ingat"); ctx.refresh(); P.sound.fx("good");
        sub.innerHTML = P.dots(lengths.length, lengths.length); st.textContent = "Hebat, semua selesai!"; st.dataset.kind = "good"; P.sound.speak(st.textContent); busy = true; level = 0;
        view.querySelector(".replay").innerHTML = P.icon("play") + "Main lagi"; seq = [];
        return;
      }
      sub.innerHTML = P.dots(level, lengths.length); st.dataset.kind = "";
      seq = Array.from({ length: lengths[level] }, () => Math.floor(Math.random() * pads.length));
      show();
    }
    btns.forEach((b) => b.addEventListener("click", () => {
      if (busy) return;
      const i = Number(b.dataset.i); light(i, 250);
      if (i !== seq[at]) { P.sound.fx("soft"); st.textContent = "Belum sama. Lihat lagi, ya."; busy = true; return ctx.later(show, 900); }
      if (++at === seq.length) { busy = true; level++; st.textContent = "Benar!"; st.dataset.kind = "good"; P.sound.fx("good"); P.sound.speak("Benar! Pintar."); ctx.later(start, 2000); }
    }));
    view.querySelector(".replay").addEventListener("click", () => {
      view.querySelector(".replay").innerHTML = P.icon("play") + "Lihat lagi";
      if (seq.length) show(); else start();
    });
    view.querySelector(".listen").addEventListener("click", () => P.sound.speak(line, { force: true }));
    P.sound.speak(line); ctx.later(start, 600);
  }

  Object.assign(P.logic, { beda, bayang, besar, kelompok, urutkan, akibat, ingat });

  /* kartu besar halaman Logika: gambarnya sendiri sudah menjelaskan permainannya */
  const art = (body, w = 200) => `<svg viewBox="0 0 ${w} 120" aria-hidden="true">${body}</svg>`;
  const shp = (t, x, y, r, c) => P.shape(t, x, y, r, `fill="${c}"`);
  const ask = (x, y) => `<rect x="${x - 22}" y="${y - 22}" width="44" height="44" rx="12" fill="#e4cbfb"/><text x="${x}" y="${y + 12}" text-anchor="middle" font-size="34" font-weight="700" font-family="Baloo 2, sans-serif" fill="${INK}">?</text>`;
  const go = (x, y) => `<path d="M${x - 14} ${y}H${x + 12}M${x + 2} ${y - 11}L${x + 14} ${y} ${x + 2} ${y + 11}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const keyBtn = (x, d) => `<rect x="${x}" y="38" width="46" height="46" rx="13" fill="#58a8f5"/><g transform="translate(${x + 23} 61) rotate(${d})"><path d="M-13 0H11M2-10 12 0 2 10" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  P.logicCards = [
    ["panah", "Jalan Panah", "purple", () => `<img src="${P.mascots.pop.img}" alt="">` + art(keyBtn(4, 0) + keyBtn(56, 90) + keyBtn(108, 0) + P.pic("apel", 192, 60, 66, "asli"), 230)],
    ["beda", "Cari Beda", "pink", () => art(g("kupu", 55, 32, 56) + g("kupu", 145, 32, 56) + g("kupu", 55, 90, 56) + g("ikan", 145, 90, 60))],
    ["bayang", "Bayangan", "blue", () => art(g("kelinci", 52, 60, 94) + P.picShadow("kelinci", 150, 60, 94))],
    ["besar", "Kecil Besar", "green", () => art(g("apel", 30, 86, 42) + g("apel", 83, 74, 66) + g("apel", 155, 60, 100))],
    ["pola", "Pola", "yellow", () => art(shp("circle", 28, 60, 21, "#f4605f") + shp("star", 78, 60, 24, "#ffc928") + shp("circle", 128, 60, 21, "#f4605f") + ask(176, 60))],
    ["kelompok", "Kelompok", "blue", () => art(g("apel", 35, 60, 62) + g("kucing", 100, 60, 66) + g("mobil", 167, 60, 66))],
    ["ingat", "Ingat Warna", "purple", () => art([["#f4605f", 52, 8], ["#ffd13b", 104, 8], ["#4a9cf0", 52, 62], ["#62bd55", 104, 62]].map(([c, x, y], i) => `<rect x="${x}" y="${y}" width="44" height="44" rx="13" fill="${c}" stroke="#fff" stroke-width="${i === 1 ? 7 : 3}"/>`).join(""))],
    ["urutkan", "Urut Cerita", "green", () => art(g("benih", 28, 62, 50) + go(66, 62) + g("tunas", 104, 60, 52) + go(139, 62) + g("bunga", 178, 58, 56))],
    ["akibat", "Jadi Apa?", "blue", () => art(`<g transform="translate(52 56) scale(.95)">${rain}</g>` + go(105, 62) + g("payung", 158, 60, 82))],
    ["pola2", "Pola Seru", "pink", () => art(shp("triangle", 28, 60, 22, "#7cc95a") + shp("triangle", 78, 60, 22, "#7cc95a") + shp("heart", 128, 60, 22, "#9d7ae8") + ask(176, 60))],
    ["taman", "Taman", "yellow", () => art(g("matahari", 48, 46, 66) + drops([[106, 14], [120, 38], [96, 44]]) + g("bunga", 158, 66, 92))]
  ];

  /* daftar untuk judul dan progres: [id, judul, keterangan, gambar kecil] */
  P.logicEasy = [
    ["beda", "Cari yang Beda", "Mana yang tidak sama?", () => P.picSVG("kupu")],
    ["bayang", "Cocokkan Bayangan", "Gambar ini bayangannya mana?", () => P.picSVG("kelinci", "bayang")],
    ["besar", "Kecil ke Besar", "Ketuk sesuai ukuran", () => P.picSVG("apel")],
    ["pola", "Pola Mudah", "Apa yang datang berikutnya?", () => P.fun("pola")],
    ["kelompok", "Masuk Kelompok Mana", "Buah, hewan, kendaraan", () => P.picSVG("bus")],
    ["ingat", "Ingat Urutan", "Ikuti lampu yang menyala", () => P.picSVG("bintang")]
  ];
  P.logicMore = [
    ["pola2", "Pola Seru", "Pola yang lebih panjang", () => P.fun("pola")],
    ["urutkan", "Urutkan Cerita", "Mana yang terjadi dulu?", () => P.picSVG("tunas")],
    ["akibat", "Apa Akibatnya", "Kalau begini, jadi apa?", () => P.picSVG("payung")],
    ["taman", "Taman Ajaib", "Air dan matahari menumbuhkan", () => P.fun("taman")]
  ];
})();
