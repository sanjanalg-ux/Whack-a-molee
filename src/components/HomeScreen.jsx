import { Keyboard, Play, Sparkles, Trophy } from 'lucide-react';
import { MoleCharacter } from './MoleCharacter';
import { SoundToggle } from './SoundToggle';

export function HomeScreen({ bestScore, soundEnabled, onToggleSound, onPlay }) {
  return (
    <main className="page-shell page-shell--home">
      <div className="top-utility-row">
        <div className="best-pill" aria-label={`Best score: ${bestScore} points`}>
          <Trophy size={18} aria-hidden="true" />
          <span>Best Score:</span>
          <strong>{bestScore}</strong>
        </div>
        <SoundToggle enabled={soundEnabled} onToggle={onToggleSound} />
      </div>

      <section className="hero-card" aria-labelledby="game-title">
        <div className="hero-mascot" aria-hidden="true">
          <div className="hero-mound">
            <div className="hero-mole-wrap">
              <MoleCharacter type="normal" status="up" decorative />
            </div>
            <div className="hero-mound-rim" />
          </div>
        </div>

        <div className="hero-badge">
          <Sparkles size={15} aria-hidden="true" />
          <span>30-Second Garden Arcade</span>
        </div>

        <h1 id="game-title" className="game-title">
          MOLE MAYHEM
        </h1>

        <p className="game-tagline">Ready, set, WHACK!</p>

        <button
          type="button"
          className="btn btn-primary btn-play-now"
          onClick={onPlay}
        >
          <Play size={24} fill="currentColor" aria-hidden="true" />
          <span>Play Now</span>
        </button>
      </section>

      <section className="how-to-card" aria-labelledby="how-to-title">
        <div className="how-to-header">
          <h2 id="how-to-title" className="section-title">
            How to Play
          </h2>
          <p className="how-to-tip">
            <Keyboard size={16} aria-hidden="true" />
            <span>Tap moles or press keys 1–9</span>
          </p>
        </div>

        <div className="mole-guide-grid">
          <article className="mole-guide-item">
            <div className="guide-avatar guide-avatar--normal" aria-hidden="true">
              <MoleCharacter type="normal" status="up" decorative />
            </div>
            <div className="guide-text">
              <h3>Garden Mole</h3>
              <p className="guide-points guide-points--normal">+10 pts</p>
              <p className="guide-desc">Pop! Whack fast before it ducks back down.</p>
            </div>
          </article>

          <article className="mole-guide-item mole-guide-item--golden">
            <div className="guide-avatar guide-avatar--golden" aria-hidden="true">
              <MoleCharacter type="golden" status="up" decorative />
            </div>
            <div className="guide-text">
              <h3>Golden Mole</h3>
              <p className="guide-points guide-points--golden">+30 pts</p>
              <p className="guide-desc">Rare &amp; speedy! Catch it for big bonus points.</p>
            </div>
          </article>

          <article className="mole-guide-item mole-guide-item--sleepy">
            <div className="guide-avatar guide-avatar--sleepy" aria-hidden="true">
              <MoleCharacter type="sleepy" status="up" decorative />
            </div>
            <div className="guide-text">
              <h3>Sleepy Mole</h3>
              <p className="guide-points guide-points--sleepy">0 pts</p>
              <p className="guide-desc">Catching Zzzs — skip it to protect your accuracy!</p>
            </div>
          </article>
        </div>
      </section>

      <footer className="site-footer">
        <p>
          <strong>MOLE MAYHEM</strong> &bull; Crafted with React, Vite &amp; Web Audio &bull; High
          scores saved locally in your browser
        </p>
      </footer>
    </main>
  );
}
