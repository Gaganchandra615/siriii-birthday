import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparkleIcon, RibbonBow, PastelHeart, FloralDivider } from './DecorativeAccents';
import { launchCrackersShow } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

// Exact target: 5th January 2027, 00:00:00 IST
const TARGET_TIME = new Date('2027-01-05T00:00:00+05:30').getTime();

function getTimeLeft() {
  const diff = TARGET_TIME - Date.now();
  if (diff <= 0) {
    return { isUnlocked: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    isUnlocked: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

const UNITS = [
  { key: 'days', label: 'Days', accent: '#9EC4E5', tint: 'rgba(234, 243, 251, 0.78)' },
  { key: 'hours', label: 'Hours', accent: '#F2B8C6', tint: 'rgba(253, 242, 245, 0.84)' },
  { key: 'minutes', label: 'Minutes', accent: '#C6B5E3', tint: 'rgba(244, 240, 250, 0.8)' },
  { key: 'seconds', label: 'Seconds', accent: '#D5B886', tint: 'rgba(255, 248, 236, 0.88)' }
];

export default function CountdownGate({
  teddyWelcomeImg,
  teddyHappyImg,
  bouquetImg,
  onEnter
}) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft());
  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const [launching, setLaunching] = useState(false);
  const autoFiredRef = useRef(false);

  const isUnlocked = timeLeft.isUnlocked || previewUnlocked;

  useEffect(() => {
    const id = window.setInterval(() => {
      const next = getTimeLeft();
      setTimeLeft((prev) => {
        // Auto-launch celebratory crackers right as countdown hits 00:00:00 live!
        if (!prev.isUnlocked && next.isUnlocked && !autoFiredRef.current) {
          autoFiredRef.current = true;
          launchCrackersShow({
            durationMs: 3200,
            onLaunch: () => soundEngine.playRocketWhoosh(),
            onBurst: () => soundEngine.playCrackerBurst()
          });
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleOpenWithCrackers = () => {
    if (launching) return;
    setLaunching(true);

    // Unlock audio on user gesture & start soft music + crackers SFX
    soundEngine.startMusic();
    soundEngine.playSparkleChime();

    launchCrackersShow({
      durationMs: 2800,
      onLaunch: () => soundEngine.playRocketWhoosh(),
      onBurst: () => soundEngine.playCrackerBurst()
    });

    // Smoothly transition into "Hey Siriii! 💙" right during the sparkling peak
    window.setTimeout(() => {
      onEnter();
    }, 2400);
  };

  const handlePreviewEarly = () => {
    if (launching) return;
    setPreviewUnlocked(true);
    soundEngine.playCutePop();
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, y: -18 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 18px 40px',
        position: 'relative',
        zIndex: 2
      }}
    >
      {/* Subtle twilight veil during the crackers finale so champagne/pastel fireworks pop beautifully */}
      <AnimatePresence>
        {launching && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1300,
              pointerEvents: 'none',
              background:
                'radial-gradient(circle at 50% 35%, rgba(44, 48, 74, 0.68) 0%, rgba(28, 30, 52, 0.84) 100%)',
              backdropFilter: 'blur(2px)'
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '56%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                width: '90vw'
              }}
            >
              <motion.p
                initial={{ opacity: 0, y: 16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.25, duration: 0.55 }}
                className="display-title"
                style={{
                  fontSize: 'clamp(2.1rem, 8vw, 3.8rem)',
                  color: '#fff8ec',
                  fontStyle: 'italic',
                  textShadow: '0 6px 28px rgba(246, 200, 110, 0.45)'
                }}
              >
                Happy Birthday Siriii! 💙
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.45 }}
                className="handwritten"
                style={{
                  fontSize: 'clamp(1.45rem, 4.5vw, 1.95rem)',
                  color: '#f9d8e2',
                  marginTop: '6px'
                }}
              >
                Let the surprise begin... ✨
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Countdown Stationery Card */}
      <motion.div
        className="stationery-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: '100%',
          maxWidth: '520px',
          padding: 'clamp(34px, 6vw, 48px) clamp(20px, 5vw, 38px) clamp(28px, 5vw, 38px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'visible',
          background: 'linear-gradient(180deg, #fffefb 0%, #f9f6fc 55%, #f5f9fd 100%)'
        }}
      >
        <span
          className="washi-tape washi-lavender"
          style={{ top: '-11px', left: '26px', transform: 'rotate(-6deg)', width: '76px' }}
        />
        <span
          className="washi-tape washi-blue"
          style={{ top: '-11px', right: '26px', transform: 'rotate(5deg)', width: '74px' }}
        />

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
          <RibbonBow width={42} color={isUnlocked ? '#F2B8C6' : '#C6B5E3'} />
        </div>

        <p className="eyebrow-tag" style={{ marginBottom: '14px' }}>
          {isUnlocked ? 'The Wait Is Over' : 'Save The Date'}
        </p>

        {/* Teddy illustration */}
        <div
          style={{
            height: 'clamp(124px, 28vw, 152px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 6px'
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={isUnlocked ? 'teddy-unlocked' : 'teddy-waiting'}
              src={isUnlocked ? teddyHappyImg : teddyWelcomeImg}
              alt={isUnlocked ? 'Happy teddy celebrating' : 'Cute teddy waiting patiently'}
              className="watercolor-asset"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1, y: isUnlocked ? [0, -10, 0] : [0, -4, 0] }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{
                opacity: { duration: 0.35 },
                y: { repeat: Infinity, duration: isUnlocked ? 1.4 : 3.6, ease: 'easeInOut' }
              }}
              style={{ maxHeight: '100%', maxWidth: '156px', objectFit: 'contain' }}
            />
          </AnimatePresence>
        </div>

        <h1
          className="display-title"
          style={{
            fontSize: 'clamp(1.85rem, 6.2vw, 2.65rem)',
            marginBottom: '6px'
          }}
        >
          {isUnlocked ? (
            <>
              It&apos;s Your Day,{' '}
              <span style={{ color: 'var(--blue-ink)', fontStyle: 'italic' }}>Siriii! 💙</span>
            </>
          ) : (
            <>
              Something Special For{' '}
              <span style={{ color: 'var(--blue-ink)', fontStyle: 'italic' }}>Siriii 💙</span>
            </>
          )}
        </h1>

        <p
          className="handwritten"
          style={{
            fontSize: 'clamp(1.32rem, 3.8vw, 1.56rem)',
            color: 'var(--pink-deep)',
            marginBottom: '12px'
          }}
        >
          {isUnlocked
            ? 'Your birthday surprise is finally unlocked! ✨'
            : 'Opening on 5th January 2027 ✨'}
        </p>

        <FloralDivider />

        {/* Live Countdown Tiles OR Unlocked Crackers Button */}
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.div
              key="countdown-tiles"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: 'clamp(8px, 2.2vw, 14px)',
                  marginTop: '22px',
                  marginBottom: '18px'
                }}
              >
                {UNITS.map((unit) => {
                  const value = String(timeLeft[unit.key]).padStart(2, '0');
                  return (
                    <div
                      key={unit.key}
                      style={{
                        background: `linear-gradient(180deg, #fffdfa 0%, ${unit.tint} 100%)`,
                        border: '1px solid rgba(208, 195, 183, 0.58)',
                        borderTop: `3.5px solid ${unit.accent}`,
                        borderRadius: '16px',
                        padding: 'clamp(12px, 3vw, 18px) clamp(4px, 1.5vw, 10px)',
                        boxShadow: '0 10px 22px -14px rgba(74, 62, 54, 0.16)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <div
                        style={{
                          height: 'clamp(2rem, 5.6vw, 2.65rem)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          overflow: 'hidden'
                        }}
                      >
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={value}
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -10, opacity: 0 }}
                            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                            className="display-title"
                            style={{
                              fontSize: 'clamp(1.7rem, 5.2vw, 2.45rem)',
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
                          fontSize: 'clamp(0.6rem, 1.9vw, 0.72rem)',
                          fontWeight: 500,
                          letterSpacing: '0.13em',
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

              <p
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '0.86rem',
                  color: 'var(--ink-soft)',
                  marginBottom: '12px'
                }}
              >
                <SparkleIcon size={12} color="#D5B886" />
                <span>Good things take a little waiting</span>
                <PastelHeart size={12} color="#EEB7C7" />
              </p>

              {/* Subtle testing/preview trigger so the user can test crackers before Jan 5 */}
              <div style={{ marginTop: '4px' }}>
                <button
                  type="button"
                  onClick={handlePreviewEarly}
                  className="btn-soft-paper"
                  style={{
                    fontSize: '0.78rem',
                    padding: '7px 16px',
                    opacity: 0.85
                  }}
                >
                  Sneak Peek / Test Crackers 🎆
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="unlocked-cta"
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ marginTop: '24px', marginBottom: '6px' }}
            >
              <button
                type="button"
                className="btn-primary-pastel heartbeat-btn"
                onClick={handleOpenWithCrackers}
                disabled={launching}
                style={{
                  minWidth: '238px',
                  fontSize: '1.02rem',
                  padding: '16px 32px'
                }}
              >
                {launching ? 'Bursting crackers... 🎆' : 'Open Your Surprise 🎆'}
              </button>
              {previewUnlocked && !timeLeft.isUnlocked && (
                <div style={{ marginTop: '12px' }}>
                  <button
                    type="button"
                    onClick={() => setPreviewUnlocked(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--ink-muted)',
                      fontSize: '0.78rem',
                      textDecoration: 'underline',
                      cursor: 'pointer'
                    }}
                  >
                    Back to countdown
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {bouquetImg && (
          <div style={{ marginTop: '18px', display: 'flex', justifyContent: 'center' }}>
            <img
              src={bouquetImg}
              alt=""
              aria-hidden="true"
              className="watercolor-asset"
              style={{ width: 'min(230px, 70%)', height: 'auto', opacity: 0.78 }}
            />
          </div>
        )}
      </motion.div>
    </motion.section>
  );
}
