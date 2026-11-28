import React, { memo } from 'react';
import { Pen, Eraser, Trash2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PEN_COLORS } from '../constants/pen';

/**
 * Floating dock for the 0.5mm pen tools: color swatches, eraser, clear, done.
 */
const PenToolbar = memo(function PenToolbar({
  isWritingMode,
  penColor,
  onSelectColor,
  isEraser,
  onToggleEraser,
  onClearPage,
  onCloseWriting,
}) {
  return (
    <AnimatePresence>
      {isWritingMode && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="absolute top-2.5 sm:top-4 left-2 sm:left-8 bg-white/95 backdrop-blur-md border border-[#1c1c1a]/15 rounded-2xl px-2.5 sm:px-3.5 py-1.5 sm:py-2 shadow-lg flex items-center gap-1.5 sm:gap-3 z-30 select-none text-xs max-w-[calc(100vw-16px)]"
        >
          {/* Spec Pill */}
          <div className="flex items-center gap-1.5 sm:gap-2 pr-2 sm:pr-3 border-r border-[#1c1c1a]/15 text-[#1c1c1a] flex-shrink-0">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-600 animate-pulse" />
            <Pen className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#1c1c1a]" />
            <span className="font-mono font-medium text-[10px] sm:text-[11px] tracking-wider uppercase hidden min-[400px]:inline whitespace-nowrap">
              0.5mm
            </span>
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {PEN_COLORS.map((col) => {
              const isSelected = !isEraser && penColor === col.hex;
              return (
                <button
                  key={col.id}
                  onClick={() => onSelectColor(col.hex)}
                  className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full transition-transform ${
                    isSelected
                      ? 'scale-125 ring-2 ring-offset-2 ring-[#1c1c1a]'
                      : 'hover:scale-110 opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: col.hex }}
                  title={`0.5mm ${col.label}`}
                />
              );
            })}
          </div>

          {/* Eraser */}
          <button
            onClick={onToggleEraser}
            className={`p-1.5 rounded-lg border transition-all flex-shrink-0 ${
              isEraser
                ? 'bg-[#1c1c1a] text-[#f7f4ee] border-[#1c1c1a]'
                : 'bg-white/60 text-[#1c1c1a] border-[#1c1c1a]/15 hover:bg-white'
            }`}
            title="Eraser tool"
          >
            <Eraser className="w-3.5 h-3.5" />
          </button>

          {/* Clear Page */}
          <button
            onClick={onClearPage}
            className="p-1.5 rounded-lg bg-white/60 text-[#1c1c1a] border border-[#1c1c1a]/15 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-all flex-shrink-0"
            title="Clear notebook page"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          {/* Done Writing */}
          <button
            onClick={onCloseWriting}
            className="flex-shrink-0 px-2.5 sm:px-3 py-1 rounded-xl bg-[#1c1c1a] hover:bg-[#333330] text-[#f7f4ee] text-[11px] font-medium tracking-wide flex items-center gap-1 transition-all active:scale-95 whitespace-nowrap"
          >
            <Check className="w-3 h-3 stroke-[2.5]" />
            <span>Done</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default PenToolbar;
