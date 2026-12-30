import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloralDivider, PastelHeart, RibbonBow, SparkleIcon } from './DecorativeAccents';
import { launchFloatingHearts } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

// EXACT personal birthday message — DO NOT alter a single word, emoji, space, or punctuation.
const LETTER_PARAGRAPHS = [
  'Happy Birthday, Siriii! 💙✨',
  'Wishing you a day filled with lots of fun, happiness and memories besides sem 😂📚',
  "I hope this year brings you more happiness, good days and lots of success. Don't overthink anything, do what makes you happy and enjoy every moment. Keep smiling always ! 💙",
  "You're not just my friend but also one whom I truly trust most with in a short time . I'm really glad to have a friend like you. 🥹🫶💗💫",
  "Don't feel awkward to share anything when you are low or need help if I can help i will try my level best ",
  'Hope all your dreams come true and you have an amazing year ahead. Enjoy your special day to the fullest! 🎂✨💗'
];

export default function PersonalLetter({ bouquetImg }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'open'

  const handleOpenLetter = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    soundEngine.playPaperOpen();

    setTimeout(() => {
      setStage('open');
      launchFloatingHearts({ originX: 0.5, originY: 0.52, count: 14 });
    }, 820);
  };

  return (
    <section className="celebration-section">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: 'clamp(28px, 5vw, 44px)' }}
      >
        <p className="eyebrow-tag" style={{ marginBottom: '14px' }}>
          From The Heart
        </p>
        <h2
          className="display-title"
          style={{ fontSize: 'clamp(1.9rem, 6vw, 2.75rem)', marginBottom: '12px' }}
        >
          A Little Letter For You 💌
        </h2>
        <FloralDivider />
      </motion.div>

      <div style={{ maxWidth: '640px', margin: '0 auto', position: 'relative' }}>
        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            /* Tactile closed / opening stationery envelope */
            <motion.div
              key="envelope-view"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.5 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '26px'
              }}
            >
              <div
                role="button"
                tabIndex={0}
                aria-label="Open birthday letter envelope"
                onClick={handleOpenLetter}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleOpenLetter();
                }}
                style={{
                  position: 'relative',
                  width: 'min(360px, 92vw)',
                  height: '236px',
                  perspective: '900px',
                  cursor: 'pointer',
                  userSelect: 'none',
                  WebkitTapHighlightColor: 'transparent',
                  marginTop: '14px'
                }}
              >
                {/* Envelope body */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '10px',
                    background: 'linear-gradient(180deg, #fbf3ee 0%, #f5e6e9 100%)',
                    border: '1px solid rgba(212, 190, 182, 0.72)',
                    boxShadow:
                      '0 22px 46px -18px rgba(74, 58, 52, 0.24), 0 4px 12px -4px rgba(74, 58, 52, 0.08)',
                    overflow: 'hidden'
                  }}
                >
                  {/* Baby blue subtle striped inner envelope liner visible behind the letter */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0 0 45% 0',
                      background:
                        'repeating-linear-gradient(135deg, #e7f1fa 0px, #e7f1fa 8px, #f2f7fc 8px, #f2f7fc 16px)',
                      opacity: stage === 'opening' ? 1 : 0.45,
                      transition: 'opacity 0.4s ease'
                    }}
                  />

                  {/* Sliding cream paper letter peeking out during opening */}
                  <motion.div
                    initial={{ y: 24 }}
                    animate={stage === 'opening' ? { y: -88 } : { y: 18 }}
                    transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      position: 'absolute',
                      left: '7%',
                      right: '7%',
                      top: '20px',
                      height: '190px',
                      background: '#fffcf7',
                      borderRadius: '8px',
                      border: '1px solid rgba(213, 184, 134, 0.45)',
                      boxShadow: '0 6px 18px -6px rgba(74, 62, 54, 0.14)',
                      padding: '16px 20px',
                      zIndex: 2
                    }}
                  >
                    <p
                      className="handwritten"
                      style={{ fontSize: '1.25rem', color: 'var(--blue-ink)' }}
                    >
                      Happy Birthday, Siriii! 💙✨
                    </p>
                    <div
                      style={{
                        marginTop: '10px',
                        height: '1px',
                        width: '72%',
                        background: 'rgba(205, 190, 180, 0.5)'
                      }}
                    />
                    <div
                      style={{
                        marginTop: '12px',
                        height: '1px',
                        width: '86%',
                        background: 'rgba(205, 190, 180, 0.4)'
                      }}
                    />
                  </motion.div>

                  {/* Left diagonal fold */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      clipPath: 'polygon(0 0, 52% 56%, 0 100%)',
                      background: 'linear-gradient(120deg, #faf1ed 0%, #f3e2e6 100%)',
                      borderRight: '1px solid rgba(208,186,178,0.35)',
                      zIndex: 3
                    }}
                  />
                  {/* Right diagonal fold */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      clipPath: 'polygon(100% 0, 48% 56%, 100% 100%)',
                      background: 'linear-gradient(-120deg, #f9f0ec 0%, #f1dfe4 100%)',
                      zIndex: 3
                    }}
                  />
                  {/* Bottom triangular fold */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                      background: 'linear-gradient(180deg, #f8ebe9 0%, #fcf6f2 100%)',
                      boxShadow: 'inset 0 2px 12px rgba(255,255,255,0.65)',
                      zIndex: 4
                    }}
                  />

                  {/* Horizontal delicate blush satin ribbon */}
                  <motion.div
                    animate={stage === 'opening' ? { opacity: 0, scaleY: 0.4 } : { opacity: 1 }}
                    transition={{ duration: 0.28 }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: '54px',
                      height: '12px',
                      background:
                        'linear-gradient(180deg, rgba(190,218,242,0.75) 0%, rgba(164,200,232,0.85) 100%)',
                      zIndex: 4
                    }}
                  />

                  {/* Handwritten recipient name */}
                  <motion.p
                    animate={stage === 'opening' ? { opacity: 0 } : { opacity: 0.9 }}
                    className="handwritten"
                    style={{
                      position: 'absolute',
                      bottom: '16px',
                      left: 0,
                      right: 0,
                      textAlign: 'center',
                      fontSize: '1.28rem',
                      color: 'var(--blue-ink)',
                      zIndex: 5
                    }}
                  >
                    For Siriii
                  </motion.p>
                </div>

                {/* Top hinged envelope flap */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={stage === 'opening' ? { rotateX: -165 } : { rotateX: 0 }}
                  transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '58%',
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                    zIndex: stage === 'opening' ? 1 : 6,
                    pointerEvents: 'none'
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      clipPath: 'polygon(0 0, 100% 0, 50% 96%)',
                      background: 'linear-gradient(180deg, #fffaf6 0%, #f5e5e8 100%)',
                      filter: 'drop-shadow(0 6px 8px rgba(74,58,52,0.1))'
                    }}
                  />
                </motion.div>

                {/* Embossed Heart-Shaped Wax Seal + Tiny Ribbon Bow */}
                <div
                  style={{
                    position: 'absolute',
                    top: '48%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 7,
                    pointerEvents: 'none'
                  }}
                >
                  <motion.div
                    animate={
                      stage === 'opening'
                        ? { scale: 0.5, opacity: 0, y: -14 }
                        : { scale: [1, 1.04, 1], opacity: 1, y: 0 }
                    }
                    transition={
                      stage === 'opening'
                        ? { duration: 0.25 }
                        : { repeat: Infinity, duration: 3, ease: 'easeInOut' }
                    }
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center'
                    }}
                  >
                    <RibbonBow width={44} color="#9EC4E5" style={{ marginBottom: '-10px' }} />
                    <div
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '50%',
                        background:
                          'radial-gradient(circle at 32% 30%, #f2b7c7 0%, #d8839c 62%, #bd6b84 100%)',
                        boxShadow:
                          '0 8px 16px -6px rgba(138, 68, 90, 0.45), inset 0 2px 4px rgba(255,255,255,0.45)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid rgba(255, 232, 238, 0.5)'
                      }}
                    >
                      <PastelHeart size={24} color="#fff5f7" />
                    </div>
                  </motion.div>
                </div>
              </div>

              <button
                type="button"
                className="btn-primary-pastel"
                onClick={handleOpenLetter}
                style={{ minWidth: '208px' }}
              >
                Open Your Letter 💗
              </button>
            </motion.div>
          ) : (
            /* Opened personal handwritten letter */
            <motion.article
              key="opened-letter"
              className="letter-paper"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              style={{
                padding: 'clamp(34px, 6vw, 54px) clamp(22px, 5.5vw, 52px)',
                position: 'relative',
                overflow: 'visible'
              }}
            >
              {/* Delicate top washi tape */}
              <span
                className="washi-tape washi-pink"
                style={{
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%) rotate(-1.4deg)',
                  width: '104px'
                }}
              />

              {/* Subtle header seal inside stationery */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '22px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid rgba(213, 184, 134, 0.35)'
                }}
              >
                <span
                  className="eyebrow-tag"
                  style={{ fontSize: '0.68rem', padding: '5px 12px' }}
                >
                  Personal Note
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <SparkleIcon size={12} color="#D5B886" />
                  <PastelHeart size={13} color="#EEB7C7" />
                </div>
              </div>

              {/* Exact message paragraphs with gentle staggered fade-in */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px'
                }}
              >
                {LETTER_PARAGRAPHS.map((line, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.14 + index * 0.18,
                      ease: 'easeOut'
                    }}
                    className={index === 0 ? 'display-title' : 'handwritten'}
                    style={
                      index === 0
                        ? {
                            fontSize: 'clamp(1.65rem, 5vw, 2.2rem)',
                            color: 'var(--blue-ink)',
                            fontStyle: 'italic',
                            marginBottom: '4px',
                            lineHeight: 1.25
                          }
                        : {
                            fontSize: 'clamp(1.32rem, 4.1vw, 1.56rem)',
                            lineHeight: 1.55,
                            color: '#433a35',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word'
                          }
                    }
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              {/* Bottom botanical flourish & fold-back button */}
              <div
                style={{
                  marginTop: '30px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '14px'
                }}
              >
                {bouquetImg && (
                  <img
                    src={bouquetImg}
                    alt=""
                    aria-hidden="true"
                    className="watercolor-asset"
                    style={{ width: 'min(260px, 76%)', height: 'auto', opacity: 0.85 }}
                  />
                )}
                <button
                  type="button"
                  className="btn-soft-paper"
                  onClick={() => setStage('closed')}
                  style={{ fontSize: '0.82rem', padding: '8px 18px' }}
                >
                  Seal back in envelope
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
