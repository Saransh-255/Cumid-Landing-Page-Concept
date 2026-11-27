import React, { useState, useEffect } from 'react';
import { NOTEPADS } from './data/notepads';
import Navbar from './components/Navbar';
import Notepad3DViewer from './components/Notepad3DViewer';
import ProductInfoCard from './components/ProductInfoCard';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpenCover, setIsOpenCover] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [isWritingMode, setIsWritingMode] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [preorderedName, setPreorderedName] = useState(null);

  const activeNotepad = NOTEPADS[activeIndex];

  // Helper to toggle cover and ensure writing mode is off when closed
  const handleToggleCover = () => {
    setIsOpenCover((prev) => {
      const next = !prev;
      if (!next) {
        setIsWritingMode(false);
      }
      return next;
    });
  };

  // Always toggle off "Take a note" when the notepad is in closed state
  useEffect(() => {
    if (!isOpenCover) {
      setIsWritingMode(false);
    }
  }, [isOpenCover]);

  // Global keyboard shortcuts (Left/Right arrows for carousel, Spacebar to flip cover, Enter to start)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Do not intercept if user is typing in any input field
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (!hasEntered) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setHasEntered(true);
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => Math.min(NOTEPADS.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        handleToggleCover();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasEntered]);

  const handlePreorder = () => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#10b981', '#1c1c1a', '#f59e0b', '#ffffff'],
    });
    setPreorderedName(activeNotepad.name);
    setTimeout(() => setPreorderedName(null), 4000);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f7f4ee] text-[#1c1c1a] flex flex-col justify-between relative select-none">
      {/* Top Navbar: Brand logo & name always visible, nav links slide in when entered */}
      <Navbar hasEntered={hasEntered} onLogoClick={() => setHasEntered(false)} />

      {/* Main Stage: Welcome Hero & 3D Carousel Viewport */}
      <main className="flex-1 w-full relative min-h-0 flex items-center justify-center overflow-hidden">
        {/*
          Smoothly Transitioning Editorial Typography:
          - Initial Welcome state: centered prominently on screen with primary "Preorder your diary" CTA button.
          - Entered 3D Carousel state: glides smoothly to middle-left behind the 3D renders.
          - Uses Framer Motion animate props (x, y, left, top) to prevent Tailwind transform resets.
        */}
        <motion.div
          animate={{
            left: hasEntered ? 'clamp(1.25rem, 3.5vw, 3.5rem)' : '50%',
            x: hasEntered ? 0 : '-50%',
            top: hasEntered ? '42%' : '44%',
            y: '-50%',
            zIndex: hasEntered ? 0 : 20,
          }}
          transition={{
            duration: 0.85,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`absolute select-none w-full px-6 flex flex-col items-start ${
            hasEntered
              ? 'pointer-events-none max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl'
              : 'pointer-events-auto max-w-lg sm:max-w-xl'
          }`}
        >
          <motion.p
            animate={{
              fontSize: hasEntered ? '0.75rem' : '0.8125rem',
              letterSpacing: '0.25em',
            }}
            transition={{ duration: 0.7 }}
            className="font-mono uppercase text-[#544169] font-medium mb-1.5 sm:mb-2.5"
          >
            POCKET DIARIES BY CUMID
          </motion.p>

          <motion.h1
            animate={{
              fontSize: hasEntered ? 'clamp(2.25rem, 4.5vw, 3.85rem)' : 'clamp(2.75rem, 6vw, 5.25rem)',
              lineHeight: 1.04,
            }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-bold tracking-tight text-[#1c1c1a]"
          >
            Small diaries.
          </motion.h1>

          <motion.h2
            animate={{
              fontSize: hasEntered ? 'clamp(2.25rem, 4.5vw, 3.85rem)' : 'clamp(2.75rem, 6vw, 5.25rem)',
              lineHeight: 1.07,
            }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-editorial italic text-[#422c59] mt-0.5 sm:mt-1.5"
          >
            A little more you.
          </motion.h2>

          {/* Welcome Primary CTA Button */}
          <AnimatePresence>
            {!hasEntered && (
              <motion.button
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                onClick={() => setHasEntered(true)}
                className="mt-8 sm:mt-10 px-8 py-4 rounded-full bg-[#1c1c1a] hover:bg-[#333330] text-[#f7f4ee] text-xs sm:text-sm font-mono uppercase tracking-widest flex items-center gap-3 transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer pointer-events-auto"
              >
                <span>Preorder your diary</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>

        {/* 3D Notepad Viewport: pre-rendered for instant 120fps entry without shader compilation hitch */}
        <motion.div
          initial={false}
          animate={{
            opacity: hasEntered ? 1 : 0,
            scale: hasEntered ? 1 : 0.94,
            pointerEvents: hasEntered ? 'auto' : 'none',
          }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="w-full h-full"
        >
          <Notepad3DViewer
            activeIndex={activeIndex}
            onSelectIndex={setActiveIndex}
            isOpenCover={isOpenCover}
            onToggleCover={handleToggleCover}
            autoRotate={autoRotate}
            onToggleAutoRotate={() => setAutoRotate((prev) => !prev)}
            isWritingMode={isWritingMode}
            onToggleWritingMode={(val) => {
              const nextVal = typeof val === 'boolean' ? val : !isWritingMode;
              setIsWritingMode(nextVal);
              if (nextVal) setIsOpenCover(true);
            }}
          />
        </motion.div>
      </main>

      {/* Bottom Minimal Footer & Controls: Slides into view upon entering */}
      <motion.footer
        initial={false}
        animate={{
          opacity: hasEntered ? 1 : 0,
          y: hasEntered ? 0 : 25,
          pointerEvents: hasEntered ? 'auto' : 'none',
        }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        className="w-full px-6 sm:px-12 py-4 sm:py-5 border-t border-[#1c1c1a]/10 bg-transparent z-30"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-end justify-between gap-4">
          {/* Modular Product Info & Preorder Card */}
          <ProductInfoCard
            activeNotepad={activeNotepad}
            isExpanded={isExpanded}
            onToggleExpand={() => setIsExpanded((prev) => !prev)}
            isWritingMode={isWritingMode}
            onToggleWritingMode={() => {
              setIsWritingMode((prev) => {
                const nextVal = !prev;
                if (nextVal) setIsOpenCover(true);
                return nextVal;
              });
            }}
            onPreorder={handlePreorder}
            preorderedName={preorderedName}
          />

          {/* Edition Pagination Indicators */}
          <div className="flex items-center gap-3 self-center lg:self-end">
            <span className="text-xs font-mono tracking-widest text-[#1c1c1a]/60">
              0{activeIndex + 1} / 0{NOTEPADS.length}
            </span>
            <div className="flex items-center gap-1.5">
              {NOTEPADS.map((pad, idx) => (
                <button
                  key={pad.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`transition-all duration-300 rounded-full ${
                    idx === activeIndex
                      ? 'w-7 h-2 bg-[#1c1c1a]'
                      : 'w-2 h-2 bg-[#1c1c1a]/25 hover:bg-[#1c1c1a]/60'
                  }`}
                  aria-label={`View ${pad.name}`}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
