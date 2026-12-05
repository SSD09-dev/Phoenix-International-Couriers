import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroEstimator } from './components/HeroEstimator';
import { AboutWhyChooseUs } from './components/AboutWhyChooseUs';
import { WeightCalculatorSection } from './components/WeightCalculatorSection';
import { PackingGuide } from './components/PackingGuide';
import { ProhibitedSection } from './components/ProhibitedSection';
import { GalleryModal } from './components/GalleryModal';
import { LegalPolicyModal, type LegalTab } from './components/LegalPolicyModal';
import { ParcelEstimateModal } from './components/ParcelEstimateModal';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactFooter } from './components/ContactFooter';
import type { FontScaleLevel, Language, ParcelType } from './types/courier';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [fontScale, setFontScale] = useState<FontScaleLevel>('md');
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

  const [selectedCountryId, setSelectedCountryId] = useState<string>('');
  const [postalCode, setPostalCode] = useState<string>('');
  const [parcelType, setParcelType] = useState<ParcelType | ''>('');
  const [weightKg, setWeightKg] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [estimateResetVersion, setEstimateResetVersion] = useState<number>(0);

  const resetEstimateForm = useCallback(() => {
    setSelectedCountryId('');
    setPostalCode('');
    setParcelType('');
    setWeightKg('');
    setCustomerName('');
    setCustomerPhone('');
    setEstimateResetVersion((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const sizeMap: Record<FontScaleLevel, string> = {
      sm: '14.5px',
      md: '16px',
      lg: '18px',
    };
    document.documentElement.style.setProperty('--app-font-size', sizeMap[fontScale]);
  }, [fontScale]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A1B33]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        fontScale={fontScale}
        onFontScaleChange={setFontScale}
        onOpenQuoteModal={() => setQuoteModalOpen(true)}
      />

      <main className="flex-1">
        <HeroEstimator
          language={language}
          selectedCountryId={selectedCountryId}
          onSelectCountryId={(id) => setSelectedCountryId(id)}
          postalCode={postalCode}
          onPostalCodeChange={setPostalCode}
          parcelType={parcelType}
          onParcelTypeChange={setParcelType}
          weightKg={weightKg}
          onWeightKgChange={setWeightKg}
          customerName={customerName}
          onCustomerNameChange={setCustomerName}
          customerPhone={customerPhone}
          onCustomerPhoneChange={setCustomerPhone}
          onResetForm={resetEstimateForm}
          resetVersion={estimateResetVersion}
        />

        <AboutWhyChooseUs language={language} />

        <WeightCalculatorSection language={language} />

        <PackingGuide language={language} />

        <ProhibitedSection language={language} />

        <TestimonialsSection language={language} />

        <ContactFooter
          language={language}
          onOpenGallery={() => setGalleryOpen(true)}
          onOpenLegal={(tab) => setLegalTab(tab)}
        />
      </main>

      <ParcelEstimateModal
        open={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        language={language}
        selectedCountryId={selectedCountryId}
        onSelectCountryId={(id) => setSelectedCountryId(id)}
        postalCode={postalCode}
        onPostalCodeChange={setPostalCode}
        parcelType={parcelType}
        onParcelTypeChange={setParcelType}
        weightKg={weightKg}
        onWeightKgChange={setWeightKg}
        customerName={customerName}
        onCustomerNameChange={setCustomerName}
        customerPhone={customerPhone}
        onCustomerPhoneChange={setCustomerPhone}
        onResetForm={resetEstimateForm}
        resetVersion={estimateResetVersion}
      />

      <GalleryModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        language={language}
      />

      <LegalPolicyModal
        openTab={legalTab}
        onSelectTab={(tab) => setLegalTab(tab)}
        onClose={() => setLegalTab(null)}
      />
    </div>
  );
}
