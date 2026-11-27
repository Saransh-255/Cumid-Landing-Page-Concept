import React from 'react';
import { Pen, BookOpen, RotateCw, RotateCcw } from 'lucide-react';

/**
 * Top-right minimal controls: Pen toggle, Flip Open, 360 Rotate, Reset Angle.
 */
export default function ViewerControls({
  isWritingMode,
  onToggleWritingMode,
  isOpenCover,
  onToggleCover,
  autoRotate,
  onToggleAutoRotate,
  onResetView,
}) {
  return (
    <div className="absolute top-4 right-4 sm:right-8 flex items-center gap-2 z-20">
      {/* 0.5mm Pen Mode Button */}
      <button
        onClick={onToggleWritingMode}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all border ${
          isWritingMode
            ? 'bg-[#1c1c1a] text-[#f7f4ee] border-[#1c1c1a] shadow-sm'
            : 'bg-white/70 text-[#1c1c1a] border-[#1c1c1a]/15 hover:bg-white hover:border-[#1c1c1a]/40'
        }`}
        title="Test out notepad with 0.5mm pen"
      >
        <Pen className="w-3.5 h-3.5" />
        <span>{isWritingMode ? 'Pen Active' : '0.5mm Pen'}</span>
      </button>

      {/* Flip Cover Open / Close */}
      <button
        onClick={onToggleCover}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-all border ${
          isOpenCover
            ? 'bg-[#1c1c1a] text-[#f7f4ee] border-[#1c1c1a]'
            : 'bg-white/70 text-[#1c1c1a] border-[#1c1c1a]/15 hover:bg-white hover:border-[#1c1c1a]/40'
        }`}
        title="Flip open notepad"
      >
        <BookOpen className="w-3.5 h-3.5" />
        <span>{isOpenCover ? 'Close' : 'Flip Open'}</span>
      </button>

      {/* 360° Auto-Rotate */}
      <button
        onClick={onToggleAutoRotate}
        className={`p-1.5 rounded-full transition-all border ${
          autoRotate
            ? 'bg-[#1c1c1a] text-[#f7f4ee] border-[#1c1c1a]'
            : 'bg-white/70 text-[#1c1c1a] border-[#1c1c1a]/15 hover:bg-white hover:border-[#1c1c1a]/40'
        }`}
        title="360° rotation"
      >
        <RotateCw className="w-3.5 h-3.5" />
      </button>

      {/* Reset View */}
      <button
        onClick={onResetView}
        className="p-1.5 rounded-full bg-white/70 text-[#1c1c1a] border border-[#1c1c1a]/15 hover:bg-white hover:border-[#1c1c1a]/40 transition-all"
        title="Reset viewing angle"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
