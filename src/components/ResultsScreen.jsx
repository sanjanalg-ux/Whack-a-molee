import { Award, Home, Percent, RotateCcw, Sparkles, Target, Trophy } from 'lucide-react';
import { getPerformanceMessage } from '../constants/gameConfig';
import { MoleCharacter } from './MoleCharacter';
import { SoundToggle } from './SoundToggle';

export function ResultsScreen({
  score,
  bestScore,
  isNewRecord,
  hits,
  goldenHits,
  misses,
  accuracy,
  soundEnabled,
  onToggleSound,
  onPlayAgain,
  onHome,
}) {
  const message = getPerformanceMessage(score, isNewRecord);

  return (
    <main className="page-shell page-shell--results">
      <div className="top-utility-row top-utility-row--end">
        <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} />
      </div>

      <section className="results-card" aria-labelledby="results-title">
        {isNewRecord && (
          <div className="new-record-ribbon" role="status">
            <Sparkles size={16} aria-hidden="true" />
            <span>NEW HIGH SCORE!</span>
          </div>
        )}

        <div className="results-mascot" aria-hidden="true">
          <MoleCharacter type={isNewRecord || score >= 150 ? 'golden' : 'normal'} status="up" decorative />
        </div>

        <h1 id="results-title" className="results-title">
          Time&apos;s Up!
        </h1>

        <p className="results-message">{message}</p>

        <div className="results-stats-grid">
          <div className="result-stat result-stat--highlight">
            <span className="result-stat-label">
              <Award size={16} aria-hidden="true" />
              Final Score
            </span>
            <strong className="result-stat-value" data-testid="final-score">
              {score}
            </strong>
          </div>

          <div className="result-stat">
            <span className="result-stat-label">
              <Trophy size={16} aria-hidden="true" />
              Highest Score
            </span>
            <strong className="result-stat-value" data-testid="best-score">
              {bestScore}
            </strong>
          </div>

          <div className="result-stat">
            <span className="result-stat-label">
              <Target size={16} aria-hidden="true" />
              Successful Hits
            </span>
            <strong className="result-stat-value" data-testid="hits-count">
              {hits}
            </strong>
          </div>

          <div className="result-stat">
            <span className="result-stat-label">
              <Percent size={16} aria-hidden="true" />
              Accuracy
            </span>
            <strong className="result-stat-value" data-testid="accuracy-value">
              {accuracy}%
            </strong>
          </div>
        </div>

        <p className="results-substats">
          Golden Moles caught: <strong>{goldenHits}</strong> &bull; Missed taps:{' '}
          <strong>{misses}</strong>
        </p>

        <div className="results-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onPlayAgain}
          >
            <RotateCcw size={20} aria-hidden="true" />
            <span>Play Again</span>
          </button>

          <button
            type="button"
            className="btn btn-soft"
            onClick={onHome}
          >
            <Home size={20} aria-hidden="true" />
            <span>Home</span>
          </button>
        </div>
      </section>
    </main>
  );
}
