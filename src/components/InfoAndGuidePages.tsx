import React, { useState } from 'react';
import {
  CheckCircle2,
  QrCode,
  Calendar,
  TrendingUp,
  MessageCircle,
  ScanLine,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { InfoTopic, PageRoute } from '../types';
import { formatBDT } from '../utils/format';
import { TrustBadges } from './BrandMark';

/* ============================================================================
 * Page 8: How It Works & FAQ
 * ========================================================================== */
export function HowItWorksPage({
  onNavigate,
  onOpenWhatsApp,
}: {
  onNavigate: (route: PageRoute) => void;
  onOpenWhatsApp: (context?: string) => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What are the trial pass rules?',
      a: 'Each BDT 300 pass is valid for one visit within 7 days of purchase, during the gym’s listed opening hours (including ladies’ hours if eligible). Always bring your NID or Student ID along with your QR pass.',
    },
    {
      q: 'How do refunds work if a gym cannot accept my pass?',
      a: 'If a partner gym cannot honour your valid QR pass during its listed hours, message us on WhatsApp or submit a request in My Account. We refund 100% of your payment within 7 days.',
    },
    {
      q: 'Which payment methods are supported?',
      a: 'You can pay online with bKash, Nagad, or any Visa/Mastercard debit or credit card. Guest checkout is supported — no account is needed to buy a trial or membership.',
    },
    {
      q: 'How do ladies’ hours and women-only gyms work?',
      a: 'Some Dhanmondi gyms offer dedicated ladies’ hours (for example, Lakeview Fitness 10 AM–1 PM daily or CoreFit Studio 3 PM–6 PM daily), while Pulse Women\'s Fitness is a women-only gym.',
    },
    {
      q: 'How do I join a gym after my BDT 300 trial?',
      a: 'Open the gym’s profile on GymHub BD and tap "Join online". Your admission fee (BDT 2,000–3,500) is waived automatically, and you get a monthly QR pass at 10% off the usual fee with zero extra charges at the front desk.',
    },
    {
      q: 'What are GymHub BD support hours?',
      a: 'Our support desk is available daily from 10 AM to 10 PM via WhatsApp and email.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-10 pb-12">
      <div className="space-y-3">
        <p className="text-xs font-semibold text-[#D9381E]">Compare. Try. Join.</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111315]">
          How GymHub BD works
        </h1>
        <p className="text-sm sm:text-base text-neutral-600 max-w-2xl">
          Transparent gym pricing for Dhaka students, young professionals, and women — without pushy walk-in sales calls.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            num: '01',
            title: 'Compare real prices',
            desc: 'Check usual vs. GymHub online prices, ladies’ hours, facilities, and verified member reviews.',
          },
          {
            num: '02',
            title: 'Try any gym for BDT 300',
            desc: 'Pay with bKash, Nagad, or Card. Get an instant QR pass valid for 7 days during listed hours.',
          },
          {
            num: '03',
            title: 'Join online with zero admission fee',
            desc: 'When you are ready for a monthly or 3-month plan, join online and show your QR at the front desk.',
          },
        ].map((step) => (
          <div key={step.num} className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-2">
            <span className="font-mono text-xs font-bold text-[#D9381E]">{step.num}</span>
            <h2 className="font-display text-base font-bold text-[#111315]">{step.title}</h2>
            <p className="text-sm text-neutral-600 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>

      <TrustBadges />

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-[#111315]">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-2xl bg-white overflow-hidden">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-neutral-50 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-sm sm:text-base text-[#111315]">{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-neutral-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-neutral-600 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div className="rounded-2xl bg-[#111315] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-bold">Still have a question?</h3>
          <p className="text-sm text-neutral-300">Support hours: 10 AM – 10 PM daily.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('FAQ page question')}
            className="min-h-[44px] px-4 rounded-xl bg-white text-[#111315] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#059669]" aria-hidden="true" />
            <span>WhatsApp help</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('gyms')}
            className="min-h-[44px] px-4 rounded-xl bg-[#D9381E] text-white text-sm font-semibold cursor-pointer"
          >
            Browse Dhanmondi gyms
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * Page 9: For Gyms (Partner Page)
 * ========================================================================== */
export function ForGymsPage({
  onNavigate,
  onOpenWhatsApp,
}: {
  onNavigate: (route: PageRoute) => void;
  onOpenWhatsApp: (context?: string) => void;
}) {
  const [gymName, setGymName] = useState('');
  const [area, setArea] = useState('Dhanmondi');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [feeRange, setFeeRange] = useState('BDT 2,500 – 3,500');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold text-[#D9381E]">GymHub BD for Gym Partners</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111315] leading-tight">
            Fill off-peak hours and convert BDT 300 trial visitors into monthly members.
          </h1>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            Students and young professionals in Dhaka search GymHub BD every day for transparent pricing and ladies’ hours. List your gym for free and get verified online bookings.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              {
                title: 'Free listing',
                body: 'Zero upfront cost or setup fee to showcase your photos, hours, and plans.',
              },
              {
                title: '0% commission for first 2 months',
                body: 'Keep 100% during launch months, then a simple 10–15% per membership sold.',
              },
              {
                title: 'Payouts every Sunday',
                body: 'Weekly bank or bKash/Nagad settlement every Sunday with a clear statement.',
              },
              {
                title: 'QR scanner & WhatsApp hotline',
                body: 'Front-desk QR scanner link works on any phone, backed by a dedicated front-desk hotline.',
              },
            ].map((b) => (
              <div key={b.title} className="rounded-2xl border border-neutral-200 bg-white p-4 space-y-1">
                <h2 className="font-display text-sm font-bold text-[#111315]">{b.title}</h2>
                <p className="text-xs text-neutral-600 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>

          {/* Partner Demo Tools Links */}
          <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#111315]">Explore partner tools (Demo)</p>
              <p className="text-xs text-neutral-600">
                Try the front-desk phone QR scanner or preview Sunday payout tracking.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onNavigate('partner-scanner')}
                className="min-h-[40px] px-3.5 rounded-xl bg-[#111315] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Partner QR scanner</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('partner-dashboard')}
                className="min-h-[40px] px-3.5 rounded-xl border border-neutral-300 bg-white text-[#111315] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Partner dashboard</span>
              </button>
            </div>
          </div>
        </div>

        {/* List your gym form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (gymName.trim() && contactPerson.trim() && phone.trim()) {
              setSubmitted(true);
            }
          }}
          className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-white p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-[#111315]">List your gym</h2>

          {submitted ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Partner request received for {gymName}</span>
              </div>
              <p className="text-xs text-emerald-700 leading-relaxed">
                Our Dhaka onboarding team will call {contactPerson} at {phone} within 24 hours to verify pricing and set up your QR scanner link.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setGymName('');
                }}
                className="mt-2 text-xs font-semibold text-[#111315] underline cursor-pointer"
              >
                Submit another gym
              </button>
            </div>
          ) : (
            <>
              <div>
                <label htmlFor="partner-gym" className="block text-xs font-semibold text-[#111315] mb-1.5">
                  Gym name
                </label>
                <input
                  id="partner-gym"
                  type="text"
                  required
                  value={gymName}
                  onChange={(e) => setGymName(e.target.value)}
                  placeholder="e.g. Lakeview Fitness"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm"
                />
              </div>

              <div>
                <label htmlFor="partner-area" className="block text-xs font-semibold text-[#111315] mb-1.5">
                  Area
                </label>
                <select
                  id="partner-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm bg-white"
                >
                  <option value="Dhanmondi">Dhanmondi (Launch Live)</option>
                  <option value="Uttara">Uttara (Launching Next)</option>
                  <option value="Wari">Wari (Launching Next)</option>
                  <option value="Mirpur / Banani / Other">Mirpur / Banani / Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="partner-person" className="block text-xs font-semibold text-[#111315] mb-1.5">
                  Contact person
                </label>
                <input
                  id="partner-person"
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="Owner or manager name"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm"
                />
              </div>

              <div>
                <label htmlFor="partner-phone" className="block text-xs font-semibold text-[#111315] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  id="partner-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm"
                />
              </div>

              <div>
                <label htmlFor="partner-fee" className="block text-xs font-semibold text-[#111315] mb-1.5">
                  Monthly fee range
                </label>
                <select
                  id="partner-fee"
                  value={feeRange}
                  onChange={(e) => setFeeRange(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm bg-white"
                >
                  <option value="Under BDT 2,500">Under BDT 2,500</option>
                  <option value="BDT 2,500 – 3,500">BDT 2,500 – 3,500</option>
                  <option value="BDT 3,500 – 5,000">BDT 3,500 – 5,000</option>
                  <option value="Above BDT 5,000">Above BDT 5,000</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full min-h-[46px] rounded-xl bg-[#D9381E] text-white text-sm font-bold hover:bg-[#BF2F17] cursor-pointer"
              >
                List your gym
              </button>
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Front desk partner hotline inquiry')}
                className="w-full min-h-[40px] rounded-xl border border-neutral-300 text-xs font-semibold text-[#111315] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                <span>Front-desk WhatsApp hotline</span>
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}

/* ============================================================================
 * Nice-to-have: Partner QR Scanner Page
 * ========================================================================== */
export function PartnerScannerPage({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  const [scanned, setScanned] = useState(false);

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-8 space-y-6 pb-12">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#D9381E]">Front-desk web scanner</p>
        <h1 className="font-display text-2xl font-extrabold text-[#111315]">
          Partner QR pass scanner
        </h1>
        <p className="text-sm text-neutral-600">
          Works in any phone browser — no app download required for gym receptionists.
        </p>
      </div>

      <div className="rounded-3xl bg-[#111315] text-white p-5 space-y-5">
        <div className="relative aspect-square rounded-2xl bg-neutral-900 border border-white/15 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
          <div className="w-44 h-44 border-2 border-[#D9381E] rounded-2xl flex items-center justify-center relative">
            <ScanLine className="w-12 h-12 text-white/80" aria-hidden="true" />
          </div>
          <p className="text-xs text-neutral-300 mt-4">
            Point phone camera at customer’s GymHub BD QR pass
          </p>
        </div>

        {!scanned ? (
          <button
            type="button"
            onClick={() => setScanned(true)}
            className="w-full min-h-[48px] rounded-xl bg-[#D9381E] text-white text-sm font-bold hover:bg-[#BF2F17] cursor-pointer"
          >
            Simulate scan (GHB-24817)
          </button>
        ) : (
          <div className="rounded-2xl bg-emerald-950/90 border border-emerald-500/40 p-4 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>CHECK-IN APPROVED</span>
            </div>
            <p className="text-sm font-semibold text-white">
              Valid pass · Faizuddin Fardin · One-visit trial · GHB-24817 · Lakeview Fitness
            </p>
            <p className="text-xs text-neutral-300">
              Verify NID or Student ID at reception. Added to Sunday payout statement.
            </p>
            <button
              type="button"
              onClick={() => setScanned(false)}
              className="mt-1 text-xs font-semibold text-white underline cursor-pointer"
            >
              Scan next visitor
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={() => onNavigate('partner-dashboard')}
        className="w-full min-h-[44px] rounded-xl border border-neutral-300 text-sm font-semibold text-[#111315] inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>Open Partner Dashboard</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/* ============================================================================
 * Nice-to-have: Partner Dashboard Page
 * ========================================================================== */
export function PartnerDashboardPage({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#D9381E]">Partner portal · Lakeview Fitness</p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111315]">
            Partner dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('partner-scanner')}
          className="min-h-[44px] px-4 rounded-xl bg-[#D9381E] text-white text-sm font-semibold inline-flex items-center gap-2 self-start cursor-pointer"
        >
          <QrCode className="w-4 h-4" aria-hidden="true" />
          <span>Open QR scanner</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-1">
          <p className="text-xs font-medium text-neutral-500">Today’s bookings</p>
          <p className="font-display text-3xl font-extrabold text-[#111315] tabular-nums">7</p>
          <p className="text-xs text-neutral-600">5 trial passes · 2 monthly joins</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-1">
          <p className="text-xs font-medium text-neutral-500">Scans this week</p>
          <p className="font-display text-3xl font-extrabold text-[#111315] tabular-nums">24</p>
          <p className="text-xs text-[#059669] font-semibold">9 trial visitors converted to monthly</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-[#111315] text-white p-5 space-y-1">
          <div className="flex items-center justify-between text-xs text-neutral-300">
            <span>Next Sunday payout</span>
            <Calendar className="w-4 h-4" aria-hidden="true" />
          </div>
          <p className="font-display text-3xl font-extrabold tabular-nums">
            {formatBDT(28500)}
          </p>
          <p className="text-xs text-neutral-300">Scheduled Sunday, 6 Dec 2026 (0% launch fee)</p>
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white overflow-x-auto">
        <div className="px-5 py-4 border-b border-neutral-200">
          <h2 className="font-display text-base font-bold text-[#111315]">
            Recent front-desk check-ins
          </h2>
        </div>
        <table className="w-full min-w-[500px] text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50 text-xs text-neutral-600">
              <th className="p-4 font-semibold">Pass ID</th>
              <th className="p-4 font-semibold">Visitor</th>
              <th className="p-4 font-semibold">Type</th>
              <th className="p-4 font-semibold">Payout share</th>
            </tr>
          </thead>
          <tbody>
            {[
              { id: 'GHB-24817', name: 'Faizuddin Fardin', type: 'One-visit trial', amount: 300 },
              { id: 'GHB-24809', name: 'Tanvir H.', type: 'Monthly membership', amount: 2700 },
              { id: 'GHB-24798', name: 'Farhana R.', type: 'One-visit trial', amount: 300 },
              { id: 'GHB-24785', name: 'Nafis A.', type: '3-month membership', amount: 8100 },
            ].map((row) => (
              <tr key={row.id} className="border-b border-neutral-100">
                <td className="p-4 font-mono text-xs font-semibold text-[#111315]">{row.id}</td>
                <td className="p-4 font-medium text-[#111315]">{row.name}</td>
                <td className="p-4 text-neutral-600">{row.type}</td>
                <td className="p-4 font-semibold text-[#111315] tabular-nums">
                  {formatBDT(row.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================================================================
 * Nice-to-have: Area Price Guide Page
 * ========================================================================== */
export function AreaGuidePage({
  onNavigate,
}: {
  onNavigate: (route: PageRoute) => void;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 pb-12">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#D9381E]">Dhanmondi Gym Cost Guide · Dec 2026</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111315]">
          How Much Does a Gym Cost in Dhanmondi?
        </h1>
        <p className="text-sm sm:text-base text-neutral-600">
          Verified monthly rates, hidden admission fees, and how to save on your first month in Dhanmondi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-2">
          <p className="text-xs font-semibold text-neutral-500">Budget &amp; student gyms</p>
          <p className="font-display text-2xl font-extrabold text-[#111315] tabular-nums">
            BDT 1,080 – 1,620
          </p>
          <p className="text-xs text-neutral-600">
            Student-friendly &amp; strength gyms on Road 2 and Road 4 (FitNest Student Gym BDT 1,080 online or BDT 1,000 with student ID; Dhanmondi Strength Club BDT 1,620).
          </p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-2">
          <p className="text-xs font-semibold text-[#D9381E]">Mid-range &amp; ladies’ hours</p>
          <p className="font-display text-2xl font-extrabold text-[#111315] tabular-nums">
            BDT 2,250 – 3,150
          </p>
          <p className="text-xs text-neutral-600">
            AC studios with ladies’ hours or women-only access (CoreFit Studio BDT 2,250, Lakeview Fitness BDT 2,700, Pulse Women&apos;s Fitness BDT 3,150).
          </p>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-2">
          <p className="text-xs font-semibold text-neutral-500">Full-service health club</p>
          <p className="font-display text-2xl font-extrabold text-[#111315] tabular-nums">
            BDT 5,400
          </p>
          <p className="text-xs text-neutral-600">
            Premium multi-zone club with sauna and parking on Satmasjid Road (Urban Peak Gym, usual fee BDT 6,000).
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-6 space-y-3">
        <h2 className="font-display text-lg font-bold text-[#111315]">
          Watch out for walk-in admission fees
        </h2>
        <p className="text-sm text-neutral-700 leading-relaxed">
          Dhanmondi gyms charge a one-time admission fee of BDT 2,000 to BDT 3,500 when you sign up at the desk. When you join online through GymHub BD, the admission fee is waived automatically and you get 10% off the usual monthly fee — or try any gym first for BDT 300.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('gyms')}
          className="min-h-[44px] px-5 rounded-xl bg-[#D9381E] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Compare Dhanmondi gym prices</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
 * Footer Legal & Info Page
 * ========================================================================== */
export function InfoTopicPage({
  topic,
  onNavigate,
  onOpenWhatsApp,
}: {
  topic: InfoTopic;
  onNavigate: (route: PageRoute) => void;
  onOpenWhatsApp: (context?: string) => void;
}) {
  const copy: Record<InfoTopic, { title: string; body: string[] }> = {
    about: {
      title: 'About GymHub BD',
      body: [
        'GymHub BD is an online marketplace connecting Dhaka residents with verified gyms. Founded to eliminate opaque walk-in pricing and high upfront admission fees, we let students, young professionals, and women compare full prices, try any gym for BDT 300, and join online with a digital QR pass.',
        'We are launching first in Dhanmondi (with Uttara and Wari coming next). This interactive website prototype was built for MKT 330 at North South University.',
      ],
    },
    'refund-policy': {
      title: '7-Day Refund Policy',
      body: [
        'If a partner gym cannot accept your valid GymHub BD QR pass during its listed opening hours — or asks you for extra charges at the front desk — we will refund 100% of your payment within 7 days.',
        'Simply submit a refund request in My Account with your Booking ID or contact our WhatsApp help desk between 10 AM and 10 PM.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      body: [
        'We only use your name, mobile number, and email to deliver your digital QR pass and payment receipt. WhatsApp notifications are strictly opt-in.',
        'Note: This clickable prototype takes no real payments and stores no real customer data on any external server.',
      ],
    },
    terms: {
      title: 'Terms of Use',
      body: [
        'One-visit trial passes (BDT 300) are valid for a single entry within 7 days of purchase during the selected gym’s listed hours. Visitors must present a valid NID or Student ID at reception.',
        'Online membership rates include waived admission fees as listed on each gym’s verified profile.',
      ],
    },
    contact: {
      title: 'Contact GymHub BD',
      body: [
        'WhatsApp & Front-Desk Support Hours: 10 AM – 10 PM daily.',
        'Launch neighborhood: Dhanmondi, Dhaka 1205/1209. Expanding next to Uttara and Wari.',
      ],
    },
  };

  const current = copy[topic];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6 pb-12">
      <h1 className="font-display text-3xl font-extrabold text-[#111315]">{current.title}</h1>
      <div className="rounded-2xl border border-neutral-200 bg-white p-6 space-y-4">
        {current.body.map((p) => (
          <p key={p} className="text-sm sm:text-base text-neutral-700 leading-relaxed">
            {p}
          </p>
        ))}
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('gyms')}
            className="min-h-[44px] px-5 rounded-xl bg-[#111315] text-white text-sm font-semibold cursor-pointer"
          >
            Browse Dhanmondi gyms
          </button>
          <button
            type="button"
            onClick={() => onOpenWhatsApp(current.title)}
            className="min-h-[44px] px-5 rounded-xl border border-neutral-300 text-sm font-semibold text-[#111315] cursor-pointer"
          >
            Ask on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
