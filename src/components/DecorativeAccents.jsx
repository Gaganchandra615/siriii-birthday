import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// Minimal delicate 4-point sparkle star in muted foil or pastel
export function SparkleIcon({ size = 14, color = '#D5B886', className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M12 1.5C12.5 7.5 16.5 11.5 22.5 12C16.5 12.5 12.5 16.5 12 22.5C11.5 16.5 7.5 12.5 1.5 12C7.5 11.5 11.5 7.5 12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

// Delicate hand-drawn satin ribbon bow accent
export function RibbonBow({ width = 46, color = '#9EC4E5', className = '', style = {} }) {
  return (
    <svg
      width={width}
      height={width * 0.62}
      viewBox="0 0 80 50"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M39 22C30 9 12 6 8 17C5 25 18 32 39 24Z"
        fill={color}
        fillOpacity="0.88"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1.2"
      />
      <path
        d="M41 22C50 9 68 6 72 17C75 25 62 32 41 24Z"
        fill={color}
        fillOpacity="0.88"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1.2"
      />
      <path
        d="M37 25C30 33 22 41 18 46"
        stroke={color}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M43 25C50 33 58 41 62 46"
        stroke={color}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <ellipse
        cx="40"
        cy="23"
        rx="5.5"
        ry="5"
        fill={color}
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.4"
      />
    </svg>
  );
}

// Delicate mini pastel heart vector
export function PastelHeart({ size = 16, color = '#EEB7C7', className = '', style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path
        d="M12 20.5C12 20.5 3.5 15 3.5 8.8C3.5 5.9 5.7 3.8 8.3 3.8C10 3.8 11.3 4.7 12 6C12.7 4.7 14 3.8 15.7 3.8C18.3 3.8 20.5 5.9 20.5 8.8C20.5 15 12 20.5 12 20.5Z"
        fill={color}
      />
    </svg>
  );
}

// Delicate watercolor-feel botanical divider
export function FloralDivider({ className = '' }) {
  return (
    <div className={`stationery-divider ${className}`} aria-hidden="true">
      <SparkleIcon size={12} color="#D5B886" />
      <PastelHeart size={11} color="#EEB7C7" />
      <SparkleIcon size={12} color="#D5B886" />
    </div>
  );
}

// Floating delicate ON/OFF background music control
export function MusicToggle({ isPlaying, onToggle }) {
  return (
    <button
      type="button"
      className="music-pill"
      onClick={onToggle}
      aria-label={isPlaying ? 'Mute birthday music' : 'Play birthday music'}
      title={isPlaying ? 'Turn music off' : 'Turn music on'}
    >
      <span className={`music-bars ${isPlaying ? 'playing' : ''}`} aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {isPlaying ? <Volume2 size={14} color="#5A86AC" /> : <VolumeX size={14} color="#938982" />}
      <span className="music-pill-label">{isPlaying ? 'Music On' : 'Music Off'}</span>
    </button>
  );
}
