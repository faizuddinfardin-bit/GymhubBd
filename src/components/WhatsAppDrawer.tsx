import React, { useState } from 'react';
import { X, MessageCircle, Send, CheckCircle2, Bell } from 'lucide-react';

interface WhatsAppDrawerProps {
  isOpen: boolean;
  contextText: string;
  onClose: () => void;
}

export function WhatsAppDrawer({ isOpen, contextText, onClose }: WhatsAppDrawerProps) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ from: 'support' | 'user'; text: string }>>([
    {
      from: 'support',
      text: 'Assalamu Alaikum! Welcome to GymHub BD Support (10 AM–10 PM). Ask us about trial passes, ladies’ hours, or bKash/Nagad payments.',
    },
  ]);

  if (!isOpen) return null;

  const quickReplies = [
    'Can I use a BDT 300 trial during ladies’ hours?',
    'What ID should I bring to the gym?',
    'How does the 7-day refund guarantee work?',
  ];

  const handleSend = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    let reply =
      'Thanks for messaging! A GymHub BD coordinator will reply on your WhatsApp shortly (10 AM–10 PM). You can also buy a BDT 300 pass directly online with no extra gym fees.';
    if (trimmed.toLowerCase().includes('ladies')) {
      reply =
        "Yes! Lakeview Fitness (10 AM–1 PM daily), CoreFit Studio (3 PM–6 PM daily), FitNest Student Gym (2 PM–4 PM weekdays), and Urban Peak Gym (7 AM–10 AM daily) accept BDT 300 trial passes during ladies' hours, and Pulse Women's Fitness is a women-only gym.";
    } else if (trimmed.toLowerCase().includes('id')) {
      reply =
        'Please carry your National ID (NID) or university Student ID along with your GymHub BD QR pass, a clean towel, and indoor training shoes.';
    } else if (trimmed.toLowerCase().includes('refund')) {
      reply =
        'If any partner gym cannot accept your valid QR pass during listed hours, submit a refund request in My Account and we refund 100% to your bKash, Nagad, or card within 7 days.';
    }

    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'support', text: reply },
    ]);
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="GymHub BD WhatsApp help"
    >
      <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 flex flex-col max-h-[85vh]">
        <div className="bg-[#111315] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-5 h-5 text-[#10B981]" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold">GymHub BD WhatsApp Help</h2>
              <p className="text-xs text-neutral-300">Support hours: 10 AM – 10 PM daily</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 cursor-pointer"
            aria-label="Close WhatsApp help"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-2.5 bg-neutral-50 border-b border-neutral-200 text-xs text-neutral-600">
          Topic: <span className="font-medium text-[#111315]">{contextText}</span>
        </div>

        <div className="p-4 space-y-3 overflow-y-auto flex-1">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.from === 'user'
                  ? 'ml-auto bg-[#111315] text-white'
                  : 'bg-neutral-100 text-[#111315]'
              }`}
            >
              {m.text}
            </div>
          ))}

          <div className="pt-2 space-y-1.5">
            <p className="text-xs font-medium text-neutral-500">Quick questions:</p>
            <div className="flex flex-wrap gap-1.5">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="text-left text-xs px-3 py-2 rounded-lg border border-neutral-200 bg-white hover:border-[#111315] text-[#111315] transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(message);
          }}
          className="p-3 border-t border-neutral-200 flex items-center gap-2 bg-white"
        >
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 min-h-[44px] px-3.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#111315]"
          />
          <button
            type="submit"
            className="min-h-[44px] px-4 rounded-lg bg-[#D9381E] text-white text-sm font-semibold hover:bg-[#BF2F17] flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}

interface AreaNotifyModalProps {
  area: 'Uttara' | 'Wari' | null;
  onClose: () => void;
}

export function AreaNotifyModal({ area, onClose }: AreaNotifyModalProps) {
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!area) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Get notified when ${area} launches`}
    >
      <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl p-6 border border-neutral-200 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center text-[#D9381E]">
              <Bell className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#111315]">
                {area} — Coming soon
              </h2>
              <p className="text-xs text-neutral-500">Next launch neighborhood after Dhanmondi</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-2">
            <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>You’re on the {area} launch list</span>
            </div>
            <p className="text-xs text-emerald-700 leading-relaxed">
              We’ll message <span className="font-semibold">{contact}</span> as soon as verified {area} gyms go live with BDT 300 trial passes.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 w-full min-h-[44px] rounded-xl bg-[#111315] text-white text-sm font-semibold cursor-pointer"
            >
              Back to Dhanmondi gyms
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (contact.trim()) setSubmitted(true);
            }}
            className="space-y-3"
          >
            <p className="text-sm text-neutral-600 leading-relaxed">
              We are currently live in <strong className="text-[#111315]">Dhanmondi</strong>. Leave your WhatsApp number or email to get notified when {area} gyms launch.
            </p>
            <div>
              <label htmlFor="notify-contact" className="block text-xs font-semibold text-[#111315] mb-1.5">
                WhatsApp number or email
              </label>
              <input
                id="notify-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. 017XXXXXXXX or name@email.com"
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#111315]"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-[#D9381E] text-white text-sm font-semibold hover:bg-[#BF2F17] transition-colors cursor-pointer"
            >
              Coming soon: get notified
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
