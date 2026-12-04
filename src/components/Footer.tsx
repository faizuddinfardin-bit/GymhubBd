import React from 'react';
import { MessageCircle } from 'lucide-react';
import { InfoTopic, PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, topic?: InfoTopic) => void;
  onOpenWhatsApp: (context?: string) => void;
}

export function Footer({ onNavigate, onOpenWhatsApp }: FooterProps) {
  return (
    <footer className="bg-[#111315] text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white text-[#111315] text-xs font-bold">
                G
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">GymHub BD</span>
            </div>
            <p className="text-sm text-neutral-300 max-w-sm leading-relaxed">
              One place to find, compare and join any gym in Dhaka. Compare. Try. Join.
            </p>
            <p className="text-xs text-neutral-400">
              Support hours: 10 AM – 10 PM daily · Launch area: Dhanmondi (Uttara &amp; Wari next)
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onOpenWhatsApp('General question from GymHub BD website')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#111315] text-xs font-semibold hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                WhatsApp help (10 AM–10 PM)
              </button>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Explore</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('gyms')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    Dhanmondi gyms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('area-guide')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    Dhanmondi price guide
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('how-it-works')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Company</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('info', 'about')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('for-gyms')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    For gyms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('info', 'contact')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Trust &amp; Legal</p>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('info', 'refund-policy')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    Refund policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('info', 'privacy')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    Privacy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('info', 'terms')}
                    className="text-neutral-200 hover:text-white cursor-pointer"
                  >
                    Terms
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-300">
          <span className="font-medium text-white">
            Prototype for a university project · sample gyms and reviews
          </span>
          <span className="text-neutral-400">
            © 2026 GymHub BD · Simulated checkout — no real payments or personal data stored
          </span>
        </div>
      </div>
    </footer>
  );
}
