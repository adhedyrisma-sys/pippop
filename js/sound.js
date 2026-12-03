/* Suara: narasi dan efek dari rekaman di assets/audio/suara/.
   Kalimat atau bunyi yang belum punya rekaman memakai suara perangkat / nada buatan. */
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

  /* ---------- Narasi rekaman ---------- */
  const DIR = "assets/audio/suara/";
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const player = new Audio();
  let playing = null, primed = false;

  /* HP tertentu hanya mengizinkan pemutar yang pernah dijalankan saat ada sentuhan */
  const SILENT = "data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YRAAAACAgICAgICAgICAgICAgICA";
  function prime() {
    if (primed) return;
    primed = true;
    if (!playing) { player.src = SILENT; player.play().catch(() => {}); }
    if (enabled()) ["tap", "good", "soft"].forEach(load);
  }
  ["pointerup", "keydown"].forEach((t) => document.addEventListener(t, prime, true));
  document.addEventListener("visibilitychange", () => {
    if (!playing) return;
    if (document.hidden) player.pause(); else player.play().catch(() => {});
  });

  function stopVoice() {
    playing = null; current = null; clearTimeout(watch);
    player.onended = player.onerror = null; player.pause();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }

  function speak(text, opt = {}) {
    if (!enabled() && !opt.force) return;
    stopVoice();
    const file = P.voices && P.voices[norm(text)];
    if (file) record(file, text, opt); else device(text, opt);
  }

  function record(file, text, opt) {
    const mine = (playing = {});
    const close = () => { playing = null; P.music.unduck(); };
    const broken = () => { if (playing !== mine) return; close(); device(text, opt); };
    player.onended = () => { if (playing !== mine) return; close(); if (opt.onend) opt.onend(); };
    player.onerror = broken;
    player.src = `${DIR}${file}.mp3`;
    player.volume = opt.volume || 1;
    /* mode malam: dibacakan sedikit lebih pelan */
    player.defaultPlaybackRate = player.playbackRate = opt.rate && opt.rate < 0.8 ? 0.92 : 1;
    P.music.duck(30000);
    player.play().then(() => { const box = document.getElementById("voice-warn"); if (box) box.remove(); }).catch((e) => {
      if (playing !== mine || e.name === "AbortError") return;
      /* narasi otomatis sebelum ada sentuhan memang ditolak browser */
      if (e.name === "NotAllowedError") { close(); if (opt.onfail) opt.onfail(); } else broken();
    });
  }

  /* ---------- Cadangan: suara bawaan perangkat ---------- */
  function device(text, opt = {}) {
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
  const hush = () => { stopVoice(); P.music.unduck(); };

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
  /* ---------- Efek rekaman ---------- */
  const LOUD = { tap: 0.35, good: 0.5, soft: 0.45 };
  const clips = {};
  function context() {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    ac = ac || new A();
    if (ac.state === "suspended") ac.resume();
    return ac;
  }
  function load(name) {
    const file = P.sfxFiles && P.sfxFiles[name];
    if (!file || !context()) return Promise.resolve(null);
    return clips[name] || (clips[name] = fetch(`${DIR}${file}.mp3`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((b) => ac.decodeAudioData(b))
      .catch(() => { delete clips[name]; return null; }));
  }
  let last = "";
  function fx(name) {
    if (!enabled() || !FX[name] || !context()) return;
    load(name).then((clip) => {
      if (!enabled()) return;
      last = clip ? "rekaman" : "buatan";
      if (!clip) return FX[name]();
      const src = ac.createBufferSource(), gain = ac.createGain();
      src.buffer = clip; gain.gain.value = LOUD[name] || 0.8;
      src.connect(gain).connect(ac.destination); src.start();
    });
    if (name !== "tap" && !playing) P.music.duck(1600);
  }

  P.sound = { speak, hush, fx, contextState: () => (ac ? ac.state : "belum dibuat"),
    state: () => ({ voice: playing ? player.src.split("/").pop() : null, paused: player.paused, time: player.currentTime, rate: player.playbackRate, error: player.error ? player.error.code : null, fx: last }) };
  P.animals = { pip: "Kwek kwek!", pop: "Meong!", koko: "Krok krok!", bobo: "Grrr!", lulu: "Nyam nyam!", gajo: "Teeet!", leo: "Aum!", momo: "Hmm hmm!", nino: "Uu aa!", pino: "Kwik kwik!", jeje: "Hai hai!", ruru: "Hihi!" };
})();
