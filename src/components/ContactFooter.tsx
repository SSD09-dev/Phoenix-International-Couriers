import React from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { BRANCH_CONTACT } from '../data/pincodes';
import { TRANSLATIONS } from '../data/translations';
import { PhoenixLogo } from './PhoenixLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { LegalTab } from './LegalPolicyModal';
import type { Language } from '../types/courier';

interface ContactFooterProps {
  language: Language;
  onOpenGallery: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  language,
  onOpenGallery,
  onOpenLegal,
}) => {
  const t = TRANSLATIONS[language].contact;
  const f = TRANSLATIONS[language].footer;
  const navT = TRANSLATIONS[language].nav;

  const whatsappDirectUrl = `https://wa.me/${BRANCH_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Phoenix International Couriers, I need parcel pickup / quote details.'
  )}`;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${BRANCH_CONTACT.mapQuery}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${BRANCH_CONTACT.mapQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <section id="contact" className="py-12 lg:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-xl space-y-1">
            <h2
              className="font-bold text-[#0A1B33] tracking-tight"
              style={{ fontSize: 'clamp(1.5rem, 2.3vw, 2.1rem)', textWrap: 'balance' }}
            >
              {t.sectionTitle}
            </h2>
            <p className="text-sm text-slate-600">{t.sectionSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Branch Contact Card */}
            <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                {/* Franchise Owner Row */}
                <div className="flex items-center gap-3.5 sm:gap-4 pb-4 border-b border-slate-200/90">
                  <div className="h-16 w-16 rounded-full p-[2.5px] bg-gradient-to-tr from-[#0051A3] via-[#0082C8] to-[#FACC15] shrink-0 shadow-xs">
                    <img
                      src="/assets/owner-venkatarao.jpg"
                      alt="P. Venkatarao — Franchise Owner"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-full object-cover object-top bg-slate-900 ring-2 ring-white grayscale"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#0A1B33] leading-snug">
                      {t.ownerName}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
                      {t.ownerRole}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0051A3] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {t.addressLabel}
                    </p>
                    <p className="text-sm font-semibold text-[#0A1B33] mt-0.5">
                      {BRANCH_CONTACT.addressLine1}
                    </p>
                    <p className="text-sm text-slate-700">{BRANCH_CONTACT.addressLine2}</p>
                    <p className="text-xs text-slate-500">{BRANCH_CONTACT.districtState}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0051A3] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {t.phoneLabel}
                    </p>
                    <a
                      href={`tel:${BRANCH_CONTACT.phoneE164}`}
                      className="text-lg font-bold text-[#0A1B33] hover:text-[#0051A3] transition-colors tabular-nums block mt-0.5"
                    >
                      {BRANCH_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0051A3] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {t.emailLabel}
                    </p>
                    <a
                      href={`mailto:${BRANCH_CONTACT.email}`}
                      className="text-sm font-semibold text-[#0051A3] hover:underline block mt-0.5"
                    >
                      {BRANCH_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0051A3] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {t.hoursLabel}
                    </p>
                    <p className="text-sm text-slate-800 font-medium mt-0.5">
                      {BRANCH_CONTACT.hoursWeekday}
                    </p>
                    <p className="text-xs text-slate-600">{BRANCH_CONTACT.hoursSunday}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.whatsappBtn}</span>
                </a>
                <a
                  href={`tel:${BRANCH_CONTACT.phoneE164}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#0B5ED7] hover:bg-[#094BB3] rounded-xl transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.callBtn}</span>
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col min-h-[300px]">
              <div className="px-5 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-bold text-[#0A1B33]">{t.mapTitle}</p>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0051A3] hover:bg-[#003D7A] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>{t.openMapBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="relative flex-1 min-h-[260px] bg-slate-100">
                <iframe
                  title="Phoenix International Couriers Narasaraopet Location Map"
                  src={googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[260px] border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner-Blue Official Footer with White Contact Number & Legal Policies */}
      <footer className="bg-[#0051A3] text-white border-t-4 border-[#FACC15]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-white/20">
            <PhoenixLogo variant="dark" placement="footer" />

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-sky-100"
            >
              <a href="#estimator" className="hover:text-white transition-colors whitespace-nowrap">
                {navT.parcelEstimate}
              </a>
              <a href="#about" className="hover:text-white transition-colors whitespace-nowrap">
                {navT.about}
              </a>
              <a href="#packing-guide" className="hover:text-white transition-colors whitespace-nowrap">
                {f.packingLink}
              </a>
              <a href="#prohibited-items" className="hover:text-white transition-colors whitespace-nowrap">
                {navT.prohibited}
              </a>
              <button
                type="button"
                onClick={onOpenGallery}
                className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                {f.galleryLink}
              </button>
              <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
                {navT.contact}
              </a>
            </nav>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-xs text-sky-100">
            <div className="space-y-1">
              <p className="font-medium text-white">{f.branchSummary}</p>
              <p className="text-white">
                Contact:{' '}
                <a
                  href={`tel:${BRANCH_CONTACT.phoneE164}`}
                  className="font-semibold text-white hover:underline tabular-nums"
                >
                  {BRANCH_CONTACT.phoneDisplay}
                </a>{' '}
                ·{' '}
                <a href={`mailto:${BRANCH_CONTACT.email}`} className="text-white hover:underline">
                  {BRANCH_CONTACT.email}
                </a>
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-sky-100">
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white underline-offset-2 hover:underline cursor-pointer"
                >
                  {f.terms}
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white underline-offset-2 hover:underline cursor-pointer"
                >
                  {f.privacy}
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('refund')}
                  className="hover:text-white underline-offset-2 hover:underline cursor-pointer"
                >
                  {f.refund}
                </button>
              </div>
              <p className="text-sky-100/80">{f.rights}</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
