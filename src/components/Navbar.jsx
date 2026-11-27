import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar({ hasEntered, onLogoClick }) {
  const navLinks = [
    { label: 'shop', href: '#shop' },
    { label: 'collections', href: '#collections' },
    { label: 'our story', href: '#story' },
    { label: 'Journal', href: '#journal' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Careers', href: '#careers' },
  ];

  return (
    <header className="w-full px-6 sm:px-12 py-3.5 sm:py-4 flex items-center justify-between border-b border-[#1c1c1a]/10 bg-transparent z-30 select-none">
      {/* Brand Logo & Name */}
      <button
        onClick={onLogoClick}
        className="flex items-center gap-2.5 hover:opacity-85 transition-opacity cursor-pointer text-left"
        aria-label="Cumid Atelier Home"
      >
        <img
          src="/logo.png"
          alt="Cumid Logo"
          className="h-9 sm:h-10 w-auto object-contain"
        />
        <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#1c1c1a]">
          Cumid
        </span>
      </button>

      {/* Nav Links: gracefully reveals when entered */}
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
    </header>
  );
}
