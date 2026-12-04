import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Star,
  Check,
  X,
  Scale,
  Search,
  MapPin,
} from 'lucide-react';
import { ALL_FACILITIES, matchesFacilityFilter } from '../data/gyms';
import { FilterFacility, Gym, GymFilterState, PageRoute } from '../types';
import { formatBDT } from '../utils/format';
import { GymImage, TrustBadges } from './BrandMark';

interface GymListPageProps {
  gyms: Gym[];
  filters: GymFilterState;
  compareIds: string[];
  onChangeFilters: (next: GymFilterState) => void;
  onResetFilters: () => void;
  onToggleCompare: (gymId: string) => void;
  onSelectGym: (gymId: string) => void;
  onStartCheckout: (gymId: string, plan: 'trial' | 'monthly') => void;
  onNavigate: (route: PageRoute) => void;
}

export function GymListPage({
  gyms,
  filters,
  compareIds,
  onChangeFilters,
  onResetFilters,
  onToggleCompare,
  onSelectGym,
  onStartCheckout,
  onNavigate,
}: GymListPageProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredGyms = gyms.filter((gym) => {
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const match =
        gym.name.toLowerCase().includes(q) ||
        gym.address.toLowerCase().includes(q) ||
        gym.shortArea.toLowerCase().includes(q) ||
        gym.facilities.some((f) => f.toLowerCase().includes(q));
      if (!match) return false;
    }
    if (filters.under3000 && gym.onlineMonthlyFee >= 3000) return false;
    if (filters.maxOnlinePrice !== null && gym.onlineMonthlyFee > filters.maxOnlinePrice) {
      return false;
    }
    if (filters.ladiesHoursOnly && !gym.hasLadiesHours) return false;
    if (filters.womenOnly && !gym.womenOnly) return false;
    if (filters.opensBefore7am && !gym.opensBefore7am) return false;
    if (filters.openAfter10pm && !gym.openAfter10pm) return false;
    if (filters.maxDistanceKm !== null && gym.distanceKm > filters.maxDistanceKm) return false;
    if (filters.facilities.length > 0) {
      const hasAll = filters.facilities.every((f) => matchesFacilityFilter(gym, f));
      if (!hasAll) return false;
    }
    return true;
  });

  const toggleFacility = (facility: FilterFacility) => {
    const exists = filters.facilities.includes(facility);
    const next = exists
      ? filters.facilities.filter((f) => f !== facility)
      : [...filters.facilities, facility];
    onChangeFilters({ ...filters, facilities: next });
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      {/* Search inside results */}
      <div>
        <label htmlFor="list-search" className="block text-xs font-semibold text-[#111315] mb-2">
          Search gym or road
        </label>
        <div className="relative">
          <Search
            className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            id="list-search"
            type="text"
            value={filters.searchQuery}
            onChange={(e) => onChangeFilters({ ...filters, searchQuery: e.target.value })}
            placeholder="e.g. Lakeview, Road 7"
            className="w-full min-h-[42px] pl-9 pr-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#111315]"
          />
        </div>
      </div>

      {/* Price range (uses online price) */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#111315]">Online monthly price</span>
          <span className="text-xs text-neutral-500">
            {filters.under3000
              ? 'Under BDT 3,000'
              : filters.maxOnlinePrice
              ? `Up to ${formatBDT(filters.maxOnlinePrice)}`
              : 'Any price'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Any price', val: null, isUnder3000: false },
            { label: '≤ BDT 2,000', val: 2000, isUnder3000: false },
            { label: 'Under BDT 3,000', val: null, isUnder3000: true },
            { label: '≤ BDT 3,500', val: 3500, isUnder3000: false },
          ].map((opt) => {
            const active = opt.isUnder3000
              ? filters.under3000
              : !filters.under3000 && filters.maxOnlinePrice === opt.val;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() =>
                  onChangeFilters({
                    ...filters,
                    maxOnlinePrice: opt.val,
                    under3000: opt.isUnder3000,
                  })
                }
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-[#111315] border-neutral-300 hover:border-[#111315]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Key toggles */}
      <div className="space-y-2.5">
        <span className="block text-xs font-semibold text-[#111315]">Key preferences</span>
        <label className="flex items-center gap-2.5 text-sm text-[#111315] cursor-pointer py-1">
          <input
            type="checkbox"
            checked={filters.under3000}
            onChange={(e) =>
              onChangeFilters({
                ...filters,
                under3000: e.target.checked,
                maxOnlinePrice: null,
              })
            }
            className="w-4 h-4 accent-[#D9381E] rounded"
          />
          <span>Under BDT 3,000</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#111315] cursor-pointer py-1">
          <input
            type="checkbox"
            checked={filters.ladiesHoursOnly}
            onChange={(e) => onChangeFilters({ ...filters, ladiesHoursOnly: e.target.checked })}
            className="w-4 h-4 accent-[#D9381E] rounded"
          />
          <span>Ladies’ hours</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#111315] cursor-pointer py-1">
          <input
            type="checkbox"
            checked={filters.womenOnly}
            onChange={(e) => onChangeFilters({ ...filters, womenOnly: e.target.checked })}
            className="w-4 h-4 accent-[#D9381E] rounded"
          />
          <span>Women-only gym</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#111315] cursor-pointer py-1">
          <input
            type="checkbox"
            checked={filters.noAdmissionFee}
            onChange={(e) => onChangeFilters({ ...filters, noAdmissionFee: e.target.checked })}
            className="w-4 h-4 accent-[#D9381E] rounded"
          />
          <span>Admission fee waived online</span>
        </label>
      </div>

      {/* Opening hours */}
      <div className="space-y-2.5">
        <span className="block text-xs font-semibold text-[#111315]">Opening hours</span>
        <label className="flex items-center gap-2.5 text-sm text-[#111315] cursor-pointer py-1">
          <input
            type="checkbox"
            checked={filters.opensBefore7am}
            onChange={(e) => onChangeFilters({ ...filters, opensBefore7am: e.target.checked })}
            className="w-4 h-4 accent-[#D9381E] rounded"
          />
          <span>Opening before 7 AM</span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#111315] cursor-pointer py-1">
          <input
            type="checkbox"
            checked={filters.openAfter10pm}
            onChange={(e) => onChangeFilters({ ...filters, openAfter10pm: e.target.checked })}
            className="w-4 h-4 accent-[#D9381E] rounded"
          />
          <span>Opening after 10 PM</span>
        </label>
      </div>

      {/* Distance */}
      <div className="space-y-2.5">
        <span className="block text-xs font-semibold text-[#111315]">Distance from Dhanmondi centre</span>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'All', val: null },
            { label: '≤ 1 km', val: 1.0 },
            { label: '≤ 1.5 km', val: 1.5 },
            { label: '≤ 2 km', val: 2.0 },
          ].map((d) => (
            <button
              key={d.label}
              type="button"
              onClick={() => onChangeFilters({ ...filters, maxDistanceKm: d.val })}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                filters.maxDistanceKm === d.val
                  ? 'bg-[#111315] text-white border-[#111315]'
                  : 'bg-white text-[#111315] border-neutral-300'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* Facilities */}
      <div className="space-y-2.5">
        <span className="block text-xs font-semibold text-[#111315]">Facilities</span>
        <div className="flex flex-wrap gap-1.5">
          {ALL_FACILITIES.map((facility) => {
            const active = filters.facilities.includes(facility);
            return (
              <button
                key={facility}
                type="button"
                aria-pressed={active}
                onClick={() => toggleFacility(facility)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#111315]'
                }`}
              >
                {facility}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onResetFilters}
        className="w-full min-h-[40px] rounded-xl border border-neutral-300 text-xs font-semibold text-[#111315] hover:bg-neutral-50 cursor-pointer"
      >
        Reset all filters
      </button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-24">
      {/* Page Title & Quick Toggle Row */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#D9381E]">Dhanmondi, Dhaka</p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111315]">
              Gyms in Dhanmondi ({filteredGyms.length})
            </h1>
            <p className="text-sm text-neutral-600 mt-1">
              Price filters use the online monthly price (90% of usual fee). Tick 2 or 3 gyms to compare side by side.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden min-h-[44px] px-4 rounded-xl border border-neutral-300 bg-white text-sm font-semibold text-[#111315] inline-flex items-center justify-center gap-2 self-start cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            <span>Filters</span>
          </button>
        </div>

        {/* Instant horizontal quick filter buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={filters.under3000}
            onClick={() =>
              onChangeFilters({
                ...filters,
                under3000: !filters.under3000,
                maxOnlinePrice: null,
              })
            }
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              filters.under3000
                ? 'bg-[#111315] text-[#C5F451] border-[#111315]'
                : 'bg-white text-[#111315] border-neutral-300 hover:border-[#111315]'
            }`}
          >
            {filters.under3000 && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>Under BDT 3,000</span>
          </button>
          <button
            type="button"
            aria-pressed={filters.ladiesHoursOnly}
            onClick={() =>
              onChangeFilters({ ...filters, ladiesHoursOnly: !filters.ladiesHoursOnly })
            }
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              filters.ladiesHoursOnly
                ? 'bg-[#111315] text-[#C5F451] border-[#111315]'
                : 'bg-white text-[#111315] border-neutral-300 hover:border-[#111315]'
            }`}
          >
            {filters.ladiesHoursOnly && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>Ladies’ hours</span>
          </button>
          <button
            type="button"
            aria-pressed={filters.womenOnly}
            onClick={() => onChangeFilters({ ...filters, womenOnly: !filters.womenOnly })}
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              filters.womenOnly
                ? 'bg-[#111315] text-[#C5F451] border-[#111315]'
                : 'bg-white text-[#111315] border-neutral-300 hover:border-[#111315]'
            }`}
          >
            {filters.womenOnly && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>Women-only gym</span>
          </button>
          <button
            type="button"
            aria-pressed={filters.opensBefore7am}
            onClick={() =>
              onChangeFilters({ ...filters, opensBefore7am: !filters.opensBefore7am })
            }
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              filters.opensBefore7am
                ? 'bg-[#111315] text-[#C5F451] border-[#111315]'
                : 'bg-white text-[#111315] border-neutral-300 hover:border-[#111315]'
            }`}
          >
            {filters.opensBefore7am && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>Opening before 7 AM</span>
          </button>
          <button
            type="button"
            aria-pressed={filters.openAfter10pm}
            onClick={() =>
              onChangeFilters({ ...filters, openAfter10pm: !filters.openAfter10pm })
            }
            className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              filters.openAfter10pm
                ? 'bg-[#111315] text-[#C5F451] border-[#111315]'
                : 'bg-white text-[#111315] border-neutral-300 hover:border-[#111315]'
            }`}
          >
            {filters.openAfter10pm && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
            <span>Opening after 10 PM</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Sidebar on Desktop + Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 rounded-2xl border border-neutral-200 bg-white p-5 sticky top-20">
          {renderFilterControls()}
        </aside>

        <div className="lg:col-span-9 space-y-5">
          {filteredGyms.length === 0 ? (
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-8 text-center space-y-3">
              <p className="font-display text-lg font-bold text-[#111315]">
                No Dhanmondi gyms match all selected filters
              </p>
              <p className="text-sm text-neutral-600">
                Try removing one facility or expanding your price limit.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="min-h-[44px] px-5 rounded-xl bg-[#111315] text-white text-sm font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredGyms.map((gym) => {
                const isCompared = compareIds.includes(gym.id);
                return (
                  <article
                    key={gym.id}
                    className={`rounded-2xl border bg-white overflow-hidden flex flex-col justify-between transition-colors ${
                      isCompared ? 'border-[#111315] ring-1 ring-[#111315]' : 'border-neutral-200'
                    }`}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectGym(gym.id)}
                        className="block w-full aspect-[4/3] bg-neutral-100 overflow-hidden cursor-pointer"
                      >
                        <GymImage
                          src={gym.photos[0]}
                          alt={`${gym.name} at ${gym.address}`}
                          className="w-full h-full object-cover"
                        />
                      </button>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" aria-hidden="true" />
                            <span>
                              {gym.address} · {gym.distanceKm} km away
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#111315] tabular-nums shrink-0">
                            <Star
                              className="w-3.5 h-3.5 fill-[#111315] text-[#111315]"
                              aria-hidden="true"
                            />
                            {gym.rating.toFixed(1)} ({gym.reviewCount} reviews)
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => onSelectGym(gym.id)}
                            className="text-left cursor-pointer"
                          >
                            <h2 className="font-display text-lg font-bold text-[#111315] hover:text-[#D9381E] transition-colors">
                              {gym.name}
                            </h2>
                          </button>

                          <label className="inline-flex items-center gap-1.5 min-h-[36px] px-2.5 rounded-lg border border-neutral-200 hover:border-[#111315] text-xs font-semibold text-[#111315] cursor-pointer shrink-0 select-none">
                            <input
                              type="checkbox"
                              checked={isCompared}
                              onChange={() => onToggleCompare(gym.id)}
                              className="w-4 h-4 accent-[#111315] rounded"
                            />
                            <span>Compare</span>
                          </label>
                        </div>

                        <div className="space-y-1">
                          <p className="text-xs font-medium text-neutral-800">
                            {gym.womenOnly
                              ? 'Women-only gym'
                              : `Ladies’ hours: ${gym.ladiesHoursText}`}
                          </p>
                          <p className="text-xs text-neutral-500">
                            Opening hours: {gym.openingHoursText}
                          </p>
                        </div>

                        <p className="text-xs text-neutral-600 leading-relaxed">
                          {gym.facilities.join(' · ')}
                        </p>

                        <div className="pt-2 border-t border-neutral-100 space-y-1">
                          <div className="flex items-baseline gap-2.5 flex-wrap">
                            <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#111315] tabular-nums">
                              {formatBDT(gym.onlineMonthlyFee)}
                            </span>
                            <span className="text-sm text-neutral-400 line-through tabular-nums">
                              {formatBDT(gym.usualMonthlyFee)}
                            </span>
                            <span className="text-xs font-medium text-neutral-600">/ month online</span>
                          </div>
                          <p className="text-xs font-semibold text-[#059669]">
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
                );
              })}
            </div>
          )}

          <TrustBadges compact />
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Dhanmondi gyms"
        >
          <div className="bg-white w-full rounded-t-3xl max-h-[85vh] flex flex-col">
            <div className="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#111315]">Filter gyms</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg hover:bg-neutral-100 cursor-pointer"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto flex-1">{renderFilterControls()}</div>
            <div className="p-4 border-t border-neutral-200 bg-white">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full min-h-[46px] rounded-xl bg-[#111315] text-white text-sm font-semibold cursor-pointer"
              >
                Show {filteredGyms.length} gyms
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Compare Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-3 left-3 right-3 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-lg z-40">
          <div className="bg-[#111315] text-white rounded-2xl px-4 py-3 shadow-xl flex items-center justify-between gap-3 border border-white/10">
            <div className="flex items-center gap-2.5 min-w-0">
              <Scale className="w-4 h-4 text-[#D9381E] shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">
                  Compare ({compareIds.length})
                </p>
                <p className="text-xs text-neutral-300 truncate">
                  {compareIds
                    .map((id) => gyms.find((g) => g.id === id)?.name)
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('compare')}
              className="min-h-[40px] px-4 rounded-xl bg-[#D9381E] text-white text-xs sm:text-sm font-semibold hover:bg-[#BF2F17] whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>Compare ({compareIds.length})</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
