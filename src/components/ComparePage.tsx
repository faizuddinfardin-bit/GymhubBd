import React from 'react';
import { ArrowLeft, Star, X } from 'lucide-react';
import { Gym, PageRoute } from '../types';
import { formatBDT } from '../utils/format';
import { GymImage, TrustBadges } from './BrandMark';

interface ComparePageProps {
  allGyms: Gym[];
  compareIds: string[];
  onToggleCompare: (gymId: string) => void;
  onSetCompareIds: (ids: string[]) => void;
  onSelectGym: (gymId: string) => void;
  onStartCheckout: (gymId: string, plan: 'trial' | 'monthly') => void;
  onNavigate: (route: PageRoute) => void;
}

export function ComparePage({
  allGyms,
  compareIds,
  onToggleCompare,
  onSetCompareIds,
  onSelectGym,
  onStartCheckout,
  onNavigate,
}: ComparePageProps) {
  const selectedGyms = compareIds
    .map((id) => allGyms.find((g) => g.id === id))
    .filter((g): g is Gym => Boolean(g));

  // Default to Lakeview Fitness & CoreFit Studio if user arrives directly with <2 gyms
  const displayedGyms =
    selectedGyms.length >= 2
      ? selectedGyms.slice(0, 3)
      : [
          ...selectedGyms,
          ...allGyms.filter((g) => !compareIds.includes(g.id)),
        ].slice(0, 2);

  const availableToAdd = allGyms.filter(
    (g) => !displayedGyms.some((d) => d.id === g.id)
  );

  const handleSwapColumn = (idx: number, nextGymId: string) => {
    const currentIds = displayedGyms.map((g) => g.id);
    if (currentIds.includes(nextGymId)) return;
    currentIds[idx] = nextGymId;
    onSetCompareIds(currentIds);
  };

  const rows: Array<{
    label: string;
    render: (gym: Gym) => React.ReactNode;
  }> = [
    {
      label: 'Usual monthly fee',
      render: (gym) => (
        <span className="text-sm text-neutral-500 line-through tabular-nums">
          {formatBDT(gym.usualMonthlyFee)}
        </span>
      ),
    },
    {
      label: 'Online monthly price',
      render: (gym) => (
        <span className="font-display text-lg sm:text-xl font-extrabold text-[#111315] tabular-nums">
          {formatBDT(gym.onlineMonthlyFee)}
        </span>
      ),
    },
    {
      label: 'Admission fee',
      render: (gym) => (
        <div className="space-y-0.5">
          <span className="text-xs text-neutral-400 line-through tabular-nums block">
            {formatBDT(gym.admissionFee)}
          </span>
          <span className="text-xs font-bold text-[#059669] block">
            Waived online
          </span>
        </div>
      ),
    },
    {
      label: 'Trial price',
      render: (gym) => (
        <span className="text-xs sm:text-sm font-bold text-[#D9381E] tabular-nums">
          {formatBDT(gym.trialPrice)}
        </span>
      ),
    },
    {
      label: 'Ladies’ hours',
      render: (gym) => (
        <span
          className={`text-xs sm:text-sm font-medium ${
            gym.hasLadiesHours ? 'text-[#111315]' : 'text-neutral-500'
          }`}
        >
          {gym.ladiesHoursText}
        </span>
      ),
    },
    {
      label: 'Opening hours',
      render: (gym) => (
        <span className="text-xs sm:text-sm text-[#111315]">{gym.openingHoursText}</span>
      ),
    },
    {
      label: 'Facilities',
      render: (gym) => (
        <span className="text-xs text-neutral-700 leading-relaxed">
          {gym.facilities.join(' · ')}
        </span>
      ),
    },
    {
      label: 'Rating',
      render: (gym) => (
        <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#111315] tabular-nums">
          <Star className="w-3.5 h-3.5 fill-[#111315] text-[#111315]" aria-hidden="true" />
          {gym.rating.toFixed(1)}
        </span>
      ),
    },
    {
      label: 'Number of reviews',
      render: (gym) => (
        <span className="text-xs sm:text-sm font-medium text-[#111315] tabular-nums">
          {gym.reviewCount} reviews
        </span>
      ),
    },
    {
      label: 'Distance',
      render: (gym) => (
        <span className="text-xs sm:text-sm font-medium text-[#111315] tabular-nums">
          {gym.distanceKm} km
        </span>
      ),
    },
    {
      label: 'Prices last checked',
      render: (gym) => <span className="text-xs text-neutral-600">{gym.lastChecked}</span>,
    },
  ];

  const mobileGridCols = displayedGyms.length === 3 ? 'grid-cols-3' : 'grid-cols-2';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onNavigate('gyms')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-600 hover:text-[#111315] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Dhanmondi gyms</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111315]">
            Compare gyms side by side
          </h1>
        </div>

        {displayedGyms.length < 3 && availableToAdd.length > 0 && (
          <div className="flex items-center gap-2">
            <label htmlFor="add-compare" className="text-xs font-medium text-neutral-600">
              Add a 3rd gym:
            </label>
            <select
              id="add-compare"
              value=""
              onChange={(e) => {
                if (e.target.value) {
                  const baseIds = displayedGyms.map((g) => g.id);
                  onSetCompareIds([...baseIds, e.target.value]);
                }
              }}
              className="min-h-[40px] px-3 rounded-xl border border-neutral-300 bg-white text-xs font-semibold text-[#111315]"
            >
              <option value="" disabled>
                Choose gym...
              </option>
              {availableToAdd.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} ({formatBDT(g.onlineMonthlyFee)})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Mobile 390px zero-overflow side-by-side layout */}
      <div className="sm:hidden rounded-2xl border border-neutral-200 bg-white overflow-hidden">
        <div className={`grid ${mobileGridCols} gap-2 p-3 border-b border-neutral-200 bg-neutral-50`}>
          {displayedGyms.map((gym, idx) => (
            <div key={gym.id} className="space-y-1.5">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100">
                <GymImage
                  src={gym.photos[0]}
                  alt={gym.name}
                  className="w-full h-full object-cover"
                />
                {displayedGyms.length > 2 && (
                  <button
                    type="button"
                    onClick={() => onToggleCompare(gym.id)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/75 text-white flex items-center justify-center cursor-pointer"
                    aria-label={`Remove ${gym.name}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="text-[11px] font-medium text-neutral-500 truncate">{gym.address}</p>
              <h2 className="font-display text-sm font-bold text-[#111315] leading-snug">
                {gym.name}
              </h2>
              <select
                aria-label={`Switch compared gym ${idx + 1}`}
                value={gym.id}
                onChange={(e) => handleSwapColumn(idx, e.target.value)}
                className="w-full min-h-[32px] px-1.5 rounded-lg border border-neutral-300 bg-white text-[11px] font-medium text-[#111315]"
              >
                {allGyms.map((optionGym) => (
                  <option
                    key={optionGym.id}
                    value={optionGym.id}
                    disabled={optionGym.id !== gym.id && displayedGyms.some((d) => d.id === optionGym.id)}
                  >
                    {optionGym.name}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="divide-y divide-neutral-100">
          {rows.map((row) => (
            <div key={row.label} className="p-3 space-y-1.5">
              <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wide">
                {row.label}
              </p>
              <div className={`grid ${mobileGridCols} gap-2.5 items-start`}>
                {displayedGyms.map((gym) => (
                  <div key={gym.id}>{row.render(gym)}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={`grid ${mobileGridCols} gap-2.5 p-3 border-t border-neutral-200 bg-neutral-50`}>
          {displayedGyms.map((gym) => (
            <div key={gym.id} className="space-y-2">
              <button
                type="button"
                onClick={() => onStartCheckout(gym.id, 'trial')}
                className="w-full min-h-[42px] px-2 rounded-xl bg-[#D9381E] text-white text-xs font-bold hover:bg-[#BF2F17] cursor-pointer"
              >
                Buy BDT 300 Trial
              </button>
              <button
                type="button"
                onClick={() => onSelectGym(gym.id)}
                className="w-full min-h-[40px] px-2 rounded-xl border border-neutral-300 bg-white text-[#111315] text-xs font-semibold cursor-pointer"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Tablet & Laptop Side-by-Side Table */}
      <div className="hidden sm:block rounded-2xl border border-neutral-200 bg-white overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-neutral-200 align-top">
              <th className="w-44 lg:w-52 p-5 text-xs font-semibold text-neutral-500 bg-neutral-50/70">
                Comparison
              </th>
              {displayedGyms.map((gym, idx) => (
                <th key={gym.id} className="p-5 min-w-[200px]">
                  <div className="space-y-2.5">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-neutral-100">
                      <GymImage
                        src={gym.photos[0]}
                        alt={gym.name}
                        className="w-full h-full object-cover"
                      />
                      {displayedGyms.length > 2 && (
                        <button
                          type="button"
                          onClick={() => onToggleCompare(gym.id)}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                          aria-label={`Remove ${gym.name} from comparison`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-neutral-500">{gym.address}</p>
                      <h2 className="font-display text-lg font-bold text-[#111315]">
                        {gym.name}
                      </h2>
                    </div>
                    <select
                      aria-label={`Change compared gym ${idx + 1}`}
                      value={gym.id}
                      onChange={(e) => handleSwapColumn(idx, e.target.value)}
                      className="w-full min-h-[36px] px-2.5 rounded-lg border border-neutral-300 bg-white text-xs font-medium text-[#111315]"
                    >
                      {allGyms.map((optionGym) => (
                        <option
                          key={optionGym.id}
                          value={optionGym.id}
                          disabled={
                            optionGym.id !== gym.id &&
                            displayedGyms.some((d) => d.id === optionGym.id)
                          }
                        >
                          {optionGym.name} ({formatBDT(optionGym.onlineMonthlyFee)})
                        </option>
                      ))}
                    </select>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-neutral-100">
                <th
                  scope="row"
                  className="p-4 sm:px-5 text-xs font-semibold text-neutral-600 bg-neutral-50/70 align-top"
                >
                  {row.label}
                </th>
                {displayedGyms.map((gym) => (
                  <td key={gym.id} className="p-4 sm:px-5 align-top">
                    {row.render(gym)}
                  </td>
                ))}
              </tr>
            ))}

            <tr>
              <th
                scope="row"
                className="p-4 sm:px-5 text-xs font-semibold text-neutral-600 bg-neutral-50/70"
              >
                Next step
              </th>
              {displayedGyms.map((gym) => (
                <td key={gym.id} className="p-4 sm:px-5 space-y-2">
                  <button
                    type="button"
                    onClick={() => onStartCheckout(gym.id, 'trial')}
                    className="w-full min-h-[44px] px-4 rounded-xl bg-[#D9381E] text-white text-sm font-bold hover:bg-[#BF2F17] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Buy BDT 300 Trial
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectGym(gym.id)}
                    className="w-full min-h-[42px] px-4 rounded-xl border border-neutral-300 text-[#111315] text-sm font-semibold hover:bg-neutral-50 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    View Details
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <TrustBadges compact />
    </div>
  );
}
