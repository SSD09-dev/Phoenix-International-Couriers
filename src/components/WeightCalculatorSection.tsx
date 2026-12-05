import React, { useMemo, useRef, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { Language } from '../types/courier';
import volumetricBoxImg from '../assets/images/volumetric_box_measuring_1796479454800.jpg';

interface WeightCalculatorSectionProps {
  language: Language;
}

export const WeightCalculatorSection: React.FC<WeightCalculatorSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language].packing;
  const [dimL, setDimL] = useState<string>('');
  const [dimW, setDimW] = useState<string>('');
  const [dimH, setDimH] = useState<string>('');
  const lengthInputRef = useRef<HTMLInputElement | null>(null);
  const widthInputRef = useRef<HTMLInputElement | null>(null);
  const heightInputRef = useRef<HTMLInputElement | null>(null);

  const hasDimensions = Boolean(dimL || dimW || dimH);

  const handleReset = () => {
    setDimL('');
    setDimW('');
    setDimH('');
    lengthInputRef.current?.focus();
  };

  const handleLengthChange = (val: string) => {
    // Keep only numbers and max 3 chars
    const cleaned = val.replace(/\D/g, '').slice(0, 3);
    setDimL(cleaned);
    // When typing length reaches 2 or 3 digits (e.g. '4', '45'), automatically jump to Width
    if (cleaned.length >= 2) {
      widthInputRef.current?.focus();
      widthInputRef.current?.select();
    }
  };

  const handleWidthChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 3);
    setDimW(cleaned);
    // When typing width reaches 2 or 3 digits, automatically jump to Height
    if (cleaned.length >= 2) {
      heightInputRef.current?.focus();
      heightInputRef.current?.select();
    }
  };

  const handleHeightChange = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 3);
    setDimH(cleaned);
  };

  const volumetricWeight = useMemo(() => {
    const l = parseFloat(dimL) || 0;
    const w = parseFloat(dimW) || 0;
    const h = parseFloat(dimH) || 0;
    return ((l * w * h) / 5000).toFixed(2);
  }, [dimL, dimW, dimH]);

  return (
    <section
      id="weight-calculator"
      className="scroll-mt-20 py-12 lg:py-16 bg-white border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Heading, Formula & Interactive Calculator */}
          <div className="md:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[#0051A3]">
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  {t.volumetricFormula}
                </span>
              </div>
              <h2
                className="font-bold text-[#0A1B33] tracking-tight"
                style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2.1rem)', textWrap: 'balance' }}
              >
                {t.volumetricTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                {t.volumetricSubtitle}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3.5 shadow-[0_2px_12px_-6px_rgba(10,27,51,0.08)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {t.dimensionsLabel}
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={!hasDimensions}
                  className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0051A3] rounded px-1 py-0.5 ${
                    hasDimensions
                      ? 'text-[#0051A3] hover:text-[#003D7A] hover:underline cursor-pointer'
                      : 'text-slate-400 cursor-default'
                  }`}
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>{t.resetLabel}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="vol-l" className="block text-[11px] font-semibold text-slate-700 mb-1">
                    {t.lengthLabel}
                  </label>
                  <input
                    ref={lengthInputRef}
                    id="vol-l"
                    type="number"
                    min="1"
                    max="999"
                    value={dimL}
                    onChange={(e) => handleLengthChange(e.target.value)}
                    placeholder="40"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="vol-w" className="block text-[11px] font-semibold text-slate-700 mb-1">
                    {t.widthLabel}
                  </label>
                  <input
                    ref={widthInputRef}
                    id="vol-w"
                    type="number"
                    min="1"
                    max="999"
                    value={dimW}
                    onChange={(e) => handleWidthChange(e.target.value)}
                    placeholder="30"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="vol-h" className="block text-[11px] font-semibold text-slate-700 mb-1">
                    {t.heightLabel}
                  </label>
                  <input
                    ref={heightInputRef}
                    id="vol-h"
                    type="number"
                    min="1"
                    max="999"
                    value={dimH}
                    onChange={(e) => handleHeightChange(e.target.value)}
                    placeholder="25"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-medium text-slate-600">
                  {t.volumetricResult}
                </span>
                <span className="text-lg sm:text-xl font-bold text-[#0051A3] tabular-nums">
                  {volumetricWeight} kg
                </span>
              </div>
            </div>
          </div>

          {/* Right: Compact, Responsive Measuring Tape Box Studio Photo */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[310px] lg:max-w-[360px] rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-[0_8px_24px_-12px_rgba(10,27,51,0.18)]">
              <img
                src={volumetricBoxImg}
                alt="Measuring export parcel carton dimensions with tape for volumetric weight calculation"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover object-center block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
