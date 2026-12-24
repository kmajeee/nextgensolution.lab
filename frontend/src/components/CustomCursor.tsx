import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 360, damping: 28, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setIsHovering(
        Boolean(target?.closest('a, button, input, select, textarea, [data-cursor="hover"]'))
      );
    };
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);
    const onLeave = () => {
      cursorX.set(-100);
      cursorY.set(-100);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, prefersReduced]);

  if (!enabled) return null;

  return (
    <div className="custom-cursor-layer pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovering ? 52 : 28,
          height: isHovering ? 52 : 28,
          scale: isPressed ? 0.85 : 1,
          borderColor: isHovering ? 'rgba(219,218,215,0.35)' : 'rgba(219,218,215,0.3)',
          backgroundColor: isHovering ? 'rgba(219,218,215,0.07)' : 'rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed left-0 top-0 rounded-full border backdrop-blur-[1px]"
      />
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: isHovering ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#DBDAD7] shadow-[0_0_10px_#DBDAD7]"
      />
    </div>
  );
};
