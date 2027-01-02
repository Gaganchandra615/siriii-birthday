import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { FloralDivider, PastelHeart, SparkleIcon, RibbonBow } from './DecorativeAccents';
import { soundEngine } from '../utils/audio';

export default function SiriiiGallery({ lavenderImg, bwImg, pinkImg }) {
  const [selected, setSelected] = useState(null);

  const photos = [
    {
      id: 'lavender',
      src: lavenderImg,
      alt: 'Siriii wearing a graceful lavender saree with embroidered border',
      caption: 'Grace in lavender',
      tag: '01 · sweet smile',
      tape: 'washi-lavender',
      tilt: -2.8,
      tapeStyle: { top: '-11px', left: '50%', transform: 'translateX(-50%) rotate(-3deg)', width: '78px' },
      objectPosition: '50% 18%',
      filter: 'brightness(1.06) contrast(1.04) saturate(0.95)',
      accent: 'bow'
    },
    {
      id: 'bw',
      src: bwImg,
      alt: 'Timeless black and white portrait of Siriii',
      caption: 'Timeless & effortlessly pretty',
      tag: '02 · vintage frame',
      tape: 'washi-blue',
      tilt: 2.1,
      tapeStyle: { top: '-10px', right: '18px', transform: 'rotate(12deg)', width: '68px' },
      objectPosition: '50% 24%',
      filter: 'contrast(1.03) brightness(1.02) sepia(0.06)',
      accent: 'sparkle'
    },
    {
      id: 'pink',
      src: pinkImg,
      alt: 'Siriii wearing a soft blush pink gown',
      caption: 'Pure sunshine in pink',
      tag: '03 · dreamy glow',
      tape: 'washi-pink',
      tilt: -1.8,
      tapeStyle: { top: '-11px', left: '20px', transform: 'rotate(-10deg)', width: '72px' },
      objectPosition: '50% 14%',
      filter: 'brightness(1.07) contrast(1.03) saturate(0.96)',
      accent: 'heart'
    }
  ];

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const handleOpenPhoto = (photo) => {
    soundEngine.playCutePop();
    setSelected(photo);
  };

  return (
    <section className="celebration-section">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', marginBottom: 'clamp(34px, 5vw, 52px)' }}
      >
        <p className="eyebrow-tag" style={{ marginBottom: '14px' }}>
          Pretty Scrapbook
        </p>
        <h2
          className="display-title"
          style={{
            fontSize: 'clamp(1.9rem, 6vw, 2.75rem)',
            marginBottom: '8px'
          }}
        >
          Favorite Little Moments ✨
        </h2>
        <p
          className="handwritten"
          style={{
            fontSize: 'clamp(1.36rem, 3.8vw, 1.62rem)',
            color: 'var(--pink-deep)',
            marginBottom: '14px'
          }}
        >
          Tap any Polaroid to view it up close
        </p>
        <FloralDivider />
      </motion.div>

      {/* Pinterest Polaroid Collage Grid */}
      <div className="polaroid-grid">
        {photos.map((photo, index) => (
          <motion.figure
            key={photo.id}
            className="polaroid-card"
            initial={{ opacity: 0, y: 28, rotate: photo.tilt }}
            whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{
              opacity: { duration: 0.65, delay: index * 0.1 },
              y: { duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] },
              rotate: { type: 'spring', stiffness: 260, damping: 20 },
              scale: { type: 'spring', stiffness: 280, damping: 22 }
            }}
            onClick={() => handleOpenPhoto(photo)}
            role="button"
            tabIndex={0}
            aria-label={`View photo: ${photo.caption}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleOpenPhoto(photo);
            }}
          >
            {/* Washi tape corner pin */}
            <span className={`washi-tape ${photo.tape}`} style={photo.tapeStyle} />

            {/* Delicate scrapbook sticker accent */}
            <span className="polaroid-sticker" aria-hidden="true">
              {photo.accent === 'bow' && <RibbonBow width={32} color="#C6B5E3" />}
              {photo.accent === 'sparkle' && <SparkleIcon size={18} color="#D5B886" />}
              {photo.accent === 'heart' && <PastelHeart size={18} color="#EEB7C7" />}
            </span>

            {/* Photo inner matte window */}
            <div className="polaroid-frame">
              <img
                src={photo.src}
                alt={photo.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: photo.objectPosition,
                  filter: photo.filter,
                  display: 'block',
                  transition: 'transform 0.55s ease'
                }}
              />
              {/* Soft dreamy daylight sheen */}
              <div className="polaroid-sheen" aria-hidden="true" />
            </div>

            {/* Handwritten caption bottom strip */}
            <figcaption className="polaroid-caption">
              <span className="polaroid-tag">{photo.tag}</span>
              <span className="handwritten polaroid-title">{photo.caption}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Delicate Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1200,
              background: 'rgba(56, 48, 46, 0.48)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px'
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 18, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                width: 'min(390px, 92vw)',
                background: '#fffdfa',
                borderRadius: '10px',
                padding: '14px 14px 24px',
                boxShadow: '0 30px 70px -20px rgba(32, 24, 22, 0.45)',
                border: '1px solid rgba(218, 206, 196, 0.7)'
              }}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close photo preview"
                style={{
                  position: 'absolute',
                  top: '-14px',
                  right: '-14px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: '#fffdfa',
                  border: '1px solid rgba(208, 195, 183, 0.8)',
                  color: 'var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: 'var(--shadow-soft)'
                }}
              >
                <X size={16} />
              </button>

              <div
                style={{
                  width: '100%',
                  maxHeight: '66vh',
                  aspectRatio: '3 / 4',
                  overflow: 'hidden',
                  borderRadius: '4px',
                  background: '#f5efe9'
                }}
              >
                <img
                  src={selected.src}
                  alt={selected.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: selected.objectPosition,
                    filter: selected.filter,
                    display: 'block'
                  }}
                />
              </div>
              <div style={{ textAlign: 'center', marginTop: '14px' }}>
                <p
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--ink-muted)',
                    marginBottom: '2px'
                  }}
                >
                  {selected.tag}
                </p>
                <p
                  className="handwritten"
                  style={{ fontSize: '1.62rem', color: 'var(--blue-ink)' }}
                >
                  {selected.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
