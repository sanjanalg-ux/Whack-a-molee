import { useEffect } from 'react';
import { Clock, Home, Pause, Play, RotateCcw, Target, Trophy } from 'lucide-react';
import { ROUND_DURATION } from '../constants/gameConfig';
import { MoleHole } from './MoleHole';
import { SoundToggle } from './SoundToggle';

export function GameBoard({
  holes,
  score,
  bestScore,
  timeLeft,
  hits,
  soundEnabled,
  isPaused,
  onWhack,
  onPause,
  onResume,
  onRestart,
  onHome,
  onToggleSound,
}) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.repeat) return;

      if (event.key === 'p' || event.key === 'P' || event.key === 'Escape') {
        event.preventDefault();
        if (isPaused) {
          onResume();
        } else {
          onPause();
        }
        return;
      }

      if (isPaused) return;

      if (event.key >= '1' && event.key <= '9') {
        const holeIndex = Number.parseInt(event.key, 10) - 1;
        onWhack(holeIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, onPause, onResume, onWhack]);

  const timerPercent = Math.max(0, Math.min(100, (timeLeft / ROUND_DURATION) * 100));
  const isUrgent = timeLeft <= 5 && timeLeft > 0;

  return (
    <main className="page-shell page-shell--game">
      <header className="hud-card" aria-label="Game status and controls">
        <div className="hud-top-row">
          <div className="hud-brand-group">
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={onHome}
              aria-label="Back to home screen"
            >
              <Home size={18} aria-hidden="true" />
              <span>Home</span>
            </button>

            <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} compact />
          </div>

          <div className="hud-actions">
            <button
              type="button"
              className="btn btn-soft btn-sm"
              onClick={isPaused ? onResume : onPause}
              aria-label={isPaused ? 'Resume game' : 'Pause game'}
            >
              {isPaused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
              <span>{isPaused ? 'Resume' : 'Pause'}</span>
            </button>

            <button
              type="button"
              className="btn btn-yellow btn-sm"
              onClick={onRestart}
              aria-label="Restart round"
            >
              <RotateCcw size={18} aria-hidden="true" />
              <span>Restart</span>
            </button>
          </div>
        </div>

        <div className="hud-stats-row">
          <div className="stat-box stat-box--score">
            <span className="stat-label">
              <Target size={15} aria-hidden="true" />
              Score
            </span>
            <strong className="stat-value" data-testid="score-value">
              {score}
            </strong>
          </div>

          <div className={`stat-box stat-box--timer ${isUrgent ? 'is-urgent' : ''}`}>
            <span className="stat-label">
              <Clock size={15} aria-hidden="true" />
              Time Left
            </span>
            <strong className="stat-value" data-testid="timer-value">
              {timeLeft}s
            </strong>
            <div className="timer-bar" aria-hidden="true">
              <div className="timer-bar-fill" style={{ width: `${timerPercent}%` }} />
            </div>
          </div>

          <div className="stat-box stat-box--hits">
            <span className="stat-label">
              <Trophy size={15} aria-hidden="true" />
              Best / Hits
            </span>
            <strong className="stat-value">
              {bestScore} <span className="stat-divider">/</span> {hits}
            </strong>
          </div>
        </div>
      </header>

      <section className="board-stage" aria-label="Whack-a-Mole garden board">
        <div className="mole-grid" role="group" aria-label="Nine mole holes">
          {holes.map((hole, index) => (
            <MoleHole
              key={hole.id}
              hole={hole}
              index={index}
              disabled={isPaused || timeLeft <= 0}
              onWhack={onWhack}
            />
          ))}
        </div>

        {isPaused && (
          <div
            className="pause-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pause-title"
          >
            <div className="pause-card">
              <h2 id="pause-title">Game Paused</h2>
              <p>Take a breather — the moles are waiting underground!</p>

              <div className="pause-stats">
                <span>Score: <strong>{score}</strong></span>
                <span>Time Left: <strong>{timeLeft}s</strong></span>
              </div>

              <div className="pause-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onResume}
                  autoFocus
                >
                  <Play size={20} fill="currentColor" aria-hidden="true" />
                  <span>Resume</span>
                </button>

                <button
                  type="button"
                  className="btn btn-yellow"
                  onClick={onRestart}
                >
                  <RotateCcw size={18} aria-hidden="true" />
                  <span>Play Again</span>
                </button>

                <button
                  type="button"
                  className="btn btn-soft"
                  onClick={onHome}
                >
                  <Home size={18} aria-hidden="true" />
                  <span>Home</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <p className="board-hint">
        Tip: Click, tap, or press number keys <strong>1–9</strong> to whack &bull; Press{' '}
        <strong>P</strong> to pause
      </p>

      <div className="sr-only" aria-live="polite" role="status">
        {isPaused
          ? `Game paused with ${timeLeft} seconds left and score ${score}.`
          : `Score ${score}, ${timeLeft} seconds remaining.`}
      </div>
    </main>
  );
}
