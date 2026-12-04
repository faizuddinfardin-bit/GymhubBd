import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  MapPin,
  MessageCircle,
  Star,
  Check,
  Wind,
  Dumbbell,
  HeartPulse,
  UserCheck,
  Droplets,
  Lock,
  Car,
  Users,
  Sparkles,
  Flame,
  GraduationCap,
} from 'lucide-react';
import { Facility, Gym, PassPlanType, PageRoute } from '../types';
import { formatBDT } from '../utils/format';
import { DhanmondiMiniMap, GymImage, TrustBadges } from './BrandMark';

interface GymProfilePageProps {
  gym: Gym;
  onBack: () => void;
  onStartCheckout: (gymId: string, plan: PassPlanType) => void;
  onOpenWhatsApp: (context?: string) => void;
  onNavigate: (route: PageRoute) => void;
}

const FACILITY_ICONS: Record<Facility, React.ComponentType<{ className?: string }>> = {
  AC: Wind,
  Cardio: HeartPulse,
  'Free weights': Dumbbell,
  Trainer: UserCheck,
  Showers: Droplets,
  Lockers: Lock,
  Parking: Car,
  'Group classes': Users,
  'Yoga room': Sparkles,
  'Female trainers': UserCheck,
  Sauna: Flame,
  'Student rate BDT 1,000 with ID': GraduationCap,
};

