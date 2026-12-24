import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => setVisible(false), 950);
    const finishTimer = window.setTimeout(() => onComplete(), 1450);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#222222] text-white"
          aria-hidden="true"
        >
          {/* Architectural grid hairlines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(219,218,215,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(219,218,215,0.06)_1px,transparent_1px)] bg-[size:72px_72px]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-0 right-0 top-1/2 h-px origin-left bg-[#DBDAD7]/15"
          />
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 w-px origin-top bg-[#DBDAD7]/15"
          />
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(219,218,215,0.12),rgba(219,218,215,0.07)_50%,transparent_72%)] blur-2xl" />

          <div className="relative flex flex-col items-center gap-6 px-6">
            <motion.img
              src="/assets/nslab-mark-white.png"
              alt=""
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="h-24 w-auto select-none sm:h-28"
            />
            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#DBDAD7]"
              />
            </div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.22, duration: 0.4 }}
              className="font-display text-[11px] uppercase tracking-[0.3em] text-[#A3A29E]"
            >
              Entering The Lab
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
