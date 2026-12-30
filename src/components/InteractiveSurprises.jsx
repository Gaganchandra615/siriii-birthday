import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PastelHeart, SparkleIcon, FloralDivider } from './DecorativeAccents';
import { launchFloatingHearts, launchPastelConfetti } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

const COMPLIMENTS = [
  "You're a genuinely special person! 💗",
  'Keep that beautiful smile always! ✨',
  'Never stop being yourself! 🫶',
  'You deserve all the happiness! 💙',
  'Stay the same lovely person always! 🌸'
];

const LOVE_NOTES = [
  'Sending the warmest birthday hug your way! 🫶',
  'You make ordinary days feel brighter! 💙',
  'So lucky to have you as a friend! 💗',
  'Wishing you endless laughter today! ✨'
];

const TEDDY_NOTES = [
  'Hiii Siriii! Have the happiest birthday! 💙',
  'Sending you a big cozy bear hug! 🥹',
  'Keep smiling that lovely smile! 💗'
];

const GARDEN_FLOWERS = [
  { id: 'blue', label: 'Baby Blue Hydrangea', color: '#9EC4E5', center: '#F6E6B8', x: 14, stemH: 52, type: 'hydrangea' },
  { id: 'pink', label: 'Blush Peony', color: '#F2B8C6', center: '#F5E1A8', x: 32, stemH: 64, type: 'peony' },
  { id: 'cream', label: 'Cream Cosmos', color: '#FFF6E8', center: '#E7C87D', x: 50, stemH: 56, type: 'daisy' },
  { id: 'lavender', label: 'Soft Lavender', color: '#C6B5E3', center: '#EAE0F7', x: 68, stemH: 60, type: 'lavender' },
  { id: 'rose', label: 'Dusty Rosebud', color: '#E8A5B8', center: '#FADDE5', x: 86, stemH: 48, type: 'peony' }
];

// Minimal delicate butterfly SVG
function Butterfly({ color = '#9EC4E5', size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <motion.g
        animate={{ scaleX: [1, 0.45, 1] }}
        transition={{ repeat: Infinity, duration: 0.48, ease: 'easeInOut' }}
        style={{ transformOrigin: '14px 12px' }}
      >
        <path d="M13 12C9 4 2 4 3 10C3.5 13 8 14 13 13Z" fill={color} fillOpacity="0.9" />
        <path d="M13 13C8 14 5 18 8 20C10.5 21.5 12.5 18 13 14Z" fill={color} fillOpacity="0.72" />
        <path d="M15 12C19 4 26 4 25 10C24.5 13 20 14 15 13Z" fill={color} fillOpacity="0.9" />
        <path d="M15 13C20 14 23 18 20 20C17.5 21.5 15.5 18 15 14Z" fill={color} fillOpacity="0.72" />
      </motion.g>
      <rect x="13.4" y="8" width="1.2" height="9" rx="0.6" fill="#6F655E" />
    </svg>
  );
}

// Handcrafted pastel SVG bloom
function FlowerHead({ color, center, type, bloomed }) {
  if (type === 'lavender') {
    return (
      <g>
        {[-18, -12, -6, 0, 6].map((dy, i) => (
          <React.Fragment key={i}>
            <ellipse
              cx={i % 2 === 0 ? -4 : 4}
              cy={dy}
              rx={bloomed ? 4.5 : 2.6}
              ry={bloomed ? 3.2 : 2.0}
              fill={color}
              opacity={0.92}
            />
            <ellipse
              cx={i % 2 === 0 ? 3.5 : -3.5}
              cy={dy - 2}
              rx={bloomed ? 3.8 : 2.2}
              ry={bloomed ? 2.8 : 1.7}
              fill={center}
              opacity={0.95}
            />
          </React.Fragment>
        ))}
      </g>
    );
  }

  if (type === 'hydrangea') {
    const offsets = [
      [0, -8], [-8, -2], [8, -2], [-5, 6], [5, 6], [0, 0]
    ];
    return (
      <g>
        {offsets.map(([ox, oy], i) => (
          <circle
            key={i}
            cx={ox}
            cy={oy}
            r={bloomed ? 6.8 : 4.2}
            fill={i % 2 === 0 ? color : '#BBD8F2'}
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="0.9"
          />
        ))}
        <circle cx="0" cy="0" r={bloomed ? 2.6 : 1.8} fill={center} />
      </g>
    );
  }

  const petalCount = type === 'daisy' ? 8 : 6;
  return (
    <g>
      {Array.from({ length: petalCount }).map((_, idx) => {
        const angle = (idx * 360) / petalCount;
        return (
          <ellipse
            key={idx}
            cx="0"
            cy={bloomed ? -10 : -5.5}
            rx={type === 'daisy' ? 4.6 : 6.8}
            ry={type === 'daisy' ? 8.2 : 7.5}
            fill={color}
            stroke={type === 'daisy' ? 'rgba(216,204,190,0.65)' : 'rgba(255,255,255,0.55)'}
            strokeWidth="0.9"
            transform={`rotate(${angle})`}
          />
        );
      })}
      <circle cx="0" cy="0" r={bloomed ? 5.2 : 3.2} fill={center} />
    </g>
  );
}

