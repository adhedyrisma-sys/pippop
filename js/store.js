/* Data pengguna disimpan di perangkat (localStorage). */
(function () {
  const P = window.PIPPOP;
  const KEY = "pippop:v1";
  const blank = () => ({ child: "", parent: "", age: "", stars: 0, favorites: [], printed: [], levels: [], plays: {}, drawn: [], stories: [], logic: [], sound: true, night: false, music: true });

  let state = blank();
  try { state = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* mode privat */ }

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* abaikan */ } };
  const addOnce = (list, v) => { if (!list.includes(v)) list.push(v); };

  P.store = {
    get: () => state,
    set(patch) { Object.assign(state, patch); save(); },
    toggleFavorite(id) {
      const i = state.favorites.indexOf(id);
      if (i < 0) state.favorites.push(id); else state.favorites.splice(i, 1);
      save();
      return i < 0;
    },
    markPrinted(id) { addOnce(state.printed, id); save(); },
    finishLevel(id) {
      const fresh = !state.levels.includes(id);
      if (fresh) { state.levels.push(id); state.stars += 1; save(); }
      return fresh;
    },
    finishGame(id) { state.plays[id] = (state.plays[id] || 0) + 1; state.stars += 1; save(); },
    finishOnce(key, id) {
      const fresh = !state[key].includes(id);
      if (fresh) { state[key].push(id); state.stars += 1; save(); }
      return fresh;
    },
    finishDrawing(id) { return this.finishOnce("drawn", id); },
    finishStory(id) { return this.finishOnce("stories", id); },
    finishLogic(id) { return this.finishOnce("logic", id); },
    reset() { state = blank(); save(); }
  };
})();
