import React from 'react';
import { X, FileCheck2, Lock, RotateCcw } from 'lucide-react';
import { BRANCH_CONTACT } from '../data/pincodes';

export type LegalTab = 'terms' | 'privacy' | 'refund';

interface LegalPolicyModalProps {
  openTab: LegalTab | null;
  onSelectTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export const LegalPolicyModal: React.FC<LegalPolicyModalProps> = ({
  openTab,
  onSelectTab,
  onClose,
}) => {
  if (!openTab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Phoenix International Couriers Policies"
      className="fixed inset-0 z-50 bg-[#0A1B33]/80 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl border border-slate-200/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile-Safe Header: Title + Pinned Close Button on Row 1, Policy Switcher on Row 2 */}
        <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-slate-200 space-y-3 bg-white/95 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm sm:text-base font-bold text-[#0A1B33] truncate">
              Phoenix Courier Policies
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close policy dialog"
              className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors shrink-0 min-h-[34px]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>

          <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/80 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => onSelectTab('terms')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                openTab === 'terms'
                  ? 'bg-[#0051A3] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <FileCheck2 className="w-3.5 h-3.5 shrink-0 hidden sm:inline" aria-hidden="true" />
              <span className="truncate">Terms</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('privacy')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                openTab === 'privacy'
                  ? 'bg-[#0051A3] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <Lock className="w-3.5 h-3.5 shrink-0 hidden sm:inline" aria-hidden="true" />
              <span className="truncate">Privacy</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('refund')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                openTab === 'refund'
                  ? 'bg-[#0051A3] text-white shadow-xs'
                  : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0 hidden sm:inline" aria-hidden="true" />
              <span className="truncate">Refunds</span>
            </button>
          </div>
        </div>

        {/* Policy Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {openTab === 'terms' && (
            <>
              <div>
                <h2 className="text-lg font-bold text-[#0A1B33]">
                  Terms &amp; Conditions of Carriage — Phoenix International Couriers
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Effective 2026 · Narasaraopet Authorized International Dispatch Center
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-[#0A1B33]">1. Air Waybill &amp; Sender Declaration</h3>
                  <p>
                    Every international consignment booked through Phoenix International Couriers is governed by our non-negotiable Air Waybill and applicable international conventions (Warsaw / Montreal Conventions). The sender guarantees that all declared contents, weights, and values on the commercial or gift invoice are truthful and accompanied by valid government KYC (Aadhaar, PAN, or Passport).
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#0A1B33]">2. Chargeable Weight &amp; Monthly Tariff Changes</h3>
                  <p>
                    Freight charges are calculated on whichever is higher between actual scale weight and IATA volumetric weight ((L × W × H in cm) ÷ 5000). Online estimator rates are indicative only; monthly international tariffs fluctuate with global aviation fuel surcharges, carrier capacity, and geopolitical conditions.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#0A1B33]">3. Prohibited Items &amp; Inspection Authority</h3>
                  <p>
                    Phoenix International Couriers reserves the right to inspect any parcel prior to export sealing. Senders must strictly exclude prohibited goods (gold, silver, currency, flammables, camphor, aerosols, batteries, power banks, narcotics, non-veg pickles, ghee, seeds, and unmarked powders). Any fine, confiscation, or penalty imposed by customs or aviation security rests solely with the sender.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#0A1B33]">4. Destination Customs Duties &amp; Perishables</h3>
                  <p>
                    Destination import duties, VAT/GST, biosecurity inspection fees, or quarantine hold charges—if levied by the receiving country—are payable directly by the consignee prior to delivery. Transit timelines are estimates and exclude customs clearance holds. While we provide multi-layer vacuum sealing, Phoenix International Couriers is not liable for natural spoilage of perishable homemade food items.
                  </p>
                </div>
              </div>
            </>
          )}

          {openTab === 'privacy' && (
            <>
              <div>
                <h2 className="text-lg font-bold text-[#0A1B33]">
                  Privacy &amp; KYC Data Protection Policy
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Compliant with Indian Digital Personal Data Protection (DPDP) &amp; Customs Export Norms
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-[#0A1B33]">1. Information Collected</h3>
                  <p>
                    To fulfill international air &amp; sea courier bookings, we collect sender and recipient names, delivery addresses, postal/ZIP codes, active phone numbers, itemized packing declarations, and mandatory Indian export KYC documents (Aadhaar/PAN/Passport).
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#0A1B33]">2. Purpose &amp; Authorized Sharing</h3>
                  <p>
                    Your contact and shipment details are shared strictly with global express airline partners (such as DHL, FedEx, UPS, Aramex), customs brokers, and regulatory port/airport authorities solely for airway bill generation, customs clearance, and doorstep delivery tracking. We never sell or rent customer data to third-party marketers.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#0A1B33]">3. WhatsApp &amp; Inquiry Security</h3>
                  <p>
                    Estimator inputs submitted via WhatsApp ({BRANCH_CONTACT.phoneDisplay}) are used exclusively by our branch desk to prepare your freight quotation and packing checklist. Statutory shipping and KYC records are retained securely only for the duration required by Indian customs and tax regulations.
                  </p>
                </div>
              </div>
            </>
          )}

          {openTab === 'refund' && (
            <>
              <div>
                <h2 className="text-lg font-bold text-[#0A1B33]">
                  Cancellation, Refund &amp; Liability Claims Policy
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Transparent Claims &amp; Dispute Resolution · Phoenix International Couriers
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-bold text-[#0A1B33]">1. Pre-Dispatch Cancellation &amp; Refunds</h3>
                  <p>
                    Shipments cancelled at the branch before physical handover to the international line-haul carrier qualify for a full freight refund minus actual packing material or vacuum-sealing charges already consumed. Once an Air Waybill is scanned into the export airport hub, freight cancellations are not eligible for refund.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#0A1B33]">2. Customs Rejection &amp; Return-to-Origin</h3>
                  <p>
                    If a shipment is rejected at origin airport X-ray or destination customs due to undeclared restricted/prohibited goods, no freight refund is payable, and any return-to-origin or destruction fees charged by the airline/customs authority will be billed to the sender.
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#0A1B33]">3. Lost or Damaged Shipment Claims</h3>
                  <p>
                    Any claim for physical loss or transit damage (excluding fragile liquids/glassware or perishable food spoilage) must be reported in writing within 7 days of delivery (or 15 days from expected delivery for non-delivery) with Air Waybill copy, original invoice, and photographic proof. Liability for uninsured parcels follows standard international carrier limits (up to USD $100 or declared invoice value, whichever is lower).
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-[#0A1B33]">4. Branch Support Desk</h3>
                  <p>
                    For claim assistance or billing queries, contact our Narasaraopet branch at{' '}
                    <span className="font-semibold text-[#0A1B33]">{BRANCH_CONTACT.phoneDisplay}</span> or{' '}
                    <span className="font-semibold text-[#0051A3]">{BRANCH_CONTACT.email}</span>.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