export function GymProfilePage({
  gym,
  onBack,
  onStartCheckout,
  onOpenWhatsApp,
}: GymProfilePageProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [directionsNotice, setDirectionsNotice] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-6 pb-12">
      {/* Back link + Verification line */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-600 hover:text-[#111315] self-start cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to gyms</span>
        </button>

        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111315]">
          <BadgeCheck className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
          <span>Verified by GymHub BD · Prices last checked: {gym.lastChecked}</span>
        </p>
      </div>

      {/* Top Hero: Photo gallery + Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
            <GymImage
              src={gym.photos[activePhotoIdx] || gym.photos[0]}
              alt={`${gym.name} photo ${activePhotoIdx + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
          {gym.photos.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {gym.photos.map((photo, idx) => (
                <button
                  key={photo + idx}
                  type="button"
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-colors cursor-pointer ${
                    idx === activePhotoIdx
                      ? 'border-[#111315]'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <GymImage
                    src={photo}
                    alt={`${gym.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right sticky purchase summary */}
        <div className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 space-y-5 lg:sticky lg:top-20">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
              <span>Distance: {gym.distanceKm} km away</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#111315] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#111315] text-[#111315]" aria-hidden="true" />
                {gym.rating.toFixed(1)} ({gym.reviewCount} reviews)
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111315]">
              {gym.name}
            </h1>

            <p className="text-sm text-neutral-600 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{gym.address}</span>
            </p>
          </div>

          <div className="pt-4 border-t border-neutral-200 space-y-1.5">
            <p className="text-xs font-medium text-neutral-500">
              Online monthly price (10% off usual fee)
            </p>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#111315] tabular-nums">
                {formatBDT(gym.onlineMonthlyFee)}
              </span>
              <span className="text-sm text-neutral-400 line-through tabular-nums">
                Usual {formatBDT(gym.usualMonthlyFee)}
              </span>
            </div>
            <p className="text-xs font-semibold text-[#059669]">
              Admission fee ({formatBDT(gym.admissionFee)}) waived online · No extra charges at the gym
            </p>
          </div>

          {/* Primary Top CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onStartCheckout(gym.id, 'trial')}
              className="min-h-[48px] px-4 rounded-xl bg-[#D9381E] text-white text-sm font-bold hover:bg-[#BF2F17] transition-colors whitespace-nowrap cursor-pointer"
            >
              Buy BDT 300 Trial
            </button>
            <button
              type="button"
              onClick={() => onStartCheckout(gym.id, 'monthly')}
              className="min-h-[48px] px-4 rounded-xl bg-[#111315] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              Join online
            </button>
          </div>

          <button
            type="button"
            onClick={() => onOpenWhatsApp(`Question about ${gym.name} (${gym.address})`)}
            className="w-full min-h-[44px] px-4 rounded-xl border border-neutral-300 text-sm font-semibold text-[#111315] hover:border-[#111315] inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#059669]" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </button>

          <DhanmondiMiniMap
            gymName={gym.name}
            coords={gym.mapCoords}
            onDirections={() => setDirectionsNotice(true)}
          />
          {directionsNotice && (
            <p className="text-xs text-neutral-700 bg-neutral-100 rounded-lg px-3 py-2">
              Directions pinned: {gym.address}. Open in Google Maps on your phone when visiting.
            </p>
          )}
        </div>
      </div>

      <TrustBadges />

      {/* Full price list */}
      <section id="price-list" className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#111315]">Full price list</h2>
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            gym.studentRate ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-4`}
        >
          <div className="rounded-2xl border border-neutral-200 bg-white p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#D9381E]">One-visit trial</p>
              <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#111315] tabular-nums">
                {formatBDT(gym.trialPrice)}
              </p>
              <p className="text-xs text-neutral-600">
                Single visit valid 7 days during listed hours. Try equipment &amp; vibe first.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartCheckout(gym.id, 'trial')}
              className="w-full min-h-[42px] rounded-xl bg-[#D9381E] text-white text-xs font-bold hover:bg-[#BF2F17] cursor-pointer"
            >
              Buy BDT 300 Trial
            </button>
          </div>

          <div className="rounded-2xl border border-[#111315] bg-white p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#059669]">Monthly · Most popular</p>
              <div className="flex items-baseline gap-2">
                <p className="font-display text-2xl font-extrabold text-[#111315] tabular-nums">
                  {formatBDT(gym.onlineMonthlyFee)}
                </p>
                <span className="text-xs text-neutral-400 line-through tabular-nums">
                  {formatBDT(gym.usualMonthlyFee)}
                </span>
              </div>
              <p className="text-xs text-neutral-600">
                Admission fee ({formatBDT(gym.admissionFee)}) waived online. Full access.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartCheckout(gym.id, 'monthly')}
              className="w-full min-h-[42px] rounded-xl bg-[#111315] text-white text-xs font-semibold hover:bg-neutral-800 cursor-pointer"
            >
              Join monthly online
            </button>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-neutral-500">3 months</p>
              <div className="flex items-baseline gap-2">
                <p className="font-display text-2xl font-extrabold text-[#111315] tabular-nums">
                  {formatBDT(gym.threeMonthOnlineFee)}
                </p>
                <span className="text-xs text-neutral-400 line-through tabular-nums">
                  {formatBDT(gym.threeMonthUsualFee)}
                </span>
              </div>
              <p className="text-xs text-neutral-600">
                3 months at {formatBDT(gym.onlineMonthlyFee)}/month. Admission fee waived online.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartCheckout(gym.id, 'three-month')}
              className="w-full min-h-[42px] rounded-xl border border-neutral-300 text-[#111315] text-xs font-semibold hover:border-[#111315] cursor-pointer"
            >
              Select 3-month plan
            </button>
          </div>

          {gym.studentRate && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-neutral-500">Student rate</p>
                <div className="flex items-baseline gap-2">
                  <p className="font-display text-2xl font-extrabold text-[#111315] tabular-nums">
                    {formatBDT(gym.studentRate)}
                  </p>
                  <span className="text-xs text-neutral-400 line-through tabular-nums">
                    {formatBDT(gym.usualMonthlyFee)}
                  </span>
                </div>
                <p className="text-xs text-neutral-600">
                  {gym.studentRateLabel}. Admission fee ({formatBDT(gym.admissionFee)}) waived online.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartCheckout(gym.id, 'student')}
                className="w-full min-h-[42px] rounded-xl border border-neutral-300 text-[#111315] text-xs font-semibold hover:border-[#111315] cursor-pointer"
              >
                Select student rate
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Hours, Facilities, What to bring */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D9381E]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#111315]">Opening hours</h2>
          </div>
          <p className="text-sm text-[#111315] font-medium">{gym.openingHoursText}</p>
          <div className="rounded-xl bg-neutral-100 p-3 space-y-1">
            <p className="text-xs font-semibold text-[#111315]">Ladies’ hours</p>
            <p className="text-sm font-semibold text-[#D9381E]">{gym.ladiesHoursText}</p>
          </div>
          <p className="text-xs text-neutral-600">{gym.description}</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-[#111315]">Facilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {gym.facilities.map((facility) => {
              const Icon = FACILITY_ICONS[facility] || Check;
              return (
                <div
                  key={facility}
                  className="flex items-center gap-2 text-sm text-[#111315] py-1"
                >
                  <Icon className="w-4 h-4 text-neutral-600 shrink-0" aria-hidden="true" />
                  <span>{facility}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-3">
          <h2 className="font-display text-base font-bold text-[#111315]">What to bring</h2>
          <ul className="space-y-2">
            {gym.whatToBring.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-neutral-700">
                <Check className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-neutral-500 pt-1">
            Show your GymHub BD QR pass at reception — no cash or paperwork needed.
          </p>
        </div>
      </section>

      {/* Verified member reviews */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[#111315]">
              Reviews from verified members
            </h2>
            <p className="text-xs text-neutral-500">
              Only people whose QR pass was scanned at {gym.name} can leave a review.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-base font-bold text-[#111315] tabular-nums">
            <Star className="w-4 h-4 fill-[#111315] text-[#111315]" aria-hidden="true" />
            <span>{gym.rating.toFixed(1)} average</span>
            <span className="text-sm font-normal text-neutral-500">({gym.reviewCount} reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {gym.reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-neutral-200 bg-white p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#059669] inline-flex items-center gap-1">
                  <BadgeCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{rev.verifiedLabel}</span>
                </span>
              </div>
              <p className="text-sm text-[#111315] leading-relaxed">“{rev.comment}”</p>
              <div className="pt-1 text-xs text-neutral-500">
                <span className="font-semibold text-[#111315]">{rev.author}</span> · {rev.passType}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
