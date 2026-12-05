import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { BRANCH_CONTACT } from '../data/pincodes';
import { TRANSLATIONS } from '../data/translations';
import { ParcelEstimateCard } from './ParcelEstimateCard';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { Language, ParcelType } from '../types/courier';

interface HeroEstimatorProps {
  language: Language;
  selectedCountryId: string;
  onSelectCountryId: (id: string) => void;
  postalCode: string;
  onPostalCodeChange: (val: string) => void;
  parcelType: ParcelType | '';
  onParcelTypeChange: (val: ParcelType | '') => void;
  weightKg: string;
  onWeightKgChange: (val: string) => void;
  customerName: string;
  onCustomerNameChange: (val: string) => void;
  customerPhone: string;
  onCustomerPhoneChange: (val: string) => void;
  onResetForm?: () => void;
  resetVersion?: number;
}

export const HeroEstimator: React.FC<HeroEstimatorProps> = ({
  language,
  selectedCountryId,
  onSelectCountryId,
  postalCode,
  onPostalCodeChange,
  parcelType,
  onParcelTypeChange,
  weightKg,
  onWeightKgChange,
  customerName,
  onCustomerNameChange,
  customerPhone,
  onCustomerPhoneChange,
  onResetForm,
  resetVersion,
}) => {
  const t = TRANSLATIONS[language];
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden bg-[#0A1B33] border-b border-slate-200">
      {!heroImgError ? (
        <img
          src="/src/assets/images/phoenix_air_cargo_1796455337017.jpg"
          alt="Phoenix Flights international air cargo freighter aircraft"
          referrerPolicy="no-referrer"
          onError={() => setHeroImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#0051A3] via-[#003D7A] to-[#0A1B33]" />
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1B33]/88 via-[#0A1B33]/60 to-[#0A1B33]/30 pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Side: Hero Headline & Subheadline */}
          <div className="lg:col-span-7 space-y-4 text-white">
            <h1
              className="font-bold text-white tracking-tight leading-[1.14] max-w-2xl"
              style={{ fontSize: 'clamp(1.7rem, 2.9vw, 2.55rem)', textWrap: 'balance' }}
            >
              {t.hero.headline}
            </h1>

            <p className="text-sm sm:text-base text-slate-100 leading-relaxed max-w-xl">
              {t.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`tel:${BRANCH_CONTACT.phoneE164}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0F172A] bg-[#FACC15] hover:bg-[#EAB308] rounded-lg transition-colors whitespace-nowrap shadow-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{t.hero.callDirect}</span>
              </a>
              <a
                href={`https://wa.me/${BRANCH_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Side: Compact Floating Parcel Estimate Pop-Up */}
          <div id="estimator" className="scroll-mt-24 lg:col-span-5 flex lg:justify-end">
            <ParcelEstimateCard
              idPrefix="estimator"
              language={language}
              selectedCountryId={selectedCountryId}
              onSelectCountryId={onSelectCountryId}
              postalCode={postalCode}
              onPostalCodeChange={onPostalCodeChange}
              parcelType={parcelType}
              onParcelTypeChange={onParcelTypeChange}
              weightKg={weightKg}
              onWeightKgChange={onWeightKgChange}
              customerName={customerName}
              onCustomerNameChange={onCustomerNameChange}
              customerPhone={customerPhone}
              onCustomerPhoneChange={onCustomerPhoneChange}
              onResetForm={onResetForm}
              resetVersion={resetVersion}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
