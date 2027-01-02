import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloralDivider, RibbonBow, SparkleIcon, PastelHeart } from './DecorativeAccents';
import { launchPastelConfetti, launchFloatingHearts } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

// Exact target: 5th January 2027, 00:00:00 IST
const TARGET_TIME = new Date('2027-01-05T00:00:00+05:30').getTime();

function getTimeLeft() {
  const diff = TARGET_TIME - Date.now();
  if (diff <= 0) {
    return { isBirthday: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    isBirthday: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

const UNITS = [
  { key: 'days', label: 'Days', accent: '#9EC4E5', tint: 'rgba(234, 243, 251, 0.72)' },
  { key: 'hours', label: 'Hours', accent: '#F2B8C6', tint: 'rgba(253, 242, 245, 0.8)' },
  { key: 'minutes', label: 'Minutes', accent: '#C6B5E3', tint: 'rgba(244, 240, 250, 0.78)' },
  { key: 'seconds', label: 'Seconds', accent: '#D5B886', tint: 'rgba(255, 248, 236, 0.85)' }
];

export default function BirthdayCountdown() {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCelebrate = () => {
    soundEngine.playSparkleChime();
    launchPastelConfetti({ originX: 0.5, originY: 0.45, count: 64, spread: 1.4, power: 1.05 });
    launchFloatingHearts({ originX: 0.5, originY: 0.5, count: 16 });
  };

  return (
    <section
      className="celebration-section"
      style={{ paddingTop: 'clamp(16px, 3vw, 28px)', paddingBottom: 'clamp(36px, 5vw, 60px)' }}
    >
      <motion.div
        className="stationery-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        style={{
          maxWidth: '720px',
          margin: '0 auto',
          padding: 'clamp(34px, 5vw, 48px) clamp(18px, 4vw, 42px)',
          textAlign: 'center',
          position: 'relative',
          background: 'linear-gradient(180deg, #fffefb 0%, #f8f5fc 52%, #f4f8fc 100%)'
        }}
      >
        <span
          className="washi-tape washi-lavender"
          style={{ top: '-11px', left: '28px', transform: 'rotate(-5deg)', width: '74px' }}
        />
        <span
          className="washi-tape washi-blue"
          style={{ top: '-11px', right: '28px', transform: 'rotate(4deg)', width: '72px' }}
        />

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
          <RibbonBow width={40} color="#C6B5E3" />
        </div>

        <p className="eyebrow-tag" style={{ marginBottom: '14px' }}>
          Save The Date
        </p>

        <h2
          className="display-title"
          style={{
            fontSize: 'clamp(1.75rem, 5.5vw, 2.5rem)',
            marginBottom: '6px'
          }}
        >
          {timeLeft.isBirthday ? "It's Your Special Day Today! 🎉💙" : 'Counting Down To Your Day ✨'}
        </h2>

        <p
          className="handwritten"
          style={{
            fontSize: 'clamp(1.36rem, 3.8vw, 1.62rem)',
            color: 'var(--blue-ink)',
            marginBottom: '14px'
          }}
        >
          5th January 2027
        </p>

        <FloralDivider />

        {!timeLeft.isBirthday ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 'clamp(8px, 2.5vw, 18px)',
              marginTop: '26px',
              marginBottom: '18px'
            }}
          >
            {UNITS.map((unit) => {
              const value = String(timeLeft[unit.key]).padStart(2, '0');
              return (
                <div
                  key={unit.key}
                  style={{
                    position: 'relative',
                    background: `linear-gradient(180deg, #fffdfa 0%, ${unit.tint} 100%)`,
                    border: '1px solid rgba(208, 195, 183, 0.58)',
                    borderTop: `3.5px solid ${unit.accent}`,
                    borderRadius: '18px',
                    padding: 'clamp(14px, 3vw, 22px) clamp(6px, 2vw, 12px) clamp(12px, 2.5vw, 18px)',
                    boxShadow: '0 10px 22px -14px rgba(74, 62, 54, 0.18)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <div
                    style={{
                      height: 'clamp(2.2rem, 6.2vw, 3.1rem)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden'
                    }}
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={value}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="display-title"
                        style={{
                          fontSize: 'clamp(1.9rem, 5.8vw, 2.85rem)',
                          fontVariantNumeric: 'tabular-nums',
                          color: 'var(--ink)',
                          lineHeight: 1
                        }}
                      >
                        {value}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span
                    style={{
                      fontSize: 'clamp(0.64rem, 2vw, 0.76rem)',
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--ink-muted)'
                    }}
                  >
                    {unit.label}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ marginTop: '24px', marginBottom: '12px' }}>
            <button type="button" className="btn-primary-pastel" onClick={handleCelebrate}>
              Celebrate With Confetti ✨
            </button>
          </div>
        )}

        <p
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.86rem',
            color: 'var(--ink-soft)',
            marginTop: '6px'
          }}
        >
          <SparkleIcon size={12} color="#D5B886" />
          <span>
            {timeLeft.isBirthday
              ? 'Happy Birthday, Siriii! Wishing you the brightest year ahead.'
              : 'Every little second brings us closer to your favorite day'}
          </span>
          <PastelHeart size={12} color="#EEB7C7" />
        </p>
      </motion.div>
    </section>
  );
}
