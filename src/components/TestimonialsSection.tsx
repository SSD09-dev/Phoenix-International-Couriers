import React from 'react';
import { CUSTOMER_TESTIMONIALS } from '../data/testimonials';
import { TRANSLATIONS } from '../data/translations';
import type { Language, TestimonialItem } from '../types/courier';

interface TestimonialsSectionProps {
  language: Language;
}

const ReviewCard: React.FC<{ item: TestimonialItem }> = ({ item }) => (
  <article className="w-[285px] sm:w-[350px] lg:w-[390px] min-h-[132px] sm:min-h-[142px] shrink-0 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 flex flex-col justify-between gap-3.5 shadow-[0_4px_16px_-8px_rgba(10,27,51,0.12)]">
    <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
      “{item.quote}”
    </p>

    <div className="flex items-end justify-between gap-3 pt-2.5 border-t border-slate-100 text-[11px] sm:text-xs">
      <div className="min-w-0">
        <p className="font-semibold text-[#0A1B33] leading-snug">{item.customerName}</p>
        <p className="text-slate-500 mt-0.5 leading-snug">
          {item.originTown} → {item.destinationCity}
        </p>
      </div>
      <span className="font-semibold text-[#0051A3] whitespace-nowrap shrink-0 tabular-nums">
        {item.transitTime}
      </span>
    </div>
  </article>
);

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ language }) => {
  const t = TRANSLATIONS[language].testimonials;

  return (
    <section
      id="reviews"
      className="py-12 lg:py-16 bg-[#F8FAFC] border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
          <h2
            className="font-bold text-[#0A1B33] tracking-tight"
            style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.95rem)', textWrap: 'balance' }}
          >
            {t.sectionTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">{t.sectionSubtitle}</p>
        </div>
      </div>

      <div className="marquee-wrapper relative overflow-hidden py-1.5">
        <div className="animate-review-marquee items-stretch gap-4 px-4">
          {CUSTOMER_TESTIMONIALS.map((item) => (
            <ReviewCard key={item.id} item={item} />
          ))}
          <div className="flex items-stretch gap-4 shrink-0" aria-hidden="true">
            {CUSTOMER_TESTIMONIALS.map((item) => (
              <ReviewCard key={`dup-${item.id}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
