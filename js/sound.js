/* Suara: narasi (suara perangkat) dan efek buatan (WebAudio). */
(function () {
  const P = window.PIPPOP;
  let ac;
  const enabled = () => P.store.get().sound !== false;

  /* narasi yang sedang berjalan; kejadian dari narasi lama yang dibatalkan diabaikan */
  let current = null;

  /* Sebagian browser (mis. browser tertanam di dalam aplikasi lain) menerima perintah bicara
     tetapi langsung "selesai" tanpa bunyi. Itu harus kelihatan oleh Bunda, bukan diam saja. */
  const FAIL_TEXT = "Narasi suara tidak bisa berbunyi di browser ini. Buka PipPop di Chrome atau Safari.";
  function warn() {
    let box = document.getElementById("voice-warn");
    if (!box) {
      box = document.createElement("div");
      box.id = "voice-warn"; box.setAttribute("role", "alert");
      box.innerHTML = `<p>${FAIL_TEXT}</p><a class="btn soft" href="#/profil">Tes suara</a><button type="button" class="round-btn" aria-label="Tutup pemberitahuan">${P.icon("close")}</button>`;
      box.addEventListener("click", (e) => { if (e.target.closest("button, a")) box.remove(); });
    }
    /* di dalam dialog atau halaman, tetap satu kotak saja */
    document.body.append(box);
    clearTimeout(box.timer); box.timer = setTimeout(() => box.remove(), 10000);
  }
  let warned = false, watch = null;

  function speak(text, opt = {}) {
    if (!enabled() && !opt.force) return;
    const fail = () => {
      if (opt.onfail) opt.onfail();
      if (opt.force || !warned) { warned = true; if (!opt.quiet) warn(); }
    };
    if (!("speechSynthesis" in window)) return fail();
    speechSynthesis.cancel();
    clearTimeout(watch);
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "id-ID";
    u.rate = opt.rate || 0.9;
    u.pitch = opt.pitch || 1.15;
    u.volume = opt.volume || 1;
    const v = speechSynthesis.getVoices().find((x) => x.lang.replace("_", "-").toLowerCase().startsWith("id"));
    if (v) u.voice = v;
    current = u;
    let started = false;
    const t0 = performance.now();
    const close = () => { current = null; clearTimeout(watch); P.music.unduck(); };
    u.onstart = () => { started = true; clearTimeout(watch); const box = document.getElementById("voice-warn"); if (box) box.remove(); };
    u.onend = () => {
      if (current !== u) return;
      close();
      if (!started && performance.now() - t0 < 300) return fail();
      if (opt.onend) opt.onend();
    };
    u.onerror = (e) => {
      if (current !== u) return;
      close();
      /* narasi otomatis sebelum ada sentuhan memang ditolak browser; itu bukan kerusakan */
      if (e.error !== "canceled" && e.error !== "interrupted" && (opt.force || e.error !== "not-allowed")) fail();
    };
    watch = setTimeout(() => { if (current === u && !started && !speechSynthesis.speaking) { close(); speechSynthesis.cancel(); fail(); } }, 5000);
    P.music.duck(text.length * 110 + 2000);
    speechSynthesis.speak(u);
  }
  const hush = () => { current = null; clearTimeout(watch); if ("speechSynthesis" in window) speechSynthesis.cancel(); P.music.unduck(); };

  /* satu nada meluncur: dari f1 ke f2 */
  function tone(at, dur, f1, f2, type = "sine", vol = 0.2, cutoff = 4000) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(), t = ac.currentTime + at;
    o.type = type; f.type = "lowpass"; f.frequency.value = cutoff;
    o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(ac.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }

  const FX = {
    pip:  () => { tone(0, .16, 620, 330, "sawtooth", .18, 1700); tone(.22, .18, 600, 300, "sawtooth", .18, 1700); },
    pop:  () => { tone(0, .22, 520, 900, "triangle", .25); tone(.22, .42, 900, 430, "triangle", .25); },
    koko: () => { [0, .07, .14, .34, .41, .48].forEach((t) => tone(t, .06, 180, 120, "square", .14, 900)); },
    bobo: () => { tone(0, .55, 150, 85, "sawtooth", .28, 500); tone(.05, .5, 113, 70, "square", .14, 400); },
    lulu: () => [0, .13, .26].forEach((t) => tone(t, .09, 700, 1100, "triangle", .2)),
    gajo: () => { tone(0, .3, 330, 620, "sawtooth", .17, 2200); tone(.28, .35, 620, 400, "sawtooth", .17, 2200); },
    leo:  () => { tone(0, .7, 210, 95, "sawtooth", .28, 750); tone(.04, .65, 160, 80, "square", .13, 500); },
    momo: () => { tone(0, .18, 260, 300, "triangle", .25); tone(.24, .24, 300, 230, "triangle", .25); },
    nino: () => [0, .16, .32, .48].forEach((t, i) => tone(t, .13, i % 2 ? 760 : 430, i % 2 ? 480 : 700, "square", .1, 2400)),
    pino: () => { tone(0, .13, 880, 520, "square", .12, 2600); tone(.18, .13, 940, 560, "square", .12, 2600); },
    jeje: () => { tone(0, .2, 390, 520, "sine", .22); tone(.24, .3, 520, 660, "sine", .22); },
    ruru: () => [0, .1, .2, .3].forEach((t) => tone(t, .07, 900, 1250, "triangle", .17)),
    good: () => [523, 659, 784].forEach((f, i) => tone(i * .1, .22, f, f, "sine", .18)),
    soft: () => tone(0, .2, 330, 280, "sine", .12),
    tap:  () => tone(0, .08, 700, 900, "sine", .1)
  };
  function fx(name) {
    if (!enabled()) return;
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A || !FX[name]) return;
    ac = ac || new A();
    if (ac.state === "suspended") ac.resume();
    FX[name]();
    if (name !== "tap") P.music.duck(1100);
  }

  P.sound = { speak, hush, fx, contextState: () => (ac ? ac.state : "belum dibuat") };
  P.animals = { pip: "Kwek kwek!", pop: "Meong!", koko: "Krok krok!", bobo: "Grrr!", lulu: "Nyam nyam!", gajo: "Teeet!", leo: "Aum!", momo: "Hmm hmm!", nino: "Uu aa!", pino: "Kwik kwik!", jeje: "Hai hai!", ruru: "Hihi!" };
})();
