// Delicate Web Audio music-box birthday lullaby & subtle stationery SFX
// Plays only after explicit user interaction; fully mutable anytime.

const NOTE_FREQS = {
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0
};

// Gentle music-box arrangement of Happy Birthday in F/C warm key (C major for airy brightness)
const MELODY_SEQ = [
  // Happy birthday to you
  { n: 'G4', b: 0.0, d: 0.75, v: 0.11 },
  { n: 'G4', b: 0.75, d: 0.25, v: 0.09 },
  { n: 'A4', b: 1.0, d: 1.0, v: 0.12 },
  { n: 'G4', b: 2.0, d: 1.0, v: 0.11 },
  { n: 'C5', b: 3.0, d: 1.0, v: 0.13 },
  { n: 'B4', b: 4.0, d: 2.0, v: 0.12 },
  // Soft chord pad
  { n: 'C4', b: 1.0, d: 2.8, v: 0.035, pad: true },
  { n: 'E4', b: 1.0, d: 2.8, v: 0.028, pad: true },
  { n: 'G3', b: 4.0, d: 2.0, v: 0.035, pad: true },
  { n: 'D4', b: 4.0, d: 2.0, v: 0.025, pad: true },

  // Happy birthday to you
  { n: 'G4', b: 6.0, d: 0.75, v: 0.11 },
  { n: 'G4', b: 6.75, d: 0.25, v: 0.09 },
  { n: 'A4', b: 7.0, d: 1.0, v: 0.12 },
  { n: 'G4', b: 8.0, d: 1.0, v: 0.11 },
  { n: 'D5', b: 9.0, d: 1.0, v: 0.13 },
  { n: 'C5', b: 10.0, d: 2.0, v: 0.12 },
  { n: 'G3', b: 7.0, d: 2.8, v: 0.035, pad: true },
  { n: 'B3', b: 7.0, d: 2.8, v: 0.025, pad: true },
  { n: 'C4', b: 10.0, d: 2.0, v: 0.035, pad: true },
  { n: 'E4', b: 10.0, d: 2.0, v: 0.028, pad: true },

  // Happy birthday dear Siriii
  { n: 'G4', b: 12.0, d: 0.75, v: 0.11 },
  { n: 'G4', b: 12.75, d: 0.25, v: 0.09 },
  { n: 'G5', b: 13.0, d: 1.0, v: 0.13 },
  { n: 'E5', b: 14.0, d: 1.0, v: 0.12 },
  { n: 'C5', b: 15.0, d: 1.0, v: 0.12 },
  { n: 'B4', b: 16.0, d: 1.0, v: 0.11 },
  { n: 'A4', b: 17.0, d: 1.6, v: 0.11 },
  { n: 'C4', b: 13.0, d: 2.8, v: 0.035, pad: true },
  { n: 'G4', b: 13.0, d: 2.8, v: 0.022, pad: true },
  { n: 'A3', b: 16.0, d: 2.6, v: 0.035, pad: true },
  { n: 'F4', b: 16.0, d: 2.6, v: 0.025, pad: true },

  // Happy birthday to you
  { n: 'F5', b: 19.0, d: 0.75, v: 0.12 },
  { n: 'F5', b: 19.75, d: 0.25, v: 0.09 },
  { n: 'E5', b: 20.0, d: 1.0, v: 0.12 },
  { n: 'C5', b: 21.0, d: 1.0, v: 0.12 },
  { n: 'D5', b: 22.0, d: 1.0, v: 0.12 },
  { n: 'C5', b: 23.0, d: 2.6, v: 0.13 },
  { n: 'G3', b: 20.0, d: 2.8, v: 0.035, pad: true },
  { n: 'C4', b: 23.0, d: 2.6, v: 0.038, pad: true },
  { n: 'E4', b: 23.0, d: 2.6, v: 0.028, pad: true }
];

const BEAT_SECONDS = 0.56;
const LOOP_LENGTH = 28.0; // beats, includes gentle breathing pause before loop

class BirthdaySoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.loopTimer = null;
    this.nextLoopTime = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.9;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.isMuted ? 0 : 0.72;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.isMuted ? 0 : 0.65;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playMusicBoxNote(freq, startTime, duration, volume, isPad = false) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const oscOver = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    if (isPad) {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      oscOver.type = 'triangle';
      oscOver.frequency.setValueAtTime(freq * 2, startTime);
      const overGain = this.ctx.createGain();
      overGain.gain.value = 0.08;

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.6);

      osc.connect(gain);
      oscOver.connect(overGain);
      overGain.connect(gain);
      gain.connect(this.musicGain);

      osc.start(startTime);
      oscOver.start(startTime);
      osc.stop(startTime + duration + 0.7);
      oscOver.stop(startTime + duration + 0.7);
      return;
    }

    // Celesta / music-box tine timbre
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    oscOver.type = 'triangle';
    oscOver.frequency.setValueAtTime(freq * 2, startTime);
    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(0.22, startTime);
    overGain.gain.exponentialRampToValueAtTime(0.01, startTime + Math.min(duration * 0.9, 0.75));

    const tail = Math.max(duration * 1.45, 0.95);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(volume * 0.45, startTime + 0.22);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + tail);

    osc.connect(gain);
    oscOver.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    oscOver.start(startTime);
    osc.stop(startTime + tail + 0.1);
    oscOver.stop(startTime + tail + 0.1);
  }

  schedulePhrase(baseTime) {
    MELODY_SEQ.forEach((item) => {
      const freq = NOTE_FREQS[item.n];
      if (!freq) return;
      this.playMusicBoxNote(
        freq,
        baseTime + item.b * BEAT_SECONDS,
        item.d * BEAT_SECONDS,
        item.v,
        Boolean(item.pad)
      );
    });
  }

  startMusic() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) {
      if (this.isMuted) this.setMuted(false);
      return;
    }
    this.isPlaying = true;
    this.isMuted = false;
    if (this.musicGain) {
      this.musicGain.gain.cancelScheduledValues(ctx.currentTime);
      this.musicGain.gain.setTargetAtTime(0.72, ctx.currentTime, 0.12);
    }
    if (this.sfxGain) {
      this.sfxGain.gain.cancelScheduledValues(ctx.currentTime);
      this.sfxGain.gain.setTargetAtTime(0.65, ctx.currentTime, 0.1);
    }

    this.nextLoopTime = ctx.currentTime + 0.1;
    this.schedulePhrase(this.nextLoopTime);
    const loopMs = LOOP_LENGTH * BEAT_SECONDS * 1000;

    const tick = () => {
      if (!this.isPlaying || !this.ctx) return;
      this.nextLoopTime = Math.max(this.nextLoopTime + LOOP_LENGTH * BEAT_SECONDS, this.ctx.currentTime + 0.08);
      this.schedulePhrase(this.nextLoopTime);
      this.loopTimer = window.setTimeout(tick, loopMs);
    };
    this.loopTimer = window.setTimeout(tick, loopMs);
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.ctx || !this.musicGain || !this.sfxGain) return;
    const targetMusic = muted ? 0.0 : 0.72;
    const targetSfx = muted ? 0.0 : 0.65;
    this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicGain.gain.setTargetAtTime(targetMusic, this.ctx.currentTime, 0.08);
    this.sfxGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.sfxGain.gain.setTargetAtTime(targetSfx, this.ctx.currentTime, 0.08);
  }

  toggle() {
    if (!this.isPlaying) {
      this.startMusic();
      return true;
    }
    const nextMuted = !this.isMuted;
    this.setMuted(nextMuted);
    return !nextMuted;
  }

  playTone(freq, delay, duration, volume = 0.08, type = 'sine') {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(start);
    osc.stop(start + duration + 0.05);
  }

  // Sparkle ascending chime for YES, Wishes, Surprise, and Gift
  playSparkleChime() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((f, i) => {
      this.playTone(f, i * 0.065, 0.65, 0.075, 'sine');
    });
  }

  // Playful soft bounce for escaping NO button
  playSoftDodge() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const start = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, start);
    osc.frequency.exponentialRampToValueAtTime(510, start + 0.09);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.06, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(start);
    osc.stop(start + 0.16);
  }

  // Gentle paper pop / shimmer for gift & envelope
  playPaperOpen() {
    this.playTone(392.0, 0, 0.35, 0.06, 'triangle');
    this.playTone(587.33, 0.09, 0.45, 0.065, 'sine');
    this.playTone(880.0, 0.18, 0.65, 0.06, 'sine');
  }

  // Soft blow-out puff + wishing chime for cake candles
  playCandleBlow() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;

    // Gentle filtered breath noise
    const bufLen = Math.floor(ctx.sampleRate * 0.38);
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(680, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(280, ctx.currentTime + 0.36);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.38);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(ctx.currentTime);

    window.setTimeout(() => this.playSparkleChime(), 160);
  }

  playCutePop() {
    this.playTone(587.33, 0, 0.18, 0.055, 'sine');
    this.playTone(783.99, 0.06, 0.25, 0.055, 'sine');
  }

  // Soft celebratory rocket whoosh for crackers animation
  playRocketWhoosh() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.26);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.035, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  // Gentle firework / cracker burst pop + shimmer
  playCrackerBurst() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return;
    const now = ctx.currentTime;

    const bufLen = Math.floor(ctx.sampleRate * 0.28);
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufLen, 1.8);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(280, now + 0.26);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(now);

    // Subtle sparkle crackle ping
    const shimmer = [880, 1174.66, 1567.98][Math.floor(Math.random() * 3)];
    this.playTone(shimmer, 0.04, 0.24, 0.028, 'sine');
  }
}

export const soundEngine = new BirthdaySoundEngine();
