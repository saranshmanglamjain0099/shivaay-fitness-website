import { useRef } from 'react';
import { Check, Clock, Phone } from 'lucide-react';
import type { GymProfile } from '../config/gym.types';
import { GlassButton, GlassTag } from './GlassButton';
import { useReveal } from '../lib/motion';

interface PricingSectionProps {
  gym: GymProfile;
  onBookTrial: () => void;
}

export function PricingSection({ gym, onBookTrial }: PricingSectionProps) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section
      id="pricing"
      ref={root}
      className="relative overflow-hidden bg-night py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-volt/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full bg-tide/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div data-reveal>
              <GlassTag>{gym.sessions.tag}</GlassTag>
            </div>
            <h2 data-reveal className="display mt-6 text-[clamp(2.75rem,6vw,4.5rem)]">
              <span className="text-volt">{gym.sessions.headlineAccent}</span>
              <br />
              {gym.sessions.headlineMain}
            </h2>
          </div>
          <p data-reveal className="max-w-[36ch] text-sm leading-relaxed text-mist">
            {gym.sessions.note}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {gym.sessions.plans.map((p) => (
            <article
              key={p.name}
              data-reveal
              className={`lg lg-smoke flex flex-col rounded-[28px] p-7 sm:p-8 ${
                p.featured ? 'ring-1 ring-volt/60 [--lg-rim:0.8]' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="display text-3xl text-foam">{p.name}</h3>
                {p.badge && (
                  <span className="lg lg-volt rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.08em]">
                    <span>{p.badge}</span>
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-mist">{p.note}</p>

              {/* Show price if configured for a future gym; otherwise pop contact number cleanly */}
              {p.price ? (
                <p className="mt-8 flex items-baseline gap-1">
                  <span className="display text-3xl text-volt">₹</span>
                  <span className="display text-7xl text-foam">{p.price}</span>
                  <span className="ml-1 text-sm text-mist">/ month</span>
                </p>
              ) : (
                <div className="mt-7 rounded-2xl border border-white/10 bg-abyss/60 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-volt">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{p.timing}</span>
                  </div>
                  <a
                    href={gym.phoneHref}
                    className="mt-2 inline-flex items-center gap-2 font-display text-3xl font-bold tracking-wide text-foam transition-colors hover:text-volt"
                  >
                    <Phone className="h-5 w-5 text-volt" aria-hidden="true" />
                    <span>{gym.phoneDisplay}</span>
                  </a>
                  <p className="mt-1 text-xs text-mist">Call for membership plans &amp; batch details</p>
                </div>
              )}

              <ul className="mt-7 flex-1 space-y-3 border-t border-white/10 pt-6">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-foam/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-volt" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-2.5">
                <GlassButton
                  variant={p.featured ? 'volt' : 'clear'}
                  className="w-full"
                  href={gym.phoneHref}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {gym.phoneDisplay} for info
                </GlassButton>
                <button
                  type="button"
                  onClick={onBookTrial}
                  className="cursor-pointer py-1.5 text-center text-xs font-semibold uppercase tracking-[0.1em] text-mist transition-colors hover:text-volt"
                >
                  Or book a free trial visit
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
