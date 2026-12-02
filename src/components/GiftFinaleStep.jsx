import { useState } from 'react';
import { TeddyBear } from './PartyArt';
import { launchConfettiBurst } from '../utils/confetti';
import { playBirthdayFanfare, playPopSound } from '../utils/sound';

const FINALE_QUOTES = [
  'En life la nee vandhadhula irundhu, enakku happiness-na enna nu innum azhaga purinjukiten ❤️. Nee enakku just oru person illa chlm, nee en heart ku romba special aana oru feeling dear 🫂🫀. Un kooda pesura ovvoru momentum, sirikura ovvoru second-um enakku romba precious. Sometimes words-la solla mudiyadha alavukku unna care panren 🫶🥰, love panren Un life-la evlo kastam vandhalum, naan un pakkathula irukanum nu dhan always wish pandran. un face la irukura andha cute smile eppovume apdiye irukkanum Happy Birthday once again thangam 🥰😘• Un dreams ellam nijamaaganum, unakku pidicha madhiri beautiful-ah life irukkanum And most importantly... nee eppovume happy-ah irukanum, because your happiness means a lot to me. Love you so much Babbyyy..🫂🫀🫠🤌🫶🥰😘',
  
];

const CELEBRATION_STICKERS = [
  { id: 'f1', icon: '🎉', pos: 'f-tl' },
  { id: 'f2', icon: '🎈', pos: 'f-tr' },
  { id: 'f3', icon: '⭐', pos: 'f-ml' },
  { id: 'f4', icon: '🥳', pos: 'f-mr' },
  { id: 'f5', icon: '💖', pos: 'f-bl' },
  { id: 'f6', icon: '🎊', pos: 'f-br' },
];

const MEMORY_THUMBS = [
  { src: '/images/birthday-teddy.jpg', alt: 'Cute birthday teddy bear with heart balloon' },
  { src: '/images/birthday-cake.jpg', alt: 'Rainbow birthday cake with candles' },
  { src: '/images/birthday-balloons.jpg', alt: 'Colorful bouquet of birthday balloons' },
  { src: '/images/birthday-gifts.jpg', alt: 'Wrapped birthday gift boxes with ribbons' },
];

