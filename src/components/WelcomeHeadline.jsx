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
        left: 'clamp(24px, 4vw, 56px)',
        top: '40vh',
        transform: 'translateY(-50%)',
        zIndex: hasEntered ? 0 : 20,
      }}
      className={`absolute select-none flex flex-col items-start ${
        hasEntered ? 'hidden md:flex pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      <p className="text-[11px] sm:text-xs md:text-sm font-sans tracking-[0.2em] uppercase text-[#534a56] font-medium mb-1.5 sm:mb-2 whitespace-nowrap">
        POCKET DIARIES BY CUMID
      </p>

      <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.75rem] font-sans font-bold tracking-[-0.04em] text-[#000000] leading-[0.94] whitespace-nowrap">
        Small diaries.
      </h1>

      <h2 className="font-editorial-italic font-medium text-3xl sm:text-5xl md:text-6xl lg:text-[4.75rem] text-[#3c2b55] leading-[1.02] mt-1 tracking-[-0.015em] whitespace-nowrap">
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
            className="absolute top-full left-0 mt-6 sm:mt-10"
          >
            <button
              onClick={onEnter}
              className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#1c1c1a] hover:bg-[#333330] text-[#f7f4ee] text-xs sm:text-sm font-mono uppercase tracking-wider sm:tracking-widest flex items-center gap-2.5 sm:gap-3 transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto whitespace-nowrap"
            >
              <span className="whitespace-nowrap">Preorder your diary</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default WelcomeHeadline;
