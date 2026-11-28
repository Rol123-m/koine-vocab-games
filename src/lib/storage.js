// Helpers de almacenamiento local (progreso del estudiante)

const KEYS = {
  learned: 'kvg_learned',
  difficult: 'kvg_difficult',
  bestQuiz: 'kvg_best_quiz',
  bestMemory: 'kvg_best_memory',
  bestMatch: 'kvg_best_match',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* almacenamiento no disponible */
  }
}

export const storage = {
  getLearned: () => new Set(read(KEYS.learned, [])),
  addLearned(id) {
    const set = this.getLearned();
    set.add(id);
    write(KEYS.learned, [...set]);
  },
  removeLearned(id) {
    const set = this.getLearned();
    set.delete(id);
    write(KEYS.learned, [...set]);
  },
  getDifficult: () => new Set(read(KEYS.difficult, [])),
  toggleDifficult(id) {
    const set = this.getDifficult();
    if (set.has(id)) set.delete(id);
    else set.add(id);
    write(KEYS.difficult, [...set]);
  },
  getBest(game) {
    return read(KEYS[`best${game}`], 0);
  },
  setBest(game, value) {
    const key = KEYS[`best${game}`];
    if (value > read(key, 0)) write(key, value);
  },
  // récord donde gana el valor más bajo (p. ej., memoria: menos intentos)
  getMin(game) {
    const v = read(KEYS[`best${game}`], null);
    return v === null ? null : v;
  },
  setMin(game, value) {
    const key = KEYS[`best${game}`];
    const cur = read(key, null);
    if (cur === null || value < cur) write(key, value);
  },
};
