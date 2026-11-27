import React from 'react';

export default function Navbar() {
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
      {/* Brand Logo replacing "Cumid" text */}
      <a
        href="/"
        className="flex items-center gap-2.5 hover:opacity-85 transition-opacity"
        aria-label="Cumid Atelier Home"
      >
        <img
          src="/logo.png"
          alt="Cumid Logo"
          className="h-9 sm:h-10 w-auto object-contain"
        />
      </a>

      {/* Nav Links */}
      <nav className="hidden md:flex items-center gap-7 lg:gap-9 text-xs uppercase tracking-widest text-[#1c1c1a]/80 font-medium">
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
      </nav>
    </header>
  );
}
