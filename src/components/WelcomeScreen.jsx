import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparkleIcon, PastelHeart, RibbonBow } from './DecorativeAccents';
import { launchPastelConfetti, launchFloatingHearts } from '../utils/confetti';
import { soundEngine } from '../utils/audio';

const NO_MESSAGES = [
  'Are you sure? 🥺',
  'Think againnn! 🙈',
  'No is getting shy 😂',
  'Please choose YES! 💗',
  'Hehe, try again! 🫣',
  'Come on Siriii! 😂'
];

export default function WelcomeScreen({
  teddyWelcomeImg,
  teddyHappyImg,
  bouquetImg,
  onAccept
}) {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState(null); // { x, y } relative to fixed viewport when escaped
  const [isEscaped, setIsEscaped] = useState(false);

  const yesBtnRef = useRef(null);
  const noBtnRef = useRef(null);
  const cardRef = useRef(null);
  const lastDodgeTimeRef = useRef(0);

  const currentScale = Math.max(0.56, 1 - noCount * 0.085);
  const currentMessage = noCount > 0 ? NO_MESSAGES[(noCount - 1) % NO_MESSAGES.length] : null;

  // Smart safe-position generator so NO never overlaps YES, headline card center, or screen edges
  const dodgeNoButton = useCallback(
    (e) => {
      if (accepted) return;
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }

      const now = Date.now();
      if (now - lastDodgeTimeRef.current < 140) return;
      lastDodgeTimeRef.current = now;

      soundEngine.playSoftDodge();

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const btnW = (noBtnRef.current?.offsetWidth || 108) * Math.max(0.56, 1 - (noCount + 1) * 0.085);
      const btnH = (noBtnRef.current?.offsetHeight || 48) * Math.max(0.56, 1 - (noCount + 1) * 0.085);

      const pad = 16;
      const topSafe = 68; // avoid top-right music pill & top chrome
      const bottomSafe = 24;

      const yesRect = yesBtnRef.current?.getBoundingClientRect();
      const cardRect = cardRef.current?.getBoundingClientRect();

      // Build safe avoidance boxes
      const avoidBoxes = [];
      if (yesRect) {
        avoidBoxes.push({
          left: yesRect.left - 18,
          top: yesRect.top - 18,
          right: yesRect.right + 18,
          bottom: yesRect.bottom + 18
        });
      }

      // Avoid the middle text region of the card (where Siriii's message & teddy sit)
      if (cardRect) {
        avoidBoxes.push({
          left: cardRect.left + 8,
          top: cardRect.top + 8,
          right: cardRect.right - 8,
          bottom: cardRect.top + cardRect.height * 0.68
        });
      }

      const intersects = (x, y) => {
        const right = x + btnW;
        const bottom = y + btnH;
        return avoidBoxes.some(
          (b) => !(right < b.left || x > b.right || bottom < b.top || y > b.bottom)
        );
      };

      const prevX = noPos?.x ?? vw * 0.65;
      const prevY = noPos?.y ?? vh * 0.68;

      let chosenX = pad;
      let chosenY = vh - btnH - bottomSafe;
      let bestScore = -1;

      // Sample 45 candidate positions and pick one that avoids overlap & moves noticeably away
      for (let i = 0; i < 45; i++) {
        const cx = pad + Math.random() * Math.max(10, vw - btnW - pad * 2);
        const cy = topSafe + Math.random() * Math.max(10, vh - btnH - topSafe - bottomSafe);

        if (intersects(cx, cy)) continue;

        const dist = Math.hypot(cx - prevX, cy - prevY);
        const score = dist + Math.random() * 40;
        if (score > bestScore && dist > 60) {
          bestScore = score;
          chosenX = cx;
          chosenY = cy;
        }
      }

      // Fallback band along the bottom/top corners if viewport is extra tight
      if (bestScore < 0) {
        const bottomBandY = vh - btnH - 22;
        const slots = [
          { x: pad + 6, y: bottomBandY },
          { x: vw - btnW - pad - 6, y: bottomBandY },
          { x: pad + 6, y: topSafe + 8 },
          { x: vw * 0.5 - btnW * 0.5, y: bottomBandY }
        ];
        const safe = slots.filter(
          (s) =>
            !yesRect ||
            s.y > yesRect.bottom + 12 ||
            s.y + btnH < yesRect.top - 12 ||
            s.x > yesRect.right + 12 ||
            s.x + btnW < yesRect.left - 12
        );
        const pick = (safe.length ? safe : slots)[noCount % (safe.length || slots.length)];
        chosenX = Math.min(Math.max(pad, pick.x), vw - btnW - pad);
        chosenY = Math.min(Math.max(topSafe, pick.y), vh - btnH - bottomSafe);
      }

      setNoCount((c) => c + 1);
      setIsEscaped(true);
      setNoPos({ x: chosenX, y: chosenY });
    },
    [accepted, noCount, noPos]
  );

  // Keep escaped NO button inside viewport on resize/orientation change
  useEffect(() => {
    if (!isEscaped || !noPos) return;
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setNoPos((prev) =>
        prev
          ? {
              x: Math.min(Math.max(16, prev.x), vw - 110),
              y: Math.min(Math.max(68, prev.y), vh - 64)
            }
          : prev
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isEscaped, noPos]);

  const handleYes = () => {
    if (accepted) return;
    setAccepted(true);
    setIsEscaped(false);
    setNoPos(null);

    soundEngine.startMusic();
    soundEngine.playSparkleChime();

    launchPastelConfetti({ originX: 0.5, originY: 0.45, count: 68, spread: 1.35, power: 1.05 });
    setTimeout(() => launchFloatingHearts({ originX: 0.3, originY: 0.55, count: 16 }), 260);
    setTimeout(() => launchFloatingHearts({ originX: 0.7, originY: 0.55, count: 16 }), 420);

    setTimeout(() => {
      onAccept();
    }, 2100);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24, scale: 0.985 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 18px 40px',
        position: 'relative',
        zIndex: 2
      }}
    >
      {/* Subtle floating stationery sparkles & tiny hearts */}
      <div
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}
      >
        <SparkleIcon
          size={16}
          color="#D5B886"
          className="float-slow"
          style={{ position: 'absolute', top: '14%', left: '12%', opacity: 0.6 }}
        />
        <PastelHeart
          size={14}
          color="#F2B8C6"
          className="float-sway"
          style={{ position: 'absolute', top: '20%', right: '14%', opacity: 0.65 }}
        />
        <SparkleIcon
          size={13}
          color="#9EC4E5"
          className="float-sway"
          style={{ position: 'absolute', bottom: '18%', left: '16%', opacity: 0.55 }}
        />
        <PastelHeart
          size={13}
          color="#D5C6E9"
          className="float-slow"
          style={{ position: 'absolute', bottom: '22%', right: '13%', opacity: 0.6 }}
        />
      </div>

      {/* Main invitation stationery card */}
      <motion.div
        ref={cardRef}
        className="stationery-card"
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: '100%',
          maxWidth: '470px',
          padding: 'clamp(34px, 6vw, 48px) clamp(22px, 5vw, 38px) clamp(30px, 5vw, 42px)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'visible'
        }}
      >
        {/* Washi tape corners */}
        <span
          className="washi-tape washi-blue"
          style={{ top: '-11px', left: '26px', transform: 'rotate(-7deg)', width: '78px' }}
        />
        <span
          className="washi-tape washi-pink"
          style={{ top: '-10px', right: '28px', transform: 'rotate(6deg)', width: '72px' }}
        />

        {/* Delicate ribbon bow accent */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '6px' }}>
          <RibbonBow width={42} color="#B8D7F0" />
        </div>

        {/* Eyebrow note */}
        <p
          className="eyebrow-tag"
          style={{ marginBottom: '16px' }}
        >
          A Little Note For You
        </p>

        {/* Teddy illustration — swaps to joyful jumping teddy when YES is clicked */}
        <div
          style={{
            height: 'clamp(146px, 34vw, 182px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 10px',
            position: 'relative'
          }}
        >
          <AnimatePresence mode="wait">
            {!accepted ? (
              <motion.img
                key="welcome-teddy"
                src={teddyWelcomeImg}
                alt="Cute plush teddy bear waving hello"
                className="watercolor-asset"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 },
                  y: { repeat: Infinity, duration: 3.4, ease: 'easeInOut' }
                }}
                style={{
                  maxHeight: '100%',
                  maxWidth: '185px',
                  objectFit: 'contain'
                }}
              />
            ) : (
              <motion.div
                key="happy-teddy"
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -24, 0, -18, 0, -12, 0]
                }}
                transition={{
                  duration: 1.5,
                  ease: 'easeOut',
                  y: { repeat: Infinity, duration: 1.05, ease: 'easeInOut' }
                }}
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  mixBlendMode: 'multiply'
                }}
              >
                <img
                  src={teddyHappyImg}
                  alt="Happy teddy bear jumping joyfully"
                  className="watercolor-asset"
                  style={{
                    maxHeight: '100%',
                    maxWidth: '190px',
                    objectFit: 'contain'
                  }}
                />
                <PastelHeart
                  size={18}
                  color="#F2B8C6"
                  style={{ position: 'absolute', top: '4px', left: '-12px', transform: 'rotate(-16deg)' }}
                />
                <PastelHeart
                  size={16}
                  color="#9EC4E5"
                  style={{ position: 'absolute', top: '14px', right: '-10px', transform: 'rotate(14deg)' }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Message text */}
        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div
              key="ask-state"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <h1
                className="display-title"
                style={{
                  fontSize: 'clamp(2.1rem, 7vw, 2.85rem)',
                  marginBottom: '12px'
                }}
              >
                Hey Siriii! 💙
              </h1>
              <p
                style={{
                  fontSize: 'clamp(1.02rem, 3.2vw, 1.12rem)',
                  color: 'var(--ink-soft)',
                  lineHeight: 1.6,
                  marginBottom: '6px'
                }}
              >
                I have a little surprise for you... 🥹
              </p>
              <p
                className="handwritten"
                style={{
                  fontSize: 'clamp(1.38rem, 4.2vw, 1.62rem)',
                  color: 'var(--blue-ink)',
                  marginBottom: '26px'
                }}
              >
                Are you excited to see it? ✨
              </p>

              {/* Buttons row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                  minHeight: '58px'
                }}
              >
                <button
                  ref={yesBtnRef}
                  type="button"
                  onClick={handleYes}
                  className="btn-primary-pastel heartbeat-btn"
                  style={{
                    minWidth: '144px',
                    padding: '15px 30px',
                    fontSize: '1.05rem',
                    position: 'relative',
                    zIndex: 5
                  }}
                >
                  YES! 💗
                </button>

                {/* Inline placeholder space when NO has escaped so YES stays anchored smoothly */}
                {!isEscaped && (
                  <motion.button
                    ref={noBtnRef}
                    type="button"
                    className="btn-soft-paper"
                    onMouseEnter={dodgeNoButton}
                    onPointerDown={dodgeNoButton}
                    onTouchStart={dodgeNoButton}
                    onClick={dodgeNoButton}
                    animate={{ scale: currentScale }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    style={{
                      minWidth: '104px',
                      padding: '13px 22px',
                      zIndex: 6,
                      touchAction: 'none'
                    }}
                  >
                    NO 🙈
                  </motion.button>
                )}
              </div>

              {/* Funny message reveal after NO attempts */}
              <div style={{ minHeight: '34px', marginTop: '14px' }}>
                <AnimatePresence mode="wait">
                  {currentMessage && (
                    <motion.p
                      key={`${noCount}-${currentMessage}`}
                      className="handwritten"
                      initial={{ opacity: 0, y: 8, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28 }}
                      style={{
                        fontSize: '1.35rem',
                        color: 'var(--pink-deep)'
                      }}
                    >
                      {currentMessage}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="accepted-state"
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ padding: '12px 0 6px' }}
            >
              <h2
                className="display-title"
                style={{
                  fontSize: 'clamp(1.8rem, 6vw, 2.35rem)',
                  color: 'var(--blue-ink)',
                  marginBottom: '10px'
                }}
              >
                Yayyyyy! I knew you would say YES! 🥹💙
              </h2>
              <p
                className="handwritten"
                style={{
                  fontSize: '1.42rem',
                  color: 'var(--pink-deep)'
                }}
              >
                Taking you to your surprise... ✨
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle botanical vignette at bottom edge of card */}
        {bouquetImg && (
          <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'center' }}>
            <img
              src={bouquetImg}
              alt=""
              aria-hidden="true"
              className="watercolor-asset"
              style={{ width: 'min(220px, 68%)', height: 'auto', objectFit: 'contain', opacity: 0.78 }}
            />
          </div>
        )}
      </motion.div>

      {/* Escaped NO button floats safely inside viewport bounds with spring physics */}
      {isEscaped && noPos && !accepted && (
        <motion.button
          ref={noBtnRef}
          type="button"
          className="btn-soft-paper"
          onMouseEnter={dodgeNoButton}
          onPointerDown={dodgeNoButton}
          onTouchStart={dodgeNoButton}
          onClick={dodgeNoButton}
          initial={false}
          animate={{
            left: noPos.x,
            top: noPos.y,
            scale: currentScale,
            rotate: noCount % 2 === 0 ? -4 : 4
          }}
          transition={{ type: 'spring', stiffness: 310, damping: 22 }}
          style={{
            position: 'fixed',
            zIndex: 800,
            minWidth: '98px',
            padding: '12px 20px',
            transformOrigin: 'center center',
            touchAction: 'none',
            boxShadow: '0 10px 24px -10px rgba(74, 62, 54, 0.22)'
          }}
        >
          NO 🙈
        </motion.button>
      )}
    </motion.section>
  );
}
