const KEY = 'nuestra-historia-save-v1';

const DEFAULTS = {
  chapter: 1,
  step: 0,
  memories: [],
  finished: false,
  settings: { music: 0.5, sfx: 0.6 },
  hasSave: false
};

export const Save = {
  load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...DEFAULTS };
      const data = JSON.parse(raw);
      return { ...DEFAULTS, ...data, settings: { ...DEFAULTS.settings, ...(data.settings || {}) } };
    } catch (e) {
      return { ...DEFAULTS };
    }
  },
  save(data) {
    try {
      const merged = { ...data, hasSave: true };
      localStorage.setItem(KEY, JSON.stringify(merged));
    } catch (e) {
      // localStorage unavailable; silently continue
    }
  },
  reset() {
    try { localStorage.removeItem(KEY); } catch (e) {}
  },
  addMemory(state, memory) {
    if (!state.memories.find(m => m.title === memory.title)) {
      state.memories.push(memory);
    }
    this.save(state);
  },
  setChapter(state, chapter) {
    state.chapter = chapter;
    this.save(state);
  },
  finish(state) {
    state.finished = true;
    this.save(state);
  }
};
