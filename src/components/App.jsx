import React, { useState, useEffect, useCallback, useRef } from 'react';
import { NOTEPADS } from '../data/notepads';
import Navbar from './Navbar';
import WelcomeHeadline from './WelcomeHeadline';
import Notepad3DViewer from './Notepad3DViewer';
import ProductInfoCard from './ProductInfoCard';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpenCover, setIsOpenCover] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [isWritingMode, setIsWritingMode] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [preorderedName, setPreorderedName] = useState(null);
  const preorderTimeoutRef = useRef(null);

  const activeNotepad = NOTEPADS[activeIndex];

  // Memoized enter handler
  const handleEnter = useCallback(() => {
    setHasEntered(true);
  }, []);

  const handleLogoClick = useCallback(() => {
    setHasEntered(false);
  }, []);

  // Helper to toggle cover and ensure writing mode is synchronized
  const handleToggleCover = useCallback(() => {
    setIsOpenCover((prev) => {
      if (prev) {
        setIsWritingMode(false);
      }
      return !prev;
    });
  }, []);

  const handleToggleAutoRotate = useCallback(() => {
    setAutoRotate((prev) => !prev);
  }, []);

  const handleToggleWritingMode = useCallback((val) => {
    setIsWritingMode((prev) => {
      const nextVal = typeof val === 'boolean' ? val : !prev;
      if (nextVal) {
        setIsOpenCover(true);
      }
      return nextVal;
    });
  }, []);

  const handleToggleExpand = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const handleSelectIndex = useCallback((newIndex) => {
    setActiveIndex((prev) => {
      if (prev !== newIndex) {
        setIsOpenCover(false);
      }
      return newIndex;
    });
  }, []);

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
        handleSelectIndex(Math.min(NOTEPADS.length - 1, activeIndex + 1));
      } else if (e.key === 'ArrowLeft') {
        handleSelectIndex(Math.max(0, activeIndex - 1));
      } else if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        handleToggleCover();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasEntered, activeIndex, handleSelectIndex, handleToggleCover]);

  // Clean preorder trigger with timer cleanup
  const handlePreorder = useCallback(() => {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#10b981', '#1c1c1a', '#f59e0b', '#ffffff'],
    });
    setPreorderedName(activeNotepad.name);

    if (preorderTimeoutRef.current) {
      clearTimeout(preorderTimeoutRef.current);
    }
    preorderTimeoutRef.current = setTimeout(() => {
      setPreorderedName(null);
    }, 4000);
  }, [activeNotepad.name]);

  useEffect(() => {
    return () => {
      if (preorderTimeoutRef.current) {
        clearTimeout(preorderTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="h-screen h-[100dvh] w-screen overflow-hidden bg-[#f7f4ee] text-[#1c1c1a] flex flex-col justify-between relative select-none">
      {/* Top Navbar: Brand logo & name always visible, nav links slide in when entered */}
      <Navbar hasEntered={hasEntered} onLogoClick={handleLogoClick} />

      {/* Main Stage: Welcome Hero & 3D Carousel Viewport */}
      {/* Fixed bottom margin matches the collapsed drawer height, keeping 3D canvas dimensions 100% constant regardless of drawer expansion */}
      <main className="flex-1 w-full relative min-h-0 flex items-center justify-center overflow-hidden mb-[205px] lg:mb-[145px]">
        {/*
          Smoothly Transitioning Editorial Typography:
          - Initial Welcome state: centered prominently on screen with primary "Preorder your diary" CTA button.
          - Entered 3D Carousel state: sits smoothly at middle-left without overlapping 3D renders.
          - Wrapped in React.memo and isolated from activeIndex, so it is 100% frozen once entered.
        */}
        <WelcomeHeadline hasEntered={hasEntered} onEnter={handleEnter} />

        {/* 3D Notepad Viewport: transitions up from below screen boundary upon entering */}
        <motion.div
          initial={false}
          animate={{
            y: hasEntered ? 0 : '100vh',
            opacity: hasEntered ? 1 : 0,
            scale: hasEntered ? 1 : 0.98,
            pointerEvents: hasEntered ? 'auto' : 'none',
          }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full"
        >
          <Notepad3DViewer
            activeIndex={activeIndex}
            onSelectIndex={handleSelectIndex}
            isOpenCover={isOpenCover}
            onToggleCover={handleToggleCover}
            autoRotate={autoRotate}
            onToggleAutoRotate={handleToggleAutoRotate}
            isWritingMode={isWritingMode}
            onToggleWritingMode={handleToggleWritingMode}
          />
        </motion.div>
      </main>

      {/* Bottom Minimal Footer & Controls: Absolutely positioned overlay so expanding product card never resizes the 3D WebGL stage */}
      <motion.footer
        initial={false}
        animate={{
          opacity: hasEntered ? 1 : 0,
          y: hasEntered ? 0 : '100vh',
          pointerEvents: hasEntered ? 'auto' : 'none',
        }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.04 }}
        style={{
          paddingBottom: 'max(1.25rem, calc(0.75rem + env(safe-area-inset-bottom, 0px)))',
        }}
        className="absolute bottom-0 left-0 w-full px-4 sm:px-12 pt-2.5 sm:pt-4 bg-transparent z-30 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-end justify-between gap-4 pointer-events-auto">
          {/* Modular Product Info & Preorder Card */}
          <ProductInfoCard
            activeNotepad={activeNotepad}
            isExpanded={isExpanded}
            onToggleExpand={handleToggleExpand}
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
                  onClick={() => handleSelectIndex(idx)}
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
