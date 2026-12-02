import { useEffect, useState } from 'react';
import { BirthdayCakeSvg } from './PartyArt';
import { launchConfettiBurst } from '../utils/confetti';
import { playPopSound, playUnlockChime } from '../utils/sound';

export default function CandleWishStep({ onNext, onBack, soundEnabled }) {
  const [candlesLit, setCandlesLit] = useState(true);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    playUnlockChime(soundEnabled);
    launchConfettiBurst({ originX: 0.5, originY: 0.42, particleCount: 95, spread: 1.3 });
  };

  useEffect(() => {
    if (candlesLit) return undefined;
    const timer = setTimeout(() => {
      onNext();
    }, 2800);
    return () => clearTimeout(timer);
  }, [candlesLit, onNext]);

  return (
    <section
      className="step-card candle-wish-card"
      aria-labelledby="step-heading"
    >
      <h1 id="step-heading" tabIndex={-1} className="step-title rainbow-title">
        {candlesLit ? 'Make a Birthday Wish!' : 'Close Your Eyes...'}
      </h1>
     

      <div className="candle-cake-stage">
        <span
          className={`cake-aura ${!candlesLit ? 'is-dimmed' : ''}`}
          aria-hidden="true"
        />
        <BirthdayCakeSvg candlesLit={candlesLit} showSmoke={!candlesLit} />
      </div>

      <div className="wish-action-area" aria-live="polite">
        {candlesLit ? (
          <button
            type="button"
            className="blow-candles-btn"
            onClick={handleBlowCandles}
          >
            <span aria-hidden="true">💨</span>
            <span>Blow Candles</span>
            <span aria-hidden="true">🕯️</span>
          </button>
        ) : (
          <div className="wish-message-banner">
            <span className="wish-stars" aria-hidden="true">✨ 🌟 🕯️ 🌟 ✨</span>
            <p className="wish-banner-text">
              Close your eyes and make a wish
            </p>
            <p className="auto-advance-note">Moving to your rose surprise...</p>
          </div>
        )}
      </div>

      <div className="step-nav-row">
        <button
          type="button"
          className="ghost-action-btn"
          onClick={() => {
            playPopSound(soundEnabled);
            onBack();
          }}
        >
          <span aria-hidden="true">←</span> Back
        </button>
        {!candlesLit && (
          <button type="button" className="primary-glow-btn" onClick={onNext}>
            <span>Next Surprise</span>
            <span aria-hidden="true">🌹 →</span>
          </button>
        )}
      </div>
    </section>
  );
}
