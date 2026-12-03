/* Ikon fitur berwarna dan berwajah (SVG buatan sendiri, tanpa emoji). */
(function () {
  const P = window.PIPPOP;
  const Y = "#F4B20A", O = "#FF7443", T = "#4DBDB8", G = "#9DB83A", K = "#F28DB4", U = "#7F6DB0", B = "#58A8F5", INK = "#4A332B";

  const face = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-6" cy="-1" r="2.600" fill="${INK}"/><circle cx="6" cy="-1" r="2.600" fill="${INK}"/><path d="M-3.500 3.500Q0 7.500 3.500 3.500" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/><circle cx="-11" cy="4" r="2.800" fill="#EC5F8B" opacity=".6"/><circle cx="11" cy="4" r="2.800" fill="#EC5F8B" opacity=".6"/></g>`;
  const line = (d, c, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rect = (x, y, w, h, r, c, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${extra}/>`;
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const STAR = "M32 6 39.500 21.500 56.500 23.800 44 35.600 47.200 52.500 32 44.300 16.800 52.500 20 35.600 7.500 23.800 24.500 21.500Z";

  const ICONS = {
    beranda: () => `${rect(40, 10, 8, 16, 3, T)}${rect(12, 27, 40, 31, 9, Y)}<path d="M7 32 28 11q4-3.500 8 0L57 32q2 5-4 5H11q-6 0-4-5Z" fill="${O}"/>${face(32, 46, .95)}`,
    coret: () => `${line("M8 56q7-8 14-1t13 0", T, 4.500)}<g transform="rotate(40 34 28)"><path d="M25 15 31 3q3-3 6 0l6 12Z" fill="${K}"/>${rect(22, 13, 24, 39, 7, K)}${rect(22, 18, 24, 5, 0, "#fff", 'opacity=".55"')}${rect(22, 44, 24, 4, 0, "#fff", 'opacity=".55"')}${face(34, 31, .75)}</g>`,
    logika: () => `${rect(7, 33, 25, 25, 7, T)}${rect(33, 33, 25, 25, 7, Y)}${rect(11, 27, 7, 8, 3, T)}${rect(21, 27, 7, 8, 3, T)}${rect(18, 8, 28, 26, 8, U)}${rect(23, 3, 7, 8, 3, U)}${rect(34, 3, 7, 8, 3, U)}<g>${face(32, 20, .85)}</g>${line("M14 46h11m-5-5 5 5-5 5", "#fff", 3.500)}${line("M40 46h11m-5-5 5 5-5 5", "#fff", 3.500)}`,
    dongeng: () => `<path d="M4 17q15-8 28 2 13-10 28-2v37q-15-6-28 3-13-9-28-3Z" fill="${U}"/><path d="M9 16q12-5 22 3v31q-10-7-22-4Z" fill="#fff"/><path d="M55 16q-12-5-22 3v31q10-7 22-4Z" fill="#FFF3D6"/>${face(20, 31, .72)}${line("M39 27q6-3 11-2M39 35q6-3 11-2", G, 3)}<path d="m44 3 2.500 5 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8Z" fill="${Y}"/>`,
    main: () => `${line("M32 47q-7 6 0 13", U, 3)}<ellipse cx="32" cy="27" rx="22" ry="24" fill="${O}"/><path d="m28 50 4-4 4 4Z" fill="${O}"/><ellipse cx="21" cy="16" rx="4" ry="7" transform="rotate(35 21 16)" fill="#fff" opacity=".55"/>${face(32, 29, 1.15)}${dot(55, 48, 5, T)}${dot(9, 50, 4, Y)}`,
    progres: () => `<path d="${STAR}" fill="${Y}" stroke="${Y}" stroke-width="6" stroke-linejoin="round"/>${face(32, 32, .85)}`,
    profil: () => `${dot(11, 36, 6, "#FFC9A8")}${dot(53, 36, 6, "#FFC9A8")}${dot(32, 35, 23, "#FFD9BC")}<path d="M10 30Q12 9 33 11q20 0 22 21-14 0-22-12-7 11-23 10Z" fill="${INK}"/>${line("M32 11q-1-8 8-7", INK, 3.500)}${face(32, 40, 1.05)}`,
    promo: () => `${rect(10, 29, 44, 29, 7, T)}${rect(6, 20, 52, 14, 6, "#6FD0CB")}${rect(28, 20, 8, 38, 0, Y)}<path d="M32 20C14 22 12 5 22 6c8 1 9 8 10 14 1-6 2-13 10-14 10-1 8 16-10 14Z" fill="${K}"/>${face(19, 45, .55)}`,
    urutan: () => `${rect(5, 5, 54, 54, 16, U)}${line("M17 44V30q0-8 8-8h20", "#fff", 7)}${line("m37 12 11 10-11 10", "#fff", 7)}${face(41, 47, .7)}`,
    pola: () => `${dot(17, 19, 13, O)}<path d="M47 5 61 31H33Z" fill="${T}" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>${rect(5, 36, 25, 23, 7, Y)}${rect(35, 36, 24, 23, 11, K)}${face(47, 46, .62)}`,
    taman: () => `${line("M32 36v22", G, 5)}<path d="M31 54q-17 2-20-12 17-3 20 12ZM33 51q15 1 19-12-16-3-19 12Z" fill="${G}"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="32" cy="11" rx="9" ry="12" fill="${K}" transform="rotate(${a} 32 23)"/>`).join("")}${dot(32, 23, 12, Y)}${face(32, 23, .6)}`,
    warna: () => `${line("M20 38q-4 10 6 22M44 36q4 12-8 24", U, 2.500)}<ellipse cx="44" cy="22" rx="15" ry="17" fill="${T}"/><ellipse cx="20" cy="24" rx="16" ry="18" fill="${K}"/>${face(20, 25, .75)}${dot(50, 15, 3, "#fff")}`,
    sortir: () => `${dot(22, 21, 11, O)}<path d="m43 7 5 10 11 1.500-8 7.500 2 11-10-5.500-10 5.500 2-11-8-7.500 11-1.500Z" fill="${T}"/>${rect(10, 33, 44, 26, 9, Y)}${rect(5, 28, 54, 11, 5.500, "#FFC83D")}${face(32, 47, .85)}`,
    suara: () => `<path d="M8 24h9l17-14q5-2 5 3v38q0 5-5 3L17 40H8q-3 0-3-3V27q0-3 3-3Z" fill="${B}"/>${line("M46 23q7 9 0 18", O, 4.500)}${line("M53 15q13 17 0 34", Y, 4.500)}${face(24, 32, .68)}`,
    puzzle: () => `<path d="M10 20h13c-5-18 23-18 18 0h13v13c18-5 18 23 0 18v8H10Z" fill="${G}" stroke="${G}" stroke-width="3" stroke-linejoin="round"/>${face(32, 40, 1)}`,
    hitung: () => `${line("M32 20q0-9 7-14", INK, 4)}<ellipse cx="45" cy="9" rx="9" ry="5" transform="rotate(-22 45 9)" fill="${G}"/><path d="M32 20c9-9 27-4 26 15-1 17-14 28-22 24q-4-2-8 0C20 63 7 52 6 35 5 16 23 11 32 20Z" fill="#F4605F"/>${face(32, 39, 1.1)}`,
    pasangan: () => `<g transform="rotate(-12 22 32)">${rect(6, 11, 29, 40, 8, U)}${dot(20, 31, 6, "#fff")}</g><g transform="rotate(9 42 34)">${rect(25, 13, 32, 43, 8, Y)}${face(41, 35, .8)}</g>`
  };

  P.fun = (name, cls = "") => ICONS[name] ? `<svg class="fun ${cls}" viewBox="0 0 64 64" aria-hidden="true">${ICONS[name]()}</svg>` : "";
})();
