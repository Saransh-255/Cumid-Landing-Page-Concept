import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight, CheckCircle2, Pen } from 'lucide-react';

/**
 * Bottom expandable product info card: Title, description, pricing details, and preorder CTA.
 */
export default function ProductInfoCard({
  activeNotepad,
  isExpanded,
  onToggleExpand,
  isOpenCover,
  isWritingMode,
  onToggleWritingMode,
  onPreorder,
  preorderedName,
}) {
  return (
    <div className="w-full max-w-2xl bg-white/40 border border-[#1c1c1a]/10 rounded-2xl p-4 sm:p-5 shadow-sm backdrop-blur-sm">
      <div className="grid grid-cols-1 grid-rows-1">
        <AnimatePresence initial={false}>
          <motion.div
            key={activeNotepad.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="col-start-1 row-start-1 w-full"
          >
          {/* Header Row: Info on left, Action buttons on right */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 min-w-0 flex-1">
              {/* Category Tag & Preorder Status */}
              <div className="flex items-center gap-2.5 text-xs">
                <span className="text-[#1c1c1a]/60 font-medium">
                  {activeNotepad.tag}
                </span>
                <span className="text-[#1c1c1a]/30">•</span>
                <span className="text-emerald-700 font-medium flex items-center gap-1.5 text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  {activeNotepad.status}
                </span>
              </div>

              {/* Notebook Name */}
              <h1 className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#1c1c1a] truncate">
                {activeNotepad.name}
              </h1>

              {/* Small Description */}
              <p className="text-xs sm:text-sm text-[#1c1c1a]/70 font-light truncate">
                {activeNotepad.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex-shrink-0 self-start sm:self-center flex items-center gap-2">
              {isOpenCover && (
                <button
                  onClick={onToggleWritingMode}
                  className={`px-3 py-2 rounded-xl text-xs font-medium tracking-wide flex items-center gap-1.5 transition-all shadow-sm active:scale-95 border ${
                    isWritingMode
                      ? 'bg-[#1c1c1a] text-[#f7f4ee] border-[#1c1c1a]'
                      : 'bg-white text-[#1c1c1a] border-[#1c1c1a]/15 hover:bg-white/90'
                  }`}
                  title="Write on notepad with 0.5mm pen"
                >
                  <Pen className="w-3.5 h-3.5" />
                  <span>{isWritingMode ? 'Pen Active' : 'Take a note'}</span>
                </button>
              )}

              <button
                onClick={onToggleExpand}
                className={`px-4 py-2 rounded-xl text-xs font-medium tracking-wide flex items-center gap-2 transition-all shadow-sm active:scale-95 ${
                  isExpanded
                    ? 'bg-white text-[#1c1c1a] border border-[#1c1c1a]/20'
                    : 'bg-[#1c1c1a] text-[#f7f4ee] hover:bg-[#333330]'
                }`}
                aria-expanded={isExpanded}
              >
                <span>{isExpanded ? 'Hide Pricing' : 'View Pricing & Preorder'}</span>
                <motion.span
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </motion.span>
              </button>
            </div>
          </div>

          {/* Expandable Section: Revealed when CTA is clicked */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.26, ease: 'easeOut' }}
                className="overflow-hidden pt-3 mt-3 border-t border-[#1c1c1a]/10"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div>
                    {/* Price, MRP & Discount */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl sm:text-2xl font-bold font-mono-num text-[#1c1c1a]">
                        {activeNotepad.price}
                      </span>
                      <span className="text-xs font-mono-num text-[#1c1c1a]/50 line-through">
                        MRP {activeNotepad.mrp}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono-num font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        {activeNotepad.discount}
                      </span>
                    </div>

                    {/* Delivery Info */}
                    <p className="text-[11px] sm:text-xs text-[#1c1c1a]/65 mt-1">
                      {activeNotepad.deliveryInfo}
                    </p>
                  </div>

                  {/* Preorder Button */}
                  <div className="flex-shrink-0">
                    <button
                      onClick={onPreorder}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md active:scale-95"
                    >
                      <span>Preorder Edition</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>

                {/* Preorder Confirmation Toast */}
                {preorderedName && (
                  <div className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Preorder confirmed for <strong>{preorderedName}</strong>! Check your bag.</span>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  </div>
  );
}
