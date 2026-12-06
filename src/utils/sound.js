let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  return audioCtx;
}

function playTone(ctx, { freq, endFreq, duration, type = 'sine', volume = 0.14, delay = 0 }) {
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(name, enabled = true) {
  if (!enabled) return;

  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    switch (name) {
      case 'pop':
        playTone(ctx, { freq: 240, endFreq: 420, duration: 0.07, type: 'sine', volume: 0.05 });
        break;
      case 'hit':
        playTone(ctx, { freq: 340, endFreq: 680, duration: 0.11, type: 'triangle', volume: 0.16 });
        playTone(ctx, { freq: 660, endFreq: 880, duration: 0.09, type: 'sine', volume: 0.1, delay: 0.04 });
        break;
      case 'golden':
        playTone(ctx, { freq: 523.25, duration: 0.09, type: 'triangle', volume: 0.15, delay: 0 });
        playTone(ctx, { freq: 659.25, duration: 0.09, type: 'triangle', volume: 0.15, delay: 0.06 });
        playTone(ctx, { freq: 783.99, duration: 0.12, type: 'sine', volume: 0.16, delay: 0.12 });
        playTone(ctx, { freq: 1046.5, duration: 0.18, type: 'sine', volume: 0.14, delay: 0.18 });
        break;
      case 'sleepy':
        playTone(ctx, { freq: 310, endFreq: 170, duration: 0.18, type: 'sine', volume: 0.1 });
        break;
      case 'miss':
        playTone(ctx, { freq: 150, endFreq: 85, duration: 0.1, type: 'triangle', volume: 0.09 });
        break;
      case 'tick':
        playTone(ctx, { freq: 720, endFreq: 600, duration: 0.05, type: 'square', volume: 0.04 });
        break;
      case 'start':
        playTone(ctx, { freq: 392, duration: 0.09, type: 'triangle', volume: 0.12, delay: 0 });
        playTone(ctx, { freq: 493.88, duration: 0.09, type: 'triangle', volume: 0.12, delay: 0.08 });
        playTone(ctx, { freq: 587.33, duration: 0.16, type: 'triangle', volume: 0.14, delay: 0.16 });
        break;
      case 'end':
        playTone(ctx, { freq: 523.25, duration: 0.12, type: 'triangle', volume: 0.12, delay: 0 });
        playTone(ctx, { freq: 440, duration: 0.12, type: 'triangle', volume: 0.12, delay: 0.1 });
        playTone(ctx, { freq: 392, duration: 0.22, type: 'sine', volume: 0.12, delay: 0.2 });
        break;
      case 'record':
        playTone(ctx, { freq: 523.25, duration: 0.1, type: 'triangle', volume: 0.14, delay: 0 });
        playTone(ctx, { freq: 659.25, duration: 0.1, type: 'triangle', volume: 0.14, delay: 0.09 });
        playTone(ctx, { freq: 783.99, duration: 0.1, type: 'triangle', volume: 0.14, delay: 0.18 });
        playTone(ctx, { freq: 1046.5, duration: 0.28, type: 'sine', volume: 0.16, delay: 0.27 });
        break;
      default:
        break;
    }
  } catch {
    // Web Audio unavailable or blocked; fail silently.
  }
}
