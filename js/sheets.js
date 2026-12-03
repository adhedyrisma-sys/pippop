/* Pembuat lembar kerja. Setiap paket berisi 10 lembar yang berbeda (SVG ukuran A4). */
(function () {
  const P = window.PIPPOP;
  P.SHEETS = 10;
  const INK = "#3b3442", SOFT = "#8d8497", FAINT = "#ddd6e4";
  const FONT = 'font-family="Poppins, Arial, sans-serif"';
  const HUE = { apple: "#f4605f", star: "#ffd24a", heart: "#fd8fb8", circle: "#58a8f5", square: "#7cc95a", triangle: "#9d7ae8", balloon: "#ff9a45", fish: "#4dbdb8", flower: "#f28db4", diamond: "#e0556f" };
  const POOL = Object.keys(HUE);
  const PALETTE = ["#f4605f", "#ffc928", "#4a9cf0", "#62bd55", "#9d6fe8", "#ff9a45"];

  /* acak yang selalu sama untuk paket dan halaman yang sama */
  function random(key) {
    let h = 2166136261;
    for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const next = () => {
      h = (h + 0x6d2b79f5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const int = (a, b) => a + Math.floor(next() * (b - a + 1));
    const shuffle = (list) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    return { next, int, shuffle, pick: (l) => l[int(0, l.length - 1)] };
  }

  const outline = (w = 3) => `fill="none" stroke="${INK}" stroke-width="${w}"`;
  const solid = (c) => `fill="${c}"`;
  const text = (x, y, t, size, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" ${FONT} font-size="${size}" fill="${INK}" ${extra}>${t}</text>`;
  const box = (x, y, w, h, r = 14, w2 = 3, c = INK) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${c}" stroke-width="${w2}"/>`;
  const dot = (x, y, r, c = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const line = (x1, y1, x2, y2, c = INK, w = 3, extra = "") => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${extra}/>`;
  const derange = (r, list) => { const k = r.int(1, list.length - 1); return list.slice(k).concat(list.slice(0, k)); };

  /* ---------- Garis ---------- */
  const tri = (u, n) => 1 - Math.abs(((u * n) % 1) * 2 - 1);
  const stair = (u, n) => Math.floor(Math.min(u, 0.999) * n) / (n - 1) - 0.5;
  const square = (u, n) => (Math.floor(Math.min(u, 0.999) * n * 2) % 2 ? -0.5 : 0.5);
  function traceOffsets(kind, p, row) {
    if (kind === "lurus") {
      const v = [() => 0, () => 0, (u) => (u - 0.5) * 60, (u) => (u - 0.5) * 60, (u) => stair(u, 3) * 56, (u) => stair(u, 3) * -56,
        (u) => (tri(u, 1) - 0.5) * 70, (u) => square(u, 1) * 52, (u) => square(u, 2) * 52,
        [(u) => 0, (u) => (u - 0.5) * 60, (u) => (tri(u, 1) - 0.5) * 70, (u) => square(u, 2) * 50][row]];
      return { f: v[p], vertical: p === 1 || p === 3 || p === 5 };
    }
    if (kind === "gelombang") {
      const n = 2 + Math.floor(p / 2.5) + (p === 9 ? row % 2 : 0), amp = 24 + (p % 4) * 8;
      return { f: (u) => Math.sin(u * Math.PI * 2 * n) * amp, vertical: p % 2 === 1 };
    }
    const n = 2 + Math.floor(p / 2) + (p >= 8 ? row % 2 : 0), amp = 44 + (p % 3) * 14;
    return { f: (u) => (0.5 - tri(u, n)) * amp, vertical: p % 2 === 1 };
  }
  function trace(ws, p) {
    let s = "";
    for (let row = 0; row < 4; row++) {
      const { f, vertical } = traceOffsets(ws.opt.kind, p, row);
      const at = (u) => vertical ? [105 + row * 128 + f(u), 215 + u * 520] : [90 + u * 410, 225 + row * 160 + f(u)];
      let d = "";
      for (let i = 0; i <= 240; i++) { const [x, y] = at(i / 240); d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }
      const [x0, y0] = at(0), [x1, y1] = at(1);
      s += `<path d="${d}" fill="none" stroke="${SOFT}" stroke-width="5" stroke-dasharray="3 13" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += vertical ? dot(x0, y0 - 16, 12) + P.shape("star", x1, y1 + 30, 20) : dot(x0 - 22, y0, 12) + P.shape("star", x1 + 34, y1, 20);
    }
    return s;
  }

  /* ---------- Mewarnai ---------- */
  const O = outline(3.5);
  const sh = (t, x, y, r) => P.shape(t, x, y, r, O);
  const rc = (x, y, w, h, r = 12) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" stroke="${INK}" stroke-width="3.5"/>`;
  const ci = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3.5"/>`;
  const path = (d) => `<path d="${d}" fill="#fff" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  const SCENES = [
    ["Rumah", () => path("M120 430 297 250 475 430Z") + rc(160, 430, 275, 270) + rc(262, 560, 72, 140) + rc(188, 465, 65, 65) + rc(342, 465, 65, 65) + ci(480, 245, 45)],
    ["Pohon Apel", () => rc(262, 500, 70, 220) + ci(215, 420, 105) + ci(380, 420, 105) + ci(297, 320, 120) + [[240, 330], [355, 360], [215, 450], [385, 465], [300, 440]].map(([x, y]) => sh("apple", x, y, 26)).join("")],
    ["Bunga", () => path("M297 460V730") + path("M297 640Q200 640 190 560 285 560 297 640Z") + path("M297 690Q394 690 404 610 309 610 297 690Z") + [0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a} 297 360)">${ci(297, 255, 62)}</g>`).join("") + ci(297, 360, 70)],
    ["Ikan", () => path("M420 460 530 370V560Z") + path("M90 465Q250 260 440 465 250 670 90 465Z") + ci(190, 430, 20) + dot(190, 430, 7) + path("M255 375Q305 465 255 555") + path("M130 505Q165 530 200 505") + ci(130, 250, 22) + ci(180, 205, 14)],
    ["Balon", () => [[190, 330], [400, 310], [300, 430]].map(([x, y]) => path(`M${x} ${y + 105}Q${(x + 297) / 2 + 30} 640 297 730`) + `<ellipse cx="${x}" cy="${y}" rx="82" ry="102" fill="#fff" stroke="${INK}" stroke-width="3.5"/>`).join("")],
    ["Mobil", () => path("M90 560V470Q90 450 120 450H170L230 350H390L455 450H485Q515 450 515 480V560Z") + path("M205 445 248 375H300V445Z") + path("M325 445V375H378L422 445Z") + ci(185, 565, 58) + ci(420, 565, 58) + ci(185, 565, 20) + ci(420, 565, 20) + path("M60 640H535")],
    ["Kapal", () => path("M297 230V520") + path("M297 240 455 480H297Z") + path("M280 280 150 480H280Z") + path("M100 520H500L430 640H170Z") + path("M60 690Q110 650 160 690T260 690 360 690 460 690 540 690")],
    ["Matahari", () => [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a} 297 450)">${path("M270 300 297 220 324 300Z")}</g>`).join("") + ci(297, 450, 135) + dot(250, 420, 12) + dot(344, 420, 12) + path("M240 490Q297 550 354 490")],
    ["Es Krim", () => path("M200 470H394L297 730Z") + ci(240, 430, 70) + ci(355, 430, 70) + ci(297, 335, 78) + ci(297, 235, 24)],
    ["Roket", () => path("M297 220Q390 320 385 480V590H209V480Q204 320 297 220Z") + ci(297, 390, 45) + path("M209 480 135 610H209Z") + path("M385 480 459 610H385Z") + path("M240 590 270 700 297 635 324 700 354 590Z") + sh("star", 130, 260, 35) + sh("star", 475, 330, 26)]
  ];
  function color(ws, p, r) {
    if (ws.opt.kind === "gambar") return SCENES[p][1]() + text(297, 775, SCENES[p][0], 24);
    if (ws.opt.kind === "besar") {
      const one = ["circle", "square", "triangle", "star", "heart", "apple", "balloon", "fish", "flower", "diamond"][p];
      return sh(one, 297, 470, 215);
    }
    const first = r.int(0, 1);
    return [[170, 285], [425, 285], [170, 480], [425, 480], [170, 675], [425, 675]]
      .map(([x, y], i) => `<g transform="rotate(${r.int(-18, 18)} ${x} ${y})">${sh(ws.opt.shapes[(i + first + (p > 4 ? Math.floor(i / 2) : 0)) % 2], x + r.int(-18, 18), y, r.int(56, 86))}</g>`).join("");
  }

  /* ---------- Berhitung ---------- */
  function group(shape, n, cx, cy, r, per = 4, attrs) {
    const lines = Math.ceil(n / per);
    return Array.from({ length: n }, (_, i) => {
      const row = Math.floor(i / per), inRow = Math.min(per, n - row * per);
      return P.shape(shape, cx + ((i % per) - (inRow - 1) / 2) * r * 2.7, cy + (row - (lines - 1) / 2) * r * 2.5, r, attrs);
    }).join("");
  }
  function count(ws, p, r) {
    const { max, rows } = ws.opt, h = 570 / rows;
    const nums = r.shuffle(Array.from({ length: max }, (_, i) => i + 1));
    const shapes = r.shuffle(POOL);
    return Array.from({ length: rows }, (_, i) => {
      const y = 190 + h * i + h / 2, shape = p < 5 ? POOL[(p * 2 + 5) % POOL.length] : shapes[i];
      return box(40, y - h / 2 + 6, 515, h - 12, 18, 2, FAINT) + group(shape, nums[i % max], 235, y, max > 5 ? 22 : 27, 4) + box(445, y - 38, 76, 76);
    }).join("");
  }
  const dashed = 'fill="none" stroke="#8d8497" stroke-width="1.700" stroke-dasharray="4 4"';
  const glyph = (x, y, c, size, trace) => `<text x="${x}" y="${y}" text-anchor="middle" ${FONT} font-size="${size}" font-weight="500" ${trace ? dashed : `fill="${INK}"`}>${c}</text>`;
  function writeRow(y, c, n, size) {
    let s = line(40, y, 555, y, FAINT, 2);
    for (let k = 0; k < n; k++) s += glyph(40 + (515 / n) * (k + 0.5), y - 6, c, size, k > 0);
    return s;
  }
  function numbers(ws, p) {
    const n = p + 1, c = String(n);
    return glyph(150, 420, c, 230, true) + box(285, 200, 270, 250, 22, 2, FAINT) + group(POOL[p % POOL.length], n, 420, 325, n > 8 ? 19 : 24, n > 8 ? 4 : 3) +
      writeRow(580, c, n > 9 ? 4 : 5, 100) + writeRow(720, c, n > 9 ? 4 : 5, 100);
  }
  const LETTERS = ["ABC", "DEF", "GHI", "JKL", "MNO", "PQR", "STU", "VWX", "YZA", "abcde"];
  function letters(ws, p) {
    const set = LETTERS[p].split("");
    return set.map((c, i) => writeRow(set.length > 3 ? 265 + i * 120 : 320 + i * 190, c, 5, set.length > 3 ? 96 : 128)).join("");
  }
  const WORDS = [["BOLA", "circle"], ["IBU", "heart"], ["AYAH", "star"], ["BUKU", "square"], ["APEL", "apple"], ["IKAN", "fish"], ["BUNGA", "flower"], ["TOPI", "triangle"], ["BALON", "balloon"], ["MATA", "diamond"]];
  function words(ws, p) {
    const [w, shape] = WORDS[p], size = w.length > 4 ? 94 : 108;
    return sh(shape, 297, 250, 62) + [440, 580, 720].map((y, i) => line(40, y, 555, y, FAINT, 2) + glyph(297, y - 8, w, size, i > 0).replace("<text", '<text letter-spacing="14"')).join("");
  }

  /* ---------- Mencocokkan ---------- */
  function pairs(ws, p, r, shadow) {
    const n = ws.opt.n, h = 560 / n, left = r.shuffle(POOL).slice(0, n), right = derange(r, left);
    return left.map((s, i) => {
      const y = 185 + h * i + h / 2, rad = Math.min(54, h / 2 - 9);
      const a = shadow || ws.opt.warna ? solid(HUE[s]) : outline();
      const b = shadow ? solid("#4a4453") : ws.opt.warna ? solid(HUE[right[i]]) : outline();
      return P.shape(s, 125, y, rad, a) + P.shape(right[i], 470, y, rad, b) + dot(212, y, 7) + dot(383, y, 7);
    }).join("");
  }

  /* ---------- Angka ---------- */
  function add(ws, p, r) {
    const shapes = r.shuffle(["square", "circle", "diamond", "heart", "star", "triangle"]).slice(0, 5);
    const values = r.shuffle(p < 5 ? [1, 2, 3, 4, 5] : [3, 4, 5, 6, 7]);
    const pic = (i, x, y, rad) => P.shape(shapes[i], x, y, rad, solid(HUE[shapes[i]]));
    let s = box(55, 180, 485, 100, 18);
    shapes.forEach((_, i) => { s += pic(i, 105 + i * 96, 230, 36) + `<circle cx="${105 + i * 96}" cy="232" r="15" fill="#fff"/>` + text(105 + i * 96, 239, values[i], 19, 'font-weight="600"'); });
    const used = new Set();
    for (let k = 0; k < 4; k++) {
      let a, b; do { a = r.int(0, 4); b = r.int(0, 4); } while (a === b || used.has(a + "-" + b));
      used.add(a + "-" + b);
      const y = 355 + k * 115;
      s += pic(a, 120, y, 40) + text(210, y + 17, "+", 50, 'font-weight="700"') + pic(b, 300, y, 40) + text(390, y + 17, "=", 50, 'font-weight="700"') + box(445, y - 42, 90, 84);
    }
    return s;
  }
  function subtract(ws, p, r) {
    const ns = r.shuffle([4, 5, 6, 7, 8, 9]), shapes = r.shuffle(POOL);
    return [0, 1, 2].map((i) => {
      const y = 190 + i * 200, n = ns[i], k = r.int(1, n - 2), per = 5, rows = Math.ceil(n / per);
      let s = box(55, y, 485, 105, 16, 2, FAINT);
      for (let j = 0; j < n; j++) {
        const x = 130 + (j % per) * 84, yy = y + 53 + (Math.floor(j / per) - (rows - 1) / 2) * 48;
        s += P.shape(shapes[i], x, yy, 21, solid(HUE[shapes[i]]));
        if (j >= n - k) s += line(x - 21, yy - 21, x + 21, yy + 21, INK, 5) + line(x + 21, yy - 21, x - 21, yy + 21, INK, 5);
      }
      return s + text(235, y + 163, `${n}  −  ${k}  =`, 40, 'font-weight="600" xml:space="preserve"') + box(390, y + 118, 76, 66);
    }).join("");
  }
  const PIPS = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  function domino(ws, p, r) {
    let s = "";
    for (let i = 0; i < 8; i++) {
      const x = 60 + (i % 2) * 270, y = 190 + Math.floor(i / 2) * 148, left = r.int(1, 6), right = r.int(1, p < 4 ? 4 : 6);
      s += box(x, y, 205, 90, 14) + line(x + 102, y + 8, x + 102, y + 82);
      PIPS[left].forEach(([dx, dy]) => (s += dot(x + 51 + dx * 24, y + 45 + dy * 25, 8)));
      s += box(x + 74, y + 99, 58, 38, 9, 2) + text(x + 103, y + 126, left + right, 24, 'font-weight="600"');
    }
    return s;
  }
  function groups(ws, p, r) {
    const shapes = r.shuffle(POOL);
    return [0, 1, 2].map((i) => {
      const k = p < 4 ? 2 : r.int(2, 3), g = r.int(2, k === 2 ? 5 : 4), y = 190 + i * 200;
      return text(297, y + 14, `Lingkari setiap ${k} gambar. Ada berapa kelompok?`, 16) + box(40, y + 28, 405, 150, 16, 2, FAINT) +
        group(shapes[i], k * g, 242, y + 103, 19, 6, solid(HUE[shapes[i]])) + box(470, y + 65, 76, 76);
    }).join("");
  }
  function more(ws, p, r) {
    const shapes = r.shuffle(POOL);
    return [0, 1, 2].map((i) => {
      const y = 190 + i * 195, a = r.int(1, 5); let b; do b = r.int(1, 5); while (b === a);
      return [a, b].map((n, j) => box(45 + j * 265, y, 240, 170, 20) + group(shapes[i], n, 165 + j * 265, y + 85, 24, 3)).join("");
    }).join("");
  }
  function size(ws, p, r) {
    const shapes = r.shuffle(POOL);
    return [0, 1, 2].map((i) => {
      const y = 280 + i * 190, big = r.int(0, 1);
      return [0, 1].map((j) => P.shape(shapes[i], 170 + j * 255, y, j === big ? 82 : 36, outline(3.5))).join("") + (i < 2 ? line(40, y + 95, 555, y + 95, FAINT, 2) : "");
    }).join("");
  }

  /* ---------- Logika dan coding ---------- */
  function pattern(ws, p, r) {
    const units = p < 3 ? [[0, 1]] : p < 6 ? [[0, 1, 1], [0, 0, 1], [0, 1]] : [[0, 1, 2], [0, 1, 1], [0, 0, 1]];
    let s = "";
    for (let row = 0; row < 5; row++) {
      const u = units[row % units.length], items = r.shuffle(["circle", "square", "triangle", "heart", "star"]).slice(0, 3), hues = r.shuffle(PALETTE);
      const y = 230 + row * 118;
      s += box(40, y - 48, 515, 96, 18, 2, FAINT);
      for (let i = 0; i < 8; i++) {
        const k = u[i % u.length];
        s += P.shape(items[k], 75 + i * 63.5, y, 26, i < 5 ? solid(hues[k]) : outline(2.5));
      }
    }
    return s;
  }
  function code(ws, p, r) {
    const hues = r.shuffle(PALETTE).slice(0, 4), values = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
    let s = box(100, 178, 395, 88, 18);
    hues.forEach((c, i) => { s += dot(160 + i * 92, 222, 30, c) + `<circle cx="${160 + i * 92}" cy="222" r="15" fill="#fff"/>` + text(160 + i * 92, 229, values[i], 20, 'font-weight="600"'); });
    for (let row = 0; row < 6; row++) {
      const y = 325 + row * 80;
      for (let i = 0; i < 3; i++) s += dot(100 + i * 72, y, 28, hues[r.int(0, 3)]) + `<circle cx="${362 + i * 72}" cy="${y}" r="28" ${outline(2.5)}/>`;
    }
    return s + line(297, 300, 297, 750, INK, 2.5);
  }
  function grid(ws, p, r) {
    const n = p < 4 ? 3 : 4, cell = 210 / n;
    return [0, 1].map((k) => {
      const y = 210 + k * 295, filled = new Map();
      r.shuffle(Array.from({ length: n * n }, (_, i) => i)).slice(0, r.int(n, n * 2)).forEach((i) => filled.set(i, PALETTE[r.int(0, p < 6 ? 1 : 3) + k]));
      let s = "";
      [55, 330].forEach((x, side) => {
        for (let i = 0; i < n * n; i++) s += `<rect x="${x + (i % n) * cell}" y="${y + Math.floor(i / n) * cell}" width="${cell}" height="${cell}" fill="${!side && filled.has(i) ? filled.get(i) : "#fff"}" stroke="${INK}" stroke-width="2"/>`;
      });
      return s + text(297, y + 118, "→", 30);
    }).join("");
  }
  function dots(ws, p, r) {
    let s = line(297, 185, 297, 765, FAINT, 2);
    for (let k = 0; k < 6; k++) {
      const col = k % 2, y = 195 + Math.floor(k / 2) * 195;
      const base = col ? 318 : 48, pts = [];
      const route = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, p < 3 ? 3 : p < 7 ? 4 : 5);
      [0, 1].forEach((side) => {
        const x = base + side * 128;
        s += box(x, y, 104, 150, 10, 2);
        for (let i = 0; i < 9; i++) {
          const px = x + 22 + (i % 3) * 30, py = y + 35 + Math.floor(i / 3) * 40;
          s += dot(px, py, 4.5);
          if (!side) pts[i] = [px, py];
        }
      });
      s += `<path d="M${route.map((i) => pts[i].join(" ")).join("L")}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    return s;
  }
  function map(ws, p, r) {
    const n = p < 5 ? 4 : 5, cell = 400 / n, sx = 0, sy = r.int(0, n - 1);
    let gx, gy; do { gx = r.int(2, n - 1); gy = r.int(0, n - 1); } while (Math.abs(gx - sx) + Math.abs(gy - sy) < 3 || Math.abs(gx - sx) + Math.abs(gy - sy) > 7);
    /* jalur yang pasti bisa dilewati, semak ditaruh di luar jalur */
    const steps = r.shuffle(Array(gx - sx).fill("x").concat(Array(Math.abs(gy - sy)).fill("y")));
    let x = sx, y = sy; const safe = new Set([x + "," + y]);
    steps.forEach((a) => { if (a === "x") x++; else y += Math.sign(gy - sy); safe.add(x + "," + y); });
    const free = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!safe.has(i + "," + j)) free.push([i, j]);
    const bushes = r.shuffle(free).slice(0, 2 + Math.floor(p / 2));
    let s = "";
    const X = (i) => 97 + i * cell, Y = (j) => 180 + j * cell;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += box(X(i) + 3, Y(j) + 3, cell - 6, cell - 6, 14, 2, SOFT);
    bushes.forEach(([i, j]) => { const cx = X(i) + cell / 2, cy = Y(j) + cell / 2; s += dot(cx - 13, cy + 8, cell * 0.18, "#8fce7a") + dot(cx + 13, cy + 8, cell * 0.18, "#8fce7a") + dot(cx, cy - 8, cell * 0.2, "#8fce7a"); });
    s += dot(X(sx) + cell / 2, Y(sy) + cell / 2, cell * 0.3, "#9d6fe8") + `<text x="${X(sx) + cell / 2}" y="${Y(sy) + cell / 2 + 5}" text-anchor="middle" ${FONT} font-size="13" font-weight="600" fill="#fff">mulai</text>`;
    s += P.shape("apple", X(gx) + cell / 2, Y(gy) + cell / 2, cell * 0.3, solid("#f4605f"));
    s += text(297, 625, "Gambar panahmu, satu kotak satu langkah:", 15);
    for (let i = 0; i < 8; i++) s += box(55 + i * 61, 645, 54, 54, 10, 2.5) + text(82 + i * 61, 720, i + 1, 13);
    return s;
  }

  /* ---------- Latihan tambahan ---------- */
  function slices(cx, cy, rad, n, k, fill) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2, b = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2;
      s += `<path d="M${cx} ${cy}L${cx + rad * Math.cos(a)} ${cy + rad * Math.sin(a)}A${rad} ${rad} 0 0 1 ${cx + rad * Math.cos(b)} ${cy + rad * Math.sin(b)}Z" fill="${i < k ? fill : "#fff"}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    return s;
  }
  function fraction(ws, p, r) {
    const [lo, hi] = p < 3 ? [2, 4] : p < 7 ? [3, 6] : [4, 8], hue = PALETTE[p % PALETTE.length];
    let s = "";
    for (let i = 0; i < 6; i++) {
      const x = 130 + (i % 2) * 270, y = 270 + Math.floor(i / 2) * 190, n = r.int(lo, hi), k = r.int(1, n - 1);
      s += slices(x, y, 70, n, k, hue) + box(x + 92, y - 55, 52, 46, 10, 2.5) + line(x + 90, y, x + 146, y) + box(x + 92, y + 9, 52, 46, 10, 2.5);
    }
    return s;
  }
  function graph(ws, p, r) {
    const kinds = r.shuffle(POOL).slice(0, 5), ns = kinds.map(() => r.int(1, p < 3 ? 4 : 6));
    const slots = r.shuffle(Array.from({ length: 32 }, (_, i) => i));
    let s = box(55, 178, 485, 252, 18, 2.5), j = 0;
    kinds.forEach((k, i) => { for (let m = 0; m < ns[i]; m++, j++) s += P.shape(k, 88 + (slots[j] % 8) * 60 + r.int(-5, 5), 210 + Math.floor(slots[j] / 8) * 62 + r.int(-5, 5), 20, solid(HUE[k])); });
    for (let row = 0; row < 6; row++) {
      s += text(76, 480 + row * 45, 6 - row, 16);
      for (let col = 0; col < 5; col++) s += `<rect x="${95 + col * 88}" y="${452 + row * 45}" width="88" height="45" fill="#fff" stroke="${SOFT}" stroke-width="1.500"/>`;
    }
    return s + kinds.map((k, i) => P.shape(k, 139 + i * 88, 752, 19, solid(HUE[k]))).join("");
  }
  function measure(ws, p, r) {
    const lens = r.shuffle(p < 4 ? [2, 3, 4, 5, 6] : [3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 5), hues = r.shuffle(PALETTE);
    return lens.map((n, i) => {
      const y = 188 + i * 118, x = 62, end = x + n * 38;
      let s = `<rect x="${x}" y="${y + 6}" width="14" height="28" rx="5" fill="#f7a8b8" stroke="${INK}" stroke-width="2"/><path d="M${x + 14} ${y + 6}H${end - 28}V${y + 34}H${x + 14}Z" fill="${hues[i]}" stroke="${INK}" stroke-width="2"/><path d="M${end - 28} ${y + 6}L${end} ${y + 20} ${end - 28} ${y + 34}Z" fill="#f6dcb4" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${end - 9} ${y + 15.500}L${end} ${y + 20} ${end - 9} ${y + 24.500}Z" fill="${INK}"/>`;
      s += `<rect x="50" y="${y + 42}" width="404" height="46" rx="6" fill="#fff4c2" stroke="${INK}" stroke-width="2"/>`;
      for (let k = 0; k <= 10; k++) s += line(x + k * 38, y + 43, x + k * 38, y + 57, INK, 2) + (k < 10 ? line(x + k * 38 + 19, y + 43, x + k * 38 + 19, y + 51, INK, 1.2) : "") + text(x + k * 38, y + 77, k, 13);
      return s + box(475, y + 18, 70, 62, 12);
    }).join("");
  }
  function bonds(ws, p, r) {
    const shapes = r.shuffle(POOL);
    return [0, 1, 2].map((i) => {
      const y = 190 + i * 195, a = r.int(1, p < 4 ? 3 : 5), b = r.int(1, p < 4 ? 3 : 5);
      const s1 = shapes[i * 2], s2 = shapes[i * 2 + 1];
      const circle = (x, yy, v) => `<circle cx="${x}" cy="${yy}" r="36" fill="${v === "" ? "#fff" : "#ffe27a"}" stroke="${INK}" stroke-width="3"/>` + text(x, yy + 11, v, 32, 'font-weight="600"');
      const topV = p < 4 ? a + b : "", leftV = p >= 4 && p < 8 ? a : "";
      return box(45, y, 290, 170, 20) + group(s1, a, 190, y + 46, 22, 5, solid(HUE[s1])) + group(s2, b, 190, y + 124, 22, 5, solid(HUE[s2])) + line(60, y + 85, 320, y + 85, FAINT, 2) +
        line(455, y + 38, 405, y + 128) + line(455, y + 38, 505, y + 128) + circle(455, y + 40, topV) + circle(405, y + 128, leftV) + circle(505, y + 128, "");
    }).join("");
  }
  const BLOCKS = [[[0, 0], [1, 0]], [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]], [[1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]];
  function blocks(ws, p, r) {
    const hues = r.shuffle(PALETTE);
    return [0, 1, 2, 3, 4].map((i) => {
      const y = 235 + i * 120, minus = p >= 4 && (i + p) % 2 === 1;
      let a = r.int(0, 8), b = r.int(0, 8);
      if (minus) { while (BLOCKS[a].length < 4) a = r.int(0, 8); while (BLOCKS[b].length >= BLOCKS[a].length) b = r.int(0, 8); }
      const draw = (k, cx, c) => {
        const cells = BLOCKS[k], w = Math.max(...cells.map((q) => q[0])) + 1, h = Math.max(...cells.map((q) => q[1])) + 1;
        return cells.map(([qx, qy]) => `<rect x="${cx + (qx - w / 2) * 29}" y="${y + (qy - h / 2) * 29}" width="29" height="29" rx="4" fill="${c}" stroke="${INK}" stroke-width="2"/>`).join("");
      };
      return draw(a, 110, hues[i % 6]) + text(205, y + 14, minus ? "−" : "+", 44, 'font-weight="700"') + draw(b, 300, hues[(i + 2) % 6]) + text(395, y + 14, "=", 44, 'font-weight="700"') + box(450, y - 38, 82, 76);
    }).join("");
  }
  const NINE = ["#b8d432", "#a8218e", "#ffd84d", "#ff9a45", "#2f7fd0", "#f58be0", "#e3265c", "#0d9d4f", "#8a5a58"];
  function dotcode(ws, p, r) {
    const num = (x, y, i, rad) => dot(x, y, rad, NINE[i]) + `<circle cx="${x}" cy="${y}" r="${rad * 0.6}" fill="#fff"/>` + text(x, y + rad * 0.25, i + 1, rad * 0.75, 'font-weight="600"');
    let s = box(233, 172, 128, 128, 18, 2.5);
    for (let i = 0; i < 9; i++) s += num(259 + (i % 3) * 38, 198 + Math.floor(i / 3) * 38, i, 16);
    for (let k = 0; k < 4; k++) {
      const x = 75 + (k % 2) * 245, y = 315 + Math.floor(k / 2) * 232;
      const code = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, p < 4 ? 3 : p < 8 ? 4 : 5);
      s += box(x, y, 200, 188, 20, 2.5);
      for (let i = 0; i < 9; i++) s += dot(x + 43 + (i % 3) * 57, y + 37 + Math.floor(i / 3) * 57, 20, NINE[i]);
      s += text(x + 100, y + 212, "kode: " + code.map((i) => i + 1).join(" - "), 16, 'font-weight="600"');
    }
    return s;
  }
  const SCOOPS = ["#8a5a44", "#ff9a45", "#ffe066", "#b8d432", "#f7a8c4", "#4dbd7a", "#4a9cf0", "#b06fe0", "#f4605f"];
  function icecream(ws, p, r) {
    const hues = r.shuffle(SCOOPS), top = hues.slice(0, 4), side = hues.slice(4, 8);
    const cone = (x, y) => `<path d="M${x - 21} ${y + 6}H${x + 21}L${x} ${y + 49}Z" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>` + line(x - 12, y + 24, x + 6, y + 36, INK, 1.2) + line(x + 12, y + 24, x - 6, y + 36, INK, 1.2) + ci(x, y - 8, 20).replace('stroke-width="3.5"', 'stroke-width="2.5"') + ci(x, y - 34, 16).replace('stroke-width="3.5"', 'stroke-width="2.5"');
    const scoop = (x, y, c) => `<circle cx="${x}" cy="${y}" r="24" fill="${c}" stroke="${INK}" stroke-width="2.5"/>`;
    let s = "";
    for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) {
      const x = 60 + col * 95, y = 180 + row * 118;
      s += `<rect x="${x}" y="${y}" width="95" height="118" fill="none" stroke="${SOFT}" stroke-width="1.500"/>`;
      if (!row && col) s += scoop(x + 47, y + 59, top[col - 1]);
      else if (!col && row) s += scoop(x + 47, y + 59, side[row - 1]);
      else if (row && col) s += cone(x + 47, y + 58);
    }
    return s;
  }
  const FRUITS = [
    (x, y) => P.shape("apple", x, y, 25, solid("#f4605f")),
    (x, y) => dot(x, y + 2, 23, "#ff9a30") + `<path d="M${x} ${y - 20}q6-14 20-10-6 13-20 10Z" fill="#62bd55"/>`,
    (x, y) => [[-13, -9], [0, -11], [13, -9], [-7, 3], [7, 3], [0, 15]].map(([a, b]) => dot(x + a, y + b, 9.500, "#8d55c9")).join("") + line(x, y - 18, x + 4, y - 28, "#62bd55", 4),
    (x, y) => `<path d="M${x} ${y - 24}c13 0 10 16 18 27 8 13-2 23-18 23s-26-10-18-23c8-11 5-27 18-27Z" fill="#c9d84a"/>` + line(x, y - 23, x + 3, y - 31, "#7a5230", 4)
  ];
  function scale(ws, p, r) {
    const values = r.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 4);
    let s = box(75, 172, 445, 112, 20, 2.5);
    FRUITS.forEach((f, i) => (s += f(135 + i * 108, 213) + text(135 + i * 108, 272, values[i], 24, 'font-weight="600"')));
    for (let k = 0; k < 4; k++) {
      const x = 170 + (k % 2) * 255, y = 355 + Math.floor(k / 2) * 225, n = p < 5 ? 2 : 2 + (k % 2);
      for (let i = 0; i < n; i++) s += FRUITS[r.int(0, 3)](x + (i - (n - 1) / 2) * 54, y);
      s += path(`M${x - 90} ${y + 33}H${x + 90}Q${x + 75} ${y + 58} ${x} ${y + 58}T${x - 90} ${y + 33}Z`) + path(`M${x - 52} ${y + 68}H${x + 52}L${x + 70} ${y + 175}H${x - 70}Z`) + rc(x - 12, y + 57, 24, 11, 3) + ci(x, y + 121, 37);
    }
    return s;
  }

  const BUILD = {
    fraction, graph, measure, bonds, blocks, dotcode, icecream, scale,
    trace, color, count, numbers, letters, words, add, subtract, domino, groups, more, size, pattern, code, grid, dots, map,
    match: (ws, p, r) => pairs(ws, p, r, false),
    shadow: (ws, p, r) => pairs(ws, p, r, true)
  };
  const INSTRUCTION = {
    fraction: "Kotak atas: bagian berwarna. Kotak bawah: semua bagian.",
    graph: "Hitung tiap gambar, lalu warnai kotak grafiknya dari bawah.",
    measure: "Berapa panjang tiap pensil? Lihat penggarisnya.",
    bonds: "Hitung kedua jenis gambar, lalu lengkapi lingkaran angkanya.",
    blocks: "Hitung kotaknya, lalu tambah atau kurangi.",
    dotcode: "Hubungkan titik warna sesuai urutan kodenya.",
    icecream: "Warnai tiap es krim: atas warna kolom, bawah warna baris.",
    scale: "Tiap buah punya angka. Jumlahkan, tulis di timbangan.",
    trace: "Ikuti garis putus-putus dari titik ke bintang.",
    color: "Warnai semua gambar dengan warna kesukaanmu.",
    count: "Hitung gambarnya, lalu tulis angkanya di kotak.",
    numbers: "Hitung gambarnya, lalu tebalkan angkanya.",
    letters: "Tebalkan huruf mengikuti garis putus-putus.",
    words: "Tebalkan kata mengikuti garis putus-putus.",
    match: "Tarik garis ke bentuk yang sama.",
    shadow: "Tarik garis dari gambar ke bayangannya.",
    add: "Lihat nilai tiap bentuk, lalu jumlahkan.",
    subtract: "Gambar yang dicoret diambil. Berapa sisanya?",
    domino: "Tambah titik di kanan supaya jumlahnya sama dengan angkanya.",
    groups: "Buat kelompok, lalu tulis jumlah kelompoknya.",
    more: "Lingkari kotak yang isinya lebih banyak.",
    size: "Lingkari bentuk yang besar.",
    pattern: "Warnai bentuk kosong supaya polanya berlanjut.",
    code: "Lihat angka tiap warna, lalu tulis kodenya.",
    grid: "Warnai kotak kanan supaya sama dengan kotak kiri.",
    dots: "Salin garis dari kotak kiri ke titik di kanan.",
    map: "Bantu si bulat ungu sampai ke apel tanpa menabrak semak."
  };
  P.instruction = (ws) => INSTRUCTION[ws.template];
  const EXTRA_THUMB = {};
  /* alat gambar untuk paket tambahan di sheets2.js */
  P.sheetKit = { BUILD, INSTRUCTION, THUMB: EXTRA_THUMB, random, text, box, dot, line, group, solid, outline, glyph, writeRow, derange, ci, rc, path, sh, slices, PALETTE, HUE, INK, SOFT, FAINT, FONT, POOL };

  /* Lembar A4 siap cetak, p = 0 sampai 9 */
  const TITLE = { motorik: "#b06a00", warna: "#c2316b", angka: "#1f7a46", huruf: "#6b3fb8", logika: "#1f63b5" };
  P.sheetSVG = function (ws, p = 0, css = "") {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595 842" role="img" aria-label="${ws.title}, lembar ${p + 1}">
      ${css ? `<style>${css}</style>` : ""}<rect width="595" height="842" fill="#fff"/>
      <g ${FONT} fill="${INK}">
        <text x="40" y="88" font-size="25" font-weight="600" fill="${TITLE[ws.cat]}">${ws.title}</text>
        <text x="40" y="116" font-size="13">${INSTRUCTION[ws.template]}</text>
        <text x="40" y="153" font-size="13">Nama: ______________________</text>
        <text x="555" y="153" font-size="13" text-anchor="end">Usia ${ws.age.replace("-", "–")} tahun</text>
        <text x="555" y="48" font-size="13" text-anchor="end">Lembar ${p + 1} dari ${P.SHEETS}</text>
      </g>
      <svg x="40" y="20" width="${(44 * P.logo.box[2]) / P.logo.box[3]}" height="44" viewBox="${P.logo.box.join(" ")}">${P.logo.body}</svg>
      ${BUILD[ws.template](ws, p, random(ws.id + ":" + p))}
      <text x="297" y="815" text-anchor="middle" ${FONT} font-size="10" fill="${SOFT}">PipPop · belajar sambil bermain</text>
    </svg>`;
  };

  /* Gambar kecil untuk kartu */
  P.thumbSVG = function (ws) {
    const o = ws.opt || {}, st = 'fill="#fff" stroke="#3b3442" stroke-width="2.500"';
    const t = (x, y, v, s = 30) => text(x, y, v, s, 'font-weight="600"');
    const dash = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" stroke-linejoin="round"/>`;
    const fill = (k, x, r = 15, y = 40) => P.shape(k, x, y, r, solid(HUE[k]));
    const THUMB = {
      fraction: () => slices(42, 40, 28, 6, 2, "#f4605f") + box(82, 12, 26, 24, 5, 2) + line(80, 40, 110, 40) + box(82, 44, 26, 24, 5, 2),
      graph: () => [20, 40, 62].map((h, i) => `<rect x="${24 + i * 28}" y="${72 - h}" width="22" height="${h}" fill="${PALETTE[i]}" stroke="${INK}" stroke-width="2"/>`).join("") + line(14, 72, 110, 72),
      measure: () => `<rect x="14" y="20" width="62" height="16" fill="#ffc928" stroke="${INK}" stroke-width="2"/><path d="M76 20 94 28 76 36Z" fill="#f6dcb4" stroke="${INK}" stroke-width="2"/>` + box(12, 46, 96, 20, 3, 2) + [0, 1, 2, 3, 4, 5].map((i) => line(18 + i * 17, 47, 18 + i * 17, 55, INK, 2)).join(""),
      bonds: () => line(60, 24, 38, 58) + line(60, 24, 82, 58) + `<circle cx="60" cy="22" r="15" fill="#ffe27a" stroke="${INK}" stroke-width="2.500"/>` + t(60, 29, "5", 19) + `<circle cx="36" cy="58" r="14" ${st}/><circle cx="84" cy="58" r="14" ${st}/>`,
      blocks: () => [[14, 22], [30, 22], [14, 38]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="16" fill="#9d6fe8" stroke="${INK}" stroke-width="2"/>`).join("") + t(62, 50, "+") + [[78, 32], [94, 32]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="16" fill="#ff9a45" stroke="${INK}" stroke-width="2"/>`).join(""),
      dotcode: () => Array.from({ length: 9 }, (_, i) => dot(36 + (i % 3) * 24, 16 + Math.floor(i / 3) * 24, 8, NINE[i])).join("") + `<path d="M36 40 60 64 84 40" fill="none" stroke="${INK}" stroke-width="3.500"/>`,
      icecream: () => [[38, "#f7a8c4", "#8a5a44"], [84, "#ffe066", "#4dbd7a"]].map(([x, a, b]) => `<path d="M${x - 14} 44H${x + 14}L${x} 74Z" fill="#f6dcb4" stroke="${INK}" stroke-width="2"/>` + dot(x, 37, 14, a) + dot(x, 19, 11, b)).join(""),
      scale: () => FRUITS[0](42, 24) + FRUITS[1](78, 24) + `<path d="M22 46H98Q86 56 60 56T22 46ZM40 60H80L88 78H32Z" ${st}/>`,
      trace: () => dash(o.kind === "lurus" ? "M12 40H108" : o.kind === "zigzag" ? "M12 52 28 28 44 52 60 28 76 52 92 28 108 52" : "M12 40q12-26 24 0t24 0 24 0 24 0"),
      color: () => P.shape(o.kind === "gambar" ? "flower" : "star", 38, 40, 24, st) + P.shape(o.kind === "gambar" ? "fish" : "heart", 84, 40, 24, st),
      count: () => [28, 60, 92].map((x) => P.shape("apple", x, 40, 14, st)).join(""),
      numbers: () => t(60, 52, "1 2 3", 34),
      letters: () => t(60, 52, "A B C", 34),
      words: () => t(60, 51, "BOLA", 30),
      match: () => P.shape("circle", 24, 40, 15, st) + P.shape("circle", 96, 40, 15, st) + dash("M44 40H76"),
      shadow: () => fill("apple", 30, 20) + P.shape("apple", 90, 40, 20, solid("#4a4453")) + dash("M54 40H66"),
      add: () => fill("square", 22) + t(44, 50, "+") + fill("circle", 66) + t(90, 50, "=") + box(100, 28, 18, 24, 4, 2),
      subtract: () => fill("apple", 26) + fill("apple", 60) + fill("apple", 94) + line(80, 26, 108, 54, INK, 4) + line(108, 26, 80, 54, INK, 4),
      domino: () => box(25, 18, 70, 44, 8, 2.5) + line(60, 22, 60, 58) + dot(35, 29, 4) + dot(49, 51, 4) + dot(77, 40, 4),
      groups: () => `<ellipse cx="38" cy="40" rx="28" ry="22" ${st}/>` + fill("star", 26, 10) + fill("star", 50, 10) + fill("star", 80, 10) + fill("star", 104, 10),
      more: () => box(10, 16, 44, 48, 8, 2) + box(66, 16, 44, 48, 8, 2) + fill("heart", 32, 10) + [[78, 30], [98, 30], [88, 52]].map(([x, y]) => fill("heart", x, 9, y)).join(""),
      size: () => P.shape("circle", 42, 40, 28, st) + P.shape("circle", 92, 50, 13, st),
      pattern: () => fill("circle", 18, 12) + fill("square", 46, 12) + fill("circle", 74, 12) + P.shape("square", 102, 40, 12, st),
      code: () => dot(24, 40, 13, "#f4605f") + dot(52, 40, 13, "#4a9cf0") + t(80, 50, "=") + t(104, 50, "?"),
      grid: () => [0, 1, 2, 3].map((i) => `<rect x="${32 + (i % 2) * 28}" y="${12 + Math.floor(i / 2) * 28}" width="28" height="28" fill="${[1, 0, 0, 1][i] ? "#9d6fe8" : "#fff"}" stroke="${INK}" stroke-width="2"/>`).join(""),
      dots: () => [30, 60, 90].map((x) => dot(x, 22, 4) + dot(x, 58, 4)).join("") + line(30, 22, 60, 58) + line(60, 58, 90, 22),
      map: () => dot(22, 56, 11, "#9d6fe8") + dash("M36 56H62V28H82") + fill("apple", 99, 14, 28)
    };
    return `<svg viewBox="0 0 120 80" aria-hidden="true">${(THUMB[ws.template] || EXTRA_THUMB[ws.template])(ws)}</svg>`;
  };
})();
