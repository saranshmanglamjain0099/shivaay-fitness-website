import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import type { GymProfile } from '../config/gym.types';
import { buildTrialWhatsAppUrl } from '../lib/whatsapp';
import { GlassButton, GlassTag } from './GlassButton';

interface FreeTrialModalProps {
  gym: GymProfile;
  open: boolean;
  onClose: () => void;
}

export function FreeTrialModal({ gym, open, onClose }: FreeTrialModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [timeWindow, setTimeWindow] = useState(gym.booking.timeWindows[0]);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    const url = buildTrialWhatsAppUrl(gym, { name, contact, timeWindow });
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-abyss/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-trial-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lg lg-smoke relative w-full max-w-lg rounded-[32px] p-7 text-foam sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close trial reservation dialog"
          className="lg lg-clear lg-interactive absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full text-foam"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {submitted ? (
          <div className="py-8 text-center" role="status" aria-live="polite">
            <CheckCircle2 className="mx-auto h-12 w-12 text-volt" aria-hidden="true" />
            <h3 id="modal-trial-heading" className="display mt-5 text-3xl text-foam sm:text-4xl">
              Free trial requested
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              Thank you, {name}. Your {timeWindow} trial request for {gym.name} is ready on WhatsApp. Tap below if WhatsApp didn&apos;t open automatically, or call{' '}
              <a href={gym.phoneHref} className="font-semibold text-volt underline">
                {gym.phoneDisplay}
              </a>
              .
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <GlassButton
                variant="volt"
                href={whatsappUrl || gym.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send on WhatsApp
              </GlassButton>
              <GlassButton variant="clear" href={gym.phoneHref}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {gym.phoneDisplay}
              </GlassButton>
              <GlassButton
                variant="clear"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
              >
                Done
              </GlassButton>
            </div>
          </div>
        ) : (
          <div>
            <GlassTag>{gym.name} • {gym.city}</GlassTag>
            <h3 id="modal-trial-heading" className="display mt-5 text-4xl text-foam sm:text-5xl">
              Book your <span className="text-volt">free trial</span>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              Visit our floor or call{' '}
              <a href={gym.phoneHref} className="font-semibold text-volt underline">
                {gym.phoneDisplay}
              </a>{' '}
              directly for morning, evening, and personal training details.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-semibold uppercase tracking-[0.08em] text-foam/80">
                  Full name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-abyss/75 px-4 py-3 text-sm text-foam placeholder:text-mist/50 focus:border-volt focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-contact" className="block text-xs font-semibold uppercase tracking-[0.08em] text-foam/80">
                  Phone number
                </label>
                <input
                  id="modal-contact"
                  type="tel"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-abyss/75 px-4 py-3 text-sm text-foam placeholder:text-mist/50 focus:border-volt focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="modal-window" className="block text-xs font-semibold uppercase tracking-[0.08em] text-foam/80">
                  Preferred batch
                </label>
                <select
                  id="modal-window"
                  value={timeWindow}
                  onChange={(e) => setTimeWindow(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/15 bg-abyss/75 px-4 py-3 text-sm text-foam focus:border-volt focus:outline-none"
                >
                  {gym.booking.timeWindows.map((win) => (
                    <option key={win} value={win} className="bg-abyss text-foam">
                      {win}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2">
                <GlassButton type="submit" variant="volt" size="lg" className="w-full">
                  Reserve complimentary trial
                </GlassButton>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
