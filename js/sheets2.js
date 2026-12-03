/* Paket lembar tambahan: motorik, warna, angka, huruf, logika. Setiap paket 10 lembar. */
(function () {
  const P = window.PIPPOP;
  const K = P.sheetKit;
  const { random, text, box, dot, line, group, solid, outline, glyph, writeRow, derange, ci, path, slices, PALETTE, HUE, INK, SOFT, FAINT, POOL } = K;
  const O = outline(3.5);
  const pic = (n, x, y, s, f, extra) => P.pic(n, x, y, s, f, extra);
  const name = (n) => P.picName(n);
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const trail = (d, w = 5) => `<path d="${d}" fill="none" stroke="${SOFT}" stroke-width="${w}" stroke-dasharray="3 13" stroke-linecap="round" stroke-linejoin="round"/>`;
  const curve = (f, n = 320) => range(n + 1).map((i) => { const [x, y] = f(i / n); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join("");
  const star = (x, y, r = 20) => P.shape("star", x, y, r);
  const label = (t, y = 775, s = 24) => text(297, y, t, s, 'font-weight="600"');

  /* ====================== MOTORIK ====================== */
  function rain(ws, p) {
    const n = 3 + Math.floor(p / 3), step = 470 / n, slant = p < 4 ? 0 : (p % 2 ? 34 : -34), wavy = p >= 8;
    const goal = ["bunga", "tunas", "bebek", "katak", "pohon"][p % 5];
    return range(n).map((i) => {
      const x = 62 + step * (i + 0.5) - slant / 2;
      const d = curve((u) => [x + slant * u + (wavy ? Math.sin(u * Math.PI * 4) * 12 : 0), 285 + u * 370]);
      return pic("awan", x, 225, Math.min(108, step - 6), "#fff") + trail(d) + pic(goal, x + slant, 718, Math.min(92, step - 14), "#fff");
    }).join("");
  }
  function arches(ws, p) {
    const k = 2 + (p % 4), w = 380 / k, h = Math.min(w / 2, 52 + (p % 3) * 10);
    return range(4).map((row) => {
      const y = 265 + row * 150, mixed = p >= 8;
      let d = `M95 ${y}`;
      range(k).forEach((i) => { const down = mixed ? (i + row) % 2 : p >= 4; d += `A${w / 2} ${h} 0 0 ${down ? 0 : 1} ${95 + w * (i + 1)} ${y}`; });
      return trail(d) + dot(72, y, 12) + star(510, y);
    }).join("");
  }
  function loops(ws, p) {
    const n = 3 + (p % 4), R = 32 + (p % 3) * 8, flip = p >= 6 ? -1 : 1, a = 385 / (Math.PI * 2 * n);
    return range(4).map((row) => {
      const y = 260 + row * 150, side = p === 9 && row % 2 ? -flip : flip;
      const d = curve((u) => { const t = u * Math.PI * 2 * n; return [108 + a * t - R * 0.75 * Math.sin(t), y + side * R * Math.cos(t)]; }, 420);
      return trail(d) + dot(88, y + side * R, 12) + star(522, y + side * R);
    }).join("");
  }
  function spiral(ws, p) {
    const spots = p < 3 ? [[297, 470, 215]] : p < 7 ? [[297, 330, 135], [297, 640, 135]] : [[165, 330, 110], [425, 330, 110], [165, 630, 110], [425, 630, 110]];
    const turns = p < 3 ? 2 + p * 0.5 : 2 + ((p - 3) % 4) * 0.4;
    return spots.map(([cx, cy, R], k) => {
      const dir = (p + k) % 2 ? -1 : 1;
      const f = (u) => { const t = u * turns * Math.PI * 2, r = 14 + (R - 14) * u; return [cx + Math.cos(t) * r * dir, cy + Math.sin(t) * r]; };
      const [ex, ey] = f(1);
      return trail(curve(f, 420)) + dot(cx + 14 * dir, cy, 11) + star(ex, ey, 18);
    }).join("");
  }
  function castle(ws, p) {
    const n = 2 + Math.floor(p / 2), w = 390 / (n * 2), h = 48 + (p % 2) * 18;
    return range(4).map((row) => {
      const y = 290 + row * 145;
      let d = `M95 ${y}`;
      range(n * 2).forEach((i) => { const up = i % 2 === 0; const tall = p >= 8 && row % 2 ? h * 0.65 : h; d += `V${up ? y - tall : y}H${95 + w * (i + 1)}`; });
      return trail(d + `V${y}`) + dot(72, y, 12) + star(512, y);
    }).join("");
  }
  function shapetrace(ws, p) {
    const cols = p < 5 ? 2 : 3, rows = 3, R = p < 5 ? 78 : 62;
    const kinds = ["circle", "square", "triangle", "star", "heart", "diamond", "apple", "balloon"];
    return range(cols * rows).map((i) => {
      const x = cols === 2 ? 165 + (i % 2) * 265 : 130 + (i % 3) * 168, y = 285 + Math.floor(i / cols) * 190;
      /* garis ikut skala lembar supaya sama tipisnya di layar dan di PDF */
      const u = 50 / R;
      return P.shape(kinds[(p + i * (p % 3 + 1)) % kinds.length], x, y, R, `fill="none" stroke="${SOFT}" stroke-width="${4 * u}" stroke-dasharray="${2 * u} ${11 * u}" stroke-linecap="round"`).replace(/ vector-effect="non-scaling-stroke"/g, "");
    }).join("");
  }
  const TRACE_PICS = ["rumah", "apel", "ikan", "kapal", "payung", "bintang", "mobil", "kupu", "roket", "kucing"];
  const picturetrace = (ws, p) => pic(TRACE_PICS[p], 297, 460, 450, "putus") + label(name(TRACE_PICS[p]));
  const ROADS = [["kelinci", "wortel"], ["anjing", "rumah"], ["bebek", "bunga"], ["katak", "tunas"], ["mobil", "rumah"], ["gajah", "gelas"], ["kupu", "bunga"], ["beruang", "apel"], ["kapal", "matahari"], ["anakayam", "benih"]];
  function road(ws, p, r) {
    return range(3).map((i) => {
      const y = 270 + i * 190, k = 1 + ((p + i) % 3) * (p > 2 ? 1 : 0), amp = p === 0 ? 0 : 20 + (p % 4) * 9, half = p < 6 ? 34 : 27, ph = r.int(0, 1) ? 1 : -1;
      const f = (off) => (u) => [135 + u * 320, y + off + Math.sin(u * Math.PI * k) * amp * ph];
      const [a, b] = ROADS[(p + i * 3) % ROADS.length];
      return `<path d="${curve(f(-half))}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="${curve(f(half))}" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` +
        pic(a, 82, f(0)(0)[1], 84) + pic(b, 510, f(0)(1)[1], 84);
    }).join("");
  }
  function maze(ws, p, r) {
    const cols = 4 + Math.floor(p / 3), rows = cols + 1, cell = Math.min(360 / cols, 540 / rows);
    const x0 = 297 - (cols * cell) / 2, y0 = 190 + (560 - rows * cell) / 2;
    const open = new Set(), seen = new Set([0]), stack = [0];
    while (stack.length) {
      const cur = stack[stack.length - 1], x = cur % cols, y = Math.floor(cur / cols);
      const next = r.shuffle([[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([i, j]) => i >= 0 && j >= 0 && i < cols && j < rows && !seen.has(j * cols + i)));
      if (!next.length) { stack.pop(); continue; }
      const n = next[0][1] * cols + next[0][0];
      open.add(Math.min(cur, n) + "-" + Math.max(cur, n)); seen.add(n); stack.push(n);
    }
    let d = `M${x0} ${y0}H${x0 + cols * cell}M${x0} ${y0 + rows * cell}H${x0 + cols * cell}M${x0} ${y0 + cell}V${y0 + rows * cell}M${x0 + cols * cell} ${y0}V${y0 + (rows - 1) * cell}`;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      if (x < cols - 1 && !open.has(i + "-" + (i + 1))) d += `M${x0 + (x + 1) * cell} ${y0 + y * cell}v${cell}`;
      if (y < rows - 1 && !open.has(i + "-" + (i + cols))) d += `M${x0 + x * cell} ${y0 + (y + 1) * cell}h${cell}`;
    }
    const a = ROADS[p][0], b = ["wortel", "rumah", "bunga", "apel", "pohon"][p % 5];
    return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>` + pic(a, x0 - 32, y0 + cell / 2, 52) + pic(b, x0 + cols * cell + 32, y0 + (rows - 0.5) * cell, 52);
  }
  const scissors = (x, y) => `<g stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"><circle cx="${x - 16}" cy="${y - 12}" r="8"/><circle cx="${x - 16}" cy="${y + 12}" r="8"/><path d="M${x - 9} ${y - 7}L${x + 18} ${y + 8}M${x - 9} ${y + 7}L${x + 18} ${y - 8}"/></g>`;
  function cut(ws, p) {
    const kinds = ["lurus", "miring", "zig", "gelombang", "kotak"];
    return range(5).map((row) => {
      const y = 220 + row * 125, k = p < 5 ? kinds[p] : kinds[(row + p) % 5], n = 2 + (p % 3) + (p >= 8 ? 1 : 0);
      const f = (u) => {
        const tri = 1 - Math.abs(((u * n) % 1) * 2 - 1);
        const off = k === "lurus" ? 0 : k === "miring" ? (u - 0.5) * (row % 2 ? -50 : 50) : k === "zig" ? (0.5 - tri) * 46 : k === "gelombang" ? Math.sin(u * Math.PI * 2 * n) * 22 : Math.floor(Math.min(u, 0.999) * n * 2) % 2 ? -20 : 20;
        return [100 + u * 440, y + off];
      };
      return scissors(62, f(0)[1]) + `<path d="${curve(f)}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-dasharray="10 8"/>` + (row < 4 ? line(40, y + 62, 555, y + 62, FAINT, 1) : "");
    }).join("");
  }
  const DOTS = [
    ["Segitiga", [[50, 5], [95, 85], [5, 85]]],
    ["Kotak", [[12, 12], [88, 12], [88, 88], [12, 88]]],
    ["Layang-layang", [[50, 2], [85, 40], [50, 98], [15, 40]]],
    ["Rumah", [[50, 5], [92, 40], [92, 95], [8, 95], [8, 40]]],
    ["Perahu", [[50, 5], [78, 55], [98, 62], [78, 88], [22, 88], [2, 62], [50, 62]]],
    ["Mahkota", [[8, 85], [4, 22], [28, 50], [50, 12], [72, 50], [96, 22], [92, 85]]],
    ["Ikan", [[4, 30], [24, 50], [44, 24], [72, 22], [96, 50], [72, 78], [44, 76], [24, 52], [4, 72]]],
    ["Pohon", [[50, 3], [72, 28], [62, 28], [88, 62], [60, 62], [60, 95], [40, 95], [40, 62], [12, 62], [38, 28], [28, 28]]],
    ["Roket", [[50, 2], [68, 24], [70, 62], [90, 88], [68, 82], [60, 96], [40, 96], [32, 82], [10, 88], [30, 62], [32, 24]]],
    ["Bintang", [[50, 2], [61, 36], [98, 36], [68, 58], [79, 95], [50, 72], [21, 95], [32, 58], [2, 36], [39, 36]]]
  ];
  function connect(ws, p) {
    const [title, pts] = DOTS[p];
    const X = (v) => 95 + v * 4.05, Y = (v) => 215 + v * 5;
    const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, cy = pts.reduce((a, q) => a + q[1], 0) / pts.length;
    return pts.map(([x, y], i) => {
      const len = Math.hypot(x - cx, y - cy) || 1;
      return dot(X(x), Y(y), 7) + text(X(x) + ((x - cx) / len) * 25, Y(y) + ((y - cy) / len) * 25 + 6, i + 1, 18, 'font-weight="600"');
    }).join("") + label(title, 785, 18);
  }

  /* ====================== WARNA ====================== */
  const ANIMALS = ["kucing", "anjing", "ikan", "bebek", "kelinci", "beruang", "gajah", "kura", "kupu", "katak"];
  const FRUIT = ["apel", "jeruk", "pisang", "anggur", "semangka", "stroberi", "pir", "ceri", "nanas", "wortel"];
  const RIDE = ["mobil", "bus", "kapal", "roket", "pesawat", "kereta", "truk", "sepeda", "heli", "balonudara"];
  const big = (list) => (ws, p) => pic(list[p], 297, 455, 440) + label(name(list[p]));
  const SAMPLE = ["kucing", "apel", "ikan", "mobil", "rumah", "bunga", "kupu", "payung", "katak", "stroberi"];
  const sample = (ws, p) => box(197, 172, 200, 165, 20, 2.5) + text(120, 262, "Contoh", 16, 'font-weight="600"') + pic(SAMPLE[p], 297, 255, 135, "asli") + pic(SAMPLE[p], 297, 565, 360);
  function findshape(ws, p, r) {
    const kinds = ["circle", "square", "triangle", "star", "heart"], target = kinds[p % 5], others = kinds.filter((k) => k !== target);
    const n = 5 + (p % 4), cells = r.shuffle(range(n).map(() => target).concat(range(20 - n).map(() => r.pick(others))));
    return text(245, 215, "Warnai hanya:", 18, 'font-weight="600"') + P.shape(target, 355, 208, 28, O) +
      cells.map((k, i) => P.shape(k, 105 + (i % 4) * 128, 295 + Math.floor(i / 4) * 106, 40, O)).join("");
  }
  const PIXEL = [
    ["Hati", "01100110 11111111 11111111 11111111 01111110 00111100 00011000 00000000"],
    ["Pohon", "00011000 00111100 01111110 11111111 00111100 00022000 00022000 33333333"],
    ["Rumah", "00011000 00111100 01111110 11111111 02222220 02233220 02233220 02233220"],
    ["Ikan", "00000000 20011100 22111110 22211311 22111111 20011110 00001100 00000000"],
    ["Apel", "00003000 00030000 01101100 11111110 11111110 11111110 01111100 00101000"],
    ["Jamur", "00111100 01131110 11111311 13111111 11111111 00222200 00222200 00222200"],
    ["Bunga", "00101000 01111100 00121000 01111100 00103000 33003033 03333330 00033000"],
    ["Perahu", "00031000 00031100 00031110 00031111 00030000 22222222 02222220 33333333"],
    ["Bintang", "00011000 00011000 11111111 01111110 00111100 01111110 01100110 11000011"],
    ["Bebek", "00111000 00131200 00111220 10011000 11111100 11111100 01111000 00202000"]
  ];
  function bynumber(ws, p, r) {
    const [title, art] = PIXEL[p], rows = art.split(" "), hues = r.shuffle(PALETTE).slice(0, 3);
    const used = [...new Set(art.replace(/[0 ]/g, ""))].sort();
    let s = used.map((v, i) => { const x = 297 + (i - (used.length - 1) / 2) * 130; return dot(x - 20, 205, 25, hues[v - 1]) + text(x + 28, 215, "= " + v, 24, 'font-weight="600"'); }).join("");
    rows.forEach((row, j) => [...row].forEach((v, i) => {
      const x = 83 + i * 53.5, y = 255 + j * 63;
      s += `<rect x="${x}" y="${y}" width="53.5" height="63" fill="#fff" stroke="${SOFT}" stroke-width="1.5"/>` + (v === "0" ? "" : text(x + 26.7, y + 39, v, 19));
    }));
    return s + label(title, 785, 16);
  }
  function bycolor(ws, p, r) {
    const kinds = r.shuffle(["circle", "square", "triangle", "star", "heart", "diamond"]).slice(0, p < 5 ? 3 : 4), hues = r.shuffle(PALETTE);
    let s = box(70, 172, 455, 90, 18, 2.5) + kinds.map((k, i) => P.shape(k, 297 + (i - (kinds.length - 1) / 2) * 105, 217, 30, solid(hues[i]) )).join("");
    const cells = r.shuffle(range(16).map((i) => kinds[i % kinds.length]));
    return s + cells.map((k, i) => P.shape(k, 105 + (i % 4) * 128 + r.int(-8, 8), 325 + Math.floor(i / 4) * 132, r.int(34, 50), O)).join("");
  }
  function mandala(ws, p) {
    const n = 6 + (p % 5) * 2, cx = 297, cy = 475;
    const ring = (count, body, offset = 0) => range(count).map((i) => `<g transform="rotate(${(360 / count) * i + offset} ${cx} ${cy})">${body}</g>`).join("");
    const petal = (len, w) => p >= 5
      ? path(`M${cx} ${cy}L${cx - w} ${cy - len * 0.65}L${cx} ${cy - len}L${cx + w} ${cy - len * 0.65}Z`)
      : path(`M${cx} ${cy}C${cx - w * 1.6} ${cy - len * 0.55} ${cx - w} ${cy - len} ${cx} ${cy - len}S${cx + w * 1.6} ${cy - len * 0.55} ${cx} ${cy}Z`);
    const w = Math.min(60, 330 / n);
    return ci(cx, cy, 235) + ring(n, ci(cx, cy - 205, Math.min(24, 300 / n)), 180 / n) + ring(n, petal(180, w)) + ring(n, petal(112, w * 0.7), 180 / n) + ci(cx, cy, 52) + (p % 2 ? P.shape("star", cx, cy, 36, O) : ci(cx, cy, 22));
  }
  const COLOR_NAMES = [["MERAH", "#f4605f"], ["BIRU", "#4a9cf0"], ["KUNING", "#ffd13b"], ["HIJAU", "#62bd55"], ["UNGU", "#9d6fe8"], ["ORANYE", "#ff9a45"], ["COKELAT", "#a8764c"], ["MERAH MUDA", "#f58bb8"]];
  function bigsmall(ws, p, r) {
    const [a, b] = r.shuffle(COLOR_NAMES).slice(0, 2), kind = ["circle", "square", "triangle", "star", "heart", "apple", "balloon", "fish", "flower", "diamond"][p];
    let s = box(60, 172, 475, 100, 18, 2.5) + P.shape(kind, 112, 222, 34, solid(a[1])) + text(215, 230, "besar", 18) + P.shape(kind, 355, 222, 17, solid(b[1])) + text(445, 230, "kecil", 18);
    const sizes = r.shuffle(range(12).map((i) => (i < 5 + (p % 3) ? 52 : 26)));
    return s + sizes.map((z, i) => P.shape(kind, 130 + (i % 3) * 168 + r.int(-14, 14), 340 + Math.floor(i / 3) * 128, z, O)).join("");
  }
  const MIX = [["#f4605f", "#ffd13b"], ["#ffd13b", "#4a9cf0"], ["#f4605f", "#4a9cf0"], ["#f4605f", "#ffffff"], ["#4a9cf0", "#ffffff"], ["#ffd13b", "#ffffff"], ["#f4605f", "#3b3442"], ["#ffd13b", "#f4605f"], ["#62bd55", "#ffffff"], ["#ffffff", "#3b3442"]];
  function mix(ws, p) {
    return range(4).map((i) => {
      const [a, b] = MIX[(p + i * 3) % MIX.length], y = 245 + i * 140;
      const paint = (x, c) => `<circle cx="${x}" cy="${y}" r="46" fill="${c}" stroke="${INK}" stroke-width="3"/>`;
      const nm = (c) => ({ "#f4605f": "merah", "#ffd13b": "kuning", "#4a9cf0": "biru", "#62bd55": "hijau", "#ffffff": "putih", "#3b3442": "hitam" })[c];
      return text(100, y + 66, nm(a), 14) + text(260, y + 66, nm(b), 14) + paint(100, a) + text(180, y + 15, "+", 42, 'font-weight="700"') + paint(260, b) + text(340, y + 15, "=", 42, 'font-weight="700"') + paint(425, "#ffffff") + line(487, y + 28, 555, y + 28, INK, 2.5);
    }).join("");
  }
  function namecolor(ws, p, r) {
    const list = r.shuffle(COLOR_NAMES).slice(0, 6);
    let s = COLOR_NAMES.map(([w, c], i) => { const x = 105 + (i % 4) * 128, y = 190 + Math.floor(i / 4) * 40; return dot(x - 45, y, 12, c) + `<text x="${x - 26}" y="${y + 5}" font-size="12" font-weight="600">${w}</text>`; }).join("");
    return s + list.map(([w], i) => {
      const x = 130 + (i % 3) * 168, y = 360 + Math.floor(i / 2 / 1.5) * 235;
      return pic(["balon", "bunga", "hati", "bintang", "apel", "ikan", "bola", "payung", "kupu", "rumah"][p], x, y, 125) + text(x, y + 105, w, 18, 'font-weight="600"');
    }).join("");
  }

  /* ====================== ANGKA ====================== */
  function choose(ws, p, r) {
    const max = p < 4 ? 5 : 10;
    const ns = r.shuffle(range(max).map((i) => i + 1)).slice(0, 4), shapes = r.shuffle(POOL);
    return ns.map((n, i) => {
      const y = 245 + i * 140, opts = r.shuffle([n, ...r.shuffle(range(max).map((k) => k + 1).filter((k) => k !== n)).slice(0, 2)]);
      return box(40, y - 62, 300, 124, 18, 2, FAINT) + group(shapes[i], n, 190, y, n > 5 ? 21 : 24, 5, solid(HUE[shapes[i]])) +
        opts.map((v, k) => `<circle cx="${385 + k * 72}" cy="${y}" r="30" ${outline(2.5)}/>` + text(385 + k * 72, y + 10, v, 28, 'font-weight="600"')).join("");
    }).join("");
  }

  /* ====================== HURUF ====================== */
  const WORDPIC = [["apel", "APEL"], ["bola", "BOLA"], ["ikan", "IKAN"], ["kucing", "KUCING"], ["gajah", "GAJAH"], ["mobil", "MOBIL"], ["rumah", "RUMAH"], ["topi", "TOPI"], ["buku", "BUKU"], ["payung", "PAYUNG"], ["jeruk", "JERUK"], ["semangka", "SEMANGKA"], ["pisang", "PISANG"], ["wortel", "WORTEL"], ["katak", "KATAK"], ["bunga", "BUNGA"], ["nanas", "NANAS"], ["hati", "HATI"], ["roket", "ROKET"], ["pohon", "POHON"], ["bebek", "BEBEK"], ["balon", "BALON"], ["kapal", "KAPAL"], ["gelas", "GELAS"], ["awan", "AWAN"], ["telur", "TELUR"]];
  const wp = (id) => WORDPIC.find((w) => w[0] === id);
  const BIG = ["apel", "bola", "ikan", "kucing", "mobil", "pisang", "semangka", "topi", "gajah", "rumah"];
  function bigletter(ws, p) {
    const [id, w] = wp(BIG[p]);
    return `<text x="200" y="600" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="390" font-weight="600" fill="#fff" stroke="${INK}" stroke-width="3.5">${w[0]}</text>` +
      pic(id, 440, 320, 180) + label(`${w[0]} untuk ${name(id)}`, 725, 28);
  }
  const EASY = ["LI", "TH", "EF", "VX", "OC", "UJ", "AM", "NZ", "PD", "BR"];
  function easyletter(ws, p) {
    return EASY[p].split("").map((c, i) => glyph(165 + i * 265, 440, c, 250, true) + dot(165 + i * 265, 478, 5, SOFT)).join("") + writeRow(610, EASY[p][0], 5, 92) + writeRow(745, EASY[p][1], 5, 92);
  }
  function vowel(ws, p, r) {
    const v = "AIUEOaiueo"[p];
    const pool = p < 5 ? "AIUEO" : "aiueo";
    const others = pool.replace(v, "").split("");
    const mixed = r.shuffle([v, v, v, ...range(5).map(() => r.pick(others))]);
    return glyph(297, 420, v, 240, true) + writeRow(550, v, 5, 100) + text(297, 612, `Lingkari semua huruf ${v}`, 18, 'font-weight="600"') +
      mixed.map((c, i) => `<circle cx="${82 + i * 61.5}" cy="690" r="27" ${outline(2)}/>` + text(82 + i * 61.5, 700, c, 28)).join("");
  }
  const LOWER = ["abc", "def", "ghi", "jkl", "mno", "pqr", "stu", "vwx", "yz", "aiueo"];
  function lower(ws, p) {
    const set = LOWER[p].split("");
    return set.map((c, i) => writeRow(set.length > 3 ? 260 + i * 122 : set.length === 2 ? 370 + i * 250 : 305 + i * 200, c, 5, set.length > 3 ? 88 : 122)).join("");
  }
  function initial(ws, p, r) {
    const list = r.shuffle(WORDPIC).slice(0, 4);
    return list.map(([id, w], i) => {
      const y = 245 + i * 140, wrong = r.shuffle("ABDGHKMNPRSTWJ".split("").filter((c) => c !== w[0])).slice(0, 2);
      return box(45, y - 62, 150, 124, 18, 2, FAINT) + pic(id, 120, y, 92) + r.shuffle([w[0], ...wrong]).map((c, k) => `<circle cx="${290 + k * 105}" cy="${y}" r="38" ${outline(2.5)}/>` + text(290 + k * 105, y + 13, c, 36, 'font-weight="600"')).join("");
    }).join("");
  }
  function casematch(ws, p, r) {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const set = p < 5 ? letters.slice(p * 5, p * 5 + 5).split("") : r.shuffle(letters.split("")).slice(0, 5);
    const right = derange(r, set);
    return set.map((c, i) => {
      const y = 240 + i * 120;
      return text(130, y + 24, c, 70, 'font-weight="600"') + dot(215, y, 8) + dot(380, y, 8) + text(465, y + 20, right[i].toLowerCase(), 70, 'font-weight="600"');
    }).join("");
  }
  const FIND = [["A", "VHKN"], ["O", "CQDG"], ["B", "DPRE"], ["M", "NWHK"], ["E", "FLBH"], ["S", "ZCGO"], ["T", "ILFY"], ["b", "dpqh"], ["d", "bpqa"], ["n", "mhur"]];
  function findletter(ws, p, r) {
    const [t, others] = FIND[p], n = 7 + (p % 4);
    const cells = r.shuffle(range(n).map(() => t).concat(range(30 - n).map(() => r.pick(others.split("")))));
    return text(255, 222, "Lingkari semua huruf", 19, 'font-weight="600"') + box(372, 178, 66, 66, 16) + text(405, 227, t, 44, 'font-weight="600"') +
      cells.map((c, i) => text(100 + (i % 5) * 99, 305 + Math.floor(i / 5) * 90, c, 46)).join("");
  }
  function missing(ws, p, r) {
    const list = r.shuffle(WORDPIC.filter((w) => w[1].length <= 6)).slice(0, 4);
    return list.map(([id, w], i) => {
      const y = 245 + i * 140, holes = r.shuffle(range(w.length)).slice(0, p < 5 ? 1 : 2), size = Math.min(54, 360 / w.length - 6);
      return pic(id, 100, y, 92) + w.split("").map((c, k) => { const x = 180 + k * (size + 8); return box(x, y - 32, size, 64, 10, holes.includes(k) ? 3 : 1.5, holes.includes(k) ? INK : FAINT) + (holes.includes(k) ? "" : text(x + size / 2, y + 13, c, 34, 'font-weight="600"')); }).join("");
    }).join("");
  }
  function abc(ws, p, r) {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return range(5).map((row) => {
      const start = p < 4 ? (p * 5 + row) % 21 : r.int(0, 20), y = 230 + row * 120, holes = r.shuffle([1, 2, 3, 4, 5]).slice(0, p < 5 ? 2 : 3);
      return range(6).map((i) => box(48 + i * 85, y - 38, 74, 76, 14, 2.5) + (holes.includes(i) ? "" : text(85 + i * 85, y + 15, letters[start + i], 42, 'font-weight="600"'))).join("");
    }).join("");
  }
  function syllable(ws, p) {
    const c = "BCDKLMNPST"[p];
    return ["a", "i", "u", "e", "o"].map((v, row) => {
      const y = 265 + row * 122, s = c.toLowerCase() + v;
      return line(40, y, 555, y, FAINT, 2) + text(100, y - 12, s, 62, 'font-weight="600"') + range(3).map((k) => glyph(235 + k * 125, y - 12, s, 62, true)).join("");
    }).join("");
  }
  const SPLIT = { bola: "bo la", topi: "to pi", buku: "bu ku", apel: "a pel", ikan: "i kan", gelas: "ge las", payung: "pa yung", mobil: "mo bil", rumah: "ru mah", nanas: "na nas", katak: "ka tak", gajah: "ga jah", pohon: "po hon", bunga: "bu nga", jeruk: "je ruk", kapal: "ka pal", balon: "ba lon", awan: "a wan", hati: "ha ti", telur: "te lur", bebek: "be bek", pisang: "pi sang", wortel: "wor tel", roket: "ro ket", kucing: "ku cing" };
  function combine(ws, p, r) {
    const ids = r.shuffle(Object.keys(SPLIT)).slice(0, 3);
    return ids.map((id, i) => {
      const y = 265 + i * 190, [a, b] = SPLIT[id].split(" ");
      const tile = (x, t) => box(x, y - 48, 110, 80, 16, 2.5) + text(x + 55, y + 8, t, 42, 'font-weight="600"');
      return pic(id, 100, y - 10, 100) + tile(180, a) + text(312, y + 6, "+", 38, 'font-weight="700"') + tile(335, b) + text(480, y + 6, "=", 38, 'font-weight="700"') + line(180, y + 105, 450, y + 105, INK, 2.5);
    }).join("");
  }
  function wordmatch(ws, p, r) {
    const list = r.shuffle(WORDPIC).slice(0, p < 4 ? 3 : 4), right = derange(r, list), h = 540 / list.length;
    return list.map(([, w], i) => {
      const y = 205 + h * i + h / 2;
      return text(135, y + 10, w, w.length > 6 ? 28 : 36, 'font-weight="600"') + dot(250, y, 8) + dot(380, y, 8) + pic(right[i][0], 470, y, 105);
    }).join("");
  }
  function copyword(ws, p, r) {
    const list = r.shuffle(WORDPIC.filter((w) => w[1].length <= 6)).slice(0, 3);
    return list.map(([id, w], i) => {
      const y = 190 + i * 195;
      return pic(id, 105, y + 72, 105) + text(365, y + 55, w, 50, 'font-weight="600" letter-spacing="6"') + glyph(365, y + 120, w, 50, true).replace("<text", '<text letter-spacing="6"') + line(190, y + 170, 545, y + 170, INK, 2);
    }).join("");
  }

  /* ====================== LOGIKA ====================== */
  function odd(ws, p, r) {
    return range(4).map((row) => {
      const y = 245 + row * 140, at = r.int(0, 3), two = r.shuffle(p % 2 ? FRUIT : ANIMALS).slice(0, 2), shape = r.pick(POOL), other = r.pick(POOL.filter((k) => k !== shape));
      return box(40, y - 62, 515, 124, 18, 2, FAINT) + range(4).map((i) => {
        const x = 105 + i * 128, diff = i === at;
        if (p < 3) return pic(two[diff ? 1 : 0], x, y, 90, "asli");
        if (p < 5) return P.shape(diff ? other : shape, x, y, 42, solid(HUE[shape]));
        if (p < 7) return P.shape(shape, x, y, diff ? 24 : 44, solid(HUE[shape]));
        const shapeOf = pic(["bebek", "ikan", "truk", "pesawat", "kura"][(p + row) % 5], x, y, 92, "asli");
        return diff ? `<g transform="translate(${2 * x} 0) scale(-1 1)">${shapeOf}</g>` : shapeOf;
      }).join("");
    }).join("");
  }
  function order(ws, p, r) {
    const list = r.shuffle(p % 2 ? ANIMALS : FRUIT).slice(0, 3);
    return list.map((id, row) => {
      const y = 265 + row * 190, sizes = r.shuffle(p < 5 ? [60, 95, 135] : [75, 100, 128]);
      return sizes.map((z, i) => pic(id, 125 + i * 172, y - 25 + (135 - z) / 4, z, "asli") + box(98 + i * 172, y + 52, 54, 46, 10, 2.5)).join("");
    }).join("");
  }
  function solve(g, n, bw, bh, i = 0) {
    if (i === n * n) return 1;
    if (g[i] >= 0) return solve(g, n, bw, bh, i + 1);
    const x = i % n, y = Math.floor(i / n);
    let found = 0;
    for (let v = 0; v < n && found < 2; v++) {
      const clash = range(n).some((k) => g[y * n + k] === v || g[k * n + x] === v) ||
        (bw > 0 && range(bh).some((j) => range(bw).some((k) => g[(y - (y % bh) + j) * n + x - (x % bw) + k] === v)));
      if (clash) continue;
      g[i] = v; found += solve(g, n, bw, bh, i + 1); g[i] = -1;
    }
    return found;
  }
  function sudoku(ws, p, r) {
    const n = p < 4 ? 3 : 4, bw = n === 4 ? 2 : 0, bh = bw;
    const symbols = r.shuffle(["apel", "bintang", "bunga", "ikan", "bola", "hati", "rumah", "balon"]).slice(0, n);
    const base = n === 3 ? [0, 1, 2, 1, 2, 0, 2, 0, 1] : [0, 1, 2, 3, 2, 3, 0, 1, 1, 0, 3, 2, 3, 2, 1, 0];
    const rename = r.shuffle(range(n));
    const full = base.map((v) => rename[v]), g = full.slice(), want = n === 3 ? 2 + Math.floor(p / 2) : 4 + (p - 4);
    let removed = 0;
    for (const i of r.shuffle(range(n * n))) {
      if (removed >= want) break;
      const keep = g[i]; g[i] = -1;
      if (solve(g.slice(), n, bw, bh) === 1) removed++; else g[i] = keep;
    }
    const cell = n === 3 ? 120 : 98, x0 = 297 - (n * cell) / 2, y0 = 190;
    let s = "";
    g.forEach((v, i) => { const x = x0 + (i % n) * cell, y = y0 + Math.floor(i / n) * cell; s += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="#fff" stroke="${SOFT}" stroke-width="1.5"/>` + (v >= 0 ? pic(symbols[v], x + cell / 2, y + cell / 2, cell * 0.66, "asli") : ""); });
    s += box(x0, y0, n * cell, n * cell, 4, 4);
    if (n === 4) s += line(297, y0, 297, y0 + n * cell, INK, 4) + line(x0, y0 + 2 * cell, x0 + n * cell, y0 + 2 * cell, INK, 4);
    return s + text(297, 645, "Pilihan gambar:", 16) + symbols.map((id, i) => pic(id, 297 + (i - (n - 1) / 2) * 100, 715, 72, "asli")).join("");
  }
  const ARROW = { up: [0, -1, 0], right: [1, 0, 90], down: [0, 1, 180], left: [-1, 0, 270] };
  const arrow = (x, y, dir, s = 1) => `<path transform="translate(${x} ${y}) rotate(${ARROW[dir][2]}) scale(${s})" d="M0-17 15 2H6V17H-6V2H-15Z" fill="${INK}"/>`;
  function follow(ws, p, r) {
    const n = 5, cell = 82, x0 = 297 - 205, y0 = 290, len = 3 + Math.floor(p / 2);
    let x = r.int(1, 3), y = r.int(1, 3);
    const sx = x, sy = y, steps = [], seen = new Set([x + "," + y]);
    for (let k = 0; k < len; k++) {
      const opts = r.shuffle(Object.keys(ARROW)).filter((d) => { const i = x + ARROW[d][0], j = y + ARROW[d][1]; return i >= 0 && j >= 0 && i < n && j < n && !seen.has(i + "," + j); });
      if (!opts.length) break;
      steps.push(opts[0]); x += ARROW[opts[0]][0]; y += ARROW[opts[0]][1]; seen.add(x + "," + y);
    }
    let s = steps.map((d, i) => { const ax = 297 + (i - (steps.length - 1) / 2) * 60; return box(ax - 26, 178, 52, 52, 12, 2) + arrow(ax, 204, d); }).join("") + text(297, 262, "Mulai dari anak ayam, ikuti panahnya.", 15);
    for (let i = 0; i < n * n; i++) s += box(x0 + (i % n) * cell + 3, y0 + Math.floor(i / n) * cell + 3, cell - 6, cell - 6, 14, 2.5);
    return s + pic("anakayam", x0 + sx * cell + cell / 2, y0 + sy * cell + cell / 2, 60, "asli") + label("Warnai kotak tempat berhenti.", 752, 17);
  }
  function twin(ws, p, r) {
    const flip = ["bebek", "ikan", "mobil", "kapal", "truk", "gajah", "pesawat", "anjing"];
    const list = p < 5 ? r.shuffle(ANIMALS.concat(FRUIT)).slice(0, 4) : r.shuffle(flip.slice(0, 7)).slice(0, 4);
    return list.map((id, row) => {
      const y = 245 + row * 140, hues = r.shuffle(PALETTE.filter((h) => h !== P.picColor(id))).slice(0, 2);
      const mirrored = (x) => `<g transform="translate(${2 * x} 0) scale(-1 1)">${pic(id, x, y, 88, "asli")}</g>`;
      const opts = r.shuffle([(x) => pic(id, x, y, 88, "asli"), (x) => (p < 5 ? pic(id, x, y, 88, hues[0]) : mirrored(x)), (x) => pic(id, x, y, 88, hues[1])]);
      return box(45, y - 62, 128, 124, 18, 3.5) + pic(id, 109, y, 88, "asli") + box(200, y - 62, 355, 124, 18, 2, FAINT) + opts.map((f, k) => f(262 + k * 115)).join("");
    }).join("");
  }
  function mirror(ws, p, r) {
    const half = 4, rows = 7, cell = 62, x0 = 297 - half * cell, y0 = 215, filled = new Set();
    const want = 5 + p;
    let cur = [half - 1, r.int(1, 5)];
    while (filled.size < want) {
      filled.add(cur.join(","));
      const [i, j] = r.pick([...filled]).split(",").map(Number), d = r.pick([[1, 0], [-1, 0], [0, 1], [0, -1]]);
      cur = [Math.max(0, Math.min(half - 1, i + d[0])), Math.max(0, Math.min(rows - 1, j + d[1]))];
    }
    const hue = PALETTE[p % PALETTE.length];
    let s = "";
    for (let j = 0; j < rows; j++) for (let i = 0; i < half * 2; i++) s += `<rect x="${x0 + i * cell}" y="${y0 + j * cell}" width="${cell}" height="${cell}" fill="${i < half && filled.has(i + "," + j) ? hue : "#fff"}" stroke="${SOFT}" stroke-width="1.5"/>`;
    return s + line(297, y0 - 18, 297, y0 + rows * cell + 18, INK, 4, 'stroke-dasharray="10 8"') + label("Kiri sudah jadi, lengkapi sisi kanan.", 705, 17);
  }

  Object.assign(K.BUILD, {
    rain, arches, loops, spiral, castle, shapetrace, picturetrace, road, maze, cut, connect,
    animals: big(ANIMALS), fruits: big(FRUIT), vehicles: big(RIDE), sample, findshape, bynumber, bycolor, mandala, bigsmall, mix, namecolor,
    choose, bigletter, easyletter, vowel, lower, initial, casematch, findletter, missing, abc, syllable, combine, wordmatch, copyword,
    odd, order, sudoku, follow, twin, mirror
  });
  Object.assign(K.INSTRUCTION, {
    rain: "Tarik garis dari awan ke bawah.", arches: "Ikuti lengkungan dari titik ke bintang.", loops: "Ikuti putaran keriting dari titik ke bintang.",
    spiral: "Ikuti garis memutar dari titik ke bintang.", castle: "Ikuti garis menara dari titik ke bintang.", shapetrace: "Tebalkan setiap bentuk.",
    picturetrace: "Tebalkan gambar mengikuti garis putus-putus.", road: "Antar sampai tujuan. Jangan keluar dari jalan.", maze: "Cari jalan keluar dari labirin.",
    cut: "Gunting mengikuti garis putus-putus. Dampingi, ya, Bunda.", connect: "Hubungkan titik berurutan, lalu kembali ke angka 1.",
    animals: "Warnai hewannya.", fruits: "Warnai gambarnya.", vehicles: "Warnai kendaraannya.", sample: "Warnai sama seperti contoh.",
    findshape: "Cari bentuk yang diminta, lalu warnai.", bynumber: "Warnai kotak sesuai angkanya.", bycolor: "Warnai tiap bentuk sesuai contoh di atas.",
    mandala: "Warnai pola bundar ini sesukamu.", bigsmall: "Warnai bentuk besar dan kecil sesuai contoh.", mix: "Campur dua warna. Warna apa hasilnya?",
    namecolor: "Bacakan namanya, lalu warnai sesuai nama warna.", choose: "Hitung, lalu lingkari angka yang benar.",
    bigletter: "Warnai huruf besar dan gambarnya.", easyletter: "Tebalkan huruf dari atas ke bawah.", vowel: "Tebalkan huruf vokal, lalu cari temannya.",
    lower: "Tebalkan huruf kecil.", initial: "Gambar ini diawali huruf apa? Lingkari.", casematch: "Pasangkan huruf besar dengan huruf kecilnya.",
    findletter: "Cari huruf yang sama, lalu lingkari.", missing: "Tulis huruf yang hilang.", abc: "Isi huruf yang kosong sesuai urutan abjad.",
    syllable: "Baca suku katanya, lalu tebalkan.", combine: "Gabungkan dua suku kata, lalu tulis.", wordmatch: "Tarik garis dari kata ke gambarnya.",
    copyword: "Baca, tebalkan, lalu tulis sendiri.", odd: "Lingkari satu yang berbeda di tiap baris.", order: "Tulis 1 untuk paling kecil, 3 untuk paling besar.",
    sudoku: "Isi kotak kosong. Tiap baris dan kolom tidak boleh kembar.", follow: "Ikuti urutan panah.", twin: "Lingkari gambar yang sama persis.", mirror: "Warnai sisi kanan seperti bayangan cermin."
  });

  /* gambar kecil di kartu */
  const st = `fill="#fff" stroke="${INK}" stroke-width="2.500"`;
  const t = (x, y, v, s = 30) => text(x, y, v, s, 'font-weight="600"');
  const tr = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const two = (a, b, mode = "asli") => pic(a, 36, 40, 52, mode) + pic(b, 84, 40, 52, mode);
  Object.assign(K.THUMB, {
    rain: () => pic("awan", 60, 18, 56, "asli") + tr("M40 36V74M60 36V74M80 36V74"),
    arches: () => tr("M14 56q15-36 30 0t30 0 30 0"),
    loops: () => tr(curve((u) => { const a = u * Math.PI * 6; return [22 + u * 72 - 11 * Math.sin(a), 40 + 17 * Math.cos(a)]; }, 90)),
    spiral: () => tr(curve((u) => { const a = u * Math.PI * 5, r = 3 + u * 31; return [60 + Math.cos(a) * r, 40 + Math.sin(a) * r]; }, 90)),
    castle: () => tr("M12 58V24H34V58H56V24H78V58H108"),
    shapetrace: () => tr("M20 20h30v36H20ZM84 14l22 44H62Z"),
    picturetrace: () => pic("rumah", 60, 40, 70, "putus"),
    road: () => `<path d="M30 26q30 18 60 0M30 54q30 18 60 0" fill="none" stroke="${INK}" stroke-width="3"/>` + pic("kelinci", 18, 42, 30, "asli") + pic("wortel", 104, 42, 30, "asli"),
    maze: () => `<path d="M32 12H92V68H32V30M32 12v4M52 12v34M52 46H72V28H92M72 68V58" fill="none" stroke="${INK}" stroke-width="3.5"/>`,
    cut: () => scissors(34, 40) + `<path d="M58 40H108" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6"/>`,
    connect: () => [[60, 12, 1], [92, 66, 2], [28, 66, 3]].map(([x, y, n]) => dot(x, y, 5) + t(x + 12, y + 4, n, 13)).join("") + tr("M60 12 92 66H28"),
    animals: () => two("kucing", "gajah", "#fff"), fruits: () => two("apel", "pisang", "#fff"), vehicles: () => two("mobil", "kapal", "#fff"),
    sample: () => pic("ikan", 36, 40, 50, "asli") + pic("ikan", 86, 40, 50, "#fff"),
    findshape: () => P.shape("star", 26, 40, 16, solid("#ffd13b")) + P.shape("circle", 62, 40, 14, st) + P.shape("star", 96, 40, 16, st),
    bynumber: () => range(6).map((i) => `<rect x="${36 + (i % 3) * 17}" y="${22 + Math.floor(i / 3) * 18}" width="17" height="18" ${st}/>` + t(44.5 + (i % 3) * 17, 35 + Math.floor(i / 3) * 18, 1 + (i % 2), 11)).join(""),
    bycolor: () => P.shape("circle", 24, 40, 13, solid("#f4605f")) + P.shape("square", 54, 40, 13, solid("#4a9cf0")) + P.shape("circle", 88, 40, 18, st),
    mandala: () => range(8).map((i) => `<ellipse cx="60" cy="22" rx="8" ry="17" transform="rotate(${i * 45} 60 40)" ${st}/>`).join("") + dot(60, 40, 8, "#ffd13b"),
    bigsmall: () => P.shape("heart", 40, 40, 28, solid("#f4605f")) + P.shape("heart", 90, 46, 13, solid("#4a9cf0")),
    mix: () => dot(22, 40, 14, "#f4605f") + t(45, 48, "+", 22) + dot(68, 40, 14, "#ffd13b") + t(88, 48, "=", 22) + `<circle cx="108" cy="40" r="11" ${st}/>`,
    namecolor: () => pic("balon", 32, 40, 56, "#fff") + t(84, 46, "BIRU", 18),
    choose: () => [20, 40].map((x) => P.shape("apple", x, 40, 10, solid("#f4605f"))).join("") + `<circle cx="72" cy="40" r="13" ${st}/>` + t(72, 46, "2", 16) + t(102, 46, "3", 16),
    bigletter: () => t(40, 62, "A", 62) + pic("apel", 88, 40, 48, "asli"),
    easyletter: () => t(60, 56, "L I T", 34), vowel: () => t(60, 52, "a i u", 34), lower: () => t(60, 52, "a b c", 34),
    initial: () => pic("bola", 34, 40, 44, "asli") + t(82, 52, "B ?", 28),
    casematch: () => t(26, 52, "A", 34) + tr("M44 40H76") + t(94, 52, "a", 34),
    findletter: () => t(60, 36, "b d b", 22) + t(60, 66, "d b d", 22),
    missing: () => t(60, 52, "BO_A", 30), abc: () => t(60, 52, "A _ C", 32), syllable: () => t(60, 52, "ba bi", 30), combine: () => t(60, 50, "bo+la", 28),
    wordmatch: () => t(32, 47, "APEL", 18) + tr("M58 40H76") + pic("apel", 96, 40, 38, "asli"),
    copyword: () => t(60, 36, "TOPI", 24) + line(26, 62, 94, 62, INK, 2),
    odd: () => P.shape("circle", 24, 40, 13, solid("#58a8f5")) + P.shape("circle", 54, 40, 13, solid("#58a8f5")) + P.shape("square", 84, 40, 13, solid("#58a8f5")),
    order: () => pic("apel", 24, 48, 26, "asli") + pic("apel", 54, 44, 38, "asli") + pic("apel", 94, 38, 54, "asli"),
    sudoku: () => range(9).map((i) => `<rect x="${33 + (i % 3) * 18}" y="${13 + Math.floor(i / 3) * 18}" width="18" height="18" ${st}/>`).join("") + pic("bintang", 42, 22, 14, "asli") + pic("hati", 60, 40, 14, "asli") + t(78, 64, "?", 15),
    follow: () => arrow(30, 40, "right") + arrow(60, 40, "right") + arrow(90, 40, "down"),
    twin: () => pic("katak", 28, 40, 40, "asli") + t(60, 50, "=", 26) + t(92, 52, "?", 34),
    mirror: () => range(3).map((i) => `<rect x="${42 + (i % 2) * 2}" y="${14 + i * 18}" width="16" height="16" ${solid("#9d6fe8")}/><rect x="62" y="${14 + i * 18}" width="16" height="16" ${st}/>`).join("") + line(60, 8, 60, 72, INK, 2.5)
  });
})();
