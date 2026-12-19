import { useRef, useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { GymProfile } from '../config/gym.types';
import { buildTrialWhatsAppUrl } from '../lib/whatsapp';
import { GlassButton, GlassTag } from './GlassButton';
import { useReveal } from '../lib/motion';

interface TrialBookingSectionProps {
  gym: GymProfile;
}

export function TrialBookingSection({ gym }: TrialBookingSectionProps) {
  const root = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [focus, setFocus] = useState(gym.booking.sessionFocuses[0]);
  const [timeWindow, setTimeWindow] = useState(gym.booking.timeWindows[0]);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useReveal(root);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    const url = buildTrialWhatsAppUrl(gym, { name, contact, focus, timeWindow });
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="book-trial"
      ref={root}
      className="relative overflow-hidden bg-night py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-volt/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div data-reveal>
              <GlassTag>{gym.booking.tag}</GlassTag>
            </div>
            <h2 data-reveal className="display mt-6 text-[clamp(2.75rem,6vw,4.75rem)]">
              <span className="text-volt">{gym.booking.headlineAccent}</span>
              <br />
              {gym.booking.headlineMain}
            </h2>
            <p data-reveal className="mt-6 max-w-[48ch] leading-relaxed text-mist">
              {gym.booking.description}
            </p>

            <ul data-reveal className="mt-8 space-y-3.5 text-sm text-foam/85">
              {gym.booking.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-9 flex flex-wrap gap-3">
              <GlassButton variant="volt" href={gym.phoneHref}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {gym.phoneDisplay}
              </GlassButton>
              <GlassButton
                variant="clear"
                href={gym.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="h-4 w-4 text-volt" aria-hidden="true" />
                Get Directions
              </GlassButton>
            </div>
          </div>

          <div data-reveal className="lg:col-span-6">
            <div className="lg lg-smoke rounded-[32px] p-7 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center" role="status" aria-live="polite">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-volt" aria-hidden="true" />
                  <h3 className="display mt-5 text-3xl text-foam sm:text-4xl">
                    Free trial requested
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mist">
                    Thank you, {name}. Your{' '}
                    <span className="font-semibold text-foam">{timeWindow}</span> trial request for{' '}
                    <span className="font-semibold text-foam">{focus}</span> is ready on WhatsApp. Tap below if WhatsApp didn&apos;t open automatically, or call{' '}
                    <a href={gym.phoneHref} className="font-semibold text-volt underline">
                      {gym.phoneDisplay}
                    </a>
                    .
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <GlassButton
                      variant="volt"
                      size="sm"
                      href={whatsappUrl || gym.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Send on WhatsApp
                    </GlassButton>
                    <GlassButton variant="clear" size="sm" href={gym.phoneHref}>
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call {gym.phoneDisplay}
                    </GlassButton>
                    <GlassButton
                      variant="clear"
                      size="sm"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setContact('');
                      }}
                    >
                      Book another time
                    </GlassButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="trial-name" className="block text-xs font-semibold uppercase tracking-[0.08em] text-foam/80">
                      Full name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={gym.booking.placeholderName}
                      className="mt-2 w-full rounded-2xl border border-white/15 bg-abyss/70 px-4 py-3.5 text-sm text-foam placeholder:text-mist/50 focus:border-volt focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="trial-contact" className="block text-xs font-semibold uppercase tracking-[0.08em] text-foam/80">
                      Phone number
                    </label>
                    <input
                      id="trial-contact"
                      type="tel"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-2 w-full rounded-2xl border border-white/15 bg-abyss/70 px-4 py-3.5 text-sm text-foam placeholder:text-mist/50 focus:border-volt focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="trial-focus" className="block text-xs font-semibold uppercase tracking-[0.08em] text-foam/80">
                      Session / inquiry type
                    </label>
                    <select
                      id="trial-focus"
                      value={focus}
                      onChange={(e) => setFocus(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-white/15 bg-abyss/70 px-4 py-3.5 text-sm text-foam focus:border-volt focus:outline-none"
                    >
                      {gym.booking.sessionFocuses.map((option) => (
                        <option key={option} value={option} className="bg-abyss text-foam">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="trial-window" className="block text-xs font-semibold uppercase tracking-[0.08em] text-foam/80">
                      Preferred batch
                    </label>
                    <select
                      id="trial-window"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value)}
                      className="mt-2 w-full rounded-2xl border border-white/15 bg-abyss/70 px-4 py-3.5 text-sm text-foam focus:border-volt focus:outline-none"
                    >
                      {gym.booking.timeWindows.map((option) => (
                        <option key={option} value={option} className="bg-abyss text-foam">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-2">
                    <GlassButton type="submit" variant="volt" size="lg" className="w-full">
                      Confirm my free trial
                    </GlassButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
