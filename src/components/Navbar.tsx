import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute, UserProfile } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  user: UserProfile;
}

export function Navbar({ currentRoute, onNavigate, user }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single line, no clutter) */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-[#111315] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9381E] rounded"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#111315] text-white text-xs font-bold">
            G
          </span>
          <span>GymHub BD</span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => go('gyms')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              currentRoute === 'gyms' || currentRoute === 'gym-profile' || currentRoute === 'compare'
                ? 'text-[#111315] font-semibold underline decoration-[#D9381E] decoration-2 underline-offset-8'
                : 'hover:text-[#111315]'
            }`}
          >
            Gyms
          </button>
          <button
            type="button"
            onClick={() => go('how-it-works')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              currentRoute === 'how-it-works'
                ? 'text-[#111315] font-semibold underline decoration-[#D9381E] decoration-2 underline-offset-8'
                : 'hover:text-[#111315]'
            }`}
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => go('for-gyms')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              currentRoute === 'for-gyms' ||
              currentRoute === 'partner-scanner' ||
              currentRoute === 'partner-dashboard'
                ? 'text-[#111315] font-semibold underline decoration-[#D9381E] decoration-2 underline-offset-8'
                : 'hover:text-[#111315]'
            }`}
          >
            For gyms
          </button>
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => go('account')}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#111315] text-white text-xs sm:text-sm font-semibold hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {user.isLoggedIn ? 'My account' : 'Log in'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#111315] hover:bg-neutral-100 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => go('gyms')}
            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#111315] hover:bg-neutral-50 cursor-pointer"
          >
            Gyms in Dhanmondi
          </button>
          <button
            type="button"
            onClick={() => go('how-it-works')}
            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#111315] hover:bg-neutral-50 cursor-pointer"
          >
            How it works &amp; FAQ
          </button>
          <button
            type="button"
            onClick={() => go('for-gyms')}
            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#111315] hover:bg-neutral-50 cursor-pointer"
          >
            For gyms (Partners)
          </button>
          <button
            type="button"
            onClick={() => go('area-guide')}
            className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#111315] hover:bg-neutral-50 cursor-pointer"
          >
            Dhanmondi price guide
          </button>
        </div>
      )}
    </header>
  );
}
