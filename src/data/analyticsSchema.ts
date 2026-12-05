/**
 * Phase 2 Backend Analytics & Multi-Year Franchise Reporting Schema
 * -------------------------------------------------------------------
 * Modular TypeScript interfaces and sample JSON payload structure designed
 * for seamless connection to a Firebase / SQL / REST dashboard in Phase 2.
 */

export interface ShipmentLogRecord {
  awbNumber: string;
  bookingDateIso: string; // ISO-8601 e.g. "2026-11-18T11:20:00+05:30"
  fiscalYear: string; // e.g. "FY2026-27"
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  originBranchCode: 'NRT-522601';
  corridorType: 'international' | 'domestic';
  destinationCountryCode: string; // ISO 3166-1 alpha-2 ("US", "GB", "CA", "AU", "AE", "IN")
  destinationCity: string;
  destinationPostalCode: string;
  parcelCategory: 'documents' | 'snacks_pickles' | 'garments' | 'medicines' | 'electronics_gifts';
  actualWeightKg: number;
  volumetricWeightKg: number;
  chargeableWeightKg: number;
  carrierPartner: 'DHL' | 'FedEx' | 'UPS' | 'DTDC' | 'Aramex';
  grossRevenueInr: number;
  transitDaysActual: number;
  customsClearedStatus: 'delivered' | 'in_transit' | 'customs_hold';
}

export interface CountryShipmentRanking {
  fiscalYear: string;
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'ANNUAL';
  countryCode: string;
  countryName: string;
  rank: number;
  totalShipments: number;
  totalChargeableKg: number;
  revenueSharePercent: number;
  avgTransitDays: number;
}

export interface BranchRevenueAnalytics {
  branchId: 'NRT-522601';
  branchName: 'Phoenix International Couriers - Narasaraopet';
  currency: 'INR';
  periods: Array<{
    fiscalYear: string;
    quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
    internationalRevenueInr: number;
    domesticRevenueInr: number;
    totalParcels: number;
    avgTicketSizeInr: number;
    topParcelCategory: ShipmentLogRecord['parcelCategory'];
  }>;
}

export interface Phase2DashboardPayloadSchema {
  schemaVersion: '2026.1';
  branchContactNumber: '7799477288';
  shipmentLogs: ShipmentLogRecord[];
  countryRankings: CountryShipmentRanking[];
  revenueAnalytics: BranchRevenueAnalytics;
}

export const PHASE2_SAMPLE_SCHEMA: Phase2DashboardPayloadSchema = {
  schemaVersion: '2026.1',
  branchContactNumber: '7799477288',
  shipmentLogs: [
    {
      awbNumber: 'PHX-NRT-2026-08412',
      bookingDateIso: '2026-11-18T10:45:00+05:30',
      fiscalYear: 'FY2026-27',
      quarter: 'Q3',
      originBranchCode: 'NRT-522601',
      corridorType: 'international',
      destinationCountryCode: 'US',
      destinationCity: 'Dallas, TX',
      destinationPostalCode: '75001',
      parcelCategory: 'snacks_pickles',
      actualWeightKg: 12.0,
      volumetricWeightKg: 11.2,
      chargeableWeightKg: 12.0,
      carrierPartner: 'DHL',
      grossRevenueInr: 10800,
      transitDaysActual: 4,
      customsClearedStatus: 'delivered',
    },
    {
      awbNumber: 'PHX-NRT-2026-08419',
      bookingDateIso: '2026-11-20T15:10:00+05:30',
      fiscalYear: 'FY2026-27',
      quarter: 'Q3',
      originBranchCode: 'NRT-522601',
      corridorType: 'international',
      destinationCountryCode: 'GB',
      destinationCity: 'London',
      destinationPostalCode: 'SW1A 1AA',
      parcelCategory: 'medicines',
      actualWeightKg: 2.5,
      volumetricWeightKg: 2.0,
      chargeableWeightKg: 2.5,
      carrierPartner: 'FedEx',
      grossRevenueInr: 3650,
      transitDaysActual: 3,
      customsClearedStatus: 'delivered',
    },
  ],
  countryRankings: [
    {
      fiscalYear: 'FY2026-27',
      quarter: 'Q3',
      countryCode: 'US',
      countryName: 'United States',
      rank: 1,
      totalShipments: 412,
      totalChargeableKg: 4860,
      revenueSharePercent: 52.4,
      avgTransitDays: 4.8,
    },
    {
      fiscalYear: 'FY2026-27',
      quarter: 'Q3',
      countryCode: 'GB',
      countryName: 'United Kingdom',
      rank: 2,
      totalShipments: 168,
      totalChargeableKg: 1740,
      revenueSharePercent: 19.2,
      avgTransitDays: 4.1,
    },
    {
      fiscalYear: 'FY2026-27',
      quarter: 'Q3',
      countryCode: 'CA',
      countryName: 'Canada',
      rank: 3,
      totalShipments: 124,
      totalChargeableKg: 1510,
      revenueSharePercent: 14.8,
      avgTransitDays: 5.9,
    },
  ],
  revenueAnalytics: {
    branchId: 'NRT-522601',
    branchName: 'Phoenix International Couriers - Narasaraopet',
    currency: 'INR',
    periods: [
      {
        fiscalYear: 'FY2026-27',
        quarter: 'Q1',
        internationalRevenueInr: 1485000,
        domesticRevenueInr: 312000,
        totalParcels: 684,
        avgTicketSizeInr: 2627,
        topParcelCategory: 'snacks_pickles',
      },
      {
        fiscalYear: 'FY2026-27',
        quarter: 'Q2',
        internationalRevenueInr: 1840000,
        domesticRevenueInr: 348000,
        totalParcels: 812,
        avgTicketSizeInr: 2694,
        topParcelCategory: 'snacks_pickles',
      },
    ],
  },
};
