import React, { useState } from 'react';
import { X } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import type { Language } from '../types/courier';

interface GalleryModalProps {
  open: boolean;
  onClose: () => void;
  language: Language;
}

const OFFICIAL_BANNERS = [
  {
    id: 'banner-main',
    src: '/assets/banners/banner_main.jpg',
    title: 'Phoenix International Couriers — Telugu & Global Corridors Banner',
  },
  {
    id: 'banner-classic',
    src: '/assets/banners/banner_classic.jpg',
    title: 'Phoenix International Couriers — Official Branch Signage',
  },
  {
    id: 'banner-gold',
    src: '/assets/banners/banner_gold.jpg',
    title: 'Phoenix International Couriers — Gold Emblem Edition',
  },
];

const GALLERY_PHOTOS = [
  {
    id: 'gal-1',
    src: '/src/assets/images/phoenix_air_cargo_1796455337017.jpg',
    caption: 'Phoenix Flights — Dedicated International Air Cargo Operations',
  },
  {
    id: 'gal-2',
    src: '/src/assets/images/export_parcel_packing_1796453122300.jpg',
    caption: 'Vacuum-sealed homemade snacks & leak-proof pickle pouches',
  },
  {
    id: 'gal-3',
    src: '/src/assets/images/box_packing_strapping_1796460583798.jpg',
    caption: '5-ply export cartons with strapping & fragile sealing',
  },
];

export const GalleryModal: React.FC<GalleryModalProps> = ({ open, onClose, language }) => {
  const t = TRANSLATIONS[language].gallery;
  const [activeTab, setActiveTab] = useState<'banners' | 'photos'>('banners');

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.sectionTitle}
      className="fixed inset-0 z-50 bg-[#0A1B33]/80 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile-Safe Modal Header: Title + Pinned Close Button on Row 1, Switcher Tabs on Row 2 */}
        <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-slate-200 space-y-3 bg-white/95 backdrop-blur">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-[#0A1B33] leading-snug">
                {t.sectionTitle}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">{t.sectionSubtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors shrink-0 min-h-[34px]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setActiveTab('banners')}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-all text-center truncate ${
                activeTab === 'banners'
                  ? 'bg-[#0051A3] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              {t.bannersHeading}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('photos')}
              className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-all text-center truncate ${
                activeTab === 'photos'
                  ? 'bg-[#0051A3] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              {t.photosHeading}
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-3.5 sm:p-5 overflow-y-auto bg-[#F8FAFC] space-y-4">
          {activeTab === 'banners' ? (
            <div className="space-y-4">
              {OFFICIAL_BANNERS.map((banner) => (
                <div
                  key={banner.id}
                  className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-2xs"
                >
                  <img
                    src={banner.src}
                    alt={banner.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain block"
                  />
                  <p className="px-4 py-2 text-xs font-medium text-slate-700 border-t border-slate-100">
                    {banner.title}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GALLERY_PHOTOS.map((photo) => (
                <div
                  key={photo.id}
                  className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-2xs"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover block"
                  />
                  <p className="p-3 text-xs font-medium text-slate-700">{photo.caption}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
