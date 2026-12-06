const BEST_SCORE_KEY = 'mole_mayhem_best_score_v1';
const SOUND_ENABLED_KEY = 'mole_mayhem_sound_enabled_v1';

export function getBestScore() {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    if (raw === null) return 0;
    const parsed = Number.parseInt(raw, 10);
    if (Number.isFinite(parsed) && parsed >= 0) {
      return parsed;
    }
    return 0;
  } catch {
    return 0;
  }
}

export function saveBestScoreIfHigher(score) {
  const currentBest = getBestScore();
  if (!Number.isFinite(score) || score <= currentBest) {
    return { bestScore: currentBest, isNewRecord: false };
  }

  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(Math.floor(score)));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully.
  }

  return { bestScore: Math.floor(score), isNewRecord: true };
}

export function getSoundEnabled() {
  try {
    const raw = window.localStorage.getItem(SOUND_ENABLED_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

export function saveSoundEnabled(enabled) {
  try {
    window.localStorage.setItem(SOUND_ENABLED_KEY, String(Boolean(enabled)));
  } catch {
    // Ignore storage errors gracefully.
  }
}