export default function GiftFinaleStep({ onBack, onRestart, soundEnabled }) {
  const [tapCount, setTapCount] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const isOpened = tapCount >= 3;

  const handleGiftTap = (e) => {
    if (isOpened) return;
    const nextTaps = tapCount + 1;
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;

    setTapCount(nextTaps);

    if (nextTaps < 3) {
      playPopSound(soundEnabled);
      launchConfettiBurst({ originX: ox, originY: oy, particleCount: 38 + nextTaps * 15 });
    } else {
      playBirthdayFanfare(soundEnabled);
      launchConfettiBurst({ originX: 0.5, originY: 0.45, particleCount: 140, spread: 1.6 });
      setTimeout(() => {
        launchConfettiBurst({ originX: 0.25, originY: 0.5, particleCount: 70, spread: 1.2 });
        launchConfettiBurst({ originX: 0.75, originY: 0.5, particleCount: 70, spread: 1.2 });
      }, 280);
    }
  };

  const handleNextQuote = () => {
    playPopSound(soundEnabled);
    launchConfettiBurst({ originY: 0.55, particleCount: 60 });
    setQuoteIdx((prev) => (prev + 1) % FINALE_QUOTES.length);
  };

  return (
    <section
      className={`step-card gift-finale-card ${isOpened ? 'is-grand-finale' : ''}`}
      aria-labelledby="step-heading"
    >
      {isOpened && (
        <div className="finale-stickers-layer" aria-hidden="true">
          {CELEBRATION_STICKERS.map((s) => (
            <span key={s.id} className={`finale-sticker ${s.pos}`}>
              {s.icon}
            </span>
          ))}
        </div>
      )}

      <h1 id="step-heading" tabIndex={-1} className="step-title rainbow-title">
        {isOpened ? 'Grand Birthday Celebration!' : 'Tap the Gift Box 3 Times!'}
      </h1>
      <p className="step-subtitle">
        {isOpened
          ? 'Two cheering teddy bears brought a birthday cake and a special gift just for you!'
          : `Unwrap your final surprise! (${tapCount} of 3 taps)`}
      </p>

      {!isOpened ? (
        <div className="gift-tap-stage">
          <div className="tap-dots-row" aria-label={`Gift taps: ${tapCount} of 3`}>
            {[1, 2, 3].map((stepNum) => (
              <span
                key={stepNum}
                className={`tap-dot ${tapCount >= stepNum ? 'is-done' : ''}`}
              >
                {tapCount >= stepNum ? '★' : stepNum}
              </span>
            ))}
          </div>

          <button
            type="button"
            className={`gift-box-btn tap-level-${tapCount}`}
            onClick={handleGiftTap}
            aria-label={`Tap birthday gift box (${tapCount} of 3 taps completed)`}
          >
            <span className="gift-aura" aria-hidden="true" />
            <svg viewBox="0 0 180 180" className="gift-svg" aria-hidden="true">
              {/* Bow */}
              <ellipse cx="70" cy="36" rx="22" ry="13" transform="rotate(-20 70 36)" fill="#ffd166" />
              <ellipse cx="110" cy="36" rx="22" ry="13" transform="rotate(20 110 36)" fill="#ffd166" />
              <circle cx="90" cy="42" r="11" fill="#ff9f1c" />
              {/* Lid */}
              <rect x="24" y="44" width="132" height="28" rx="9" fill="#ff4d8d" />
              <rect x="78" y="44" width="24" height="28" fill="#ffd166" />
              {/* Box Body */}
              <rect x="32" y="72" width="116" height="88" rx="12" fill="#8b5cf6" />
              <rect x="78" y="72" width="24" height="88" fill="#ffd166" />
              <rect x="32" y="108" width="116" height="18" fill="#ffd166" />
              {/* Sparkle stars on box */}
              <circle cx="55" cy="92" r="4" fill="#ffffff" opacity="0.7" />
              <circle cx="126" cy="140" r="4.5" fill="#38bdf8" opacity="0.85" />
            </svg>
            <span className="gift-tap-pill">
              <span aria-hidden="true">🎁</span>
              <span>
                {tapCount === 0
                  ? 'Tap 1/3 to Shake!'
                  : tapCount === 1
                    ? 'Tap 2/3 Almost Open!'
                    : 'Final Tap 3/3 to Open!'}
              </span>
            </span>
          </button>
        </div>
      ) : (
        <div className="finale-opened-stage" aria-live="polite">
          {/* Two Cheering Teddy Bears: Left holds Cake, Right holds Gift */}
          <div className="cheering-teddies-row">
            <div className="cheering-teddy-card">
              <TeddyBear variant="left" holding="cake" cheering />
              <span className="teddy-hand-badge">🎂 Cake For You!</span>
            </div>

            <div className="finale-center-quote-box">
              <span className="medallion-badge">Happy Birthday en thangameyyyy! 🌟</span>
              <blockquote className="finale-quote-text">
                “{FINALE_QUOTES[quoteIdx]}”
              </blockquote>
              
            </div>

            <div className="cheering-teddy-card">
              <TeddyBear variant="right" holding="gift" cheering />
              <span className="teddy-hand-badge">🎁 Gift For You!</span>
            </div>
          </div>

          {/* Animated Circular Birthday Memories Strip */}
          <div className="finale-thumbs-strip" aria-label="Birthday celebration highlights">
            {MEMORY_THUMBS.map((img, i) => (
              <div
                key={img.src}
                className="finale-thumb-ring"
                style={{ '--thumb-delay': `${i * 0.25}s` }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  width={120}
                  height={120}
                  className="finale-thumb-img"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="step-nav-row">
        <button type="button" className="ghost-action-btn" onClick={onBack}>
          <span aria-hidden="true">←</span> Back
        </button>
        {isOpened && (
          <button type="button" className="ghost-action-btn" onClick={onRestart}>
            <span aria-hidden="true">🔄</span> Replay From Password
          </button>
        )}
      </div>
    </section>
  );
}
