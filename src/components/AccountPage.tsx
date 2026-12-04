import React, { useState } from 'react';
import {
  Download,
  QrCode,
  RotateCcw,
  User,
  CheckCircle2,
  X,
} from 'lucide-react';
import { GymPass, PassStatus, RefundRequest, UserProfile } from '../types';
import { formatBDT } from '../utils/format';
import { QRCodeMatrix } from './BrandMark';

interface AccountPageProps {
  user: UserProfile;
  passes: GymPass[];
  refunds: RefundRequest[];
  onUpdateUser: (next: UserProfile) => void;
  onSubmitRefund: (req: RefundRequest) => void;
}

type AccountTab = 'passes' | 'history' | 'refund' | 'profile';

export function AccountPage({
  user,
  passes,
  refunds,
  onUpdateUser,
  onSubmitRefund,
}: AccountPageProps) {
  const [activeTab, setActiveTab] = useState<AccountTab>('passes');
  const [passFilter, setPassFilter] = useState<PassStatus>('Active');
  const [selectedPass, setSelectedPass] = useState<GymPass | null>(null);

  // Refund form
  const [refundBookingId, setRefundBookingId] = useState(passes[0]?.bookingId || 'GHB-24817');
  const [refundReason, setRefundReason] = useState('Gym could not accept pass during listed hours');
  const [payoutNumber, setPayoutNumber] = useState(user.phone || '01876271xxx');
  const [refundSubmitted, setRefundSubmitted] = useState(false);

  // Profile form
  const [profileName, setProfileName] = useState(user.name);
  const [profilePhone, setProfilePhone] = useState(user.phone);
  const [profileEmail, setProfileEmail] = useState(user.email);
  const [profileSaved, setProfileSaved] = useState(false);

  const filteredPasses = passes.filter((p) => p.status === passFilter);

  const downloadReceipt = (p: GymPass) => {
    const receipt = [
      'GYMHUB BD — PAYMENT RECEIPT',
      `Receipt / Booking ID: ${p.bookingId}`,
      `Date: ${p.purchasedAt}`,
      `Customer: ${p.customerName} (${p.email})`,
      `Gym: ${p.gymName}`,
      `Plan: ${p.planLabel}`,
      `Admission fee waived: ${formatBDT(p.admissionFeeWaived)}`,
      `Total paid (${p.paymentMethod}): ${formatBDT(p.totalPaid)}`,
      `Status: ${p.status}`,
    ].join('\n');

    const blob = new Blob([receipt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${p.bookingId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!user.isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 sm:px-6 py-12 space-y-6">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-5">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl font-extrabold text-[#111315]">
              Log in to GymHub BD
            </h1>
            <p className="text-sm text-neutral-600">
              View your QR passes, download receipts, or request a 7-day guarantee refund.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onUpdateUser({ ...user, isLoggedIn: true })}
            className="w-full min-h-[48px] rounded-xl bg-[#D9381E] text-white text-sm font-bold hover:bg-[#BF2F17] transition-colors cursor-pointer"
          >
            Continue as Demo Member ({user.name})
          </button>

          <p className="text-xs text-neutral-500 text-center">
            No password required in this interactive prototype. Guest checkout passes appear automatically.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#D9381E]">My account</p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111315]">
            Welcome, {user.name}
          </h1>
          <p className="text-sm text-neutral-600">
            {user.phone} · {user.email}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onUpdateUser({ ...user, isLoggedIn: false })}
          className="min-h-[40px] px-4 rounded-xl border border-neutral-300 text-xs font-semibold text-[#111315] hover:border-[#111315] self-start cursor-pointer"
        >
          Log out
        </button>
      </div>

      {/* Account Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-neutral-200 pb-3">
        {(
          [
            { id: 'passes', label: 'My passes' },
            { id: 'history', label: 'Booking history & receipts' },
            { id: 'refund', label: 'Refund request' },
            { id: 'profile', label: 'Profile details' },
          ] as Array<{ id: AccountTab; label: string }>
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[40px] px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-[#111315] text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: My passes */}
      {activeTab === 'passes' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {(['Active', 'Used', 'Expired'] as PassStatus[]).map((status) => {
              const count = passes.filter((p) => p.status === status).length;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setPassFilter(status)}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    passFilter === status
                      ? 'bg-[#D9381E] text-white border-[#D9381E]'
                      : 'bg-white text-[#111315] border-neutral-300'
                  }`}
                >
                  {status} ({count})
                </button>
              );
            })}
          </div>

          {filteredPasses.length === 0 ? (
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center text-sm text-neutral-600">
              No {passFilter.toLowerCase()} passes right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPasses.map((p) => (
                <div
                  key={p.bookingId}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#111315]">{p.bookingId}</span>
                      <span
                        className={`font-semibold ${
                          p.status === 'Active'
                            ? 'text-[#059669]'
                            : p.status === 'Used'
                            ? 'text-neutral-600'
                            : 'text-neutral-400'
                        }`}
                      >
                        {p.status}
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#111315]">
                      {p.gymName}
                    </h2>
                    <p className="text-sm text-neutral-600">
                      {p.planLabel} · {formatBDT(p.totalPaid)}
                    </p>
                    <p className="text-xs text-neutral-500">
                      {p.status === 'Used' && p.scannedAt
                        ? `Scanned: ${p.scannedAt}`
                        : `Valid until ${p.validUntil}`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPass(p)}
                      className="flex-1 min-h-[42px] px-3 rounded-xl bg-[#111315] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <QrCode className="w-4 h-4" aria-hidden="true" />
                      <span>Show QR pass</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadReceipt(p)}
                      className="min-h-[42px] px-3 rounded-xl border border-neutral-300 text-xs font-semibold text-[#111315] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Receipt</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Booking history & receipts */}
      {activeTab === 'history' && (
        <div className="rounded-2xl border border-neutral-200 bg-white overflow-x-auto">
          <table className="w-full min-w-[540px] text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50 text-xs text-neutral-600">
                <th className="p-4 font-semibold">Booking ID</th>
                <th className="p-4 font-semibold">Gym &amp; Pass</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Paid</th>
                <th className="p-4 font-semibold">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {passes.map((p) => (
                <tr key={p.bookingId} className="border-b border-neutral-100">
                  <td className="p-4 font-mono text-xs font-semibold text-[#111315]">
                    {p.bookingId}
                  </td>
                  <td className="p-4">
                    <p className="font-semibold text-[#111315]">{p.gymName}</p>
                    <p className="text-xs text-neutral-500">{p.planLabel}</p>
                  </td>
                  <td className="p-4 text-xs text-neutral-600">{p.purchasedAt}</td>
                  <td className="p-4 tabular-nums">
                    <span className="font-semibold text-[#111315]">{formatBDT(p.totalPaid)}</span>
                    <span className="block text-xs text-neutral-500">{p.paymentMethod}</span>
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => downloadReceipt(p)}
                      className="min-h-[36px] px-3 rounded-lg border border-neutral-300 text-xs font-semibold text-[#111315] hover:border-[#111315] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Refund request form */}
      {activeTab === 'refund' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const matched = passes.find((p) => p.bookingId === refundBookingId);
              onSubmitRefund({
                id: `REF-${Math.floor(1000 + Math.random() * 9000)}`,
                bookingId: refundBookingId,
                gymName: matched?.gymName || 'Partner gym',
                reason: refundReason,
                payoutNumber,
                submittedAt: '4 Dec 2026',
                status: 'Submitted · Under 7-day guarantee review',
              });
              setRefundSubmitted(true);
            }}
            className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-[#D9381E]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#111315]">
                Request a 7-day guarantee refund
              </h2>
            </div>
            <p className="text-sm text-neutral-600">
              If a gym could not accept your valid QR pass, submit your booking ID for a full refund within 7 days.
            </p>

            <div>
              <label htmlFor="refund-booking" className="block text-xs font-semibold text-[#111315] mb-1.5">
                Select booking
              </label>
              <select
                id="refund-booking"
                value={refundBookingId}
                onChange={(e) => setRefundBookingId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm bg-white"
              >
                {passes.map((p) => (
                  <option key={p.bookingId} value={p.bookingId}>
                    {p.bookingId} — {p.gymName} ({formatBDT(p.totalPaid)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="refund-reason" className="block text-xs font-semibold text-[#111315] mb-1.5">
                Reason
              </label>
              <select
                id="refund-reason"
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm bg-white"
              >
                <option value="Gym could not accept pass during listed hours">
                  Gym could not accept pass during listed hours
                </option>
                <option value="Gym closed unexpectedly">Gym closed unexpectedly</option>
                <option value="Asked for extra charge at front desk">
                  Asked for extra charge at front desk
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="refund-payout" className="block text-xs font-semibold text-[#111315] mb-1.5">
                bKash or Nagad number for refund
              </label>
              <input
                id="refund-payout"
                type="tel"
                required
                value={payoutNumber}
                onChange={(e) => setPayoutNumber(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm"
              />
            </div>

            <button
              type="submit"
              className="min-h-[46px] px-6 rounded-xl bg-[#D9381E] text-white text-sm font-bold hover:bg-[#BF2F17] cursor-pointer"
            >
              Submit refund request
            </button>

            {refundSubmitted && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Refund request submitted. We process full refunds within 7 days.</span>
              </div>
            )}
          </form>

          <div className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-neutral-50 p-5 space-y-3">
            <h3 className="font-display text-base font-bold text-[#111315]">Submitted requests</h3>
            {refunds.length === 0 ? (
              <p className="text-xs text-neutral-500">No refund requests submitted yet.</p>
            ) : (
              <ul className="space-y-3">
                {refunds.map((r) => (
                  <li key={r.id} className="rounded-xl bg-white border border-neutral-200 p-3.5 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#111315]">{r.bookingId}</span>
                      <span className="text-neutral-500">{r.submittedAt}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#111315]">{r.gymName}</p>
                    <p className="text-xs text-neutral-600">{r.reason}</p>
                    <p className="text-xs font-semibold text-[#059669]">{r.status}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Profile details */}
      {activeTab === 'profile' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onUpdateUser({
              ...user,
              name: profileName,
              phone: profilePhone,
              email: profileEmail,
            });
            setProfileSaved(true);
          }}
          className="max-w-lg rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#111315]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#111315]">Profile details</h2>
          </div>

          <div>
            <label htmlFor="prof-name" className="block text-xs font-semibold text-[#111315] mb-1.5">
              Name
            </label>
            <input
              id="prof-name"
              type="text"
              value={profileName}
              onChange={(e) => {
                setProfileName(e.target.value);
                setProfileSaved(false);
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm"
            />
          </div>

          <div>
            <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#111315] mb-1.5">
              WhatsApp mobile number
            </label>
            <input
              id="prof-phone"
              type="tel"
              value={profilePhone}
              onChange={(e) => {
                setProfilePhone(e.target.value);
                setProfileSaved(false);
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm"
            />
          </div>

          <div>
            <label htmlFor="prof-email" className="block text-xs font-semibold text-[#111315] mb-1.5">
              Email
            </label>
            <input
              id="prof-email"
              type="email"
              value={profileEmail}
              onChange={(e) => {
                setProfileEmail(e.target.value);
                setProfileSaved(false);
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm"
            />
          </div>

          <button
            type="submit"
            className="min-h-[44px] px-6 rounded-xl bg-[#111315] text-white text-sm font-semibold cursor-pointer"
          >
            Save profile
          </button>

          {profileSaved && (
            <p className="text-xs font-semibold text-[#059669]">Profile details updated.</p>
          )}
        </form>
      )}

      {/* Modal to inspect any pass QR */}
      {selectedPass && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`QR Pass ${selectedPass.bookingId}`}
        >
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 space-y-4 text-center border border-neutral-200 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-[#111315]">
                {selectedPass.bookingId}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPass(null)}
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg hover:bg-neutral-100 cursor-pointer"
                aria-label="Close QR modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <QRCodeMatrix value={selectedPass.bookingId} size={184} />
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-[#111315]">
                {selectedPass.gymName}
              </h3>
              <p className="text-xs text-neutral-600">{selectedPass.planLabel}</p>
              <p className="text-xs font-semibold text-[#111315]">
                Valid until {selectedPass.validUntil}
              </p>
            </div>
            <p className="text-xs text-neutral-500">
              Show this QR at the front desk. Please carry your NID or student ID.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
