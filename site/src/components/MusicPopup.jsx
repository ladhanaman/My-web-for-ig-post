import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const MusicPopup = ({ onPlay }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 900,
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, type: 'spring' }}
        className="glass-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '1.2rem', fontWeight: 300, letterSpacing: '0.1rem', opacity: 0.8 }}>
          Tap to start the experience
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPlay}
          style={{
            background: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '80px',
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 30px rgba(255, 255, 255, 0.2)',
          }}
        >
          <Play size={40} fill="black" stroke="black" />
        </motion.button>

        <div style={{ fontSize: '0.9rem', opacity: 0.5, fontWeight: 300 }}>
          Background music will be played
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MusicPopup;
