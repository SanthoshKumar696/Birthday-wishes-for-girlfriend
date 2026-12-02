import { BirthdayCakeSvg, TeddyBear } from './PartyArt';
import { launchConfettiBurst } from '../utils/confetti';
import { playPopSound } from '../utils/sound';

export default function HappyBirthdayHeroStep({ onNext, onBack, soundEnabled }) {
  const handleNext = () => {
    playPopSound(soundEnabled);
    launchConfettiBurst({ originY: 0.55, particleCount: 75 });
    onNext();
  };

  return (
    <section
      className="step-card hero-dear-card"
      aria-labelledby="step-heading"
    >
      <div className="bunting-row" aria-hidden="true">
        {['#ff4d8d', '#ffd166', '#06d6a0', '#38bdf8', '#a855f7', '#ff7b54', '#ff4d8d'].map(
          (color, i) => (
            <span
              key={i}
              className="bunting-flag"
              style={{ '--flag-color': color, '--flag-delay': `${i * 0.12}s` }}
            />
          )
        )}
      </div>

      <div className="glow-banner-wrap">
        <span className="glow-sparkle-row" aria-hidden="true">
          ✨ 🌟 🎉 🌟 ✨
        </span>
        <h1 id="step-heading" tabIndex={-1} className="glowing-dear-title">
          Happy Birthday Dear
        </h1>
       
      </div>

      <div className="hero-celebrate-trio">
        <div className="trio-teddy">
          <TeddyBear variant="left" cheering />
        </div>
        <div className="trio-cake">
          <span className="cake-aura" aria-hidden="true" />
          <BirthdayCakeSvg candlesLit className="cake-svg hero-cake-svg" />
        </div>
        <div className="trio-teddy">
          <TeddyBear variant="right" cheering />
        </div>
      </div>

      <div className="step-nav-row">
        <button type="button" className="ghost-action-btn" onClick={onBack}>
          <span aria-hidden="true">←</span> Back
        </button>
        <button type="button" className="primary-glow-btn" onClick={handleNext}>
          <span>Next</span>
          <span aria-hidden="true">🎈 →</span>
        </button>
      </div>
    </section>
  );
}
