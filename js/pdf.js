/* Unduh paket worksheet sebagai PDF A4 (satu gambar per halaman, tanpa pustaka luar). */
(function () {
  const P = window.PIPPOP;
  const W = 1240, H = 1754;

  /* huruf disisipkan ke gambar; kalau tidak bisa dimuat (dibuka langsung dari file), pakai huruf perangkat */
  let fontCss;
  const loadFonts = () => fontCss || (fontCss = Promise.all([400, 500, 600].map(async (w) => {
    const blob = await (await fetch(`assets/fonts/poppins-${w}.woff2`)).blob();
    const url = await new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(blob); });
    return `@font-face{font-family:Poppins;font-weight:${w};src:url(${url})}`;
  })).then((a) => a.join("")).catch(() => ""));

  function toJpeg(svg) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = W; c.height = H;
        const g = c.getContext("2d");
        g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
        g.drawImage(img, 0, 0, W, H);
        const bin = atob(c.toDataURL("image/jpeg", 0.9).split(",")[1]);
        resolve(Uint8Array.from(bin, (ch) => ch.charCodeAt(0)));
      };
      img.onerror = reject;
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.replace("<svg ", `<svg width="${W}" height="${H}" `));
    });
  }

  function build(images) {
    const enc = new TextEncoder(), parts = [], offs = [];
    let len = 0;
    const put = (x) => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; put(`${n} 0 obj\n`); body(); put("\nendobj\n"); };
    const draw = "q 595 0 0 842 0 0 cm /I Do Q";
    const total = 2 + images.length * 3;
    put("%PDF-1.4\n");
    obj(1, () => put("<< /Type /Catalog /Pages 2 0 R >>"));
    obj(2, () => put(`<< /Type /Pages /Kids [${images.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}] /Count ${images.length} >>`));
    images.forEach((jpeg, i) => {
      const n = 3 + i * 3;
      obj(n, () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /I ${n + 1} 0 R >> >> /Contents ${n + 2} 0 R >>`));
      obj(n + 1, () => { put(`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`); put(jpeg); put("\nendstream"); });
      obj(n + 2, () => put(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`));
    });
    const xref = len;
    put(`xref\n0 ${total + 1}\n0000000000 65535 f \n`);
    for (let i = 1; i <= total; i++) put(String(offs[i]).padStart(10, "0") + " 00000 n \n");
    put(`trailer\n<< /Size ${total + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: "application/pdf" });
  }

  P.makePDF = async (ws, onPage) => {
    const css = await loadFonts(), images = [];
    for (let p = 0; p < P.SHEETS; p++) {
      if (onPage) onPage(p + 1);
      images.push(await toJpeg(P.sheetSVG(ws, p, css)));
    }
    return build(images);
  };
  P.downloadPDF = async (ws, onPage) => {
    const url = URL.createObjectURL(await P.makePDF(ws, onPage));
    const a = document.createElement("a");
    a.href = url;
    a.download = `PipPop - ${ws.title} (${P.SHEETS} lembar).pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };
})();
