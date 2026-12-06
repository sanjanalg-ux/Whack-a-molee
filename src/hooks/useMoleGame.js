import { useCallback, useEffect, useRef, useState } from 'react';
import { GRID_SIZE, MOLE_TYPES, ROUND_DURATION, SPAWN_CONFIG } from '../constants/gameConfig';
import { playSound } from '../utils/sound';
import {
  getBestScore,
  getSoundEnabled,
  saveBestScoreIfHigher,
  saveSoundEnabled,
} from '../utils/storage';

function createEmptyHoles() {
  return Array.from({ length: GRID_SIZE }, (_, index) => ({
    id: index,
    mole: null,
    feedback: null,
  }));
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickMoleType() {
  const roll = Math.random();
  if (roll < SPAWN_CONFIG.goldenChance) return 'golden';
  if (roll < SPAWN_CONFIG.goldenChance + SPAWN_CONFIG.sleepyChance) return 'sleepy';
  return 'normal';
}

export function useMoleGame() {
  const [screen, setScreen] = useState('home');
  const [holes, setHoles] = useState(createEmptyHoles);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => getBestScore());
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [timeLeft, setTimeLeft] = useState(ROUND_DURATION);
  const [hits, setHits] = useState(0);
  const [goldenHits, setGoldenHits] = useState(0);
  const [sleepyTaps, setSleepyTaps] = useState(0);
  const [misses, setMisses] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(() => getSoundEnabled());

  // Live refs keep async timers and rapid click handlers free from stale closures.
  const screenRef = useRef('home');
  const holesRef = useRef(holes);
  const scoreRef = useRef(0);
  const bestScoreRef = useRef(bestScore);
  const timeLeftRef = useRef(ROUND_DURATION);
  const hitsRef = useRef(0);
  const goldenHitsRef = useRef(0);
  const sleepyTapsRef = useRef(0);
  const missesRef = useRef(0);
  const soundEnabledRef = useRef(soundEnabled);

  const nextAppearanceIdRef = useRef(0);
  const nextFeedbackIdRef = useRef(0);
  const scoredAppearancesRef = useRef(new Set());

  const countdownIntervalRef = useRef(null);
  const spawnTimeoutRef = useRef(null);
  const moleTimersRef = useRef(new Map());
  const cleanupTimersRef = useRef(new Map());
  const feedbackTimersRef = useRef(new Map());

  const updateHoles = useCallback((updater) => {
    const next = typeof updater === 'function' ? updater(holesRef.current) : updater;
    holesRef.current = next;
    setHoles(next);
  }, []);

  const clearTimerMap = useCallback((mapRef) => {
    mapRef.current.forEach((timerId) => clearTimeout(timerId));
    mapRef.current.clear();
  }, []);

  const clearAllTimers = useCallback(() => {
    if (countdownIntervalRef.current !== null) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    if (spawnTimeoutRef.current !== null) {
      clearTimeout(spawnTimeoutRef.current);
      spawnTimeoutRef.current = null;
    }
    clearTimerMap(moleTimersRef);
    clearTimerMap(cleanupTimersRef);
    clearTimerMap(feedbackTimersRef);
  }, [clearTimerMap]);

  const scheduleFeedbackClear = useCallback((holeIndex, feedbackId, delayMs) => {
    const existing = feedbackTimersRef.current.get(holeIndex);
    if (existing) clearTimeout(existing);

    const timerId = setTimeout(() => {
      feedbackTimersRef.current.delete(holeIndex);
      updateHoles((prev) =>
        prev.map((hole, idx) =>
          idx === holeIndex && hole.feedback?.id === feedbackId
            ? { ...hole, feedback: null }
            : hole
        )
      );
    }, delayMs);

    feedbackTimersRef.current.set(holeIndex, timerId);
  }, [updateHoles]);

  const finishGame = useCallback(() => {
    if (screenRef.current === 'results') return;

    screenRef.current = 'results';
    setScreen('results');
    clearAllTimers();
    updateHoles(createEmptyHoles());

    const finalScore = scoreRef.current;
    const result = saveBestScoreIfHigher(finalScore);
    bestScoreRef.current = result.bestScore;
    setBestScore(result.bestScore);
    setIsNewRecord(result.isNewRecord);

    playSound(result.isNewRecord ? 'record' : 'end', soundEnabledRef.current);
  }, [clearAllTimers, updateHoles]);

  const spawnMole = useCallback(() => {
    if (screenRef.current !== 'playing' || timeLeftRef.current <= 0) return;

    const currentHoles = holesRef.current;
    const activeCount = currentHoles.filter((h) => h.mole !== null).length;
    const maxConcurrent =
      timeLeftRef.current <= 12
        ? SPAWN_CONFIG.maxConcurrentLate
        : SPAWN_CONFIG.maxConcurrentEarly;

    if (activeCount < maxConcurrent) {
      const available = currentHoles.filter((h) => h.mole === null);
      if (available.length > 0) {
        const chosenHole = available[randomInt(0, available.length - 1)];
        const type = pickMoleType();
        const config = MOLE_TYPES[type];
        const appearanceId = ++nextAppearanceIdRef.current;

        // Slightly tighten duration during the final 10 seconds for lively pacing.
        const paceFactor = timeLeftRef.current <= 10 ? 0.88 : 1;
        const duration = Math.round(
          randomInt(config.minDuration, config.maxDuration) * paceFactor
        );

        updateHoles((prev) =>
          prev.map((hole, idx) =>
            idx === chosenHole.id
              ? { ...hole, mole: { appearanceId, type, status: 'up' } }
              : hole
          )
        );

        playSound('pop', soundEnabledRef.current);

        const existingMoleTimer = moleTimersRef.current.get(chosenHole.id);
        if (existingMoleTimer) clearTimeout(existingMoleTimer);

        const hideTimerId = setTimeout(() => {
          moleTimersRef.current.delete(chosenHole.id);
          updateHoles((prev) =>
            prev.map((hole, idx) =>
              idx === chosenHole.id &&
              hole.mole?.appearanceId === appearanceId &&
              hole.mole?.status === 'up'
                ? { ...hole, mole: null }
                : hole
            )
          );
        }, duration);

        moleTimersRef.current.set(chosenHole.id, hideTimerId);
      }
    }

    const progress = 1 - timeLeftRef.current / ROUND_DURATION;
    const minDelay = Math.round(SPAWN_CONFIG.minIntervalMs * (1 - progress * 0.18));
    const maxDelay = Math.round(SPAWN_CONFIG.maxIntervalMs * (1 - progress * 0.22));
    const nextDelay = randomInt(minDelay, maxDelay);

    spawnTimeoutRef.current = setTimeout(spawnMole, nextDelay);
  }, [updateHoles]);

  const startTimers = useCallback(
    (initialSpawnDelay = SPAWN_CONFIG.initialDelayMs) => {
      clearAllTimers();

      countdownIntervalRef.current = setInterval(() => {
        if (screenRef.current !== 'playing') return;

        const nextTime = Math.max(0, timeLeftRef.current - 1);
        timeLeftRef.current = nextTime;
        setTimeLeft(nextTime);

        if (nextTime > 0 && nextTime <= 3) {
          playSound('tick', soundEnabledRef.current);
        }

        if (nextTime <= 0) {
          finishGame();
        }
      }, 1000);

      spawnTimeoutRef.current = setTimeout(spawnMole, initialSpawnDelay);
    },
    [clearAllTimers, finishGame, spawnMole]
  );

  const startGame = useCallback(() => {
    clearAllTimers();

    scoreRef.current = 0;
    hitsRef.current = 0;
    goldenHitsRef.current = 0;
    sleepyTapsRef.current = 0;
    missesRef.current = 0;
    timeLeftRef.current = ROUND_DURATION;
    scoredAppearancesRef.current.clear();

    setScore(0);
    setHits(0);
    setGoldenHits(0);
    setSleepyTaps(0);
    setMisses(0);
    setIsNewRecord(false);
    setTimeLeft(ROUND_DURATION);
    updateHoles(createEmptyHoles());

    screenRef.current = 'playing';
    setScreen('playing');

    playSound('start', soundEnabledRef.current);
    startTimers(SPAWN_CONFIG.initialDelayMs);
  }, [clearAllTimers, startTimers, updateHoles]);

  const pauseGame = useCallback(() => {
    if (screenRef.current !== 'playing') return;

    screenRef.current = 'paused';
    setScreen('paused');
    clearAllTimers();
    updateHoles(createEmptyHoles());
  }, [clearAllTimers, updateHoles]);

  const resumeGame = useCallback(() => {
    if (screenRef.current !== 'paused' || timeLeftRef.current <= 0) return;

    screenRef.current = 'playing';
    setScreen('playing');
    startTimers(220);
  }, [startTimers]);

  const goHome = useCallback(() => {
    clearAllTimers();
    updateHoles(createEmptyHoles());
    screenRef.current = 'home';
    setScreen('home');
  }, [clearAllTimers, updateHoles]);

  const toggleSound = useCallback(() => {
    const next = !soundEnabledRef.current;
    soundEnabledRef.current = next;
    setSoundEnabled(next);
    saveSoundEnabled(next);
    if (next) {
      playSound('pop', true);
    }
  }, []);

  const whackHole = useCallback(
    (holeIndex) => {
      if (screenRef.current !== 'playing' || timeLeftRef.current <= 0) return;
      const hole = holesRef.current[holeIndex];
      if (!hole) return;

      if (hole.mole && hole.mole.status === 'up') {
        const { appearanceId, type } = hole.mole;

        // Guarantee each appearance can score at most once.
        if (scoredAppearancesRef.current.has(appearanceId)) return;
        scoredAppearancesRef.current.add(appearanceId);

        const activeTimer = moleTimersRef.current.get(holeIndex);
        if (activeTimer) {
          clearTimeout(activeTimer);
          moleTimersRef.current.delete(holeIndex);
        }

        const config = MOLE_TYPES[type];
        const feedbackId = ++nextFeedbackIdRef.current;

        if (config.points > 0) {
          scoreRef.current += config.points;
          hitsRef.current += 1;
          setScore(scoreRef.current);
          setHits(hitsRef.current);

          if (type === 'golden') {
            goldenHitsRef.current += 1;
            setGoldenHits(goldenHitsRef.current);
          }
        } else if (type === 'sleepy') {
          sleepyTapsRef.current += 1;
          setSleepyTaps(sleepyTapsRef.current);
        }

        updateHoles((prev) =>
          prev.map((item, idx) =>
            idx === holeIndex
              ? {
                  ...item,
                  mole: { ...item.mole, status: 'whacked' },
                  feedback: {
                    id: feedbackId,
                    text: config.feedbackText,
                    variant: type,
                  },
                }
              : item
          )
        );

        const soundName =
          type === 'golden' ? 'golden' : type === 'sleepy' ? 'sleepy' : 'hit';
        playSound(soundName, soundEnabledRef.current);

        const existingCleanup = cleanupTimersRef.current.get(holeIndex);
        if (existingCleanup) clearTimeout(existingCleanup);

        const cleanupTimerId = setTimeout(() => {
          cleanupTimersRef.current.delete(holeIndex);
          updateHoles((prev) =>
            prev.map((item, idx) =>
              idx === holeIndex && item.mole?.appearanceId === appearanceId
                ? { ...item, mole: null }
                : item
            )
          );
        }, 300);

        cleanupTimersRef.current.set(holeIndex, cleanupTimerId);
        scheduleFeedbackClear(holeIndex, feedbackId, 680);
      } else if (!hole.mole) {
        missesRef.current += 1;
        setMisses(missesRef.current);

        const feedbackId = ++nextFeedbackIdRef.current;
        updateHoles((prev) =>
          prev.map((item, idx) =>
            idx === holeIndex
              ? {
                  ...item,
                  feedback: {
                    id: feedbackId,
                    text: 'Miss!',
                    variant: 'miss',
                  },
                }
              : item
          )
        );

        playSound('miss', soundEnabledRef.current);
        scheduleFeedbackClear(holeIndex, feedbackId, 460);
      }
    },
    [scheduleFeedbackClear, updateHoles]
  );

  // Clean up all timers on unmount.
  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const totalAttempts = hits + misses + sleepyTaps;
  const accuracy = totalAttempts > 0 ? Math.round((hits / totalAttempts) * 100) : 0;

  return {
    screen,
    holes,
    score,
    bestScore,
    isNewRecord,
    timeLeft,
    hits,
    goldenHits,
    sleepyTaps,
    misses,
    accuracy,
    soundEnabled,
    startGame,
    pauseGame,
    resumeGame,
    goHome,
    toggleSound,
    whackHole,
  };
}
