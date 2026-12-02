import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { MRMonogram } from './MRMonogram';
import type { Language } from '../types/portfolio';
import type { TranslationContent } from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  brandName: string;
  t: TranslationContent;
  onOpenAdmin: () => void;
}

export function Navbar({ lang, onToggleLang, brandName, t, onOpenAdmin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0D1E37]/94 backdrop-blur-md border-b border-[#284775]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Exact Visiting Card MR Gold Crest + Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F8F6F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9BC82]"
        >
          <MRMonogram variant="badge" size={34} className="shrink-0" />
          <span>{brandName}</span>
        </a>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C8D4E6]"
        >
          <a
            href="#about"
            className="hover:text-[#FDECBE] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#E9BC82]"
          >
            {t.nav.about}
          </a>
          <a
            href="#skills"
            className="hover:text-[#FDECBE] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#E9BC82]"
          >
            {t.nav.skills}
          </a>
          <a
            href="#projects"
            className="hover:text-[#FDECBE] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#E9BC82]"
          >
            {t.nav.projects}
          </a>
          <a
            href="#contact"
            className="hover:text-[#FDECBE] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#E9BC82]"
          >
            {t.nav.contact}
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hover:text-[#FDECBE] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#E9BC82] cursor-pointer"
          >
            {t.nav.admin}
          </button>
        </nav>

        {/* Zone 3: Prominent Bilingual EN / BN Toggle + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center p-1 rounded-lg bg-[#122541] border border-[#284775]"
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#E9BC82] text-[#0D1E37] shadow-xs'
                  : 'text-[#C8D4E6] hover:text-[#F8F6F5]'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-2.5 py-1.5 text-xs font-bold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-[#E9BC82] text-[#0D1E37] shadow-xs'
                  : 'text-[#C8D4E6] hover:text-[#F8F6F5]'
              }`}
              aria-pressed={lang === 'bn'}
            >
              বাংলা
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#284775] text-[#F8F6F5] hover:bg-[#162D4E] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Satin Champagne-Gold Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#B1884E] via-[#E9BC82] to-[#FDECBE]"
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#284775] bg-[#122541] px-4 py-3 flex flex-col gap-1"
        >
          <a
            href="#about"
            onClick={handleNavClick}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#F8F6F5] hover:bg-[#172F54]"
          >
            {t.nav.about}
          </a>
          <a
            href="#skills"
            onClick={handleNavClick}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#F8F6F5] hover:bg-[#172F54]"
          >
            {t.nav.skills}
          </a>
          <a
            href="#projects"
            onClick={handleNavClick}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#F8F6F5] hover:bg-[#172F54]"
          >
            {t.nav.projects}
          </a>
          <a
            href="#contact"
            onClick={handleNavClick}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#F8F6F5] hover:bg-[#172F54]"
          >
            {t.nav.contact}
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAdmin();
            }}
            className="text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#F2D396] hover:bg-[#172F54] cursor-pointer"
          >
            {t.nav.admin}
          </button>
        </nav>
      )}
    </header>
  );
}
