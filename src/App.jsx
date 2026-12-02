import { useEffect, useState } from 'react';
import PasscodeGate from './components/PasscodeGate';
import HappyBirthdayHeroStep from './components/HappyBirthdayHeroStep';
import BalloonWordsStep from './components/BalloonWordsStep';
import CandleWishStep from './components/CandleWishStep';
import RoseBouquetStep from './components/RoseBouquetStep';
import MessageBoxStep from './components/MessageBoxStep';
import GiftFinaleStep from './components/GiftFinaleStep';
import { transitionToStep } from './utils/viewTransition';
import './App.css';

const STEP_META = [
  { id: 1, label: 'Unlock', title: 'Enter Passcode | Birthday Wishes' },
  { id: 2, label: 'Dear', title: 'Happy Birthday Dear | Birthday Wishes' },
  { id: 3, label: 'Balloons', title: 'Pop 4 Balloons | Birthday Wishes' },
  { id: 4, label: 'Wish', title: 'Blow Candles & Wish | Birthday Wishes' },
  { id: 5, label: 'Bouquet', title: 'Rose Bouquet & Greetings | Birthday Wishes' },
  { id: 6, label: 'Message', title: 'Open Message Box | Birthday Wishes' },
  { id: 7, label: 'Gift', title: 'Birthday Gift Finale | Birthday Wishes' },
];

const AMBIENT_SPARKLES = [
  { id: 'sp1', char: '✦', left: '6%', top: '14%', color: '#ff4d8d', delay: '0s' },
  { id: 'sp2', char: '★', left: '89%', top: '18%', color: '#ffd166', delay: '0.8s' },
  { id: 'sp3', char: '●', left: '12%', top: '76%', color: '#38bdf8', delay: '1.4s' },
  { id: 'sp4', char: '◆', left: '91%', top: '72%', color: '#a855f7', delay: '0.4s' },
  { id: 'sp5', char: '✦', left: '50%', top: '8%', color: '#06d6a0', delay: '1.1s' },
  { id: 'sp6', char: '★', left: '22%', top: '42%', color: '#ff9f1c', delay: '1.7s' },
  { id: 'sp7', char: '◆', left: '78%', top: '46%', color: '#ff4d8d', delay: '0.6s' },
];

export default function App() {
  const [step, setStep] = useState(1);
  const [maxUnlockedStep, setMaxUnlockedStep] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [animationsPaused, setAnimationsPaused] = useState(false);

  useEffect(() => {
    const meta = STEP_META.find((s) => s.id === step);
    if (meta) {
      document.title = meta.title;
    }
  }, [step]);

  const navigateStep = (targetStep) => {
    const direction = targetStep >= step ? 'forward' : 'backward';
    transitionToStep(() => {
      setStep(targetStep);
      setMaxUnlockedStep((prev) => Math.max(prev, targetStep));
    }, direction);
  };

  const handleRestart = () => {
    transitionToStep(() => {
      setStep(1);
      setMaxUnlockedStep(1);
    }, 'backward');
  };

  return (
    <div
      className={`birthday-app ${animationsPaused ? 'animations-paused' : ''}`}
      data-step={step}
    >
      {/* Ambient Colorful Floating Background Orbs & Sparkles */}
      <div className="ambient-backdrop" aria-hidden="true">
        <span className="ambient-blob blob-pink" />
        <span className="ambient-blob blob-gold" />
        <span className="ambient-blob blob-cyan" />
        <span className="ambient-blob blob-violet" />
        {AMBIENT_SPARKLES.map((sp) => (
          <span
            key={sp.id}
            className="ambient-sparkle"
            style={{
              left: sp.left,
              top: sp.top,
              color: sp.color,
              animationDelay: sp.delay,
            }}
          >
            {sp.char}
          </span>
        ))}
      </div>

      {/* Top Navigation & Accessibility Controls */}
      <header className="top-bar">
        <nav aria-label="Birthday Journey Steps" className="stepper-nav">
          <ol className="stepper-list">
            {STEP_META.map((item) => {
              const isCurrent = step === item.id;
              const isUnlocked = item.id <= maxUnlockedStep;
              return (
                <li key={item.id} className="stepper-item">
                  <button
                    type="button"
                    className={`stepper-pill ${isCurrent ? 'is-current' : ''} ${
                      isUnlocked ? 'is-unlocked' : ''
                    }`}
                    disabled={!isUnlocked || isCurrent}
                    aria-current={isCurrent ? 'step' : undefined}
                    onClick={() => navigateStep(item.id)}
                  >
                    <span className="stepper-num">{item.id}</span>
                    <span className="stepper-label">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="utility-controls">
          <button
            type="button"
            className="utility-btn"
            onClick={() => setAnimationsPaused((p) => !p)}
          >
            <span aria-hidden="true">{animationsPaused ? '▶' : '⏸'}</span>
            <span>{animationsPaused ? 'Play motion' : 'Pause motion'}</span>
          </button>
          <button
            type="button"
            className="utility-btn"
            onClick={() => setSoundEnabled((s) => !s)}
          >
            <span aria-hidden="true">{soundEnabled ? '🔊' : '🔇'}</span>
            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>
        </div>
      </header>

      {/* Main Step Content */}
      <main className="stage-shell">
        {step === 1 && (
          <PasscodeGate
            soundEnabled={soundEnabled}
            onUnlock={() => navigateStep(2)}
          />
        )}

        {step === 2 && (
          <HappyBirthdayHeroStep
            soundEnabled={soundEnabled}
            onNext={() => navigateStep(3)}
            onBack={() => navigateStep(1)}
          />
        )}

        {step === 3 && (
          <BalloonWordsStep
            soundEnabled={soundEnabled}
            onNext={() => navigateStep(4)}
            onBack={() => navigateStep(2)}
          />
        )}

        {step === 4 && (
          <CandleWishStep
            soundEnabled={soundEnabled}
            onNext={() => navigateStep(5)}
            onBack={() => navigateStep(3)}
          />
        )}

        {step === 5 && (
          <RoseBouquetStep
            soundEnabled={soundEnabled}
            onNext={() => navigateStep(6)}
            onBack={() => navigateStep(4)}
          />
        )}

        {step === 6 && (
          <MessageBoxStep
            soundEnabled={soundEnabled}
            onNext={() => navigateStep(7)}
            onBack={() => navigateStep(5)}
          />
        )}

        {step === 7 && (
          <GiftFinaleStep
            soundEnabled={soundEnabled}
            onBack={() => navigateStep(6)}
            onRestart={handleRestart}
          />
        )}
      </main>
    </div>
  );
}
