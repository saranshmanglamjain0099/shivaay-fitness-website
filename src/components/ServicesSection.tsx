import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { GymProfile } from '../config/gym.types';
import { GlassButton, GlassTag } from './GlassButton';
import { useReveal } from '../lib/motion';

interface ServicesSectionProps {
  gym: GymProfile;
  onBookTrial: () => void;
}

export function ServicesSection({ gym, onBookTrial }: ServicesSectionProps) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section id="services" ref={root} className="bg-abyss py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div data-reveal>
              <GlassTag>Our training</GlassTag>
            </div>
            <h2 data-reveal className="display mt-6 text-[clamp(2.75rem,6vw,4.5rem)]">
              <span className="text-volt">Everything you need</span>
              <br />
              to get stronger
            </h2>
          </div>
          <div data-reveal>
            <GlassButton variant="clear" onClick={onBookTrial}>
              Try any session free
            </GlassButton>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {gym.services.map((s) => (
            <article key={s.title} data-reveal className="group">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="display text-2xl text-foam">{s.title}</h3>
              </div>
              <div className="relative overflow-hidden rounded-3xl">
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  className="mono aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-abyss/15 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                  <p className="max-w-[26ch] text-sm leading-relaxed text-foam/90">{s.body}</p>
                  <button
                    type="button"
                    onClick={onBookTrial}
                    aria-label={`Book a free ${s.title.toLowerCase()} trial`}
                    className="lg lg-clear lg-interactive grid h-12 w-12 shrink-0 place-items-center rounded-full"
                  >
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
