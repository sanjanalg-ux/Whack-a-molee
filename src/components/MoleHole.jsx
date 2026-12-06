import { MOLE_TYPES } from '../constants/gameConfig';
import { MoleCharacter } from './MoleCharacter';

export function MoleHole({ hole, index, disabled, onWhack }) {
  const { mole, feedback } = hole;
  const isOccupied = mole !== null;
  const keyNumber = index + 1;

  const moleLabel = isOccupied
    ? `${MOLE_TYPES[mole.type].label} in hole ${keyNumber}`
    : `Empty mole hole ${keyNumber}`;

  const handlePointerDown = (event) => {
    if (disabled) return;
    // Left mouse button, touch, or pen triggers immediately for crisp arcade response.
    if (event.button !== undefined && event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    onWhack(index);
  };

  const handleKeyDown = (event) => {
    if (disabled) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onWhack(index);
    }
  };

  return (
    <div className="hole-cell">
      <button
        type="button"
        className={`hole-button ${isOccupied ? 'hole-button--active' : ''} ${
          mole?.status === 'whacked' ? 'hole-button--whacked' : ''
        }`}
        aria-label={moleLabel}
        disabled={disabled}
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        data-hole-index={index}
      >
        <div className="hole-backdrop" aria-hidden="true" />

        <div className="hole-mask" aria-hidden="true">
          {mole && <MoleCharacter type={mole.type} status={mole.status} />}
        </div>

        <div className="hole-rim" aria-hidden="true">
          <span className="hole-rim-highlight" />
        </div>

        <span className="hole-key-badge" aria-hidden="true">
          {keyNumber}
        </span>

        {feedback && (
          <span
            key={feedback.id}
            className={`hole-feedback hole-feedback--${feedback.variant}`}
            aria-hidden="true"
          >
            {feedback.text}
          </span>
        )}
      </button>
    </div>
  );
}
