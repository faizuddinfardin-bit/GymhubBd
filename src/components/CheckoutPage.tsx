import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Lock, Smartphone } from 'lucide-react';
import {
  Gym,
  GymPass,
  InfoTopic,
  PageRoute,
  PassPlanType,
  PaymentMethod,
  UserProfile,
} from '../types';
import { formatBDT, getPlanDisplayLabel } from '../utils/format';
import { TrustBadges } from './BrandMark';

interface CheckoutPageProps {
  gym: Gym;
  planType: PassPlanType;
  user: UserProfile;
  existingPassCount: number;
  onChangePlan: (plan: PassPlanType) => void;
  onBack: () => void;
  onCompletePayment: (pass: GymPass) => void;
  onNavigateInfo: (route: PageRoute, topic?: InfoTopic) => void;
}

export function CheckoutPage({
  gym,
  planType,
  user,
  existingPassCount,
  onChangePlan,
  onBack,
  onCompletePayment,
  onNavigateInfo,
}: CheckoutPageProps) {
  const [name, setName] = useState(user.isLoggedIn ? user.name : 'Faizuddin Fardin');
  const [phone, setPhone] = useState(user.isLoggedIn ? user.phone : '01876271xxx');
  const [email, setEmail] = useState(
    user.isLoggedIn ? user.email : 'faizuddin.fardin@example.com'
  );
  const [startDate, setStartDate] = useState('2026-12-05');
  // Unticked by default
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bKash');

  const isTrial = planType === 'trial';

  const getPricing = () => {
    switch (planType) {
      case 'trial':
        return { usual: gym.trialPrice, online: gym.trialPrice, admissionWaived: 0 };
      case 'monthly':
        return {
          usual: gym.usualMonthlyFee,
          online: gym.onlineMonthlyFee,
          admissionWaived: gym.admissionFee,
        };
      case 'three-month':
        return {
          usual: gym.threeMonthUsualFee,
          online: gym.threeMonthOnlineFee,
          admissionWaived: gym.admissionFee,
        };
      case 'student':
        return {
          usual: gym.usualMonthlyFee,
          online: gym.studentRate ?? gym.onlineMonthlyFee,
          admissionWaived: gym.admissionFee,
        };
    }
  };

  const pricing = getPricing();
  const planLabel = isTrial ? 'One-visit trial' : getPlanDisplayLabel(planType);

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const bookingId =
      existingPassCount <= 3 ? 'GHB-24817' : `GHB-${24818 + existingPassCount}`;

    const newPass: GymPass = {
      bookingId,
      gymId: gym.id,
      gymName: gym.name,
      gymAddress: gym.address,
      planType,
      planLabel,
      usualPrice: pricing.usual,
      onlinePrice: pricing.online,
      admissionFeeWaived: pricing.admissionWaived,
      totalPaid: pricing.online,
      customerName: name.trim() || 'Faizuddin Fardin',
      phone: phone.trim() || '01876271xxx',
      email: email.trim() || 'faizuddin.fardin@example.com',
      startDate: isTrial ? undefined : startDate,
      whatsappOptIn,
      paymentMethod,
      status: 'Active',
      purchasedAt: '4 Dec 2026',
      validUntil: isTrial ? '11 Dec 2026' : '4 Jan 2027',
    };

    // Immediately simulate successful payment and navigate to QR confirmation (no modal/pop-up)
    onCompletePayment(newPass);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-12">
      <div className="space-y-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-600 hover:text-[#111315] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to {gym.name}</span>
        </button>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111315]">
          Checkout
        </h1>
        <p className="text-sm text-neutral-600">
          Guest checkout — no account needed. Simulated demo payment only.
        </p>
      </div>

      {/* Plan switcher */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'trial', label: `One-visit trial (${formatBDT(gym.trialPrice)})` },
            { id: 'monthly', label: `Monthly (${formatBDT(gym.onlineMonthlyFee)})` },
            { id: 'three-month', label: `3 months (${formatBDT(gym.threeMonthOnlineFee)})` },
            ...(gym.studentRate
              ? [{ id: 'student' as const, label: `Student rate (${formatBDT(gym.studentRate)})` }]
              : []),
          ] as Array<{ id: PassPlanType; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChangePlan(item.id)}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              planType === item.id
                ? 'bg-[#111315] text-white border-[#111315]'
                : 'bg-white text-[#111315] border-neutral-300 hover:border-[#111315]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Order Summary — clear price breakdown, no hidden charges/commission/VAT */}
        <aside className="lg:col-span-5 lg:order-2 rounded-2xl border border-neutral-200 bg-neutral-50 p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#111315]">Order summary</h2>

          <div className="space-y-1 pb-3 border-b border-neutral-200">
            <p className="text-xs font-medium text-neutral-500">Gym</p>
            <p className="font-display text-lg font-bold text-[#111315]">{gym.name}</p>
            <p className="text-sm font-medium text-neutral-700">Pass type: {planLabel}</p>
          </div>

          <div className="space-y-2.5 text-sm">
            {isTrial ? (
              <div className="flex items-center justify-between">
                <span className="text-neutral-700">One-visit trial</span>
                <span className="font-bold text-[#111315] tabular-nums">
                  {formatBDT(pricing.online)}
                </span>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-600">Usual monthly membership</span>
                  <span className="text-neutral-500 line-through tabular-nums">
                    {formatBDT(pricing.usual)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-700">GymHub online price</span>
                  <span className="font-bold text-[#111315] tabular-nums">
                    {formatBDT(pricing.online)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-600">Admission fee</span>
                  <span className="text-neutral-500 line-through tabular-nums">
                    {formatBDT(pricing.admissionWaived)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-neutral-700">Admission fee promotion</span>
                  <span className="font-bold text-[#059669]">Waived</span>
                </div>
              </>
            )}
          </div>

          <div className="pt-3 border-t border-neutral-200 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-bold text-[#111315]">Total payable</span>
              <span className="font-display text-3xl font-extrabold text-[#111315] tabular-nums">
                {formatBDT(pricing.online)}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#059669]">No extra charges at the gym.</p>
          </div>
        </aside>

        {/* Guest Details & Simulated Payment Selector */}
        <form
          onSubmit={handlePaySubmit}
          className="lg:col-span-7 lg:order-1 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 space-y-6"
        >
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-[#111315]">Visitor details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#111315] mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#111315]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-semibold text-[#111315] mb-1.5"
                >
                  Mobile number (WhatsApp)
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#111315]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-semibold text-[#111315] mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#111315]"
                />
              </div>

              {!isTrial && (
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-start"
                    className="block text-xs font-semibold text-[#111315] mb-1.5"
                  >
                    Membership start date
                  </label>
                  <input
                    id="checkout-start"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#111315]"
                  />
                </div>
              )}
            </div>

            <label className="flex items-start gap-2.5 text-sm text-[#111315] pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={whatsappOptIn}
                onChange={(e) => setWhatsappOptIn(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-[#D9381E] rounded"
              />
              <span>Send my pass and reminders on WhatsApp.</span>
            </label>
          </div>

          <div className="pt-4 border-t border-neutral-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#111315]">
                Payment method (Simulated)
              </h2>
              <span className="text-xs font-medium text-neutral-500">Demo only</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {(['bKash', 'Nagad', 'Card'] as PaymentMethod[]).map((method) => {
                const active = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`min-h-[52px] px-3 rounded-xl border text-sm font-bold flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111315] text-white border-[#111315]'
                        : 'bg-white text-[#111315] border-neutral-300 hover:border-[#111315]'
                    }`}
                  >
                    {method === 'Card' ? (
                      <CreditCard className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Smartphone className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{method}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-neutral-500">
              No real card, bKash, or Nagad credentials are collected. Clicking Pay immediately simulates confirmation.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="submit"
              className="w-full min-h-[52px] rounded-xl bg-[#D9381E] text-white text-base font-bold hover:bg-[#BF2F17] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Pay {formatBDT(pricing.online)}</span>
            </button>
            <p className="text-xs text-neutral-500 text-center">
              By paying, you agree to our{' '}
              <button
                type="button"
                onClick={() => onNavigateInfo('info', 'refund-policy')}
                className="underline text-[#111315] hover:text-[#D9381E] cursor-pointer"
              >
                7-day refund policy
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigateInfo('info', 'terms')}
                className="underline text-[#111315] hover:text-[#D9381E] cursor-pointer"
              >
                Terms
              </button>
              .
            </p>
          </div>
        </form>
      </div>

      <TrustBadges compact />
    </div>
  );
}