export default function InteractiveSurprises({ teddyWelcomeImg, teddyHappyImg }) {
  // Teddy interaction state
  const [teddyClicks, setTeddyClicks] = useState(0);
  const [teddyBurstKey, setTeddyBurstKey] = useState(0);

  // Send Some Love state
  const [loveCount, setLoveCount] = useState(0);
  const [loveKey, setLoveKey] = useState(0);

  // Flower garden state
  const [bloomedIds, setBloomedIds] = useState([]);
  const [butterflies, setButterflies] = useState([]);

  // Random compliments state
  const [complimentIdx, setComplimentIdx] = useState(-1);

  const handleTeddyClick = (e) => {
    setTeddyClicks((c) => c + 1);
    setTeddyBurstKey((k) => k + 1);
    soundEngine.playCutePop();

    const rect = e.currentTarget.getBoundingClientRect();
    launchFloatingHearts({
      originX: (rect.left + rect.width / 2) / window.innerWidth,
      originY: (rect.top + rect.height / 2) / window.innerHeight,
      count: 10
    });
  };

  const handleSendLove = (e) => {
    setLoveCount((c) => c + 1);
    setLoveKey((k) => k + 1);
    soundEngine.playSparkleChime();

    const rect = e.currentTarget.getBoundingClientRect();
    launchFloatingHearts({
      originX: (rect.left + rect.width / 2) / window.innerWidth,
      originY: (rect.top + rect.height / 2) / window.innerHeight,
      count: 24
    });
  };

  const handleFlowerClick = (flower) => {
    soundEngine.playCutePop();
    setBloomedIds((prev) => (prev.includes(flower.id) ? prev : [...prev, flower.id]));

    const newButterfly = {
      id: Date.now() + Math.random(),
      startX: flower.x,
      color: flower.id === 'cream' ? '#9EC4E5' : flower.id === 'pink' ? '#C6B5E3' : '#F2B8C6'
    };
    setButterflies((prev) => [...prev.slice(-4), newButterfly]);
  };

  const handleBloomAll = () => {
    soundEngine.playSparkleChime();
    setBloomedIds(GARDEN_FLOWERS.map((f) => f.id));
    launchPastelConfetti({ originX: 0.5, originY: 0.65, count: 28, heartsRatio: 0.45, starsRatio: 0.3 });
    setButterflies([
      { id: Date.now() + 1, startX: 22, color: '#9EC4E5' },
      { id: Date.now() + 2, startX: 52, color: '#F2B8C6' },
      { id: Date.now() + 3, startX: 78, color: '#C6B5E3' }
    ]);
  };

  const handleNextCompliment = () => {
    soundEngine.playCutePop();
    setComplimentIdx((prev) => (prev + 1) % COMPLIMENTS.length);
  };

  return (
    <section className="celebration-section">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: 'clamp(30px, 5vw, 46px)' }}
      >
        <p className="eyebrow-tag" style={{ marginBottom: '14px' }}>
          Playful Moments
        </p>
        <h2
          className="display-title"
          style={{
            fontSize: 'clamp(1.9rem, 6vw, 2.75rem)',
            marginBottom: '12px'
          }}
        >
          A Little More Happiness For You 💗
        </h2>
        <FloralDivider />
      </motion.div>

      {/* 2x2 Editorial Scrapbook Bento Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: 'clamp(18px, 3vw, 26px)'
        }}
      >
        {/* 1. Interactive Teddy */}
        <motion.div
          className="stationery-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{
            padding: '28px 22px 26px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'visible',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span
            className="washi-tape washi-blue"
            style={{ top: '-10px', left: '24px', transform: 'rotate(-5deg)', width: '68px' }}
          />
          <div>
            <h3 className="display-title" style={{ fontSize: '1.52rem', marginBottom: '4px' }}>
              Say Hi to Teddy
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Tap teddy for a wave &amp; happy jump
            </p>
          </div>

          <button
            type="button"
            onClick={handleTeddyClick}
            aria-label="Interact with cute teddy bear"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '10px',
              margin: '10px 0 4px',
              position: 'relative',
              WebkitTapHighlightColor: 'transparent',
              height: '164px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <motion.img
              key={teddyBurstKey}
              src={teddyBurstKey % 2 === 1 ? teddyHappyImg : teddyWelcomeImg}
              alt="Interactive waving teddy bear"
              className="watercolor-asset"
              initial={{ scale: 0.96, y: 0 }}
              animate={
                teddyBurstKey > 0
                  ? {
                      y: [0, -24, 0, -12, 0],
                      rotate: [0, -8, 8, -4, 0],
                      scale: [1, 1.07, 1]
                    }
                  : { y: 0 }
              }
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.72, ease: 'easeOut' }}
              style={{ maxHeight: '150px', width: 'auto', objectFit: 'contain' }}
            />

            {/* Small floating hearts popping around teddy */}
            <AnimatePresence>
              {teddyBurstKey > 0 && (
                <React.Fragment key={`hearts-${teddyBurstKey}`}>
                  {[
                    { x: -56, y: -38, c: '#F2B8C6', d: 0 },
                    { x: 54, y: -44, c: '#9EC4E5', d: 0.06 },
                    { x: -24, y: -62, c: '#D5C6E9', d: 0.12 },
                    { x: 30, y: -58, c: '#F2B8C6', d: 0.16 }
                  ].map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                      animate={{ opacity: [0, 1, 0], x: h.x, y: h.y, scale: [0.5, 1.15, 0.8] }}
                      transition={{ duration: 0.85, delay: h.d, ease: 'easeOut' }}
                      style={{ position: 'absolute', pointerEvents: 'none' }}
                    >
                      <PastelHeart size={16} color={h.c} />
                    </motion.span>
                  ))}
                </React.Fragment>
              )}
            </AnimatePresence>
          </button>

          <div style={{ minHeight: '28px' }}>
            <AnimatePresence mode="wait">
              <motion.p
                key={teddyClicks}
                className="handwritten"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{ fontSize: '1.26rem', color: 'var(--blue-ink)' }}
              >
                {teddyClicks === 0
                  ? 'Psst... tap me! 🐾'
                  : TEDDY_NOTES[(teddyClicks - 1) % TEDDY_NOTES.length]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* 2. Send Some Love */}
        <motion.div
          className="stationery-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          style={{
            padding: '28px 22px 26px',
            textAlign: 'center',
            position: 'relative',
            background: 'linear-gradient(180deg, #fffcfd 0%, #fdf4f6 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span
            className="washi-tape washi-pink"
            style={{ top: '-10px', right: '24px', transform: 'rotate(5deg)', width: '68px' }}
          />
          <div>
            <h3 className="display-title" style={{ fontSize: '1.52rem', marginBottom: '4px' }}>
              A Little Jar of Love
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Tap whenever you need extra warmth
            </p>
          </div>

          <div
            style={{
              height: '124px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              width: '100%'
            }}
          >
            <motion.div
              key={loveKey}
              animate={loveKey > 0 ? { scale: [1, 1.24, 0.96, 1.06, 1] } : { scale: [1, 1.05, 1] }}
              transition={
                loveKey > 0
                  ? { duration: 0.55, ease: 'easeOut' }
                  : { repeat: Infinity, duration: 2.8, ease: 'easeInOut' }
              }
              style={{
                width: '82px',
                height: '82px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #fde8ee 0%, #e8f1fb 100%)',
                border: '1px solid rgba(238, 183, 199, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 24px -10px rgba(212, 135, 162, 0.35)'
              }}
            >
              <PastelHeart size={40} color="#EC9FB6" />
            </motion.div>
            {loveCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '24%',
                  background: '#fffdfa',
                  border: '1px solid rgba(238, 183, 199, 0.65)',
                  borderRadius: '999px',
                  padding: '2px 10px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: 'var(--pink-deep)',
                  boxShadow: 'var(--shadow-soft)'
                }}
              >
                +{loveCount} {loveCount === 1 ? 'hug' : 'hugs'}
              </span>
            )}
          </div>

          <div>
            <button type="button" className="btn-primary-pastel" onClick={handleSendLove}>
              Send Some Love 💗
            </button>
            <div style={{ minHeight: '32px', marginTop: '12px' }}>
              <AnimatePresence mode="wait">
                {loveCount > 0 && (
                  <motion.p
                    key={loveCount}
                    className="handwritten"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ fontSize: '1.28rem', color: 'var(--pink-deep)' }}
                  >
                    {LOVE_NOTES[(loveCount - 1) % LOVE_NOTES.length]}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* 3. Pastel Flower Garden */}
        <motion.div
          className="stationery-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          style={{
            padding: '28px 20px 26px',
            textAlign: 'center',
            position: 'relative',
            background: 'linear-gradient(180deg, #fffefb 0%, #f5f9f6 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span
            className="washi-tape washi-lavender"
            style={{ top: '-10px', left: '50%', transform: 'translateX(-50%) rotate(2deg)', width: '74px' }}
          />
          <div>
            <h3 className="display-title" style={{ fontSize: '1.52rem', marginBottom: '4px' }}>
              Little Pastel Garden
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Tap each flower to watch it bloom
            </p>
          </div>

          {/* Interactive Garden Stage */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '154px',
              margin: '8px 0 6px',
              borderRadius: '18px',
              background:
                'linear-gradient(180deg, rgba(234,243,251,0.45) 0%, rgba(255,253,248,0.4) 72%, rgba(226,238,224,0.65) 100%)',
              border: '1px solid rgba(196, 212, 194, 0.45)',
              overflow: 'hidden'
            }}
          >
            {/* Floating butterflies released when flowers bloom */}
            <AnimatePresence>
              {butterflies.map((b) => (
                <motion.div
                  key={b.id}
                  initial={{ left: `${b.startX}%`, bottom: '68px', opacity: 0, scale: 0.6 }}
                  animate={{
                    left: `${Math.min(88, Math.max(8, b.startX + (Math.random() > 0.5 ? 14 : -14)))}%`,
                    bottom: '132px',
                    opacity: [0, 1, 1, 0],
                    scale: [0.6, 1, 0.9]
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2.6, ease: 'easeOut' }}
                  style={{ position: 'absolute', pointerEvents: 'none', zIndex: 4 }}
                >
                  <Butterfly color={b.color} size={22} />
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Flowers */}
            <svg
              viewBox="0 0 320 150"
              style={{ width: '100%', height: '100%', display: 'block' }}
              role="group"
              aria-label="Interactive pastel flower garden"
            >
              {/* Soft grassy hill base */}
              <path
                d="M0 132 Q80 116 160 128 T320 124 L320 150 L0 150 Z"
                fill="rgba(167, 194, 169, 0.42)"
              />
              {GARDEN_FLOWERS.map((f) => {
                const cx = (f.x / 100) * 320;
                const baseY = 136;
                const topY = baseY - f.stemH - (bloomedIds.includes(f.id) ? 14 : 0);
                const isBloomed = bloomedIds.includes(f.id);

                return (
                  <g
                    key={f.id}
                    onClick={() => handleFlowerClick(f)}
                    style={{ cursor: 'pointer' }}
                    role="button"
                    aria-label={`Bloom ${f.label}`}
                  >
                    {/* Stem */}
                    <motion.path
                      animate={{
                        d: `M ${cx} ${baseY} Q ${cx + (isBloomed ? 4 : -2)} ${
                          (baseY + topY) / 2
                        } ${cx} ${topY}`
                      }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      stroke="#8DA592"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Small sage leaves */}
                    <ellipse
                      cx={cx - 8}
                      cy={baseY - 22}
                      rx="7"
                      ry="3.6"
                      fill="#9AB49F"
                      transform={`rotate(-28 ${cx - 8} ${baseY - 22})`}
                    />
                    <ellipse
                      cx={cx + 8}
                      cy={baseY - 16}
                      rx="6.5"
                      ry="3.2"
                      fill="#A9C1AD"
                      transform={`rotate(24 ${cx + 8} ${baseY - 16})`}
                    />
                    {/* Flower head */}
                    <motion.g
                      animate={{
                        x: cx,
                        y: topY,
                        scale: isBloomed ? 1.18 : 0.72,
                        rotate: isBloomed ? [0, -5, 4, 0] : 0
                      }}
                      transition={{
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      whileHover={{ scale: isBloomed ? 1.24 : 0.85 }}
                    >
                      <FlowerHead
                        color={f.color}
                        center={f.center}
                        type={f.type}
                        bloomed={isBloomed}
                      />
                    </motion.g>
                    {/* Subtle hit zone so phones tap effortlessly */}
                    <rect
                      x={cx - 26}
                      y={topY - 26}
                      width="52"
                      height={baseY - topY + 34}
                      fill="transparent"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span className="handwritten" style={{ fontSize: '1.22rem', color: 'var(--sage)' }}>
              {bloomedIds.length === GARDEN_FLOWERS.length
                ? 'Every flower bloomed for you! 🌸'
                : `${bloomedIds.length} of ${GARDEN_FLOWERS.length} in bloom`}
            </span>
            {bloomedIds.length < GARDEN_FLOWERS.length && (
              <button
                type="button"
                className="btn-soft-paper"
                onClick={handleBloomAll}
                style={{ padding: '6px 14px', fontSize: '0.8rem' }}
              >
                Bloom all
              </button>
            )}
          </div>
        </motion.div>

        {/* 4. Random Compliments */}
        <motion.div
          className="stationery-card"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          style={{
            padding: '28px 22px 26px',
            textAlign: 'center',
            position: 'relative',
            background: 'linear-gradient(180deg, #fffefb 0%, #f7f3fb 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span
            className="washi-tape washi-blue"
            style={{ top: '-10px', right: '28px', transform: 'rotate(-4deg)', width: '68px' }}
          />
          <div>
            <h3 className="display-title" style={{ fontSize: '1.52rem', marginBottom: '4px' }}>
              Little Note Cards
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              A gentle reminder made just for you
            </p>
          </div>

          {/* Stacked stationery reveal card */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '280px',
              minHeight: '116px',
              margin: '14px auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {/* Background tilted card */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '4px 6px',
                borderRadius: '16px',
                background: '#f5eef9',
                border: '1px solid rgba(198, 181, 227, 0.45)',
                transform: 'rotate(-2.5deg)'
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={complimentIdx}
                initial={{ opacity: 0, y: 14, rotate: 2, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, rotate: 0.6, scale: 1 }}
                exit={{ opacity: 0, y: -12, rotate: -2, scale: 0.95 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: '100%',
                  minHeight: '108px',
                  padding: '20px 18px',
                  borderRadius: '16px',
                  background: '#fffdfa',
                  border: '1px solid rgba(213, 184, 134, 0.48)',
                  boxShadow: '0 10px 22px -12px rgba(74, 62, 54, 0.16)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <SparkleIcon size={13} color="#D5B886" />
                <p
                  className="handwritten"
                  style={{
                    fontSize: complimentIdx === -1 ? '1.3rem' : '1.46rem',
                    lineHeight: 1.32,
                    color: complimentIdx === -1 ? 'var(--ink-muted)' : 'var(--blue-ink)'
                  }}
                >
                  {complimentIdx === -1
                    ? 'Tap below to reveal a little note...'
                    : COMPLIMENTS[complimentIdx]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <button type="button" className="btn-primary-pastel" onClick={handleNextCompliment}>
            One More Surprise? 🥹
          </button>
        </motion.div>
      </div>
    </section>
  );
}
