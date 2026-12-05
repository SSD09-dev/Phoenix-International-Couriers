export type Language = 'en' | 'te' | 'hi';

export type FontScaleLevel = 'sm' | 'md' | 'lg';

export type LocalizedText = Record<Language, string>;

export type ParcelType =
  | 'documents'
  | 'snacks_pickles'
  | 'garments'
  | 'medicines'
  | 'electronics_gifts';

export type DestinationKind = 'international' | 'domestic';

export interface PostalDirectoryEntry {
  id: string;
  code: string;
  city: string;
  regionOrState: string;
  country: string;
  countryCode: string;
  kind: DestinationKind;
  zone: string;
  formatLabel: string;
  formatExample: string;
  regexPattern: string;
  transitDays: string;
  addressTemplate: string;
}

export interface DestinationRule {
  id: string;
  name: LocalizedText;
  kind: DestinationKind;
  regionGroup: 'usa_canada' | 'uk_europe' | 'australia_nz' | 'uae_singapore' | 'india_domestic';
  countryCode: string;
  zone: string;
  transitAir: LocalizedText;
  transitSea?: LocalizedText;
  postalFormat: string;
  postalExample: string;
  postalRegex: string;
  ratePerKgMinInr: number;
  ratePerKgMaxInr: number;
  docFlatRateInr: number;
  allowedHighlights: Record<Language, string[]>;
  packingSteps: Record<Language, string[]>;
  requiredDocs: Record<Language, string[]>;
  cautionNote: LocalizedText;
}

export interface ProhibitedCategory {
  id: string;
  iconName: 'flame' | 'battery' | 'droplets' | 'shieldAlert' | 'flask';
  title: LocalizedText;
  items: Record<Language, string[]>;
  riskNote: LocalizedText;
}

export interface PenaltyRow {
  item: LocalizedText;
  fineInr: string;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  originTown: string;
  destinationCity: string;
  destinationRegion: 'usa_canada' | 'uk_europe' | 'australia_nz' | 'uae_singapore' | 'india_domestic';
  language: 'en' | 'te';
  parcelSummary: string;
  transitTime: string;
  shipmentDate: string;
  quote: string;
}
