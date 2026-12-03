/* PipPop Coret: mengerjakan worksheet langsung di layar. */
(function () {
  const P = window.PIPPOP;
  const INK = [["Merah", "#f4605f"], ["Oranye", "#ff9a45"], ["Kuning", "#ffd24a"], ["Hijau", "#62bd55"], ["Biru", "#3f9bf0"], ["Ungu", "#9d6fe8"]];
  const CROP = { x: 20, y: 162, w: 555, h: 640 };

  /* coretan tiap lembar disimpan selama aplikasi terbuka */
  const kept = {};

  P.renderDraw = function (view, ws, ctx, startPage = 0) {
    let page = startPage;
    const paperSVG = () => P.sheetSVG(ws, page).replace('viewBox="0 0 595 842"', `viewBox="${CROP.x} ${CROP.y} ${CROP.w} ${CROP.h}" preserveAspectRatio="xMidYMid meet"`);
    view.innerHTML = `
      <div class="play-head">
        <a class="round-btn" href="#/coret" aria-label="Kembali ke PipPop Coret">${P.icon("back")}</a>
        <div><h1>${ws.title}</h1><p>${P.instruction(ws)}</p></div>
        <button type="button" class="round-btn listen" aria-label="Dengarkan petunjuk">${P.icon("sound")}</button>
      </div>
      <div class="draw">
        <div class="paper">
          <div class="paper-art">${paperSVG()}</div>
          <canvas width="${CROP.w * 2}" height="${CROP.h * 2}" aria-label="Area mencoret"></canvas>
        </div>
        <div class="tools glass">
          <div class="pager" role="group" aria-label="Pindah lembar">
            <button type="button" class="round-btn" data-page="-1" aria-label="Lembar sebelumnya">${P.icon("back")}</button>
            <strong class="page-no" role="status"></strong>
            <button type="button" class="round-btn" data-page="1" aria-label="Lembar berikutnya">${P.icon("right")}</button>
          </div>
          <div class="swatches" role="group" aria-label="Warna">
            ${INK.map(([n, c], i) => `<button type="button" class="swatch ${i === 4 ? "on" : ""}" data-ink="${c}" style="--c:${c}" aria-label="${n}" aria-pressed="${i === 4}"></button>`).join("")}
          </div>
          <div class="row center">
            <button type="button" class="round-btn" data-tool="erase" aria-label="Penghapus" aria-pressed="false">${P.icon("eraser")}</button>
            <button type="button" class="round-btn" data-tool="clear" aria-label="Bersihkan semua">${P.icon("trash")}</button>
          </div>
          <button type="button" class="btn primary" data-tool="done">${P.icon("check")}Selesai</button>
          <p class="status" role="status"></p>
        </div>
      </div>`;
    const canvas = view.querySelector("canvas"), g = canvas.getContext("2d");
    const status = view.querySelector(".status");
    let ink = INK[4][1], erase = false, last = null, drew = false, pointer = null;
    const at = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * canvas.width, y: ((e.clientY - r.top) / r.height) * canvas.height };
    };
    const line = (a, b) => {
      g.globalCompositeOperation = erase ? "destination-out" : "source-over";
      g.strokeStyle = ink; g.lineWidth = erase ? 70 : 24; g.lineCap = g.lineJoin = "round";
      g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x + 0.01, b.y); g.stroke();
      if (!erase) drew = true;
    };
    canvas.addEventListener("pointerdown", (e) => {
      if (pointer !== null) return;
      pointer = e.pointerId;
      try { canvas.setPointerCapture(pointer); } catch (err) { /* abaikan */ }
      last = at(e); line(last, last);
    });
    canvas.addEventListener("pointermove", (e) => { if (e.pointerId !== pointer) return; const p = at(e); line(last, p); last = p; });
    const end = (e) => { if (e.pointerId === pointer) pointer = null; };
    canvas.addEventListener("pointerup", end); canvas.addEventListener("pointercancel", end);

    const key = () => ws.id + "#" + page;
    function showPage() {
      view.querySelector(".page-no").textContent = `${page + 1} / ${P.SHEETS}`;
      view.querySelector('[data-page="-1"]').disabled = page === 0;
      view.querySelector('[data-page="1"]').disabled = page === P.SHEETS - 1;
    }
    function turn(step) {
      const n = page + step;
      if (n < 0 || n >= P.SHEETS || pointer !== null) return;
      if (drew) kept[key()] = canvas.toDataURL(); else delete kept[key()];
      page = n;
      view.querySelector(".paper-art").innerHTML = paperSVG();
      g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, canvas.width, canvas.height);
      restore(); status.textContent = ""; showPage();
    }
    function restore() {
      const k = key();
      drew = !!kept[k];
      if (!drew) return;
      const img = new Image();
      img.onload = () => { if (k === key()) { g.globalCompositeOperation = "source-over"; g.drawImage(img, 0, 0); } };
      img.src = kept[k];
    }
    canvas.addEventListener("pointerup", () => { if (drew) kept[key()] = canvas.toDataURL(); });

    view.querySelector(".listen").addEventListener("click", () => P.sound.speak(P.instruction(ws), { force: true }));
    view.querySelector(".tools").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.page) return turn(Number(b.dataset.page));
      if (b.dataset.ink) { ink = b.dataset.ink; erase = false; }
      if (b.dataset.tool === "erase") erase = !erase;
      if (b.dataset.tool === "clear") { g.clearRect(0, 0, canvas.width, canvas.height); drew = false; delete kept[key()]; erase = false; status.textContent = ""; }
      if (b.dataset.tool === "done") {
        if (!drew) { status.textContent = "Coret dulu, yuk."; return; }
        const fresh = P.store.finishDrawing(key());
        status.textContent = fresh ? "Bagus sekali! Dapat 1 bintang." : "Bagus sekali!";
        status.dataset.kind = "good";
        P.sound.fx("good"); ctx.refresh();
      }
      view.querySelectorAll(".swatch").forEach((s) => { const on = !erase && s.dataset.ink === ink; s.classList.toggle("on", on); s.setAttribute("aria-pressed", on); });
      const er = view.querySelector('[data-tool="erase"]'); er.classList.toggle("on", erase); er.setAttribute("aria-pressed", erase);
    });
    restore(); showPage();
    ctx.later(() => P.sound.speak(P.instruction(ws)), 300);
  };
})();
