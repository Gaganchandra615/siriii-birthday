import React, { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';

import teddyWelcomeImg from './assets/teddy-welcome.jpg';
import teddyHappyImg from './assets/teddy-happy.jpg';
import teddyHeartImg from './assets/teddy-heart.jpg';
import cakeImg from './assets/pastel-cake.jpg';
import balloonsImg from './assets/pastel-balloons.jpg';
import bouquetImg from './assets/pastel-bouquet.jpg';
import siriiiLavenderImg from './assets/siriii-lavender.jpg';
import siriiiBwImg from './assets/siriii-bw.jpg';
import siriiiPinkImg from './assets/siriii-pink.jpg';

import { MusicToggle } from './components/DecorativeAccents';
import AmbientBackground from './components/AmbientBackground';
import CountdownGate from './components/CountdownGate';
import WelcomeScreen from './components/WelcomeScreen';
import GiftScreen from './components/GiftScreen';
import BirthdayHero from './components/BirthdayHero';
import SiriiiGallery from './components/SiriiiGallery';
import InteractiveSurprises from './components/InteractiveSurprises';
import PersonalLetter from './components/PersonalLetter';
import BirthdayCake from './components/BirthdayCake';
import FinalScreen from './components/FinalScreen';
import { soundEngine } from './utils/audio';

export default function App() {
  // Starts on the 1st-screen Countdown Gate → Crackers Fireworks → Welcome → Gift → Celebration
  const [stage, setStage] = useState('countdown'); // 'countdown' | 'welcome' | 'gift' | 'celebration'
  const [musicPlaying, setMusicPlaying] = useState(false);

  const handleMusicToggle = () => {
    const playingNow = soundEngine.toggle();
    setMusicPlaying(playingNow);
  };

  const handleCountdownEnter = () => {
    setMusicPlaying(!soundEngine.isMuted && soundEngine.isPlaying);
    setStage('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAcceptWelcome = () => {
    setMusicPlaying(!soundEngine.isMuted && soundEngine.isPlaying);
    setStage('gift');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGiftOpened = () => {
    setStage('celebration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setStage('countdown');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Preload all watercolor illustrations & photos so transitions feel seamless
  useEffect(() => {
    [
      teddyWelcomeImg,
      teddyHappyImg,
      teddyHeartImg,
      cakeImg,
      balloonsImg,
      bouquetImg,
      siriiiLavenderImg,
      siriiiBwImg,
      siriiiPinkImg
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-canvas">
        {/* Dreamy animated pastel watercolor backdrop */}
        <AmbientBackground />

        {/* Always-accessible delicate music ON/OFF toggle */}
        <MusicToggle isPlaying={musicPlaying} onToggle={handleMusicToggle} />

        <AnimatePresence mode="wait">
          {stage === 'countdown' && (
            <CountdownGate
              key="screen-countdown"
              teddyWelcomeImg={teddyWelcomeImg}
              teddyHappyImg={teddyHappyImg}
              bouquetImg={bouquetImg}
              onEnter={handleCountdownEnter}
            />
          )}

          {stage === 'welcome' && (
            <WelcomeScreen
              key="screen-welcome"
              teddyWelcomeImg={teddyWelcomeImg}
              teddyHappyImg={teddyHappyImg}
              bouquetImg={bouquetImg}
              onAccept={handleAcceptWelcome}
            />
          )}

          {stage === 'gift' && (
            <GiftScreen
              key="screen-gift"
              bouquetImg={bouquetImg}
              onOpenComplete={handleGiftOpened}
            />
          )}

          {stage === 'celebration' && (
            <motion.main
              key="screen-celebration"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              style={{ position: 'relative', zIndex: 2 }}
            >
              <BirthdayHero
                balloonsImg={balloonsImg}
                bouquetImg={bouquetImg}
                teddyHappyImg={teddyHappyImg}
                cakeImg={cakeImg}
              />

              <SiriiiGallery
                lavenderImg={siriiiLavenderImg}
                bwImg={siriiiBwImg}
                pinkImg={siriiiPinkImg}
              />

              <InteractiveSurprises
                teddyWelcomeImg={teddyWelcomeImg}
                teddyHappyImg={teddyHappyImg}
              />

              <PersonalLetter bouquetImg={bouquetImg} />

              <BirthdayCake cakeImg={cakeImg} />

              <FinalScreen
                teddyHeartImg={teddyHeartImg}
                bouquetImg={bouquetImg}
                balloonsImg={balloonsImg}
                onReplay={handleReplay}
              />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
