import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { FloralDivider, SparkleIcon } from './DecorativeAccents';
import { launchPastelConfetti, launchFloatingHearts } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

// Positioned precisely across the flat cream top oval of pastel-cake.jpg
const CANDLES = [
  { left: '35%', top: '27.5%', height: 46, color: '#9EC4E5', stripe: '#E3F0FB' },
  { left: '42.5%', top: '26%', height: 52, color: '#F2B8C6', stripe: '#FDE8EE' },
  { left: '50%', top: '25.2%', height: 58, color: '#D5C6E9', stripe: '#F2ECFA' },
  { left: '57.5%', top: '26%', height: 52, color: '#F2B8C6', stripe: '#FDE8EE' },
  { left: '65%', top: '27.5%', height: 46, color: '#9EC4E5', stripe: '#E3F0FB' }
];

export default function BirthdayCake({ cakeImg }) {
  const [lit, setLit] = useState(true);
  const [smokeKey, setSmokeKey] = useState(0);

  const handleBlowCandles = () => {
    if (!lit) return;
    setLit(false);
    setSmokeKey((k) => k + 1);
    soundEngine.playCandleBlow();

    launchPastelConfetti({
      originX: 0.5,
      originY: 0.44,
      count: 74,
      spread: 1.45,
      heartsRatio: 0.3,
      starsRatio: 0.32,
      power: 1.08
    });
    setTimeout(() => launchFloatingHearts({ originX: 0.5, originY: 0.45, count: 16 }), 260);
  };

  const handleRelight = () => {
    setLit(true);
    soundEngine.playCutePop();
  };

  return (
    <section className="celebration-section">
      <motion.div
        className="stationery-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        style={{
          padding: 'clamp(36px, 6vw, 56px) clamp(20px, 5vw, 44px)',
          textAlign: 'center',
          position: 'relative',
          maxWidth: '640px',
          margin: '0 auto',
          background: 'linear-gradient(180deg, #fffefb 0%, #f8f4fb 100%)'
        }}
      >
        <span
          className="washi-tape washi-blue"
          style={{ top: '-11px', left: '34px', transform: 'rotate(-5deg)', width: '78px' }}
        />
        <span
          className="washi-tape washi-pink"
          style={{ top: '-11px', right: '34px', transform: 'rotate(5deg)', width: '72px' }}
        />

        <p className="eyebrow-tag" style={{ marginBottom: '14px' }}>
          Close Your Eyes
        </p>

        <h2
          className="display-title"
          style={{
            fontSize: 'clamp(1.9rem, 6vw, 2.65rem)',
            marginBottom: '10px'
          }}
        >
          Make a Wish, Siriii! 🎂
        </h2>

        <p
          style={{
            fontSize: '0.95rem',
            color: 'var(--ink-soft)',
            marginBottom: '14px'
          }}
        >
          {lit
            ? 'Tap the cake to blow out the candles ✨'
            : 'Wish sent straight to the stars!'}
        </p>

        <FloralDivider />

        {/* Interactive Cake Stage */}
        <div
          role="button"
          tabIndex={0}
          aria-label={lit ? 'Click birthday cake to blow out candles' : 'Birthday cake with wishes made'}
          onClick={handleBlowCandles}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleBlowCandles();
          }}
          style={{
            position: 'relative',
            width: 'min(360px, 90vw)',
            aspectRatio: '1 / 1',
            margin: '16px auto 12px',
            cursor: lit ? 'pointer' : 'default',
            userSelect: 'none',
            WebkitTapHighlightColor: 'transparent'
          }}
        >
          {/* Soft warm ambient candlelight halo when candles are lit */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: lit ? 0.65 : 0 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'absolute',
              top: '2%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '68%',
              height: '38%',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(255, 224, 152, 0.5) 0%, rgba(255, 210, 140, 0.16) 52%, transparent 74%)',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Watercolor Vintage Lambeth Cake */}
          <img
            src={cakeImg}
            alt="Pastel pink and baby blue birthday cake"
            className="watercolor-asset"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              position: 'relative',
              zIndex: 2
            }}
          />

          {/* 5 Pastel Striped Candles planted on the flat top buttercream oval */}
          {CANDLES.map((c, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: c.left,
                top: c.top,
                transform: 'translate(-50%, -100%)',
                width: '10px',
                height: `${c.height}px`,
                zIndex: 3,
                pointerEvents: 'none'
              }}
            >
              {/* Soft base buttercream dab holding the candle */}
              <span
                style={{
                  position: 'absolute',
                  bottom: '-3px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '14px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'rgba(255, 249, 240, 0.92)'
                }}
              />

              {/* Candle body */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '3px 3px 2px 2px',
                  background: `repeating-linear-gradient(-38deg, ${c.color}, ${c.color} 5px, ${c.stripe} 5px, ${c.stripe} 10px)`,
                  boxShadow:
                    'inset -2px 0 3px rgba(80, 72, 68, 0.12), inset 2px 0 2px rgba(255,255,255,0.6), 0 3px 6px -2px rgba(74,62,54,0.2)',
                  position: 'relative'
                }}
              />

              {/* Wick */}
              <div
                style={{
                  position: 'absolute',
                  top: '-5px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '1.6px',
                  height: '6px',
                  background: '#4a3d36',
                  borderRadius: '2px'
                }}
              />

              {/* Glowing layered flame */}
              <AnimatePresence>
                {lit && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.2 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.15, y: -6 }}
                    transition={{ duration: 0.35 }}
                    style={{
                      position: 'absolute',
                      top: '-24px',
                      left: '50%',
                      width: '14px',
                      height: '22px',
                      marginLeft: '-7px'
                    }}
                  >
                    <div
                      className="candle-flame"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        left: '50%',
                        width: '14px',
                        height: '22px',
                        animationDelay: `${idx * 0.18}s`
                      }}
                    >
                      {/* Soft glow */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: '-8px',
                          borderRadius: '50%',
                          background:
                            'radial-gradient(circle, rgba(255,212,118,0.65) 0%, rgba(255,190,100,0) 72%)'
                        }}
                      />
                      {/* Outer teardrop */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: '11px',
                          height: '18px',
                          borderRadius: '50% 50% 50% 50% / 68% 68% 32% 32%',
                          background: 'linear-gradient(180deg, #ffdf8e 0%, #f8ae5e 65%, #e8894c 100%)',
                          boxShadow: '0 0 10px rgba(255, 198, 92, 0.7)'
                        }}
                      />
                      {/* Bright ivory core */}
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '2px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          width: '5px',
                          height: '9px',
                          borderRadius: '50% 50% 50% 50% / 70% 70% 30% 30%',
                          background: '#fffbe8'
                        }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Soft rising smoke wisp + sparkle particle on extinguish */}
              <AnimatePresence>
                {!lit && smokeKey > 0 && (
                  <React.Fragment key={`smoke-${smokeKey}-${idx}`}>
                    <motion.div
                      initial={{ opacity: 0, y: -6, x: -4, scale: 0.5 }}
                      animate={{
                        opacity: [0, 0.55, 0.35, 0],
                        y: -54,
                        x: idx % 2 === 0 ? 10 : -12,
                        scale: [0.5, 1.4, 2.2]
                      }}
                      transition={{ duration: 1.85, delay: idx * 0.05, ease: 'easeOut' }}
                      style={{
                        position: 'absolute',
                        top: '-10px',
                        left: '50%',
                        width: '10px',
                        height: '18px',
                        borderRadius: '50%',
                        background: 'rgba(182, 176, 174, 0.55)',
                        filter: 'blur(3.5px)'
                      }}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.4 }}
                      animate={{ opacity: [0, 1, 0], y: -38, scale: [0.4, 1.1, 0.5] }}
                      transition={{ duration: 1.1, delay: idx * 0.07 }}
                      style={{
                        position: 'absolute',
                        top: '-14px',
                        left: '50%',
                        marginLeft: '-6px'
                      }}
                    >
                      <SparkleIcon size={12} color="#D5B886" />
                    </motion.div>
                  </React.Fragment>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Action & wish reveal */}
        <div style={{ minHeight: '68px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <AnimatePresence mode="wait">
            {lit ? (
              <motion.button
                key="blow-btn"
                type="button"
                className="btn-primary-pastel"
                onClick={handleBlowCandles}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
              >
                Blow Out the Candles ✨
              </motion.button>
            ) : (
              <motion.div
                key="wished-msg"
                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <p
                  className="handwritten"
                  style={{
                    fontSize: 'clamp(1.65rem, 5vw, 2.05rem)',
                    color: 'var(--blue-ink)',
                    padding: '6px 20px',
                    borderRadius: '999px',
                    background: 'rgba(234, 243, 251, 0.78)',
                    border: '1px solid rgba(158, 196, 229, 0.52)'
                  }}
                >
                  May all your wishes come true! 💙✨
                </p>
                <button
                  type="button"
                  className="btn-soft-paper"
                  onClick={handleRelight}
                  style={{ fontSize: '0.82rem', padding: '8px 16px' }}
                >
                  <RotateCcw size={13} />
                  Light candles again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
