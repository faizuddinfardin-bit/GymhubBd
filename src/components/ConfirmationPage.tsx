import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  Printer,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { GymPass, PageRoute } from '../types';
import { formatBDT } from '../utils/format';
import { QRCodeMatrix, TrustBadges } from './BrandMark';

interface ConfirmationPageProps {
  pass: GymPass;
  onNavigate: (route: PageRoute) => void;
  onOpenWhatsApp: (context?: string) => void;
}

export function ConfirmationPage({
  pass,
  onNavigate,
  onOpenWhatsApp,
}: ConfirmationPageProps) {
  const [savedNotice, setSavedNotice] = useState(false);
  const [directionsNotice, setDirectionsNotice] = useState(false);

  // Dummy QR payload containing only non-sensitive booking & gym identifiers
  const dummyQrPayload = `${pass.bookingId}|${pass.gymName}|${pass.planLabel}|DEMO`;

  const handleSavePass = () => {
    const content = [
      'GYMHUB BD — DIGITAL QR PASS (DEMO)',
      '----------------------------------------',
      'Payment successful — Demo transaction',
      `Booking ID: ${pass.bookingId}`,
      `Gym: ${pass.gymName}`,
      `Address: ${pass.gymAddress}`,
      `Pass type: ${pass.planLabel}`,
      `Amount paid: ${formatBDT(pass.totalPaid)} (${pass.paymentMethod} simulated)`,
      `Valid until: ${pass.validUntil}, during the gym's listed hours`,
      '----------------------------------------',
      'Show this QR pass at the gym reception. Carry your NID or student ID.',
      'Guarantee: Full refund within 7 days if the gym cannot accept your pass.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${pass.bookingId}-${pass.gymId}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setSavedNotice(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6 pb-12">
      {/* Confirmation card */}
      <div className="rounded-3xl border border-neutral-200 bg-white overflow-hidden shadow-sm">
        <div className="bg-[#111315] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#C5F451] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-[#C5F451]">
                Payment successful — Demo transaction
              </p>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold mt-0.5">
                Your pass is confirmed.
              </h1>
              <p className="text-xs sm:text-sm text-neutral-300 mt-0.5">
                GymHub BD Digital Pass · Also sent to your WhatsApp and email.
              </p>
            </div>
          </div>
          <span className="font-display text-xs font-extrabold tracking-tight bg-white text-[#111315] px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
            GymHub BD
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-6 text-center">
          <div className="space-y-2">
            <QRCodeMatrix value={dummyQrPayload} size={196} />
            <p className="font-mono text-lg font-bold text-[#111315] tracking-wider pt-1">
              Booking ID: {pass.bookingId}
            </p>
          </div>

          <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 sm:p-5 text-left space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-neutral-500">Gym name</p>
                <h2 className="font-display text-xl font-extrabold text-[#111315]">
                  {pass.gymName}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">{pass.gymAddress}</p>
              </div>
              <span className="font-mono text-xs font-bold text-[#059669] whitespace-nowrap">
                {pass.status}
              </span>
            </div>

            <div className="pt-3 border-t border-neutral-200 grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-neutral-500 block text-xs">Pass type</span>
                <span className="font-bold text-[#111315]">{pass.planLabel}</span>
              </div>
              <div>
                <span className="text-neutral-500 block text-xs">Amount paid</span>
                <span className="font-display text-lg font-extrabold text-[#111315] tabular-nums">
                  {formatBDT(pass.totalPaid)}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-[#111315] pt-1">
              Valid until {pass.validUntil}, during the gym’s listed hours.
            </p>
          </div>

          <div className="rounded-xl bg-neutral-100 p-3.5 text-sm font-medium text-[#111315]">
            Show this QR code at the gym reception. Please carry your NID or student ID.
          </div>

          {/* Action Buttons: Download, Print, Directions, WhatsApp */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 print:hidden">
            <button
              type="button"
              onClick={handleSavePass}
              className="min-h-[44px] px-3 rounded-xl bg-[#111315] text-white text-xs sm:text-sm font-semibold hover:bg-neutral-800 inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download pass</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] px-3 rounded-xl border border-neutral-300 text-xs sm:text-sm font-semibold text-[#111315] hover:border-[#111315] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Print pass</span>
            </button>
            <button
              type="button"
              onClick={() => setDirectionsNotice(true)}
              className="min-h-[44px] px-3 rounded-xl border border-neutral-300 text-xs sm:text-sm font-semibold text-[#111315] hover:border-[#111315] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#D9381E] shrink-0" aria-hidden="true" />
              <span>Directions</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenWhatsApp(`Help with pass ${pass.bookingId} at ${pass.gymName}`)}
              className="min-h-[44px] px-3 rounded-xl border border-neutral-300 text-xs sm:text-sm font-semibold text-[#111315] hover:border-[#111315] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              <span>Help</span>
            </button>
          </div>

          {savedNotice && (
            <p className="text-xs font-medium text-[#059669]">
              Pass {pass.bookingId} downloaded and saved to My Account.
            </p>
          )}
          {directionsNotice && (
            <p className="text-xs font-medium text-[#111315] bg-neutral-50 border border-neutral-200 rounded-lg p-2.5">
              Route pinned: {pass.gymAddress}
            </p>
          )}

          <div className="pt-2 border-t border-neutral-200 flex items-start gap-2 text-left text-xs text-neutral-600">
            <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              If the gym cannot accept your pass, we refund you in full within 7 days.
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 print:hidden">
        <button
          type="button"
          onClick={() => onNavigate('account')}
          className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl border border-neutral-300 text-sm font-semibold text-[#111315] hover:border-[#111315] inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>View in My account</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate('partner-scanner')}
          className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl text-sm font-semibold text-[#D9381E] hover:underline cursor-pointer"
        >
          Preview gym front-desk QR scanner →
        </button>
      </div>

      <TrustBadges compact />
    </div>
  );
}
