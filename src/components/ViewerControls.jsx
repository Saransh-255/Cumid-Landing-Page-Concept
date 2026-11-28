import React, { memo } from 'react';
import { Pen, BookOpen, RotateCw, RotateCcw } from 'lucide-react';

/**
 * 3D Viewport Controls:
 * - Top-right: 360° Auto-Rotate & Reset Angle
 * - Bottom-middle: Primary "Take a note" and "Flip Open" actions
 */
const ViewerControls = memo(function ViewerControls({
  isWritingMode,
  onToggleWritingMode,
  isOpenCover,
  onToggleCover,
  autoRotate,
  onToggleAutoRotate,
  onResetView,
  controlsXPercent = 50,
}) {
  return (
    <>
      {/* Top-Right Secondary Controls: 360° Rotate & Reset View (Hidden when pen is active to prevent toolbar collision) */}
      {!isWritingMode && (
        <div className="absolute top-3 sm:top-4 right-3 sm:right-8 flex items-center gap-1.5 sm:gap-2 z-20">
          <button
            onClick={onToggleAutoRotate}
            className={`p-2 rounded-full transition-all border ${
              autoRotate
                ? 'bg-[#1c1c1a] text-[#f7f4ee] border-[#1c1c1a]'
                : 'bg-white/70 text-[#1c1c1a] border-[#1c1c1a]/15 hover:bg-white hover:border-[#1c1c1a]/40'
            }`}
            title="360° rotation"
            aria-label="360° rotation"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onResetView}
            className="p-2 rounded-full bg-white/70 text-[#1c1c1a] border border-[#1c1c1a]/15 hover:bg-white hover:border-[#1c1c1a]/40 transition-all"
            title="Reset viewing angle"
            aria-label="Reset viewing angle"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Primary Actions: Take a note & Flip Open */}
      <div
        style={{
          left: `${controlsXPercent}%`,
          transform: 'translateX(-50%)',
          transition: 'left 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="absolute bottom-3 sm:bottom-6 flex items-center gap-2 sm:gap-2.5 z-20"
      >
        {/* Take a note button: ONLY visible when notepad is open */}
        {isOpenCover && (
          <button
            onClick={onToggleWritingMode}
            className={`whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all border shadow-sm backdrop-blur-sm ${
              isWritingMode
                ? 'bg-[#1c1c1a] text-[#f7f4ee] border-[#1c1c1a]'
                : 'bg-white/85 text-[#1c1c1a] border-[#1c1c1a]/15 hover:bg-white hover:border-[#1c1c1a]/40 hover:scale-105 active:scale-95'
            }`}
            title="Take a note on notepad"
          >
            <Pen className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="whitespace-nowrap">{isWritingMode ? 'Pen Active' : 'Take a note'}</span>
          </button>
        )}

        {/* Flip Cover Open / Close */}
        <button
          onClick={onToggleCover}
          className={`whitespace-nowrap flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all border shadow-sm backdrop-blur-sm ${
            isOpenCover
              ? 'bg-[#1c1c1a] text-[#f7f4ee] border-[#1c1c1a]'
              : 'bg-white/85 text-[#1c1c1a] border-[#1c1c1a]/15 hover:bg-white hover:border-[#1c1c1a]/40 hover:scale-105 active:scale-95'
          }`}
          title="Flip open notepad"
        >
          <BookOpen className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="whitespace-nowrap">{isOpenCover ? 'Close' : 'Flip Open'}</span>
        </button>
      </div>
    </>
  );
});

export default ViewerControls;
