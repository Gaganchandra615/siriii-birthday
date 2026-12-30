// Bespoke pastel stationery confetti & heart burst rendered onto a high-DPI overlay canvas.

const PALETTE = [
  '#9EC5E8', // baby blue
  '#F2B8C6', // blush pink
  '#D5C6E9', // soft lavender
  '#FFF7EB', // cream white
  '#DFC38E', // warm gold foil
  '#B8D7F0', // airy sky
  '#F7CED8'  // petal pink
];

function drawHeart(ctx, size) {
  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.15, s * 0.85, 0, s * 1.45);
  ctx.bezierCurveTo(s * 1.15, s * 0.85, s, -s * 0.4, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
}

function drawStar(ctx, size) {
  const spikes = 4;
  const outer = size * 0.8;
  const inner = size * 0.3;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / spikes;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

export function launchPastelConfetti({
  originX = 0.5,
  originY = 0.5,
  count = 56,
  spread = 1.15,
  heartsRatio = 0.38,
  starsRatio = 0.22,
  colors = PALETTE,
  power = 1
} = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const cx = w * originX;
  const cy = h * originY;

  const particles = Array.from({ length: count }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * spread;
    const speed = (4.5 + Math.random() * 8.5) * power;
    const r = Math.random();
    const shape =
      r < heartsRatio ? 'heart' : r < heartsRatio + starsRatio ? 'star' : 'ribbon';
    return {
      x: cx + (Math.random() - 0.5) * 24,
      y: cy + (Math.random() - 0.5) * 16,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (1.2 + Math.random() * 2.5),
      size: shape === 'ribbon' ? 6 + Math.random() * 5 : 7 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.06 + Math.random() * 0.08,
      gravity: 0.14 + Math.random() * 0.07,
      drag: 0.985,
      opacity: 1,
      life: 0,
      maxLife: 90 + Math.random() * 65,
      shape
    };
  });

  let rafId = 0;

  const frame = () => {
    ctx.clearRect(0, 0, w, h);
    let alive = 0;

    for (const p of particles) {
      p.life += 1;
      if (p.life >= p.maxLife) continue;
      alive += 1;

      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.wobble += p.wobbleSpeed;
      p.x += p.vx + Math.sin(p.wobble) * 0.65;
      p.y += p.vy;
      p.rotation += p.vRot;

      const fadeStart = p.maxLife * 0.62;
      p.opacity = p.life > fadeStart ? 1 - (p.life - fadeStart) / (p.maxLife - fadeStart) : 1;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === 'heart') {
        drawHeart(ctx, p.size);
      } else if (p.shape === 'star') {
        drawStar(ctx, p.size);
      } else {
        const flip = Math.cos(p.wobble);
        ctx.scale(1, Math.max(0.25, Math.abs(flip)));
        ctx.beginPath();
        ctx.roundRect(-p.size * 0.6, -p.size * 0.28, p.size * 1.2, p.size * 0.56, 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (alive > 0) {
      rafId = window.requestAnimationFrame(frame);
    } else {
      window.cancelAnimationFrame(rafId);
      canvas.remove();
    }
  };

  rafId = window.requestAnimationFrame(frame);
}

export function launchFloatingHearts({ originX = 0.5, originY = 0.6, count = 18 } = {}) {
  launchPastelConfetti({
    originX,
    originY,
    count,
    spread: 0.75,
    heartsRatio: 0.85,
    starsRatio: 0.15,
    colors: ['#F2B8C6', '#EFA1B6', '#9EC5E8', '#D5C6E9', '#F8D4DD'],
    power: 0.85
  });
}
