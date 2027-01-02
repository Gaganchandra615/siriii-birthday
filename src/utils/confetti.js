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

// Cinematic pastel & champagne-gold fireworks / crackers celebration show
const CRACKER_PALETTES = [
  ['#FFE8A8', '#F6C86E', '#FFF6DB', '#F7B8CC'], // champagne gold + blush
  ['#BCE0FF', '#8AC4F2', '#EEF7FF', '#E5C6FF'], // baby blue + lavender
  ['#FFD0DE', '#F59BB8', '#FFF3F7', '#FFE5A3'], // rose pink + gold
  ['#E1D2FF', '#BFA6F0', '#F6F2FF', '#B8DFFF']  // soft lavender + sky
];

export function launchCrackersShow({
  durationMs = 3600,
  onBurst = null,
  onLaunch = null,
  onDone = null
} = {}) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    if (onDone) onDone();
    return;
  }

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '1400';
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = window.innerWidth;
  let h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const onResize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener('resize', onResize);

  const rockets = [];
  const sparks = [];

  const spawnRocket = (targetXRatio, targetYRatio, paletteIdx) => {
    const startX = w * (targetXRatio + (Math.random() - 0.5) * 0.08);
    const startY = h + 16;
    const targetY = h * targetYRatio;
    const distY = startY - targetY;
    const frames = 28 + Math.random() * 14;
    rockets.push({
      x: startX,
      y: startY,
      vx: (w * targetXRatio - startX) / frames,
      vy: -(distY / frames) * 1.15,
      gravity: 0.09,
      targetY,
      palette: CRACKER_PALETTES[paletteIdx % CRACKER_PALETTES.length],
      trail: [],
      age: 0
    });
    if (onLaunch) onLaunch();
  };

  const explode = (x, y, palette, big = false) => {
    if (onBurst) onBurst();
    const count = big ? 74 : 52;
    const baseSpeed = big ? 6.2 : 4.8;

    // Outer chrysanthemum ring
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = baseSpeed * (0.55 + Math.random() * 0.7);
      sparks.push({
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: palette[Math.floor(Math.random() * palette.length)],
        size: big ? 2.4 + Math.random() * 1.8 : 2 + Math.random() * 1.4,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.01,
        gravity: 0.055,
        drag: 0.968,
        twinkle: Math.random() > 0.55,
        crackled: false
      });
    }

    // Inner bright crackling core
    for (let i = 0; i < 20; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (1.2 + Math.random() * 2.8);
      sparks.push({
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: '#FFF9E8',
        size: 1.8 + Math.random() * 1.3,
        alpha: 1,
        decay: 0.018 + Math.random() * 0.012,
        gravity: 0.04,
        drag: 0.955,
        twinkle: true,
        crackled: true
      });
    }
  };

  // Choreographed festive crackers timeline
  const schedule = [
    { t: 40, x: 0.24, y: 0.28, p: 0 },
    { t: 180, x: 0.76, y: 0.26, p: 1 },
    { t: 480, x: 0.5, y: 0.22, p: 2 },
    { t: 920, x: 0.34, y: 0.34, p: 3 },
    { t: 1120, x: 0.68, y: 0.32, p: 0 },
    { t: 1580, x: 0.2, y: 0.3, p: 2 },
    { t: 1780, x: 0.8, y: 0.28, p: 1 },
    { t: 2100, x: 0.5, y: 0.24, p: 0 }
  ];

  const timers = schedule.map((s) =>
    window.setTimeout(() => spawnRocket(s.x, s.y, s.p), s.t)
  );

  // Subtle pastel heart-confetti shower near peak
  timers.push(
    window.setTimeout(() => {
      launchPastelConfetti({
        originX: 0.5,
        originY: 0.32,
        count: 64,
        spread: 1.5,
        heartsRatio: 0.38,
        starsRatio: 0.34,
        power: 1.05
      });
    }, 1150)
  );

  const startedAt = performance.now();
  let rafId = 0;

  const frame = (now) => {
    const elapsed = now - startedAt;
    ctx.clearRect(0, 0, w, h);

    // Update & draw rising rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 10) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.vy += r.gravity;
      r.age += 1;

      // Rocket streak
      ctx.save();
      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        const ratio = t / r.trail.length;
        ctx.globalAlpha = ratio * 0.85;
        ctx.fillStyle = r.palette[0];
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.4 + ratio * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (r.y <= r.targetY || r.vy >= -0.8) {
        explode(r.x, r.y, r.palette, Math.abs(r.x - w * 0.5) < w * 0.14);
        rockets.splice(i, 1);
      }
    }

    // Update & draw sparks
    ctx.save();
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.px = s.x;
      s.py = s.y;
      s.vx *= s.drag;
      s.vy = s.vy * s.drag + s.gravity;
      s.x += s.vx;
      s.y += s.vy;
      s.alpha -= s.decay;

      // Tiny secondary crackle pop near end of life
      if (!s.crackled && s.alpha < 0.36 && Math.random() < 0.025) {
        s.crackled = true;
        sparks.push({
          x: s.x,
          y: s.y,
          px: s.x,
          py: s.y,
          vx: (Math.random() - 0.5) * 2.1,
          vy: (Math.random() - 0.5) * 2.1,
          color: '#FFF9E5',
          size: 1.5,
          alpha: 0.9,
          decay: 0.045,
          gravity: 0.04,
          drag: 0.95,
          twinkle: true,
          crackled: true
        });
      }

      if (s.alpha <= 0.02) {
        sparks.splice(i, 1);
        continue;
      }

      const flicker = s.twinkle ? 0.55 + Math.random() * 0.45 : 1;
      ctx.globalAlpha = Math.max(0, s.alpha * flicker);

      // Luminous tail line
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size * 0.85;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(s.px, s.py);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();

      // Spark head glow
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    if (elapsed < durationMs || rockets.length > 0 || sparks.length > 0) {
      rafId = window.requestAnimationFrame(frame);
    } else {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      canvas.remove();
      if (onDone) onDone();
    }
  };

  rafId = window.requestAnimationFrame(frame);

  return () => {
    timers.forEach((id) => window.clearTimeout(id));
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    canvas.remove();
  };
}
