import { useEffect, useState } from 'react';
import { launchConfettiBurst } from '../utils/confetti';
import { playPopSound, playUnlockChime } from '../utils/sound';

const BALLOON_SLOTS = [
  { id: 0, color: '#ff4d8d', accent: '#ffb3d1', delay: '0s', label: 'First birthday balloon' },
  { id: 1, color: '#ffb703', accent: '#fff0b3', delay: '0.35s', label: 'Second birthday balloon' },
  { id: 2, color: '#38bdf8', accent: '#bae6fd', delay: '0.7s', label: 'Third birthday balloon' },
  { id: 3, color: '#a855f7', accent: '#e9d5ff', delay: '1.05s', label: 'Fourth birthday balloon' },
];

const ORDERED_WORDS = ['You', 'are', 'So', 'Special'];

export default function BalloonWordsStep({ onNext, onBack, soundEnabled }) {
  // Maps slot index (0..3) -> revealed word ('You', 'are', 'So', 'Special')
  const [revealedBySlot, setRevealedBySlot] = useState({});
  const [popSequence, setPopSequence] = useState([]);

  const poppedCount = popSequence.length;
  const allPopped = poppedCount === 4;

  const handlePop = (slotId, e) => {
    if (revealedBySlot[slotId]) return;

    const word = ORDERED_WORDS[popSequence.length];
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;

    playPopSound(soundEnabled);
    launchConfettiBurst({ originX: ox, originY: oy, particleCount: 45, spread: 1.0 });

    const nextSeq = [...popSequence, { slotId, word }];
    setPopSequence(nextSeq);
    setRevealedBySlot((prev) => ({ ...prev, [slotId]: word }));

    if (nextSeq.length === 4) {
      playUnlockChime(soundEnabled);
      launchConfettiBurst({ originX: 0.5, originY: 0.45, particleCount: 110, spread: 1.4 });
    }
  };

  // After all 4 words integrate into "You are So Special", move automatically to the next page
  useEffect(() => {
    if (!allPopped) return undefined;
    const timer = setTimeout(() => {
      onNext();
    }, 2300);
    return () => clearTimeout(timer);
  }, [allPopped, onNext]);

  return (
    <section
      className="step-card balloon-words-card"
      aria-labelledby="step-heading"
    >
      <h1 id="step-heading" tabIndex={-1} className="step-title rainbow-title">
        Pop All 4 Balloons!
      </h1>
    

      {/* 2 Rows x 2 Columns Balloon Grid */}
      <div className="balloon-grid-2x2" role="group" aria-label="Four birthday balloons">
        {BALLOON_SLOTS.map((slot) => {
          const revealedWord = revealedBySlot[slot.id];
          return (
            <div key={slot.id} className="balloon-cell">
              {!revealedWord ? (
                <button
                  type="button"
                  className="grid-balloon-btn"
                  style={{
                    '--balloon-color': slot.color,
                    '--balloon-accent': slot.accent,
                    '--float-delay': slot.delay,
                  }}
                  onClick={(e) => handlePop(slot.id, e)}
                  aria-label={slot.label}
                >
                  <span className="grid-balloon-orb" aria-hidden="true">
                    <span className="balloon-tap-hint">Pop!</span>
                  </span>
                  <span className="grid-balloon-string" aria-hidden="true" />
                </button>
              ) : (
                <div className="popped-word-badge" style={{ '--badge-color': slot.color }}>
                  <span className="popped-burst" aria-hidden="true">💥</span>
                  <span className="popped-word-text">{revealedWord}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Live Word Progress + Integrated Full Sentence */}
      <div className="integrated-words-area" aria-live="polite">
        {!allPopped ? (
          <div className="word-slots-preview">
            {ORDERED_WORDS.map((word, idx) => {
              const unlocked = idx < poppedCount;
              return (
                <span
                  key={word}
                  className={`preview-chip ${unlocked ? 'is-unlocked' : ''}`}
                >
                  {unlocked ? word : '???'}
                </span>
              );
            })}
          </div>
        ) : (
          <div className="integrated-sentence-banner">
            <span aria-hidden="true">✨💖 </span>
            <strong>You are So Special!</strong>
            <span aria-hidden="true"> 💖✨</span>
            <p className="auto-advance-note">Opening the birthday cake candles...</p>
          </div>
        )}
      </div>

      <div className="step-nav-row">
        <button type="button" className="ghost-action-btn" onClick={onBack}>
          <span aria-hidden="true">←</span> Back
        </button>
        {allPopped && (
          <button type="button" className="primary-glow-btn" onClick={onNext}>
            <span>Next Surprise</span>
            <span aria-hidden="true">🕯️ →</span>
          </button>
        )}
      </div>
    </section>
  );
}
