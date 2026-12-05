import React from 'react';
import { ShieldCheck, Package, Layers, Scale } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { Language } from '../types/courier';

interface AboutWhyChooseUsProps {
  language: Language;
}

export const AboutWhyChooseUs: React.FC<AboutWhyChooseUsProps> = ({ language }) => {
  const t = TRANSLATIONS[language].aboutWhy;

  const stepIcons = [
    <ShieldCheck key="seal" className="w-4 h-4 text-[#15803D]" aria-hidden="true" />,
    <Package key="box" className="w-4 h-4 text-[#0051A3]" aria-hidden="true" />,
    <Layers key="strap" className="w-4 h-4 text-[#0051A3]" aria-hidden="true" />,
    <Scale key="scale" className="w-4 h-4 text-[#15803D]" aria-hidden="true" />,
  ];

  return (
    <section id="about" className="py-12 lg:py-16 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Minimal About Block: Serving Palnadu Since 2018 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-8 border-b border-slate-200/80">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0051A3]">
              {t.aboutEyebrow}
            </p>
            <h2
              className="font-bold text-[#0A1B33] tracking-tight"
              style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2.1rem)', textWrap: 'balance' }}
            >
              {t.aboutTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              {t.aboutDescription}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-2.5 sm:gap-3">
            {t.stats.map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200/90 p-3.5 sm:p-4 text-center shadow-[0_2px_10px_-6px_rgba(10,27,51,0.1)]"
              >
                <p className="text-sm sm:text-lg font-bold text-[#0051A3] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs font-medium text-slate-600 mt-0.5 leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us: Export Packaging Steps + Side Box-Packing Images */}
        <div className="space-y-6">
          <div className="max-w-2xl space-y-1">
            <h3
              className="font-bold text-[#0A1B33] tracking-tight"
              style={{ fontSize: 'clamp(1.3rem, 2vw, 1.75rem)', textWrap: 'balance' }}
            >
              {t.whyTitle}
            </h3>
            <p className="text-sm text-slate-600">{t.whySubtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: 4 Crisp Two-Liner Packaging Steps */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {t.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-slate-200/90 p-4 flex items-start gap-3.5 hover:border-[#0051A3]/40 transition-colors shadow-[0_2px_10px_-6px_rgba(10,27,51,0.08)]"
                >
                  <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                    {stepIcons[idx]}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-[#0A1B33] leading-snug">{step.title}</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{step.line}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Clean Packaging Photos (No Below Text) */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-[0_6px_24px_-12px_rgba(10,27,51,0.16)]">
                <img
                  src="/src/assets/images/export_parcel_packing_1796453122300.jpg"
                  alt={t.photoCaptions[0]}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-white shadow-[0_6px_24px_-12px_rgba(10,27,51,0.16)]">
                <img
                  src="/src/assets/images/box_packing_strapping_1796460583798.jpg"
                  alt={t.photoCaptions[1]}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
