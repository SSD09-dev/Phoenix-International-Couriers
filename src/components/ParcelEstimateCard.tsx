import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Info, AlertCircle, X } from 'lucide-react';
import { BRANCH_CONTACT } from '../data/pincodes';
import { TRANSLATIONS } from '../data/translations';
import {
  POPULAR_COUNTRIES,
  WORLD_COUNTRIES,
  findWorldCountry,
  getWorldCountryGuidance,
} from '../data/worldCountries';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { Language, ParcelType } from '../types/courier';

export interface ParcelEstimateCardProps {
  idPrefix: string;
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
  onClose?: () => void;
  className?: string;
}

export const ParcelEstimateCard: React.FC<ParcelEstimateCardProps> = ({
  idPrefix,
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
  resetVersion = 0,
  onClose,
  className = '',
}) => {
  const t = TRANSLATIONS[language];
  const [showValidation, setShowValidation] = useState(false);
  const pendingResetRef = useRef(false);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setShowValidation(false);
  }, [resetVersion]);

  useEffect(() => {
    const flushPendingReset = () => {
      if (!pendingResetRef.current) return;
      pendingResetRef.current = false;
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
      onResetForm?.();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        flushPendingReset();
      }
    };

    window.addEventListener('focus', flushPendingReset);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('focus', flushPendingReset);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, [onResetForm]);

  const selectedCountry = useMemo(
    () => findWorldCountry(selectedCountryId),
    [selectedCountryId]
  );

  const dynamicPostalPlaceholder = useMemo(() => {
    if (selectedCountry?.postalExample) {
      return `e.g. ${selectedCountry.postalExample}`;
    }
    return t.checker.pincodePlaceholderIntl;
  }, [selectedCountry, t.checker.pincodePlaceholderIntl]);

  const countryGuidance = useMemo(() => {
    if (!selectedCountry) return null;
    return getWorldCountryGuidance(selectedCountry, language);
  }, [selectedCountry, language]);

  const parsedWeight = parseFloat(weightKg);
  const isWeightValid = Number.isFinite(parsedWeight) && parsedWeight > 0;
  const isPhoneValid = customerPhone.replace(/[^0-9+]/g, '').length >= 7;
  const isFormValid = Boolean(selectedCountry && parcelType && isWeightValid && isPhoneValid);

  const whatsappInquiryUrl = useMemo(() => {
    const destinationValue = selectedCountry ? selectedCountry.name : '';
    const categoryValue = parcelType ? t.checker.parcelTypes[parcelType] : '';
    const postalValue = postalCode.trim() || 'To be confirmed';
    const nameValue = customerName.trim();
    const phoneValue = customerPhone.trim();
    const weightValue = weightKg.trim();

    const msgLines = [
      'Phoenix International Couriers — Quotation Enquiry',
      `Customer Name: ${nameValue || 'Not provided'}`,
      `Customer Phone: ${phoneValue}`,
      `Destination Country: ${destinationValue}`,
      `ZIP / Postal Code: ${postalValue}`,
      `Parcel Category: ${categoryValue}`,
      `Approx. Weight: ${weightValue} kg`,
    ];

    return `https://wa.me/${BRANCH_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      msgLines.join('\n')
    )}`;
  }, [selectedCountry, parcelType, postalCode, customerName, customerPhone, weightKg, t]);

  const handleWhatsAppSubmit = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isFormValid) {
      e.preventDefault();
      setShowValidation(true);

      if (!selectedCountry) {
        document.getElementById(`${idPrefix}-destination`)?.focus();
      } else if (!parcelType) {
        document.getElementById(`${idPrefix}-parcel-type`)?.focus();
      } else if (!isWeightValid) {
        document.getElementById(`${idPrefix}-weight`)?.focus();
      } else if (!isPhoneValid) {
        document.getElementById(`${idPrefix}-customer-phone`)?.focus();
      }
      return;
    }

    setShowValidation(false);
    if (onResetForm) {
      pendingResetRef.current = true;
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        if (!pendingResetRef.current) return;
        pendingResetRef.current = false;
        resetTimerRef.current = null;
        onResetForm();
      }, 250);
    }
  };

  return (
    <div
      className={`w-full max-w-[440px] bg-white/95 backdrop-blur-xl border border-white/90 rounded-2xl shadow-[0_24px_54px_-16px_rgba(10,27,51,0.45)] p-4 sm:p-5 space-y-3 text-[#0A1B33] ${className}`}
    >
      <div className="pb-2 border-b border-slate-100 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#0A1B33]">{t.checker.title}</h2>
          <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">{t.checker.subtitle}</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.prohibited.closeModal}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0051A3]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Destination & Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label
            htmlFor={`${idPrefix}-destination`}
            className="block text-[11px] font-semibold text-slate-700 mb-1"
          >
            {t.checker.destinationLabel}
          </label>
          <select
            id={`${idPrefix}-destination`}
            value={selectedCountryId}
            onChange={(e) => {
              onSelectCountryId(e.target.value);
              if (showValidation) setShowValidation(false);
            }}
            className={`w-full rounded-lg border bg-white px-2.5 py-2 text-xs sm:text-sm focus:border-[#0051A3] focus:outline-none [&>option]:text-[#0F172A] [&>option]:font-medium [&>optgroup]:text-[#0051A3] [&>optgroup]:font-bold ${
              showValidation && !selectedCountry
                ? 'border-amber-500 ring-1 ring-amber-400'
                : 'border-slate-300'
            } ${
              selectedCountryId
                ? 'text-[#0F172A] font-medium'
                : 'text-[#94A3B8] font-normal'
            }`}
          >
            <option value="" disabled className="text-[#94A3B8] font-normal">
              {t.checker.destinationPlaceholder}
            </option>
            <optgroup label={t.checker.popularDestinationsGroup}>
              {POPULAR_COUNTRIES.map((country) => (
                <option key={`popular-${country.code}`} value={country.code}>
                  {country.name}
                </option>
              ))}
            </optgroup>
            <optgroup label={t.checker.allCountriesGroup}>
              {WORLD_COUNTRIES.map((country) => (
                <option key={`all-${country.code}`} value={country.code}>
                  {country.name}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-parcel-type`}
            className="block text-[11px] font-semibold text-slate-700 mb-1"
          >
            {t.checker.parcelTypeLabel}
          </label>
          <select
            id={`${idPrefix}-parcel-type`}
            value={parcelType}
            onChange={(e) => {
              onParcelTypeChange(e.target.value as ParcelType);
              if (showValidation) setShowValidation(false);
            }}
            className={`w-full rounded-lg border bg-white px-2.5 py-2 text-xs sm:text-sm focus:border-[#0051A3] focus:outline-none [&>option]:text-[#0F172A] [&>option]:font-medium ${
              showValidation && !parcelType
                ? 'border-amber-500 ring-1 ring-amber-400'
                : 'border-slate-300'
            } ${
              parcelType
                ? 'text-[#0F172A] font-medium'
                : 'text-[#94A3B8] font-normal'
            }`}
          >
            <option value="" disabled className="text-[#94A3B8] font-normal">
              {t.checker.parcelTypePlaceholder}
            </option>
            {(Object.keys(t.checker.parcelTypes) as ParcelType[]).map((key) => (
              <option key={key} value={key}>
                {t.checker.parcelTypes[key]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ZIP / Postal Code & Weight */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="col-span-2">
          <label
            htmlFor={`${idPrefix}-pincode`}
            className="block text-[11px] font-semibold text-slate-700 mb-1"
          >
            {t.checker.pincodeLabel}
          </label>
          <input
            id={`${idPrefix}-pincode`}
            type="text"
            value={postalCode}
            onChange={(e) => onPostalCodeChange(e.target.value)}
            placeholder={dynamicPostalPlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor={`${idPrefix}-weight`}
            className="block text-[11px] font-semibold text-slate-700 mb-1"
          >
            {t.checker.weightLabel}
          </label>
          <input
            id={`${idPrefix}-weight`}
            type="number"
            min="0.5"
            step="0.5"
            value={weightKg}
            onChange={(e) => {
              onWeightKgChange(e.target.value);
              if (showValidation) setShowValidation(false);
            }}
            placeholder={t.checker.weightPlaceholder}
            className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs sm:text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none ${
              showValidation && !isWeightValid
                ? 'border-amber-500 ring-1 ring-amber-400'
                : 'border-slate-300'
            }`}
          />
        </div>
      </div>

      {/* Customer Name (Optional) & Customer Contact Number */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label
            htmlFor={`${idPrefix}-customer-name`}
            className="block text-[11px] font-semibold text-slate-700 mb-1"
          >
            {t.checker.customerNameLabel}
          </label>
          <input
            id={`${idPrefix}-customer-name`}
            type="text"
            value={customerName}
            onChange={(e) => onCustomerNameChange(e.target.value)}
            placeholder={t.checker.customerNamePlaceholder}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs sm:text-sm text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor={`${idPrefix}-customer-phone`}
            className="block text-[11px] font-semibold text-slate-700 mb-1"
          >
            {t.checker.contactNumberLabel}
          </label>
          <input
            id={`${idPrefix}-customer-phone`}
            type="tel"
            inputMode="tel"
            value={customerPhone}
            onChange={(e) => {
              onCustomerPhoneChange(e.target.value);
              if (showValidation) setShowValidation(false);
            }}
            placeholder={t.checker.contactNumberPlaceholder}
            className={`w-full rounded-lg border bg-white px-2.5 py-1.5 text-xs sm:text-sm tabular-nums text-[#0F172A] font-medium placeholder:text-[#94A3B8] placeholder:font-normal focus:border-[#0051A3] focus:outline-none ${
              showValidation && !isPhoneValid
                ? 'border-amber-500 ring-1 ring-amber-400'
                : 'border-slate-300'
            }`}
          />
        </div>
      </div>

      {/* Dynamic Country Delivery & Packing Rules (visible upon country selection) */}
      {selectedCountry && countryGuidance && (
        <div className="rounded-xl bg-[#EDF4FB] border border-[#0051A3]/20 px-3 py-2 text-[11px] sm:text-xs text-[#0A1B33] leading-snug space-y-0.5">
          <p className="font-semibold text-[#0051A3]">
            {selectedCountry.name} · {countryGuidance.transit}
          </p>
          <p className="text-slate-700">{countryGuidance.rule}</p>
        </div>
      )}

      {/* Validation Hint */}
      {showValidation && !isFormValid && (
        <div
          role="alert"
          className="rounded-xl bg-amber-50 border border-amber-300 px-3 py-2 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs font-medium text-amber-950 leading-snug">
            {t.checker.validationRequired}
          </p>
        </div>
      )}

      {/* Clean Toast Suggestion */}
      <div className="rounded-xl bg-amber-50 border border-amber-200/90 px-3 py-2.5 flex items-start gap-2">
        <Info className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-[11px] sm:text-xs font-medium text-amber-950 leading-snug">
          {t.checker.estimateNote}
        </p>
      </div>

      <a
        href={whatsappInquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleWhatsAppSubmit}
        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>{t.checker.whatsappCta}</span>
      </a>
    </div>
  );
};
