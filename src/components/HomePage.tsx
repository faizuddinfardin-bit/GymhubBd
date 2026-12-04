import React, { useState } from 'react';
import {
  Search,
  ArrowRight,
  Star,
  MessageCircle,
  Check,
  QrCode,
  Scale,
  Ticket,
  ShieldCheck,
} from 'lucide-react';
import { HERO_IMAGE } from '../data/gyms';
import { Gym, GymFilterState, PageRoute } from '../types';
import { formatBDT } from '../utils/format';
import { GymImage, TrustBadges } from './BrandMark';
import { TopographicLines } from './ui/topographic-lines';

interface HomePageProps {
  gyms: Gym[];
  onSearchSubmit: (query: string) => void;
  onQuickFilter: (patch: Partial<GymFilterState>) => void;
  onOpenComingSoon: (area: 'Uttara' | 'Wari') => void;
  onSelectGym: (gymId: string) => void;
  onStartCheckout: (gymId: string, plan: 'trial' | 'monthly') => void;
  onNavigate: (route: PageRoute) => void;
  onOpenWhatsApp: (context?: string) => void;
}

export function HomePage({
  gyms,
  onSearchSubmit,
  onQuickFilter,
  onOpenComingSoon,
  onSelectGym,
  onStartCheckout,
  onNavigate,
  onOpenWhatsApp,
}: HomePageProps) {
  const [query, setQuery] = useState('');
  const featuredGyms = gyms.filter((g) => g.featured).slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (q === 'uttara') {
      onOpenComingSoon('Uttara');
      return;
    }
    if (q === 'wari') {
      onOpenComingSoon('Wari');
      return;
    }
    onSearchSubmit(query.trim());
  };

  return (
    <div className="space-y-12 pb-8">
      {/* 1. Full-bleed Homepage Hero Section with TopographicLines (#111111 + subtle #C5F451 contours) */}
      <TopographicLines
        backgroundColor="#111111"
        lineColor="#C5F451"
        lineOpacity={0.16}
        lineWidth={1.15}
        contourLevels={12}
        speed={0.26}
        className="w-full border-b border-white/10"
      >
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3.5">
                {/* BDT 300 trial promotional callout */}
                <div className="inline-flex items-center gap-2 self-start rounded-lg border border-[#C5F451]/35 bg-[#C5F451]/10 px-3 py-1.5 text-xs font-semibold text-[#C5F451]">
                  <Ticket className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>BDT 300 trial pass · Try any verified gym before joining</span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] text-balance">
                  Find, compare and join any gym in Dhaka.
                </h1>

                <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
                  Discover verified gyms, compare transparent prices and start your fitness journey with a BDT 300 trial.
                </p>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('gyms')}
                  className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#C5F451] text-[#111111] text-sm font-bold hover:bg-[#b8ea3e] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore gyms</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('how-it-works')}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl border border-white/25 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  How it works
                </button>
              </div>

              {/* Gym search bar */}
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-2 bg-white/95 rounded-2xl p-2 shadow-lg focus-within:ring-2 focus-within:ring-[#C5F451]"
              >
                <div className="flex items-center gap-2.5 flex-1 px-2.5">
                  <Search className="w-4 h-4 text-neutral-500 shrink-0" aria-hidden="true" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search area or gym name"
                    aria-label="Search area or gym name"
                    className="w-full min-h-[40px] text-sm text-[#111111] placeholder:text-neutral-500 focus:outline-none bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-5 rounded-xl bg-[#111111] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Search gyms
                </button>
              </form>

              {/* Dhanmondi, Wari & Uttara area selection */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-neutral-400 mr-1">Areas:</span>
                  <button
                    type="button"
                    onClick={() => onQuickFilter({})}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#C5F451] text-[#111111] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Dhanmondi (Live)
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenComingSoon('Wari')}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-white/20 bg-white/5 text-neutral-200 hover:border-white/50 hover:text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Wari · Coming soon
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenComingSoon('Uttara')}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-white/20 bg-white/5 text-neutral-200 hover:border-white/50 hover:text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Uttara · Coming soon
                  </button>
                </div>

                {/* Quick filter buttons preserved */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-neutral-400 mr-1">Quick filters:</span>
                  <button
                    type="button"
                    onClick={() => onQuickFilter({ under3000: true })}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Under BDT 3,000
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickFilter({ ladiesHoursOnly: true })}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Ladies’ hours
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickFilter({ noAdmissionFee: true })}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/15 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    No admission fee
                  </button>
                </div>
              </div>
            </div>

            {/* Hero Right Media Card */}
            <div className="lg:col-span-5">
              <div className="relative h-60 sm:h-72 lg:h-full min-h-[260px] rounded-2xl overflow-hidden border border-white/15 bg-neutral-900">
                <GymImage
                  src={HERO_IMAGE}
                  alt="Bright sunlit Dhanmondi fitness studio interior with cardio treadmills and free weights"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 text-white">
                  <p className="text-xs font-medium text-[#C5F451]">Compare. Try. Join.</p>
                  <p className="font-display text-lg font-bold">6 verified gyms in Dhanmondi</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </TopographicLines>

      {/* 2. Homepage Promotional Banner (TopographicLines) + Trust Badges */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <TopographicLines
          backgroundColor="#111111"
          lineColor="#C5F451"
          lineOpacity={0.14}
          lineWidth={1.1}
          contourLevels={9}
          speed={0.22}
          className="rounded-2xl border border-white/10"
        >
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-display text-xl sm:text-2xl font-bold text-white">
                Try any gym for BDT 300.
              </p>
              <p className="text-sm text-neutral-300 max-w-2xl">
                Book a one-visit trial pass with bKash, Nagad, or Card. No commitment, no awkward walk-in sales pitch.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gyms')}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#C5F451] text-[#111111] text-sm font-bold hover:bg-[#b8ea3e] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Browse Dhanmondi gyms</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </TopographicLines>

        <TrustBadges />
      </section>

      {/* How it works in 3 steps */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111315]">How it works</h2>
            <p className="text-sm text-neutral-600">
              Three clear steps from comparing prices to your first workout.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('how-it-works')}
            className="text-sm font-semibold text-[#D9381E] hover:underline self-start sm:self-auto cursor-pointer"
          >
            Read rules &amp; FAQ →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: '01',
              icon: Scale,
              title: 'Compare prices',
              body: 'See usual fees vs. GymHub online prices, admission fee waivers, and ladies’ hours side by side.',
            },
            {
              step: '02',
              icon: Ticket,
              title: 'Try for BDT 300',
              body: 'Buy a single-visit trial pass online in 30 seconds with bKash, Nagad, or Card.',
            },
            {
              step: '03',
              icon: QrCode,
              title: 'Join online and show your QR pass',
              body: 'Scan your QR pass at the front desk. Love the gym? Join online with zero admission fee.',
            },
          ].map(({ step, icon: Icon, title, body }) => (
            <div
              key={step}
              className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#D9381E]">{step}</span>
                <Icon className="w-5 h-5 text-[#111315]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-[#111315]">{title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three featured gym cards (kept clean & easy to read) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111315]">
              Featured gyms in Dhanmondi
            </h2>
            <p className="text-sm text-neutral-600">
              Verified monthly rates checked 1 Dec 2026. Admission fees waived when you join online.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('gyms')}
            className="text-sm font-semibold text-[#111315] hover:text-[#D9381E] self-start sm:self-auto cursor-pointer"
          >
            View all 6 gyms →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredGyms.map((gym) => (
            <article
              key={gym.id}
              className="rounded-2xl border border-neutral-200 bg-white overflow-hidden flex flex-col justify-between hover:border-neutral-400 transition-colors"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectGym(gym.id)}
                  className="block w-full aspect-[4/3] overflow-hidden bg-neutral-100 cursor-pointer"
                >
                  <GymImage
                    src={gym.photos[0]}
                    alt={`${gym.name} interior at ${gym.address}`}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-200"
                  />
                </button>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                    <span>
                      {gym.address} · {gym.distanceKm} km
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#111315] tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#111315] text-[#111315]" aria-hidden="true" />
                      {gym.rating.toFixed(1)} ({gym.reviewCount} reviews)
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectGym(gym.id)}
                    className="text-left block w-full cursor-pointer"
                  >
                    <h3 className="font-display text-lg font-bold text-[#111315] hover:text-[#D9381E] transition-colors">
                      {gym.name}
                    </h3>
                  </button>

                  <p className="text-xs font-medium text-neutral-700">
                    {gym.womenOnly
                      ? 'Women-only gym'
                      : `Ladies’ hours: ${gym.ladiesHoursText}`}
                  </p>

                  <p className="text-xs text-neutral-600 leading-relaxed">
                    {gym.facilities.join(' · ')}
                  </p>

                  <div className="pt-2 border-t border-neutral-100 space-y-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-2xl font-extrabold text-[#111315] tabular-nums">
                        {formatBDT(gym.onlineMonthlyFee)}
                      </span>
                      <span className="text-xs text-neutral-400 line-through tabular-nums">
                        {formatBDT(gym.usualMonthlyFee)}
                      </span>
                      <span className="text-xs text-neutral-500">/ month online</span>
                    </div>
                    <p className="text-xs font-medium text-[#059669]">
                      Admission fee ({formatBDT(gym.admissionFee)}) waived online
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-1 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onStartCheckout(gym.id, 'trial')}
                  className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#D9381E] text-white text-sm font-bold hover:bg-[#BF2F17] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Buy BDT 300 Trial
                </button>
                <button
                  type="button"
                  onClick={() => onSelectGym(gym.id)}
                  className="min-h-[44px] px-4 rounded-xl border border-neutral-300 text-[#111315] text-sm font-semibold hover:bg-neutral-50 transition-colors whitespace-nowrap cursor-pointer"
                >
                  View Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Membership Promotion Section (TopographicLines) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <TopographicLines
          backgroundColor="#111111"
          lineColor="#C5F451"
          lineOpacity={0.14}
          lineWidth={1.1}
          contourLevels={10}
          speed={0.22}
          className="rounded-2xl border border-white/10"
        >
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5F451]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Online membership benefits</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white text-balance">
                Join online and save up to BDT 3,500 in waived admission fees.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 max-w-2xl leading-relaxed">
                Every monthly or 3-month membership booked on GymHub BD waives the gym’s admission fee automatically—with zero extra charges at reception.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-2.5 lg:items-end">
              <button
                type="button"
                onClick={() => onQuickFilter({ noAdmissionFee: true })}
                className="min-h-[46px] px-5 rounded-xl bg-[#C5F451] text-[#111111] text-sm font-bold hover:bg-[#b8ea3e] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>Explore online memberships</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('area-guide')}
                className="min-h-[44px] px-5 rounded-xl border border-white/25 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                Dhanmondi price guide
              </button>
            </div>
          </div>
        </TopographicLines>
      </section>

      {/* 4. Final Call-to-Action Section (TopographicLines) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <TopographicLines
          backgroundColor="#111111"
          lineColor="#C5F451"
          lineOpacity={0.14}
          lineWidth={1.1}
          contourLevels={9}
          speed={0.22}
          className="rounded-2xl border border-white/10"
        >
          <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                New to gyms in Dhaka or need help choosing?
              </h2>
              <p className="text-sm text-neutral-300 max-w-xl">
                Compare Dhanmondi gyms side by side or message our team on WhatsApp daily from 10 AM to 10 PM.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('gyms')}
                className="min-h-[44px] px-5 rounded-xl bg-[#C5F451] text-[#111111] text-sm font-bold hover:bg-[#b8ea3e] transition-colors cursor-pointer"
              >
                Explore gyms
              </button>
              <button
                type="button"
                onClick={() => onOpenWhatsApp('Homepage question')}
                className="min-h-[44px] px-4 rounded-xl border border-white/25 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 inline-flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#C5F451]" aria-hidden="true" />
                <span>WhatsApp help</span>
              </button>
            </div>
          </div>
        </TopographicLines>
      </section>
    </div>
  );
}
