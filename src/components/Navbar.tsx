import React, { useRef, useState, useEffect } from 'react';
import { Check, Menu, X, ArrowUpRight, ChevronDown, Type } from 'lucide-react';
import { PhoenixLogo } from './PhoenixLogo';
import { TRANSLATIONS } from '../data/translations';
import type { FontScaleLevel, Language } from '../types/courier';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  fontScale: FontScaleLevel;
  onFontScaleChange: (level: FontScaleLevel) => void;
  onOpenQuoteModal: () => void;
}

const FONT_SCALE_OPTIONS: Array<{
  level: FontScaleLevel;
  shortLabel: string;
  label: string;
}> = [
  { level: 'sm', shortLabel: 'A-', label: 'Compact (A-)' },
  { level: 'md', shortLabel: 'A', label: 'Standard (A)' },
  { level: 'lg', shortLabel: 'A+', label: 'Large (A+)' },
];

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  fontScale,
  onFontScaleChange,
  onOpenQuoteModal,
}) => {
  const t = TRANSLATIONS[language].nav;
  const [fontMenuOpen, setFontMenuOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const fontDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        fontDropdownRef.current &&
        !fontDropdownRef.current.contains(event.target as Node)
      ) {
        setFontMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeFontOption =
    FONT_SCALE_OPTIONS.find((opt) => opt.level === fontScale) || FONT_SCALE_OPTIONS[1];

  return (
    <header className="sticky top-0 z-40 bg-[#0051A3]/95 backdrop-blur-xl border-b border-white/15 shadow-[0_8px_30px_-12px_rgba(0,38,84,0.45)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-4">
        <PhoenixLogo variant="dark" placement="navbar" />

        {/* Clean Single-Line White Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium text-sky-100"
        >
          <a href="#top" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t.home}
          </a>
          <a href="#about" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t.about}
          </a>
          <a href="#estimator" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t.parcelEstimate}
          </a>
          <a href="#weight-calculator" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t.weightCalculator}
          </a>
          <a href="#prohibited-items" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t.prohibited}
          </a>
          <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            {t.contact}
          </a>
        </nav>

        {/* Right Controls: Language + Accessibility Font Dropdown + Brand Gold CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="hidden sm:inline-flex items-center bg-white/15 p-0.5 rounded-xl border border-white/20"
          >
            {(
              [
                { code: 'en', label: 'EN' },
                { code: 'te', label: 'తెలుగు' },
                { code: 'hi', label: 'हिंदी' },
              ] as const
            ).map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => onLanguageChange(item.code)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  language === item.code
                    ? 'bg-white text-[#0051A3] shadow-xs'
                    : 'text-sky-100 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Accessibility Font Size Dropdown */}
          <div ref={fontDropdownRef} className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setFontMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={fontMenuOpen}
              aria-label={t.textSizeLabel}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/20 rounded-xl transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <Type className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
              <span>{activeFontOption.shortLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-sky-100 transition-transform ${
                  fontMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {fontMenuOpen && (
              <div
                role="menu"
                aria-label={t.textSizeLabel}
                className="absolute right-0 top-full mt-2 w-44 bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-xl shadow-xl p-1.5 z-50 space-y-0.5"
              >
                <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {t.textSizeLabel}
                </p>
                {FONT_SCALE_OPTIONS.map((opt) => {
                  const selected = fontScale === opt.level;
                  return (
                    <button
                      key={opt.level}
                      type="button"
                      role="menuitemradio"
                      aria-checked={selected}
                      onClick={() => {
                        onFontScaleChange(opt.level);
                        setFontMenuOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 text-xs rounded-lg transition-colors ${
                        selected
                          ? 'bg-[#EDF4FB] text-[#0051A3] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50 font-medium'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {selected && <Check className="w-3.5 h-3.5 text-[#0051A3]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* High-Contrast Brand Gold CTA on Blue Navbar */}
          <button
            type="button"
            onClick={() => {
              setMobileDrawerOpen(false);
              onOpenQuoteModal();
            }}
            className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#0F172A] bg-[#FACC15] hover:bg-[#EAB308] rounded-xl transition-all shadow-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0051A3]"
          >
            {t.primaryCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileDrawerOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileDrawerOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-white/25 bg-white/15 text-white hover:bg-white/25 transition-colors shrink-0"
          >
            {mobileDrawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Blue Glassy Mobile Drawer */}
      {mobileDrawerOpen && (
        <div className="lg:hidden border-t border-white/15 bg-[#003D7A]/98 backdrop-blur-xl px-4 py-4 space-y-3.5 max-h-[82dvh] overflow-y-auto shadow-xl text-white">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex items-center bg-white/15 p-0.5 rounded-xl border border-white/20">
              {(
                [
                  { code: 'en', label: 'EN' },
                  { code: 'te', label: 'తెలుగు' },
                  { code: 'hi', label: 'हिंदी' },
                ] as const
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLanguageChange(item.code)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    language === item.code ? 'bg-white text-[#0051A3]' : 'text-sky-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-1.5 bg-white/15 border border-white/20 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-white">
              <Type className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
              <select
                aria-label={t.textSizeLabel}
                value={fontScale}
                onChange={(e) => onFontScaleChange(e.target.value as FontScaleLevel)}
                className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer [&>option]:text-[#0A1B33]"
              >
                {FONT_SCALE_OPTIONS.map((opt) => (
                  <option key={opt.level} value={opt.level}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <nav className="grid grid-cols-2 gap-1.5 pt-2 border-t border-white/15 text-sm font-medium text-sky-100">
            <a
              href="#top"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 hover:text-white"
            >
              <span>{t.home}</span>
              <ArrowUpRight className="w-4 h-4 text-sky-200" />
            </a>
            <a
              href="#about"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 hover:text-white"
            >
              <span>{t.about}</span>
              <ArrowUpRight className="w-4 h-4 text-sky-200" />
            </a>
            <a
              href="#estimator"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 hover:text-white"
            >
              <span>{t.parcelEstimate}</span>
              <ArrowUpRight className="w-4 h-4 text-sky-200" />
            </a>
            <a
              href="#weight-calculator"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 hover:text-white"
            >
              <span>{t.weightCalculator}</span>
              <ArrowUpRight className="w-4 h-4 text-sky-200" />
            </a>
            <a
              href="#prohibited-items"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 hover:text-white"
            >
              <span>{t.prohibited}</span>
              <ArrowUpRight className="w-4 h-4 text-sky-200" />
            </a>
            <a
              href="#contact"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 hover:text-white"
            >
              <span>{t.contact}</span>
              <ArrowUpRight className="w-4 h-4 text-sky-200" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
