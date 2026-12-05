import React, { useState } from 'react';
import {
  Flame,
  BatteryWarning,
  Droplets,
  ShieldAlert,
  ZoomIn,
  X,
  AlertOctagon,
  Info,
} from 'lucide-react';
import { PENALTY_SCHEDULE, PROHIBITED_CATEGORIES } from '../data/countryRules';
import { TRANSLATIONS } from '../data/translations';
import type { Language } from '../types/courier';

interface ProhibitedSectionProps {
  language: Language;
}

export const ProhibitedSection: React.FC<ProhibitedSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language].prohibited;
  const [chartZoomOpen, setChartZoomOpen] = useState(false);

  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'flame':
        return <Flame className="w-4 h-4 text-[#B45309]" aria-hidden="true" />;
      case 'battery':
        return <BatteryWarning className="w-4 h-4 text-[#B45309]" aria-hidden="true" />;
      case 'droplets':
        return <Droplets className="w-4 h-4 text-[#0051A3]" aria-hidden="true" />;
      default:
        return <ShieldAlert className="w-4 h-4 text-[#B91319]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="prohibited-items"
      className="py-12 lg:py-16 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-3 max-w-2xl">
          <div className="space-y-1">
            <h2
              className="font-bold text-[#0A1B33] tracking-tight"
              style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2.1rem)', textWrap: 'balance' }}
            >
              {t.sectionTitle}
            </h2>
            <p className="text-sm text-slate-600">{t.sectionSubtitle}</p>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 flex items-start gap-2.5 w-full">
            <AlertOctagon className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs font-semibold text-amber-950 leading-snug">{t.warningBanner}</p>
          </div>
        </div>

        {/* Balanced 2-Column Alignment with Responsive Chart Sizing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Responsively Fitted Official Prohibited Items Chart */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#0A1B33]">{t.chartFrameTitle}</h3>
              <button
                type="button"
                onClick={() => setChartZoomOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-white bg-[#0051A3] hover:bg-[#003D7A] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.zoomBtn}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setChartZoomOpen(true)}
              className="flex-1 flex items-center justify-center rounded-xl overflow-hidden border border-slate-200 bg-slate-50 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0051A3]"
              aria-label={t.zoomBtn}
            >
              <img
                src="/assets/prohibited-chart.jpg"
                alt="Phoenix International Couriers official list of strictly prohibited items and penalty charges"
                referrerPolicy="no-referrer"
                className="w-full max-h-[380px] sm:max-h-[460px] lg:max-h-[540px] object-contain mx-auto"
              />
            </button>
            <p className="text-xs text-slate-500">{t.chartFrameCaption}</p>
          </div>

          {/* Right: Compact Categories & Estimated Penalty Schedule */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROHIBITED_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                      {renderCategoryIcon(category.iconName)}
                    </div>
                    <h3 className="text-sm font-bold text-[#0A1B33] leading-snug">
                      {category.title[language]}
                    </h3>
                  </div>

                  <ul className="space-y-1 text-xs text-slate-700">
                    {category.items[language].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-slate-400 font-bold" aria-hidden="true">
                          ×
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0A1B33]">{t.penaltyTitle}</h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {PENALTY_SCHEDULE.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2 pr-4 font-medium text-slate-800">
                          {row.item[language]}
                        </td>
                        <td className="py-2 text-right font-bold text-[#0A1B33] tabular-nums">
                          {row.fineInr}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Estimated Penalty Disclaimer */}
              <p className="text-[11px] sm:text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 leading-snug">
                {t.penaltyNote}
              </p>

              <div className="pt-2 border-t border-slate-100 space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0051A3] flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.customsNoteTitle}</span>
                </h4>
                <ul className="space-y-1 text-xs text-slate-600">
                  {t.customsNotes.map((note, idx) => (
                    <li key={idx}>• {note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {chartZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.chartFrameTitle}
          className="fixed inset-0 z-50 bg-[#0A1B33]/80 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
          onClick={() => setChartZoomOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200/80"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 sm:px-5 border-b border-slate-200 flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-[#0A1B33] truncate">{t.chartFrameTitle}</h3>
              <button
                type="button"
                onClick={() => setChartZoomOpen(false)}
                aria-label={t.closeModal}
                className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl shrink-0 min-h-[34px]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.closeModal}</span>
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-y-auto bg-slate-50 flex justify-center">
              <img
                src="/assets/prohibited-chart.jpg"
                alt="Full size Prohibited Items reference chart"
                referrerPolicy="no-referrer"
                className="max-w-full h-auto rounded-xl border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
