import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const photos = [
  '-1.webp', '0.webp', '1.webp', '2.webp', '3.webp', 
  '4.webp', '5.webp', '6.webp', '7.webp', '8.webp'
];

const PhotoSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = next, -1 = prev
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Initial check
    setIsMobile(window.innerWidth < 768);
    
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Preloading images to cache them as soon as the overlay/gallery is shown
  useEffect(() => {
    photos.forEach((photo) => {
      const img = new Image();
      img.src = `/photos/${photo}`;
    });
  }, []);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
    }),
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + photos.length) % photos.length);
  };

  const onDragEnd = (e, { offset, velocity }) => {
    const swipe = Math.abs(offset.x) > 50 && Math.abs(velocity.x) > 500;
    if (swipe && offset.x > 0) {
      paginate(-1);
    } else if (swipe && offset.x < 0) {
      paginate(1);
    }
  };

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '1rem',
    }}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={onDragEnd}
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.4 },
            scale: { duration: 0.4 }
          }}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            touchAction: 'none',
          }}
        >
          <img
            src={`/photos/${photos[currentIndex]}`}
            alt={`Post ${currentIndex}`}
            style={{
              maxWidth: '95%',
              maxHeight: '75vh',
              borderRadius: '12px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
              objectFit: 'contain',
              userSelect: 'none',
              pointerEvents: 'none',
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div style={{
        position: 'absolute',
        bottom: isMobile ? 'max(4rem, 10vh)' : '2rem', // Higher offset on mobile for visibility
        left: '0',
        right: '0',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: isMobile ? '1.5rem' : '3rem',
        zIndex: 50,
        padding: '0 1rem',
      }}>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
          whileTap={{ scale: 0.9 }}
          onClick={() => paginate(-1)}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: 'white',
            cursor: 'pointer',
            padding: isMobile ? '0.7rem' : '1rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          <ChevronLeft size={isMobile ? 24 : 32} />
        </motion.button>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: isMobile ? '0.9rem' : '1rem',
          fontWeight: 500,
          opacity: 0.9,
          color: 'white',
          textShadow: '0 2px 4px rgba(0,0,0,0.5)',
          minWidth: '70px',
          justifyContent: 'center',
          backgroundColor: 'rgba(0,0,0,0.3)',
          padding: '0.4rem 0.8rem',
          borderRadius: '20px',
          backdropFilter: 'blur(4px)',
        }}>
          {currentIndex + 1} / {photos.length}
        </div>

        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
          whileTap={{ scale: 0.9 }}
          onClick={() => paginate(1)}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: 'white',
            cursor: 'pointer',
            padding: isMobile ? '0.7rem' : '1rem',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          <ChevronRight size={isMobile ? 24 : 32} />
        </motion.button>
      </div>
    </div>
  );
};

export default PhotoSlider;
