import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SparkleIcon, PastelHeart } from './DecorativeAccents';
import { launchPastelConfetti, launchFloatingHearts } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

export default function GiftScreen({ bouquetImg, onOpenComplete }) {
  const [opening, setOpening] = useState(false);

  const handleOpenGift = () => {
    if (opening) return;
    setOpening(true);
    soundEngine.playPaperOpen();

    setTimeout(() => {
      soundEngine.playSparkleChime();
      launchPastelConfetti({
        originX: 0.5,
        originY: 0.48,
        count: 90,
        spread: 1.5,
        heartsRatio: 0.4,
        starsRatio: 0.28,
        power: 1.15
      });
      launchFloatingHearts({ originX: 0.5, originY: 0.46, count: 22 });
    }, 340);

    setTimeout(() => {
      onOpenComplete();
    }, 1850);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '72px 18px 48px',
        position: 'relative',
        zIndex: 2
      }}
    >
      <div
        className="stationery-card"
        style={{
          width: '100%',
          maxWidth: '510px',
          padding: 'clamp(36px, 6vw, 52px) clamp(22px, 5vw, 40px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'visible'
        }}
      >
        <span
          className="washi-tape washi-lavender"
          style={{ top: '-12px', left: '50%', transform: 'translateX(-50%) rotate(-1.5deg)', width: '104px' }}
        />

        <p className="eyebrow-tag" style={{ marginBottom: '18px' }}>
          Just For You
        </p>

        <h1
          className="display-title"
          style={{
            fontSize: 'clamp(1.65rem, 5.2vw, 2.25rem)',
            lineHeight: 1.24,
            maxWidth: '410px',
            margin: '0 auto 30px'
          }}
        >
          Someone special has a little surprise waiting for you... 💙
        </h1>

        {/* Realistic handcrafted pastel stationery gift box */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Open birthday gift box"
          onClick={handleOpenGift}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpenGift();
          }}
          style={{
            position: 'relative',
            width: '210px',
            height: '205px',
            margin: '0 auto 30px',
            cursor: opening ? 'default' : 'pointer',
            userSelect: 'none',
            WebkitTapHighlightColor: 'transparent',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center'
          }}
        >
          {/* Floating inner light rays, hearts & tiny stars popping out when opened */}
          {opening && (
            <>
              <motion.div
                initial={{ opacity: 0, scale: 0.4, y: 30 }}
                animate={{ opacity: [0, 0.9, 0], scale: [0.5, 1.5, 1.8], y: -25 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  bottom: '92px',
                  width: '180px',
                  height: '120px',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(255,244,218,0.95) 0%, rgba(242,184,198,0.35) 55%, transparent 75%)',
                  pointerEvents: 'none',
                  zIndex: 2
                }}
              />
              {[
                { x: -58, y: -95, delay: 0.25, color: '#F2B8C6', size: 18, type: 'heart' },
                { x: 52, y: -110, delay: 0.3, color: '#9EC4E5', size: 16, type: 'star' },
                { x: -20, y: -130, delay: 0.38, color: '#D5C6E9', size: 15, type: 'heart' },
                { x: 24, y: -120, delay: 0.34, color: '#D5B886', size: 16, type: 'star' },
                { x: 76, y: -72, delay: 0.42, color: '#F2B8C6', size: 14, type: 'heart' },
                { x: -78, y: -66, delay: 0.4, color: '#9EC4E5', size: 14, type: 'heart' }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    x: item.x,
                    y: item.y,
                    scale: [0.4, 1.15, 0.9],
                    rotate: idx % 2 === 0 ? -18 : 18
                  }}
                  transition={{ duration: 1.25, delay: item.delay, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    bottom: '105px',
                    left: '50%',
                    pointerEvents: 'none',
                    zIndex: 6
                  }}
                >
                  {item.type === 'heart' ? (
                    <PastelHeart size={item.size} color={item.color} />
                  ) : (
                    <SparkleIcon size={item.size} color={item.color} />
                  )}
                </motion.div>
              ))}
            </>
          )}

          {/* Soft table shadow underneath the gift box */}
          <motion.div
            animate={opening ? { scaleX: 1.06, opacity: 0.2 } : { scaleX: 1, opacity: 0.32 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'absolute',
              bottom: '6px',
              width: '176px',
              height: '22px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse, rgba(78,64,56,0.45) 0%, transparent 72%)',
              pointerEvents: 'none'
            }}
          />

          {/* Entire box gently breathes / anticipates before opening */}
          <motion.div
            animate={
              opening
                ? { rotate: [0, -3, 3, 0], scale: [1, 1.03, 0.99, 1] }
                : { y: [0, -5, 0] }
            }
            transition={
              opening
                ? { duration: 0.34, ease: 'easeInOut' }
                : { repeat: Infinity, duration: 3.4, ease: 'easeInOut' }
            }
            whileHover={!opening ? { scale: 1.035 } : {}}
            whileTap={!opening ? { scale: 0.98 } : {}}
            style={{
              position: 'relative',
              width: '164px',
              height: '154px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center'
            }}
          >
            {/* Box Base — baby blue linen matte paper with subtle cream pinstripes */}
            <div
              style={{
                position: 'relative',
                width: '150px',
                height: '112px',
                borderRadius: '4px 4px 10px 10px',
                background:
                  'repeating-linear-gradient(90deg, #d7e8f6 0px, #d7e8f6 12px, #e3f0fa 12px, #e3f0fa 24px)',
                boxShadow:
                  'inset -16px 0 24px -10px rgba(78, 114, 146, 0.22), inset 10px 0 18px -10px rgba(255, 255, 255, 0.65), 0 14px 26px -14px rgba(72, 60, 52, 0.3)',
                border: '1px solid rgba(164, 194, 222, 0.6)',
                overflow: 'hidden',
                zIndex: 3
              }}
            >
              {/* Soft inner box top lip shadow */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '18px',
                  background:
                    'linear-gradient(180deg, rgba(66, 98, 128, 0.22) 0%, rgba(66, 98, 128, 0) 100%)'
                }}
              />

              {/* Satin vertical blush-pink ribbon on box body */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '26px',
                  background:
                    'linear-gradient(90deg, #e2a5b8 0%, #f5cbd7 35%, #f9dce4 50%, #f2c3d1 70%, #dca0b3 100%)',
                  boxShadow: '0 0 8px rgba(176, 108, 130, 0.2)'
                }}
              />

              {/* Subtle satin horizontal band */}
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  height: '18px',
                  background:
                    'linear-gradient(180deg, #e2a5b8 0%, #f7d2dd 45%, #f0bfce 75%, #da9db0 100%)',
                  opacity: 0.92,
                  boxShadow: '0 2px 6px rgba(164, 98, 120, 0.14)'
                }}
              />

              {/* Delicate cream paper gift tag hanging diagonally */}
              <motion.div
                animate={opening ? { rotate: 28, opacity: 0.85 } : { rotate: -10 }}
                transition={{ duration: 0.5 }}
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '16px',
                  background: '#fffcf7',
                  border: '1px solid rgba(213, 184, 134, 0.7)',
                  borderRadius: '4px',
                  padding: '3px 8px',
                  boxShadow: '0 4px 10px -4px rgba(74, 62, 54, 0.22)',
                  transformOrigin: 'top left',
                  zIndex: 5
                }}
              >
                <span
                  className="handwritten"
                  style={{ fontSize: '0.88rem', color: 'var(--blue-ink)', whiteSpace: 'nowrap' }}
                >
                  for Siriii
                </span>
              </motion.div>
            </div>

            {/* Box Lid + Layered Silk Bow — smoothly lifts, tilts & floats away */}
            <motion.div
              animate={
                opening
                  ? { y: -115, x: 46, rotate: 24, opacity: 0, scale: 0.95 }
                  : { y: 0, x: 0, rotate: 0, opacity: 1, scale: 1 }
              }
              transition={{
                duration: 0.82,
                delay: opening ? 0.26 : 0,
                ease: [0.22, 1, 0.36, 1]
              }}
              style={{
                position: 'absolute',
                top: '12px',
                left: '50%',
                width: '168px',
                height: '38px',
                zIndex: 5,
                marginLeft: '-84px'
              }}
            >
              {/* Handcrafted silk ribbon bow on top */}
              <svg
                width="106"
                height="58"
                viewBox="0 0 120 64"
                fill="none"
                style={{
                  position: 'absolute',
                  top: '-42px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  filter: 'drop-shadow(0 5px 6px rgba(154, 98, 118, 0.18))'
                }}
                aria-hidden="true"
              >
                {/* Left rear loop */}
                <path
                  d="M58 46C42 18 12 10 10 29C8 42 30 52 58 48Z"
                  fill="url(#ribbonLeft)"
                />
                {/* Right rear loop */}
                <path
                  d="M62 46C78 18 108 10 110 29C112 42 90 52 62 48Z"
                  fill="url(#ribbonRight)"
                />
                {/* Subtle upper pleats */}
                <path
                  d="M58 45C46 28 24 22 21 31C19 37 36 45 58 46Z"
                  fill="rgba(255,255,255,0.28)"
                />
                <path
                  d="M62 45C74 28 96 22 99 31C101 37 84 45 62 46Z"
                  fill="rgba(255,255,255,0.28)"
                />
                {/* Center knot */}
                <ellipse
                  cx="60"
                  cy="45"
                  rx="11"
                  ry="9.5"
                  fill="url(#ribbonKnot)"
                  stroke="rgba(255,255,255,0.65)"
                  strokeWidth="1.2"
                />
                <defs>
                  <linearGradient id="ribbonLeft" x1="10" y1="20" x2="58" y2="48" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f8dbe4" />
                    <stop offset="0.55" stopColor="#efc0cf" />
                    <stop offset="1" stopColor="#d99ab0" />
                  </linearGradient>
                  <linearGradient id="ribbonRight" x1="110" y1="20" x2="62" y2="48" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#f8dbe4" />
                    <stop offset="0.55" stopColor="#efc0cf" />
                    <stop offset="1" stopColor="#d99ab0" />
                  </linearGradient>
                  <linearGradient id="ribbonKnot" x1="50" y1="36" x2="70" y2="54" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#fce7ee" />
                    <stop offset="1" stopColor="#e3a7bb" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Lid rectangle */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '34px',
                  borderRadius: '6px 6px 5px 5px',
                  background:
                    'linear-gradient(180deg, #eff6fc 0%, #dbeaf7 55%, #cce0f2 100%)',
                  border: '1px solid rgba(164, 194, 222, 0.72)',
                  boxShadow:
                    '0 10px 18px -10px rgba(72, 60, 52, 0.34), inset 0 2px 2px rgba(255, 255, 255, 0.85)',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '26px',
                    background:
                      'linear-gradient(90deg, #e2a5b8 0%, #f5cbd7 35%, #f9dce4 50%, #f2c3d1 70%, #dca0b3 100%)'
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        <button
          type="button"
          className="btn-primary-pastel"
          onClick={handleOpenGift}
          disabled={opening}
          style={{
            minWidth: '216px',
            opacity: opening ? 0.82 : 1,
            cursor: opening ? 'default' : 'pointer'
          }}
        >
          {opening ? 'Opening your surprise... ✨' : 'Open Your Surprise 🎁'}
        </button>

        {bouquetImg && (
          <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center' }}>
            <img
              src={bouquetImg}
              alt=""
              aria-hidden="true"
              className="watercolor-asset"
              style={{ width: 'min(240px, 74%)', height: 'auto', opacity: 0.74 }}
            />
          </div>
        )}
      </div>
    </motion.section>
  );
}
