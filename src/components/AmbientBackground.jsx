import React from 'react';
import { motion } from 'framer-motion';
import { SparkleIcon, PastelHeart } from './DecorativeAccents';

// Delicate, dreamy, non-distracting Pinterest-style animated pastel background
const PETALS = [
  { left: '6%', size: 11, color: '#f4c7d3', delay: 0, dur: 21, drift: 26, rotate: 160 },
  { left: '17%', size: 9, color: '#c2ddf2', delay: 4.2, dur: 25, drift: -22, rotate: -140 },
  { left: '29%', size: 10, color: '#dfd3ef', delay: 8.5, dur: 23, drift: 30, rotate: 180 },
  { left: '43%', size: 8, color: '#f7d6df', delay: 2.1, dur: 27, drift: -18, rotate: 120 },
  { left: '56%', size: 11, color: '#cae2f6', delay: 6.4, dur: 22, drift: 24, rotate: -165 },
  { left: '69%', size: 9, color: '#f3c6d4', delay: 11, dur: 24, drift: -28, rotate: 150 },
  { left: '81%', size: 10, color: '#e2d7f2', delay: 3.3, dur: 26, drift: 20, rotate: -130 },
  { left: '92%', size: 9, color: '#c5e0f4', delay: 9.2, dur: 20, drift: -24, rotate: 170 }
];

const STARS = [
  { top: '9%', left: '8%', size: 13, color: '#D5B886', delay: 0 },
  { top: '16%', right: '11%', size: 11, color: '#9EC4E5', delay: 1.1 },
  { top: '34%', left: '4%', size: 10, color: '#EEB7C7', delay: 2.3 },
  { top: '42%', right: '5%', size: 14, color: '#D5B886', delay: 0.7 },
  { top: '58%', left: '7%', size: 12, color: '#C6B5E3', delay: 1.8 },
  { top: '67%', right: '8%', size: 11, color: '#9EC4E5', delay: 2.9 },
  { top: '82%', left: '10%', size: 13, color: '#EEB7C7', delay: 0.4 },
  { top: '88%', right: '12%', size: 12, color: '#D5B886', delay: 1.5 }
];

const HEARTS = [
  { left: '12%', size: 12, color: '#f2b8c6', delay: 0, dur: 19 },
  { left: '36%', size: 10, color: '#a8cbe8', delay: 6, dur: 22 },
  { left: '64%', size: 11, color: '#d5c6e9', delay: 12, dur: 20 },
  { left: '86%', size: 12, color: '#f2b8c6', delay: 3.5, dur: 24 }
];

export default function AmbientBackground() {
  return (
    <div
      className="ambient-layer"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0
      }}
    >
      {/* Slowly breathing watercolor light orbs */}
      <motion.div
        className="ambient-orb ambient-orb-blue"
        animate={{
          x: [0, 38, -16, 0],
          y: [0, 26, -12, 0],
          scale: [1, 1.08, 0.96, 1]
        }}
        transition={{ repeat: Infinity, duration: 24, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-orb ambient-orb-pink"
        animate={{
          x: [0, -34, 22, 0],
          y: [0, 30, -18, 0],
          scale: [1, 0.94, 1.09, 1]
        }}
        transition={{ repeat: Infinity, duration: 28, ease: 'easeInOut' }}
      />
      <motion.div
        className="ambient-orb ambient-orb-lavender"
        animate={{
          x: [0, 24, -28, 0],
          y: [0, -24, 18, 0],
          scale: [1, 1.06, 0.95, 1]
        }}
        transition={{ repeat: Infinity, duration: 26, ease: 'easeInOut' }}
      />

      {/* Delicate floating pastel flower petals */}
      {PETALS.map((p, idx) => (
        <motion.div
          key={`petal-${idx}`}
          className="ambient-particle"
          initial={{ y: '-8vh', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '110vh',
            x: [0, p.drift, -p.drift * 0.6, p.drift * 0.4, 0],
            opacity: [0, 0.52, 0.48, 0.36, 0],
            rotate: [0, p.rotate * 0.45, p.rotate * 0.85, p.rotate]
          }}
          transition={{
            repeat: Infinity,
            duration: p.dur,
            delay: p.delay,
            ease: 'linear'
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: p.left
          }}
        >
          <svg width={p.size} height={p.size * 1.35} viewBox="0 0 12 16" fill="none">
            <path
              d="M6 1C9.5 4.2 11 8.5 6 15C1 8.5 2.5 4.2 6 1Z"
              fill={p.color}
              fillOpacity="0.82"
            />
          </svg>
        </motion.div>
      ))}

      {/* Subtle twinkling foil sparkles */}
      {STARS.map((s, idx) => (
        <motion.div
          key={`star-${idx}`}
          className="ambient-particle"
          animate={{
            opacity: [0.18, 0.72, 0.22],
            scale: [0.8, 1.18, 0.85],
            rotate: [0, 12, 0]
          }}
          transition={{
            repeat: Infinity,
            duration: 3.8 + (idx % 3) * 0.9,
            delay: s.delay,
            ease: 'easeInOut'
          }}
          style={{
            position: 'absolute',
            top: s.top,
            left: s.left,
            right: s.right
          }}
        >
          <SparkleIcon size={s.size} color={s.color} />
        </motion.div>
      ))}

      {/* Very soft upward-drifting tiny pastel hearts */}
      {HEARTS.map((h, idx) => (
        <motion.div
          key={`heart-${idx}`}
          className="ambient-particle"
          initial={{ y: '108vh', opacity: 0, x: 0 }}
          animate={{
            y: '-10vh',
            x: [0, 18, -14, 8],
            opacity: [0, 0.42, 0.38, 0],
            scale: [0.8, 1.05, 0.9]
          }}
          transition={{
            repeat: Infinity,
            duration: h.dur,
            delay: h.delay,
            ease: 'linear'
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: h.left
          }}
        >
          <PastelHeart size={h.size} color={h.color} />
        </motion.div>
      ))}
    </div>
  );
}
