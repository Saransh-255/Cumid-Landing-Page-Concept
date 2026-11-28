import React, { useState, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'shop', href: '#shop' },
  { label: 'collections', href: '#collections' },
  { label: 'our story', href: '#story' },
  { label: 'Journal', href: '#journal' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Careers', href: '#careers' },
];

const Navbar = memo(function Navbar({ hasEntered, onLogoClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full px-4 sm:px-12 py-3 sm:py-4 flex items-center justify-between border-b border-[#1c1c1a]/10 bg-transparent z-30 select-none relative">
      {/* Brand Logo & Name */}
      <button
        onClick={onLogoClick}
        className="flex items-center gap-2.5 hover:opacity-85 transition-opacity cursor-pointer text-left"
        aria-label="Cumid Atelier Home"
      >
        <img
          src="/logo.png"
          alt="Cumid Logo"
          className="h-8 sm:h-10 w-auto object-contain"
        />
        <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#1c1c1a]">
          Cumid
        </span>
      </button>

      {/* Nav Links: gracefully reveals when entered on desktop */}
      <motion.nav
        initial={false}
        animate={{
          opacity: hasEntered ? 1 : 0,
          y: hasEntered ? 0 : -8,
          pointerEvents: hasEntered ? 'auto' : 'none',
        }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="hidden md:flex items-center gap-7 lg:gap-9 text-xs uppercase tracking-widest text-[#1c1c1a]/80 font-medium"
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => e.preventDefault()}
            className="hover:text-[#1c1c1a] hover:underline underline-offset-4 decoration-[#1c1c1a]/40 transition-colors"
          >
            {link.label}
          </a>
        ))}
      </motion.nav>

      {/* Mobile Menu Toggle Button */}
      {hasEntered && (
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-[#1c1c1a] hover:bg-black/5 transition-colors"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      )}

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {hasEntered && mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-[#f7f4ee]/95 backdrop-blur-md border-b border-[#1c1c1a]/10 py-4 px-6 flex flex-col gap-3 shadow-lg z-40 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                }}
                className="text-xs uppercase tracking-widest text-[#1c1c1a]/80 hover:text-[#1c1c1a] font-medium py-1.5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
});

export default Navbar;
