/**
 * Lightweight, GPU-friendly canvas confetti burst utility.
 * Respects `prefers-reduced-motion: reduce` and cleans up its overlay canvas automatically.
 */

const PALETTE = [
  '#ff4d8d',
  '#ff9f1c',
  '#ffd166',
  '#06d6a0',
  '#38bdf8',
  '#a855f7',
  '#fb7185',
  '#ffffff',
];

export function launchConfettiBurst({
  originX = 0.5,
  originY = 0.5,
  particleCount = 70,
  spread = 1.1,
} = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100dvw',
    height: '100dvh',
    pointerEvents: 'none',
    zIndex: '9999',
  });

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;

  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const startX = width * originX;
  const startY = height * originY;

  const particles = Array.from({ length: particleCount }, (_, idx) => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * spread;
    const speed = 5 + Math.random() * 10;
    return {
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - Math.random() * 3,
      size: 6 + Math.random() * 7,
      color: PALETTE[idx % PALETTE.length],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.25,
      shape: idx % 3, // 0: rect, 1: circle, 2: diamond
      alpha: 1,
    };
  });

  let frameId = null;
  let frame = 0;

  function tick() {
    frame += 1;
    ctx.clearRect(0, 0, width, height);

    let alive = 0;
    for (const p of particles) {
      p.vy += 0.28; // gravity
      p.vx *= 0.985; // drag
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      if (frame > 45) {
        p.alpha = Math.max(0, p.alpha - 0.025);
      }

      if (p.alpha > 0.02 && p.y < height + 40) {
        alive += 1;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 0) {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        } else if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size / 2);
          ctx.lineTo(p.size / 2, 0);
          ctx.lineTo(0, p.size / 2);
          ctx.lineTo(-p.size / 2, 0);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    }

    if (alive > 0 && frame < 150) {
      frameId = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frameId);
      canvas.remove();
    }
  }

  frameId = requestAnimationFrame(tick);
}
