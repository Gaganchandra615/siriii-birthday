import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SparkleIcon, FloralDivider, RibbonBow, PastelHeart } from './DecorativeAccents';
import { launchPastelConfetti } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

export default function BirthdayHero({
  balloonsImg,
  bouquetImg,
  teddyHappyImg,
  cakeImg
}) {
  const [wishMade, setWishMade] = useState(false);
  const [starBurstKey, setStarBurstKey] = useState(0);

  const handleMakeWish = () => {
    setWishMade(true);
    setStarBurstKey((k) => k + 1);
    soundEngine.playSparkleChime();
    launchPastelConfetti({
      originX: 0.5,
      originY: 0.36,
      count: 42,
      spread: 1.3,
      heartsRatio: 0.25,
      starsRatio: 0.6,
      colors: ['#D5B886', '#F4E3B8', '#9EC4E5', '#F2B8C6', '#D5C6E9'],
      power: 0.9
    });
  };

  return (
    <section
      className="celebration-section"
      style={{
        paddingTop: 'clamp(74px, 11vw, 110px)',
        paddingBottom: 'clamp(44px, 6vw, 72px)',
        position: 'relative',
        overflow: 'visible'
      }}
    >
      {/* Shooting star animation layer */}
      <AnimatePresence>
        {starBurstKey > 0 && (
          <motion.div
            key={starBurstKey}
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: 0,
              pointerEvents: 'none',
              zIndex: 850,
              overflow: 'hidden'
            }}
          >
            {[0, 1, 2].map((idx) => (
              <motion.div
                key={idx}
                initial={{
                  x: idx === 0 ? '-10vw' : idx === 1 ? '5vw' : '18vw',
                  y: idx === 0 ? '26vh' : idx === 1 ? '10vh' : '38vh',
                  opacity: 0,
                  scale: 0.7
                }}
                animate={{
                  x: idx === 0 ? '112vw' : idx === 1 ? '108vw' : '116vw',
                  y: idx === 0 ? '8vh' : idx === 1 ? '32vh' : '16vh',
                  opacity: [0, 1, 1, 0],
                  scale: [0.7, 1.15, 0.95]
                }}
                transition={{
                  duration: 1.35 + idx * 0.22,
                  delay: idx * 0.16,
                  ease: [0.2, 0.85, 0.35, 1]
                }}
                style={{
                  position: 'absolute',
                  display: 'flex',
                  alignItems: 'center',
                  transform: idx === 1 ? 'rotate(12deg)' : 'rotate(-10deg)'
                }}
              >
                <div
                  style={{
                    width: idx === 0 ? '140px' : '96px',
                    height: '2.5px',
                    borderRadius: '999px',
                    background:
                      'linear-gradient(90deg, rgba(213,184,134,0) 0%, rgba(158,196,229,0.55) 55%, rgba(255,244,214,0.95) 100%)',
                    boxShadow: '0 0 12px rgba(213,184,134,0.55)'
                  }}
                />
                <SparkleIcon size={idx === 0 ? 22 : 16} color="#E6C98F" style={{ marginLeft: '-8px' }} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main editorial invitation card */}
      <motion.div
        className="stationery-card"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          padding: 'clamp(38px, 6vw, 62px) clamp(22px, 5vw, 54px) clamp(32px, 5vw, 48px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Washi tape top corners */}
        <span
          className="washi-tape washi-blue"
          style={{ top: '-8px', left: 'clamp(14px, 5vw, 46px)', transform: 'rotate(-6deg)' }}
        />
        <span
          className="washi-tape washi-pink"
          style={{ top: '-8px', right: 'clamp(14px, 5vw, 46px)', transform: 'rotate(5deg)' }}
        />

        {/* Delicate floating watercolor balloons peeking on upper-right */}
        <motion.img
          src={balloonsImg}
          alt=""
          aria-hidden="true"
          className="watercolor-asset float-sway"
          style={{
            position: 'absolute',
            top: '8px',
            right: 'clamp(-18px, -1vw, 12px)',
            width: 'clamp(108px, 18vw, 178px)',
            opacity: 0.88,
            zIndex: 1
          }}
        />

        {/* Small delicate sparkle accents */}
        <SparkleIcon
          size={15}
          color="#D5B886"
          className="float-slow"
          style={{ position: 'absolute', top: '42px', left: 'clamp(18px, 6vw, 56px)', opacity: 0.65 }}
        />
        <PastelHeart
          size={13}
          color="#F2B8C6"
          className="float-sway"
          style={{ position: 'absolute', bottom: '120px', left: 'clamp(14px, 4vw, 42px)', opacity: 0.6 }}
        />

        {/* Hero Typography */}
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '620px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <RibbonBow width={46} color="#F2B8C6" />
          </div>

          <p className="eyebrow-tag" style={{ marginBottom: '20px' }}>
            A Special Birthday Edition
          </p>

          <h1
            className="display-title"
            style={{
              fontSize: 'clamp(2.4rem, 7.8vw, 4.15rem)',
              color: 'var(--ink)',
              marginBottom: '12px',
              textShadow: '0 2px 24px rgba(158, 196, 229, 0.25)'
            }}
          >
            HAPPY BIRTHDAY
            <br />
            <span style={{ color: 'var(--blue-ink)', fontStyle: 'italic' }}>SIRIII! 💙</span>
          </h1>

          <p
            className="handwritten"
            style={{
              fontSize: 'clamp(1.5rem, 4.6vw, 1.95rem)',
              color: 'var(--pink-deep)',
              marginBottom: '18px'
            }}
          >
            Today is all about you! 🥹💗
          </p>

          <FloralDivider />

          {/* Charming scrapbook illustration vignette: cute teddy + pastel cake + soft flowers */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              gap: 'clamp(8px, 3vw, 28px)',
              margin: '26px auto 22px',
              maxWidth: '460px',
              flexWrap: 'nowrap'
            }}
          >
            <motion.img
              src={teddyHappyImg}
              alt="Cheerful teddy bear celebrating"
              className="watercolor-asset"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.2 },
                x: { duration: 0.7, delay: 0.2 },
                y: { repeat: Infinity, duration: 4.2, ease: 'easeInOut' }
              }}
              style={{
                width: 'clamp(108px, 26vw, 152px)',
                height: 'auto',
                objectFit: 'contain'
              }}
            />
            <motion.img
              src={cakeImg}
              alt="Pastel vintage Lambeth birthday cake"
              className="watercolor-asset"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              style={{
                width: 'clamp(150px, 36vw, 214px)',
                height: 'auto',
                objectFit: 'contain'
              }}
            />
          </div>

          {/* Make a Wish interactive button */}
          <div style={{ marginTop: '8px' }}>
            <button
              type="button"
              className="btn-primary-pastel"
              onClick={handleMakeWish}
              style={{ minWidth: '196px' }}
            >
              Make a Wish ✨
            </button>
          </div>

          {/* Wish message reveal */}
          <div style={{ minHeight: '48px', marginTop: '16px' }}>
            <AnimatePresence mode="wait">
              {wishMade && (
                <motion.p
                  key={starBurstKey}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="handwritten"
                  style={{
                    fontSize: 'clamp(1.42rem, 4.2vw, 1.78rem)',
                    color: 'var(--blue-ink)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 18px',
                    borderRadius: '999px',
                    background: 'rgba(234, 243, 251, 0.72)',
                    border: '1px solid rgba(158, 196, 229, 0.48)'
                  }}
                >
                  May all your beautiful dreams come true! 💙
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Full botanical floral garland along the bottom */}
          <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'center' }}>
            <img
              src={bouquetImg}
              alt="Watercolor pastel flowers"
              className="watercolor-asset"
              style={{ width: 'min(420px, 92%)', height: 'auto', opacity: 0.92 }}
            />
          </div>

          {/* Gentle scroll cue */}
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            style={{
              marginTop: '12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              color: 'var(--ink-muted)',
              fontSize: '0.78rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase'
            }}
          >
            <span>Scroll for more surprises</span>
            <ChevronDown size={15} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
