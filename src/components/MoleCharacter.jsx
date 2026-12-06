export function MoleCharacter({ type = 'normal', status = 'up', decorative = false }) {
  const isWhacked = status === 'whacked';
  const isGolden = type === 'golden';
  const isSleepy = type === 'sleepy';

  return (
    <div
      className={`mole mole--${type} ${isWhacked ? 'mole--whacked' : ''} ${
        decorative ? 'mole--decorative' : ''
      }`}
      aria-hidden="true"
    >
      {isGolden && (
        <>
          <div className="mole__crown">
            <span className="mole__crown-gem" />
          </div>
          <span className="mole__sparkle mole__sparkle--left">✦</span>
          <span className="mole__sparkle mole__sparkle--right">✦</span>
        </>
      )}

      {isSleepy && (
        <>
          <div className="mole__nightcap">
            <span className="mole__nightcap-pom" />
          </div>
          {!isWhacked && (
            <div className="mole__zzz">
              <span>Z</span>
              <span>z</span>
            </div>
          )}
        </>
      )}

      {isWhacked && (
        <div className="mole__dizzy-stars">
          <span>★</span>
          <span>✦</span>
          <span>★</span>
        </div>
      )}

      <div className="mole__ear mole__ear--left" />
      <div className="mole__ear mole__ear--right" />

      <div className="mole__body">
        <div className="mole__face">
          <div className="mole__eyes">
            <span className="mole__eye" />
            <span className="mole__eye" />
          </div>

          <div className="mole__cheeks">
            <span className="mole__cheek" />
            <span className="mole__cheek" />
          </div>

          <div className="mole__snout">
            <span className="mole__nose" />
          </div>

          <div className="mole__mouth">
            {!isSleepy && !isWhacked && <span className="mole__tooth" />}
          </div>
        </div>
      </div>
    </div>
  );
}
