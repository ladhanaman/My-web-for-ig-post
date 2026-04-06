import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TerminalOverlay = ({ onComplete }) => {
  const fullText = `There will be some photos just underneath this overlay!!!\nI will be posting it over in-kairos soon...\nJust let me know---> do you like it?`;
  const [displayText, setDisplayText] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsDone(true);
          onComplete();
        }, 4000); // 4s delay after typing finishes
      }
    }, 30); // Typing speed

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'black',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '2rem',
          }}
        >
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 'clamp(1.2rem, 5vw, 2.2rem)',
            fontWeight: '600',
            color: 'white',
            maxWidth: '1000px',
            lineHeight: '1.4',
            textAlign: 'center',
            whiteSpace: 'pre-wrap',
          }}>
            <span style={{ color: 'var(--terminal-green)', marginRight: '10px' }}>&gt;</span>
            {displayText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              style={{
                display: 'inline-block',
                width: '15px',
                height: '30px',
                backgroundColor: 'white',
                marginLeft: '5px',
                verticalAlign: 'baseline',
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TerminalOverlay;
