import { useState } from 'react';
import { launchConfettiBurst } from '../utils/confetti';
import { playPopSound, playUnlockChime } from '../utils/sound';

const ENVELOPE_QUOTES = [
  {
    title: 'Happy Birthday My Love M💖P ✨',
    body: 'You are my Princess today, ✨ tomorrow and forever.No one can ever take your place in my heart💖.',
    sign: '— My love 💖',
  },
  
];

export default function MessageBoxStep({ onNext, onBack, soundEnabled }) {
  const [isOpen, setIsOpen] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const handleOpenBox = () => {
    if (isOpen) return;
    setIsOpen(true);
    playUnlockChime(soundEnabled);
    launchConfettiBurst({ originX: 0.5, originY: 0.5, particleCount: 85, spread: 1.3 });
  };

  const handleCycleQuote = () => {
    playPopSound(soundEnabled);
    setQuoteIdx((prev) => (prev + 1) % ENVELOPE_QUOTES.length);
  };

  const currentQuote = ENVELOPE_QUOTES[quoteIdx];

  return (
    <section
      className="step-card message-box-step-card"
      aria-labelledby="step-heading"
    >
      <h1 id="step-heading" tabIndex={-1} className="step-title rainbow-title">
        {isOpen ? 'A Special Quote For You!' : 'You Have a Birthday Message!'}
      </h1>
     

      <div className="message-box-stage">
        {!isOpen ? (
          <button
            type="button"
            className="sealed-envelope-btn"
            onClick={handleOpenBox}
            aria-label="Open birthday message box to reveal quote"
          >
            <span className="envelope-glow" aria-hidden="true" />
            <span className="envelope-box" aria-hidden="true">
              <span className="envelope-flap" />
              <span className="envelope-pocket" />
              <span className="wax-heart-seal">💖</span>
            </span>
            <span className="envelope-cta-pill">
              <span aria-hidden="true">💌</span>
              <span>Click Message Box to Open!</span>
            </span>
          </button>
        ) : (
          <div className="opened-envelope-scene" aria-live="polite">
            <div className="opened-envelope-top" aria-hidden="true">
              <span className="opened-sparkle">✨ 💌 ✨</span>
            </div>
            <article className="opened-quote-letter">
              <span className="letter-badge">{currentQuote.title}</span>
              <blockquote className="letter-quote-text">
                “{currentQuote.body}”
              </blockquote>
              <p className="letter-signature">{currentQuote.sign}</p>

              <button
                type="button"
                className="secondary-pill-btn"
                onClick={handleCycleQuote}
              >
                <span aria-hidden="true">✨</span>
                
              </button>
            </article>
          </div>
        )}
      </div>

      <div className="step-nav-row">
        <button type="button" className="ghost-action-btn" onClick={onBack}>
          <span aria-hidden="true">←</span> Back
        </button>
        {isOpen && (
          <button
            type="button"
            className="primary-glow-btn"
            onClick={() => {
              playPopSound(soundEnabled);
              onNext();
            }}
          >
            <span>Next Final Gift</span>
            <span aria-hidden="true">🎁 →</span>
          </button>
        )}
      </div>
    </section>
  );
}
