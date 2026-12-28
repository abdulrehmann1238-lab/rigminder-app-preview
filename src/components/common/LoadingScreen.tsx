import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RigMinderLogo } from './Logo';

export const LoadingScreen: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('rigminder_visited') === '1';
    const duration = prefersReduced ? 350 : hasVisited ? 650 : 1750;
    sessionStorage.setItem('rigminder_visited', '1');

    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.15 : 0.4, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F5F6F4] px-6"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 45%, rgba(227, 238, 243, 0.55) 0%, rgba(245, 246, 244, 1) 65%)',
          }}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center text-center"
          >
            <RigMinderLogo size="lg" />
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mt-4 text-sm sm:text-base text-[#73818A] font-medium tracking-wide"
            >
              Everything maintained. Nothing forgotten.
            </motion.p>

            {/* Slim animated loading indicator */}
            <div className="mt-7 w-44 h-1 rounded-full bg-[#E5E9E9] overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{
                  duration: prefersReduced ? 0.25 : 1.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full w-full bg-[#426F87] rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
