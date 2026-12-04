import React, { useState } from 'react';
import { ShieldCheck, BadgeCheck, RotateCcw, Dumbbell, MapPin } from 'lucide-react';

export function TrustBadges({ compact = false }: { compact?: boolean }) {
  const items = [
    { icon: BadgeCheck, label: 'Verified gyms' },
    { icon: ShieldCheck, label: 'Licensed payments' },
    { icon: RotateCcw, label: 'Refund if a gym can’t accept your pass' },
  ];

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-3 gap-3 ${
        compact ? 'py-3' : 'py-4'
      } border-y border-neutral-200 bg-neutral-50/70 px-4 rounded-xl`}
    >
      {items.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-2.5 text-sm text-[#111315]">
          <Icon className="w-4 h-4 text-[#D9381E] shrink-0" aria-hidden="true" />
          <span className="font-medium leading-snug">{label}</span>
        </div>
      ))}
    </div>
  );
}

export function GymImage({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-neutral-100 text-neutral-500 p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Dumbbell className="w-7 h-7 mb-1.5 text-neutral-400" aria-hidden="true" />
        <span className="text-xs font-medium text-center">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/**
 * Deterministic SVG QR code matrix for demo passes (no external QR API dependency).
 */
export function QRCodeMatrix({ value, size = 188 }: { value: string; size?: number }) {
  const grid = 21;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinderCell = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= grid - 7;
    const inBottomLeft = r >= grid - 7 && c < 7;
    if (!inTopLeft && !inTopRight && !inBottomLeft) return null;

    const lr = r < 7 ? r : r - (grid - 7);
    const lc = c < 7 ? c : c - (grid - 7);
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const cells: Array<{ r: number; c: number }> = [];
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const finder = isFinderCell(r, c);
      if (finder === true) {
        cells.push({ r, c });
        continue;
      }
      if (finder === false) continue;

      if ((r === 6 || c === 6) && (r + c) % 2 === 0) {
        cells.push({ r, c });
        continue;
      }

      const seed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
      if (seed % 11 < 5) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid + 2} ${grid + 2}`}
      className="bg-white rounded-xl border border-neutral-200 p-2 mx-auto"
      role="img"
      aria-label={`QR pass code for ${value}`}
    >
      <rect x="0" y="0" width={grid + 2} height={grid + 2} fill="#FFFFFF" />
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c + 1}
          y={r + 1}
          width={1}
          height={1}
          fill="#111315"
          rx={0.12}
        />
      ))}
    </svg>
  );
}

export function DhanmondiMiniMap({
  gymName,
  coords,
  onDirections,
}: {
  gymName: string;
  coords: { x: number; y: number };
  onDirections: () => void;
}) {
  return (
    <div className="rounded-xl border border-neutral-200 overflow-hidden bg-neutral-50">
      <div className="relative h-44 w-full">
        <svg
          viewBox="0 0 200 120"
          className="w-full h-full bg-[#F5F6F7]"
          role="img"
          aria-label={`Street map showing ${gymName} in Dhanmondi, Dhaka`}
        >
          {/* Dhanmondi Lake */}
          <path
            d="M 105 10 C 122 30, 96 58, 118 85 C 128 98, 118 112, 110 118 L 130 118 C 142 104, 144 82, 132 62 C 120 42, 136 22, 126 10 Z"
            fill="#DCEBF7"
          />
          {/* Roads */}
          <line x1="18" y1="0" x2="54" y2="120" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="0" y1="30" x2="200" y2="30" stroke="#FFFFFF" strokeWidth="4" />
          <line x1="0" y1="54" x2="200" y2="54" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="0" y1="84" x2="200" y2="84" stroke="#FFFFFF" strokeWidth="4" />
          <line x1="158" y1="0" x2="176" y2="120" stroke="#FFFFFF" strokeWidth="5" />

          {/* Road labels */}
          <text x="26" y="25" fontSize="6" fill="#6B7280" fontFamily="sans-serif">
            Satmasjid Rd
          </text>
          <text x="142" y="25" fontSize="6" fill="#6B7280" fontFamily="sans-serif">
            Road 12
          </text>
          <text x="72" y="50" fontSize="6" fill="#6B7280" fontFamily="sans-serif">
            Road 7
          </text>
          <text x="114" y="72" fontSize="5.5" fill="#4B79A1" fontFamily="sans-serif">
            Dhanmondi Lake
          </text>

          {/* Gym Pin */}
          <g transform={`translate(${coords.x * 2}, ${coords.y * 1.15})`}>
            <circle cx="0" cy="0" r="10" fill="#D9381E" fillOpacity="0.18" />
            <circle cx="0" cy="0" r="5.5" fill="#D9381E" stroke="#FFFFFF" strokeWidth="1.5" />
          </g>
        </svg>

        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 bg-white/95 backdrop-blur-sm border border-neutral-200 rounded-lg px-3 py-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#D9381E] shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium text-[#111315] truncate">{gymName}</span>
          </div>
          <button
            type="button"
            onClick={onDirections}
            className="text-xs font-semibold text-[#D9381E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Get directions
          </button>
        </div>
      </div>
    </div>
  );
}
