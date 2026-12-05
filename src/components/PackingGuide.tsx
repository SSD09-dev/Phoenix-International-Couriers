import React, { useMemo, useState } from 'react';
import { Check, FileText, Calculator, AlertCircle } from 'lucide-react';
import { DESTINATION_RULES } from '../data/countryRules';
import { TRANSLATIONS } from '../data/translations';
import { CountryFlag } from './CountryFlag';
import type { DestinationRule, Language } from '../types/courier';

type RegionFilter = 'all' | 'usa_canada' | 'uk_europe' | 'australia_nz' | 'uae_singapore';

interface PackingGuideProps {
  language: Language;
}

export const PackingGuide: React.FC<PackingGuideProps> = ({ language }) => {
  const t = TRANSLATIONS[language].packing;
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [dimL, setDimL] = useState<string>('');
  const [dimW, setDimW] = useState<string>('');
  const [dimH, setDimH] = useState<string>('');

  const internationalRules = useMemo(
    () => DESTINATION_RULES.filter((r) => r.kind === 'international'),
    []
  );

  const filteredRules = useMemo(() => {
    if (regionFilter === 'all') return internationalRules;
    return internationalRules.filter((r) => r.regionGroup === regionFilter);
  }, [regionFilter, internationalRules]);

  const volumetricWeight = useMemo(() => {
    const l = parseFloat(dimL) || 0;
    const w = parseFloat(dimW) || 0;
    const h = parseFloat(dimH) || 0;
    return ((l * w * h) / 5000).toFixed(2);
  }, [dimL, dimW, dimH]);

  const filterButtons: Array<{ key: RegionFilter; label: string }> = [
    { key: 'all', label: t.filterAll },
    { key: 'usa_canada', label: t.filterUsaCanada },
    { key: 'uk_europe', label: t.filterUkEurope },
    { key: 'australia_nz', label: t.filterAustralia },
    { key: 'uae_singapore', label: t.filterUaeSg },
  ];

  return (
    <section id="packing-guide" className="py-12 lg:py-16 bg-white border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-xl space-y-1">
            <h2
              className="font-bold text-[#0A1B33] tracking-tight"
              style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2.1rem)', textWrap: 'balance' }}
            >
              {t.sectionTitle}
            </h2>
            <p className="text-sm text-slate-600">{t.sectionSubtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label="Destination Packing Rule Filters"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto"
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                type="button"
                role="tab"
                aria-selected={regionFilter === btn.key}
                onClick={() => setRegionFilter(btn.key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  regionFilter === btn.key
                    ? 'bg-[#0051A3] text-white'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Volumetric Weight Bar */}
        <div
          id="weight-calculator"
          className="scroll-mt-24 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="space-y-1 max-w-md">
            <div className="flex items-center gap-2 text-[#0051A3]">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-wider">{t.volumetricFormula}</span>
            </div>
            <h3 className="text-base font-bold text-[#0A1B33]">{t.volumetricTitle}</h3>
            <p className="text-xs text-slate-600">{t.volumetricSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor="vol-l" className="block text-[11px] font-semibold text-slate-700 mb-1">
                {t.lengthLabel}
              </label>
              <input
                id="vol-l"
                type="number"
                min="1"
                value={dimL}
                onChange={(e) => setDimL(e.target.value)}
                placeholder="40"
                className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="vol-w" className="block text-[11px] font-semibold text-slate-700 mb-1">
                {t.widthLabel}
              </label>
              <input
                id="vol-w"
                type="number"
                min="1"
                value={dimW}
                onChange={(e) => setDimW(e.target.value)}
                placeholder="30"
                className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="vol-h" className="block text-[11px] font-semibold text-slate-700 mb-1">
                {t.heightLabel}
              </label>
              <input
                id="vol-h"
                type="number"
                min="1"
                value={dimH}
                onChange={(e) => setDimH(e.target.value)}
                placeholder="25"
                className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none"
              />
            </div>
            <div className="rounded-lg bg-white border border-slate-200 px-4 py-2 flex items-center gap-3">
              <span className="text-xs font-medium text-slate-600">{t.volumetricResult}:</span>
              <span className="text-lg font-bold text-[#0051A3] tabular-nums">
                {volumetricWeight} kg
              </span>
            </div>
          </div>
        </div>

        {/* Minimal International Rule Cards with Country Flag Icons & Aligned Bottom Toast */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {filteredRules.map((rule: DestinationRule) => (
            <article
              key={rule.id}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#0051A3]/40 hover:shadow-[0_10px_30px_-15px_rgba(0,81,163,0.18)] transition-all h-full"
            >
              <div className="space-y-4">
                <div className="pb-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <CountryFlag countryCode={rule.countryCode} />
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#0A1B33]">
                        {rule.name[language]}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {rule.zone} • {t.addressFormatLabel}: {rule.postalFormat}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#0051A3] tabular-nums">
                    {rule.transitAir[language]}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                    {t.allowedHeading}
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {rule.allowedHighlights[language].slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-xs">
                  <div className="space-y-1.5">
                    <h4 className="font-bold uppercase tracking-wider text-[#0A1B33]">
                      {t.howToPackHeading}
                    </h4>
                    <ol className="space-y-1 text-slate-600 list-decimal list-inside leading-relaxed">
                      {rule.packingSteps[language].slice(0, 2).map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-bold uppercase tracking-wider text-[#0051A3]">
                      {t.docsHeading}
                    </h4>
                    <ul className="space-y-1 text-slate-600 leading-relaxed">
                      {rule.requiredDocs[language].slice(0, 2).map((doc, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <FileText
                            className="w-3.5 h-3.5 text-[#0051A3] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-auto rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 flex items-start gap-2 text-xs text-amber-950">
                <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-snug">{rule.cautionNote[language]}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
