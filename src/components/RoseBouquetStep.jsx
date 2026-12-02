import { launchConfettiBurst } from '../utils/confetti';
import { playPopSound } from '../utils/sound';
import girlImage from '../assets/praveen.jpeg';

const GREETING_MESSAGES = [
  {
    id: 'g1',
    icon: '🌸',
    text: 'You are my Princess, my Happiness, and my Forever Love ❤️.',
    slot: 'greet-tl',
    accent: '#ff4d8d',
  },
  {
    id: 'g2',
    icon: '✨',
    text: 'You are not just my love, you are my whole world 👑.',
    slot: 'greet-tr',
    accent: '#ffb703',
  },
  {
    id: 'g3',
    icon: '💖',
    text: 'My Queen, may your life always shine brighter than the stars 💜.',
    slot: 'greet-bl',
    accent: '#8b5cf6',
  },
  {
    id: 'g4',
    icon: '🥂',
    text: 'You deserve all the happiness in this world, my Princess. Happy Birthday! 🎂.',
    slot: 'greet-br',
    accent: '#06d6a0',
  },
];

const FLOATING_PETALS = ['🌹', '🌸', '🌺', '🌷', '✨', '💮'];

export default function RoseBouquetStep({ onNext, onBack, soundEnabled }) {
  const handleBouquetTap = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;
    playPopSound(soundEnabled);
    launchConfettiBurst({ originX: ox, originY: oy, particleCount: 55, spread: 1.2 });
  };

  return (
    <section
      className="step-card rose-bouquet-card"
      aria-labelledby="step-heading"
    >
      <div className="floating-petals-layer" aria-hidden="true">
        {FLOATING_PETALS.map((petal, idx) => (
          <span
            key={idx}
            className={`floating-petal petal-${idx + 1}`}
          >
            {petal}
          </span>
        ))}
      </div>

      <h1 id="step-heading" tabIndex={-1} className="step-title rainbow-title">
        Blooming Roses &amp; Warm Greetings
      </h1>
      <p className="step-subtitle">
        A fresh rose bouquet surrounded by heartfelt birthday greetings just for you!
      </p>

      <div className="bouquet-orbital-grid">
        {GREETING_MESSAGES.map((item) => (
          <div
            key={item.id}
            className={`greeting-pill-card ${item.slot}`}
            style={{ '--greet-accent': item.accent }}
          >
            <span className="greeting-icon" aria-hidden="true">
              {item.icon}
            </span>
            <p className="greeting-text">{item.text}</p>
          </div>
        ))}

        <button
          type="button"
          className="bouquet-center-btn"
          onClick={handleBouquetTap}
          aria-label="Tap the center rose bouquet for a celebratory sparkle burst"
        >
          <span className="bouquet-ring">
            <img
              src={girlImage}
              alt="Vibrant colorful bouquet of blooming pink, peach, and lavender roses wrapped in satin ribbon"
              width={260}
              height={260}
              className="bouquet-img"
            />
          </span>
          <span className="bouquet-tag">🌹 Tap Roses for Sparkles!</span>
        </button>
      </div>

      <div className="step-nav-row">
        <button type="button" className="ghost-action-btn" onClick={onBack}>
          <span aria-hidden="true">←</span> Back
        </button>
        <button
          type="button"
          className="primary-glow-btn"
          onClick={() => {
            playPopSound(soundEnabled);
            onNext();
          }}
        >
          <span>Next</span>
          <span aria-hidden="true">💌 →</span>
        </button>
      </div>
    </section>
  );
}
