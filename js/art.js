/* Ikon garis dan bentuk dasar (SVG, tanpa emoji). Lembar kerja ada di sheets.js. */
(function () {
  const P = window.PIPPOP;

  const ICONS = {
    home:     '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    sheet:    '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    code:     '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    game:     '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M8 10.5v4M6 12.500h4"/><circle cx="15.500" cy="11.500" r=".6"/><circle cx="17.800" cy="13.8" r=".6"/>',
    chart:    '<path d="M4 20V11M10 20V4M16 20v-6M22 20H2"/>',
    user:     '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.500 4.200-6 8-6s7 1.500 8 6"/>',
    search:   '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    arrow:    '<path d="M7 17 17 7M9 7h8v8"/>',
    heart:    '<path d="M12 20s-8-4.800-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6.200-8 11-8 11z"/>',
    star:     '<path d="m12 3 2.700 5.700 6.100.8-4.500 4.300 1.200 6.100L12 17l-5.500 2.900 1.200-6.100-4.500-4.300 6.100-.8z"/>',
    print:    '<path d="M7 8V3h10v5M7 18H4v-8h16v8h-3"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
    close:    '<path d="M6 6l12 12M18 6 6 18"/>',
    check:    '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
    play:     '<path d="M8 5.500v13l11-6.500z"/>',
    back:     '<path d="M15 5l-7 7 7 7"/>',
    up:       '<path d="M12 20V5M5.500 11.500 12 5l6.500 6.500"/>',
    down:     '<path d="M12 4v15M5.500 12.500 12 19l6.500-6.500"/>',
    left:     '<path d="M20 12H5M11.500 5.500 5 12l6.500 6.500"/>',
    right:    '<path d="M4 12h15M12.500 5.500 19 12l-6.500 6.500"/>',
    undo:     '<path d="M8 5 4 9l4 4"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    trash:    '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
    sound:    '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
    lock:     '<rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    moon:     '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',
    mute:     '<path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/>',
    book:     '<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
    eraser:   '<path d="m4 15 9.500-10 6.500 6.500-8.500 8.500H8zM9 9.500l6.500 6.500M12 20h9"/>',
    download: '<path d="M12 4v11M6.500 10.500 12 16l5.500-5.500M5 20h14"/>',
    drop:     '<path d="M12 3s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10 12 3 12 3z"/>',
    sun:      '<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.800 1.800M17.200 17.200 19 19M5 19l1.800-1.800M17.200 6.800 19 5"/>',
    music:    '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    musicoff: '<path d="M9 18V9M9 5l11-2v13M3 3l18 18"/><circle cx="6" cy="18" r="3"/>',
    bag:      '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>'
  };

  P.icon = (name, cls = "") =>
    `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  /* Bentuk pusat (0,0), radius r */
  P.shape = function (type, x, y, r, attrs) {
    const a = attrs || 'fill="none" stroke="#3b3442" stroke-width="3"';
    const t = `translate(${x} ${y}) scale(${r / 50})`;
    const ve = 'vector-effect="non-scaling-stroke"';
    switch (type) {
      case "circle":   return `<circle transform="${t}" r="48" ${a} ${ve}/>`;
      case "square":   return `<rect transform="${t}" x="-44" y="-44" width="88" height="88" rx="12" ${a} ${ve}/>`;
      case "triangle": return `<path transform="${t}" d="M0 -48 50 40H-50Z" stroke-linejoin="round" ${a} ${ve}/>`;
      case "star":     return `<path transform="${t}" d="M0-50 13-17 49-15 21 8 30 43 0 23-30 43-21 8-49-15-13-17Z" stroke-linejoin="round" ${a} ${ve}/>`;
      case "heart":    return `<path transform="${t}" d="M0 44C-30 24-50 6-50-16-50-34-37-46-23-46-12-46-4-40 0-30 4-40 12-46 23-46 37-46 50-34 50-16 50 6 30 24 0 44Z" ${a} ${ve}/>`;
      case "apple":    return `<g transform="${t}"><path d="M0-22C14-36 48-30 46 4 44 32 22 50 8 44 3 42-3 42-8 44-22 50-44 32-46 4-48-30-14-36 0-22Z" ${a} ${ve}/><path d="M0-22C0-34 4-42 12-48" fill="none" stroke="#6b4a32" stroke-width="3" ${ve}/></g>`;
      case "balloon":  return `<g transform="${t}"><ellipse cy="-6" rx="36" ry="43" ${a} ${ve}/><path d="M0 37-7 48H7Z" ${a} ${ve}/></g>`;
      case "fish":     return `<g transform="${t}"><path d="M-50 0Q-12-48 26 0-12 48-50 0Z M22 0 50-28V28Z" stroke-linejoin="round" ${a} ${ve}/><circle cx="-28" cy="-8" r="5" fill="#3b3442"/></g>`;
      case "flower":   return `<g transform="${t}">${[0, 72, 144, 216, 288].map((d) => `<circle transform="rotate(${d})" cy="-27" r="21" ${a} ${ve}/>`).join("")}<circle r="17" fill="#fff" stroke="#3b3442" stroke-width="2" ${ve}/></g>`;
      case "diamond":  return `<path transform="${t}" d="M0-50 38 0 0 50-38 0Z" stroke-linejoin="round" ${a} ${ve}/>`;
      default: return "";
    }
  };

})();
