import React, { useState } from 'react';
import { NAV_LINKS } from '../../data/navigation';

export default function NavBar({ isDark, onToggleDark }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header
      className="
        fixed top-0 left-0 w-full z-50
        flex flex-col
        bg-white/90 dark:bg-[#0f1512]/90
        backdrop-blur-md
        border-b border-[#bccac0]/30 dark:border-[#3f4d44]/40
      "
    >
      <div className="flex justify-between items-center px-gutter py-4 max-w-container-max mx-auto w-full">
        <a
          href="#"
          className="
            text-headline-sm font-bold tracking-tight
            text-primary dark:text-[#68dba9]
            no-underline
          "
        >
          Chaitra Financial
        </a>

        <nav className="hidden md:flex items-center gap-md" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="
                text-label-md font-medium
                text-secondary dark:text-[#bec6e0]
                hover:text-primary dark:hover:text-[#68dba9]
                transition-colors
              "
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-xs">
          <button
            type="button"
            onClick={onToggleDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="
              w-9 h-9 flex items-center justify-center rounded-lg
              text-secondary dark:text-[#bec6e0]
              hover:bg-[#eceef0] dark:hover:bg-[#262d2a]
              transition-colors
            "
          >
            <span className="material-symbols-outlined text-[20px]">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <a
            href="#contact"
            className="
              hidden md:inline-flex
              bg-primary dark:bg-[#68dba9]
              text-on-primary dark:text-[#00382a]
              px-6 py-2 rounded
              text-label-md font-medium
              hover:opacity-90 transition-all
            "
          >
            Get Started
          </a>

          <button
            type="button"
            className="
              md:hidden w-9 h-9 flex items-center justify-center rounded-lg
              text-secondary dark:text-[#bec6e0]
              hover:bg-[#eceef0] dark:hover:bg-[#262d2a]
              transition-colors
            "
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle mobile menu"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="
            md:hidden flex flex-col gap-0
            bg-white dark:bg-[#171d1a]
            border-t border-[#bccac0]/30 dark:border-[#3f4d44]/40
            pb-4
          "
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={closeMobileMenu}
              className="
                px-gutter py-3
                text-label-md font-medium
                text-on-surface dark:text-[#dfe4e0]
                hover:bg-[#f2f4f6] dark:hover:bg-[#1b2220]
                transition-colors
              "
            >
              {link.label}
            </a>
          ))}
          <div className="px-gutter pt-3">
            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="
                block w-full text-center
                bg-primary dark:bg-[#68dba9]
                text-on-primary dark:text-[#00382a]
                py-3 rounded text-label-md font-medium
                hover:opacity-90 transition-all
              "
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
