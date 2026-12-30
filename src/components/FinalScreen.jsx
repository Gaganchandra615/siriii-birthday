import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { FloralDivider, SparkleIcon, PastelHeart } from './DecorativeAccents';
import { launchPastelConfetti, launchFloatingHearts } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

export default function FinalScreen({
  teddyHeartImg,
  bouquetImg,
  balloonsImg,
  onReplay
}) {
  const handleFinalCelebration = () => {
    soundEngine.playSparkleChime();
    launchPastelConfetti({ originX: 0.5, originY: 0.5, count: 80, spread: 1.45, power: 1.1 });
    setTimeout(() => launchFloatingHearts({ originX: 0.5, originY: 0.56, count: 20 }), 220);
  };

  return (
    <section
      className="celebration-section"
      style={{
        paddingBottom: 'clamp(64px, 10vw, 108px)'
      }}
    >
      <motion.div
        className="stationery-card"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          padding: 'clamp(42px, 7vw, 66px) clamp(24px, 5vw, 52px) clamp(38px, 6vw, 52px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          background:
            'linear-gradient(180deg, #fffefb 0%, #fdf6f8 52%, #f4f1fa 100%)'
        }}
      >
        {/* Subtle floating balloons on left side */}
        <motion.img
          src={balloonsImg}
          alt=""
          aria-hidden="true"
          className="watercolor-asset float-sway"
          style={{
            position: 'absolute',
            top: '18px',
            left: 'clamp(-24px, -1vw, 14px)',
            width: 'clamp(92px, 16vw, 150px)',
            opacity: 0.72,
            transform: 'scaleX(-1)'
          }}
        />

        {/* Subtle decorative stars */}
        <SparkleIcon
          size={16}
          color="#D5B886"
          className="float-slow"
          style={{ position: 'absolute', top: '34px', right: 'clamp(22px, 7vw, 68px)', opacity: 0.7 }}
        />
        <PastelHeart
          size={14}
          color="#9EC4E5"
          className="float-sway"
          style={{ position: 'absolute', top: '82px', right: 'clamp(16px, 5vw, 48px)', opacity: 0.65 }}
        />
        <SparkleIcon
          size={13}
          color="#C6B5E3"
          className="float-slow"
          style={{ position: 'absolute', bottom: '92px', left: 'clamp(18px, 6vw, 56px)', opacity: 0.65 }}
        />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '580px', margin: '0 auto' }}>
          {/* Teddy holding heart */}
          <motion.img
            src={teddyHeartImg}
            alt="Cute teddy bear holding a soft pink heart"
            className="watercolor-asset"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            style={{
              width: 'clamp(150px, 36vw, 200px)',
              height: 'auto',
              margin: '0 auto 14px',
              display: 'block'
            }}
          />

          <h2
            className="display-title"
            style={{
              fontSize: 'clamp(2rem, 6.4vw, 3rem)',
              marginBottom: '16px'
            }}
          >
            Once Again, Happy Birthday{' '}
            <span style={{ color: 'var(--blue-ink)', fontStyle: 'italic' }}>Siriii! 💙</span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 3.2vw, 1.1rem)',
              lineHeight: 1.72,
              color: 'var(--ink-soft)',
              marginBottom: '10px',
              maxWidth: '460px',
              marginInline: 'auto'
            }}
          >
            Stay happy, keep smiling and never stop being the amazing person you are.
          </p>

          <p
            className="handwritten"
            style={{
              fontSize: 'clamp(1.42rem, 4.2vw, 1.72rem)',
              color: 'var(--pink-deep)',
              marginBottom: '22px'
            }}
          >
            Lots of happiness, love and beautiful memories! 🫶✨
          </p>

          <FloralDivider />

          {/* Botanical bouquet */}
          <div style={{ margin: '24px auto 22px', display: 'flex', justifyContent: 'center' }}>
            <img
              src={bouquetImg}
              alt="Watercolor pastel flowers"
              className="watercolor-asset"
              style={{ width: 'min(360px, 88%)', height: 'auto', opacity: 0.94 }}
            />
          </div>

          {/* Gentle final buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '26px'
            }}
          >
            <button type="button" className="btn-primary-pastel" onClick={handleFinalCelebration}>
              Celebrate Again ✨
            </button>
            <button type="button" className="btn-soft-paper" onClick={onReplay}>
              <RotateCcw size={14} />
              Replay Surprise
            </button>
          </div>

          {/* Signature footer */}
          <p
            style={{
              fontSize: '0.88rem',
              color: 'var(--ink-muted)',
              letterSpacing: '0.02em',
              paddingTop: '14px',
              borderTop: '1px solid rgba(213, 184, 134, 0.28)',
              display: 'inline-block'
            }}
          >
            Made with lots of care, just for you. 💗
          </p>
        </div>
      </motion.div>
    </section>
  );
}
