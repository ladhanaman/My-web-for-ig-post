import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TerminalOverlay from './components/TerminalOverlay';
import MusicPopup from './components/MusicPopup';
import PhotoSlider from './components/PhotoSlider';

function App() {
  const [phase, setPhase] = useState('intro'); // 'intro', 'music-prompt', 'gallery'
  const audioRef = useRef(null);

  const startMusic = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 12;
      audioRef.current.play().catch(error => {
        console.error("Audio playback failed:", error);
      });
    }
    setPhase('gallery');
  };

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      height: '100dvh', // Modern dynamic viewport height
      backgroundColor: 'black', 
      position: 'relative',
      overflow: 'hidden'
    }}>
      <audio 
        ref={audioRef} 
        src="/music.mp3" 
        loop
      />

      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <TerminalOverlay 
            key="terminal"
            onComplete={() => setPhase('music-prompt')} 
          />
        )}

        {phase === 'music-prompt' && (
          <MusicPopup 
            key="music"
            onPlay={startMusic} 
          />
        )}

        {phase === 'gallery' && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            style={{ width: '100%', height: '100%' }}
          >
            <PhotoSlider />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
