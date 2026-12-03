/* Musik latar: Sweet Sleep di zona Dongeng, Sleeping Kids di bagian lain.
   Kerasnya diatur di file (bukan hanya lewat volume), karena sebagian perangkat mengabaikan pengaturan volume.
   Satu pemutar saja: HP tertentu hanya mengizinkan pemutar yang sudah pernah disentuh. */
(function () {
  const P = window.PIPPOP;
  const TRACKS = { umum: "assets/audio/musik-umum.mp3", dongeng: "assets/audio/musik-dongeng.mp3" };
  const at = { umum: 0, dongeng: 0 };
  let audio = null, loaded = "", zone = "umum", unlocked = false, duckTimer = null, ducked = false;

  const allowed = () => P.store.get().sound !== false && P.store.get().music !== false;
  function level() {
    const night = P.store.get().night && zone === "dongeng";
    return (ducked ? 0.35 : 1) * (night ? 0.75 : 1);
  }
  /* ganti lagu sesuai zona dan lanjutkan dari posisi terakhirnya */
  function load() {
    if (!audio) { audio = new Audio(); audio.loop = true; audio.preload = "auto"; }
    if (loaded === zone) return;
    if (loaded) at[loaded] = audio.currentTime;
    loaded = zone;
    const resume = at[zone];
    audio.src = TRACKS[zone];
    if (resume) audio.addEventListener("loadedmetadata", () => { audio.currentTime = resume; }, { once: true });
  }
  function sync() {
    if (!unlocked) return;
    load();
    audio.volume = level();
    if (!allowed() || document.hidden) return audio.pause();
    if (audio.paused) audio.play().catch((e) => { if (e.name === "NotAllowedError") unlocked = false; /* coba lagi di sentuhan berikutnya */ });
  }
  function duck(ms) {
    ducked = true; clearTimeout(duckTimer); sync();
    duckTimer = setTimeout(unduck, ms);
  }
  function unduck() { clearTimeout(duckTimer); if (ducked) { ducked = false; sync(); } }

  /* browser baru mengizinkan musik setelah ada sentuhan */
  const unlock = () => { if (!unlocked) { unlocked = true; sync(); } };
  ["pointerup", "touchend", "keydown", "click"].forEach((t) => document.addEventListener(t, unlock, true));
  document.addEventListener("visibilitychange", sync);

  P.music = {
    zone(name) { zone = name; sync(); },
    sync, duck, unduck,
    state: () => ({ zone, unlocked, playing: !!audio && !audio.paused, track: audio ? audio.src.split("/").pop() : null, time: audio ? Math.round(audio.currentTime * 10) / 10 : 0, volume: audio ? audio.volume : null, error: audio && audio.error ? audio.error.code : null })
  };
})();
