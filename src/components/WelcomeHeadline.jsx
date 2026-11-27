import React, { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * Editorial Headline Component.
 * - Statically placed on the middle-left with zero entering transition or movement.
 * - CTA button is positioned absolutely below the text block so its appearance/exit
 *   never alters the container height or causes a vertical sub-pixel shift.
 */
const WelcomeHeadline = memo(function WelcomeHeadline({ hasEntered, onEnter }) {
  return (
    <div
      style={{
        left: 'clamp(20px, 3.5vw, 48px)',
        top: '40vh',
        transform: 'translateY(-50%)',
        zIndex: hasEntered ? 0 : 20,
      }}
      className={`absolute select-none w-full px-6 flex flex-col items-start max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl ${
        hasEntered ? 'pointer-events-none' : 'pointer-events-auto'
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

      {/* Welcome Primary CTA Button: positioned absolutely below text block so container height is invariant */}
      <AnimatePresence>
        {!hasEntered && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-full left-6 mt-8 sm:mt-10"
          >
            <button
              onClick={onEnter}
              className="px-8 py-4 rounded-full bg-[#1c1c1a] hover:bg-[#333330] text-[#f7f4ee] text-xs sm:text-sm font-mono uppercase tracking-widest flex items-center gap-3 transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto"
            >
              <span>Preorder your diary</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default WelcomeHeadline;
