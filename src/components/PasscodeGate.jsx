import { useEffect, useState, useCallback } from 'react';
import { playErrorSound, playKeySound, playUnlockChime } from '../utils/sound';
import { launchConfettiBurst } from '../utils/confetti';

const KEYPAD_KEYS = [
  { digit: '1', letters: '' },
  { digit: '2', letters: 'ABC' },
  { digit: '3', letters: 'DEF' },
  { digit: '4', letters: 'GHI' },
  { digit: '5', letters: 'JKL' },
  { digit: '6', letters: 'MNO' },
  { digit: '7', letters: 'PQRS' },
  { digit: '8', letters: 'TUV' },
  { digit: '9', letters: 'WXYZ' },
  { digit: '*', letters: '✦' },
  { digit: '0', letters: '+' },
  { digit: '#', letters: 'OK' },
];

const DEFAULT_PIN = '0407';

export default function PasscodeGate({ onUnlock, soundEnabled }) {
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'unlocked'
  const [statusMessage, setStatusMessage] = useState(
    'Enter 4-digit passcode'
  );

  const verifyPin = useCallback(
    (candidate) => {
      if (candidate === DEFAULT_PIN) {
        setStatus('unlocked');
        setStatusMessage('Unlocked! Welcome to your birthday surprise!');
        playUnlockChime(soundEnabled);
        launchConfettiBurst({ originY: 0.45, particleCount: 80 });
        setTimeout(() => {
          onUnlock();
        }, 480);
      } else {
        setStatus('error');
        setStatusMessage('Wrong passcode! Try default 0407');
        playErrorSound(soundEnabled);
        setTimeout(() => {
          setPin('');
          setStatus('idle');
        }, 620);
      }
    },
    [onUnlock, soundEnabled]
  );

  const handleKeyPress = useCallback(
    (digit) => {
      if (status === 'unlocked' || status === 'error') return;

      playKeySound(digit, soundEnabled);

      if (digit === '#') {
        if (pin.length === 4) {
          verifyPin(pin);
        } else {
          setStatus('error');
          setStatusMessage('Please enter 4 digits (default: 0407)');
          playErrorSound(soundEnabled);
          setTimeout(() => setStatus('idle'), 500);
        }
        return;
      }

      if (digit === '*') {
        setPin('');
        setStatus('idle');
        setStatusMessage('Cleared! Enter 0407 to unlock');
        return;
      }

      if (pin.length < 4) {
        const nextPin = pin + digit;
        setPin(nextPin);
        setStatus('idle');
        if (nextPin.length === 4) {
          verifyPin(nextPin);
        }
      }
    },
    [pin, status, soundEnabled, verifyPin]
  );

  const handleBackspace = useCallback(() => {
    if (status === 'unlocked') return;
    playKeySound('*', soundEnabled);
    setPin((prev) => prev.slice(0, -1));
    setStatus('idle');
  }, [status, soundEnabled]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (/^[0-9]$/.test(e.key) || e.key === '*' || e.key === '#') {
        e.preventDefault();
        handleKeyPress(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Enter' && pin.length === 4) {
        e.preventDefault();
        verifyPin(pin);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyPress, handleBackspace, pin, verifyPin]);

  return (
    <section
      className="step-card passcode-card"
      aria-labelledby="step-heading"
    >
      <div className="lock-badge" aria-hidden="true">
        <span className="lock-icon">{status === 'unlocked' ? '🔓' : '🔐'}</span>
      </div>

      <h1 id="step-heading" tabIndex={-1} className="step-title">
        Birthday Secret Lock
      </h1>
      <p className="step-subtitle">
        Dial the 4-digit passcode on the keypad to unlock your celebration!
      </p>

      

      <div
        className={`pin-dots-row ${status === 'error' ? 'is-shaking' : ''} ${
          status === 'unlocked' ? 'is-unlocked' : ''
        }`}
        aria-label={`Passcode entered: ${pin.length} of 4 digits`}
      >
        {[0, 1, 2, 3].map((slot) => {
          const filled = slot < pin.length;
          return (
            <span
              key={slot}
              className={`pin-dot ${filled ? 'is-filled' : ''}`}
              aria-hidden="true"
            >
              {filled ? pin[slot] : ''}
            </span>
          );
        })}
      </div>

      <p
        className={`status-feedback ${
          status === 'error'
            ? 'is-error'
            : status === 'unlocked'
              ? 'is-success'
              : ''
        }`}
        aria-live="polite"
      >
        {status === 'error' && <span aria-hidden="true">❌ </span>}
        {status === 'unlocked' && <span aria-hidden="true">🎉 </span>}
        {statusMessage}
      </p>

      <div className="keypad-grid" role="group" aria-label="Phone numeric keypad">
        {KEYPAD_KEYS.map(({ digit, letters }) => (
          <button
            key={digit}
            type="button"
            className={`keypad-btn ${
              digit === '*' || digit === '#' ? 'is-symbol' : ''
            }`}
            onClick={() => handleKeyPress(digit)}
            aria-label={
              digit === '*'
                ? 'Clear passcode'
                : digit === '#'
                  ? 'Submit passcode'
                  : `Digit ${digit}`
            }
          >
            <span className="keypad-digit">{digit}</span>
            {letters && (
              <span className="keypad-letters" aria-hidden="true">
                {letters}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="keypad-footer">
        <button
          type="button"
          className="ghost-action-btn"
          onClick={handleBackspace}
          disabled={pin.length === 0 || status === 'unlocked'}
        >
          <span aria-hidden="true">⌫</span> Backspace
        </button>
        <button
          type="button"
          className="ghost-action-btn"
          onClick={() => handleKeyPress('*')}
          disabled={pin.length === 0 || status === 'unlocked'}
        >
          <span aria-hidden="true">↺</span> Clear
        </button>
      </div>
    </section>
  );
}
