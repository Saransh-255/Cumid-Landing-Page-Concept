import React, { useState, useEffect } from 'react';
import { NOTEPADS } from './data/notepads';
import Navbar from './components/Navbar';
import Notepad3DViewer from './components/Notepad3DViewer';
import ProductInfoCard from './components/ProductInfoCard';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function App() {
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

  // Global keyboard shortcuts (Left/Right arrows for carousel, Spacebar to flip cover)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Do not intercept if user is typing in any input field
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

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
  }, []);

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
      {/* Top Minimal Navbar */}
      <Navbar />

      {/* Center 3D Notepad Model (Focus of the Page) */}
      <main className="flex-1 w-full relative min-h-0 flex items-center justify-center">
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
      </main>

      {/* Bottom Minimal Footer & Controls */}
      <footer className="w-full px-6 sm:px-12 py-4 sm:py-5 border-t border-[#1c1c1a]/10 bg-transparent z-30">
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
      </footer>
    </div>
  );
}
