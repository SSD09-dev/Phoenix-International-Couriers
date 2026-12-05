import React, { useEffect } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { ParcelEstimateCard } from './ParcelEstimateCard';
import type { Language, ParcelType } from '../types/courier';

interface ParcelEstimateModalProps {
  open: boolean;
  onClose: () => void;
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

export const ParcelEstimateModal: React.FC<ParcelEstimateModalProps> = ({
  open,
  onClose,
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
  const t = TRANSLATIONS[language].checker;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      className="fixed inset-0 z-50 bg-[#0A1B33]/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <ParcelEstimateCard
          idPrefix="quote-modal"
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
          onClose={onClose}
          className="bg-white border-slate-200/90"
        />
      </div>
    </div>
  );
};
