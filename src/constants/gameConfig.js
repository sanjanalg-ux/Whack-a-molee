export const ROUND_DURATION = 30;
export const GRID_SIZE = 9;

export const MOLE_TYPES = {
  normal: {
    type: 'normal',
    label: 'Garden Mole',
    points: 10,
    minDuration: 880,
    maxDuration: 1220,
    feedbackText: '+10!',
  },
  golden: {
    type: 'golden',
    label: 'Golden Mole',
    points: 30,
    minDuration: 680,
    maxDuration: 860,
    feedbackText: '+30! BONUS!',
  },
  sleepy: {
    type: 'sleepy',
    label: 'Sleepy Mole',
    points: 0,
    minDuration: 620,
    maxDuration: 780,
    feedbackText: 'Zzz... +0',
  },
};

export const SPAWN_CONFIG = {
  initialDelayMs: 280,
  minIntervalMs: 420,
  maxIntervalMs: 780,
  maxConcurrentEarly: 2,
  maxConcurrentLate: 3,
  goldenChance: 0.14,
  sleepyChance: 0.16,
};

export function getPerformanceMessage(score, isNewRecord) {
  if (isNewRecord && score >= 150) {
    return 'Unstoppable garden legend! Those moles never stood a chance!';
  }
  if (score >= 220) {
    return 'Lightning reflexes! You are the undisputed Champion of the Patch!';
  }
  if (score >= 150) {
    return 'Super snappy whacking! Your garden veggies are safe and sound!';
  }
  if (score >= 80) {
    return 'Nice hustle! Keep an eye out for those shiny Golden Moles!';
  }
  if (score > 0) {
    return 'Good warm-up! Quick taps and combos will boost your score!';
  }
  return 'The moles threw a garden party! Give it another whack!';
}
