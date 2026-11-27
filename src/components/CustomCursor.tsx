import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isFinePointer, setIsFinePointer] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    setIsFinePointer(mediaQuery.matches);

    if (!mediaQuery.matches) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const actionable = target.closest('button, a, input, select, textarea, [data-cursor]');
      if (actionable) {
        setIsHovered(true);
        const label = actionable.getAttribute('data-cursor') || '';
        setCursorLabel(label);
      } else {
        setIsHovered(false);
        setCursorLabel('');
      }
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', moveCursor, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isFinePointer) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:flex items-center justify-center mix-blend-difference"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        animate={{
          width: cursorLabel ? 84 : isHovered ? 44 : 14,
          height: cursorLabel ? 84 : isHovered ? 44 : 14,
          backgroundColor: cursorLabel ? '#C5FF36' : isHovered ? 'rgba(197, 255, 54, 0.16)' : '#C5FF36',
          borderColor: '#C5FF36',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="rounded-full border border-acid flex items-center justify-center"
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] font-bold tracking-widest text-obsidian uppercase select-none">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
};

