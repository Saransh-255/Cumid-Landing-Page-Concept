import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const headlineVariants = {
  welcome: {
    left: '50%',
    x: '-50%',
    top: '44vh',
    y: '-50%',
    zIndex: 20,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  entered: {
    left: 'clamp(20px, 3.5vw, 48px)',
    x: '0%',
    top: '40vh',
    y: '-50%',
    zIndex: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Editorial Headline Component.
 * - Anchored to viewport coordinates (top: 40vh) so it is 100% frozen in place when switching notepads.
 * - Memoized to prevent any re-render when carousel state changes.
 */
const WelcomeHeadline = memo(function WelcomeHeadline({ hasEntered, onEnter }) {
  return (
    <motion.div
      variants={headlineVariants}
      initial={hasEntered ? 'entered' : 'welcome'}
      animate={hasEntered ? 'entered' : 'welcome'}
      className={`absolute select-none w-full px-6 flex flex-col items-start ${
        hasEntered
          ? 'pointer-events-none max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl'
          : 'pointer-events-auto max-w-lg sm:max-w-xl'
      }`}
    >
      <p className="text-[11px] sm:text-xs md:text-sm font-mono tracking-[0.25em] uppercase text-[#544169] font-medium mb-1.5 sm:mb-2.5">
        POCKET DIARIES BY CUMID
      </p>

      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-[#1c1c1a] leading-[1.04]">
        Small diaries.
      </h1>

      <h2 className="font-editorial italic text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] text-[#422c59] leading-[1.07] mt-0.5 sm:mt-1.5">
        A little more you.
      </h2>

      {/* Welcome Primary CTA Button */}
      <AnimatePresence>
        {!hasEntered && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onClick={onEnter}
            className="mt-8 sm:mt-10 px-8 py-4 rounded-full bg-[#1c1c1a] hover:bg-[#333330] text-[#f7f4ee] text-xs sm:text-sm font-mono uppercase tracking-widest flex items-center gap-3 transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto"
          >
            <span>Preorder your diary</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
});

export default WelcomeHeadline;
