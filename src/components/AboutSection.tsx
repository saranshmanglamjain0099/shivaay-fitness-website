import { useRef } from 'react';
import { MapPin } from 'lucide-react';
import type { GymProfile } from '../config/gym.types';
import { GlassButton, GlassTag } from './GlassButton';
import { useCountUp, useReveal } from '../lib/motion';

interface AboutSectionProps {
  gym: GymProfile;
  onBookTrial: () => void;
}

export function AboutSection({ gym, onBookTrial }: AboutSectionProps) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  useCountUp(root);

  return (
    <section id="about" ref={root} className="bg-night py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-6">
          <div data-reveal>
            <GlassTag>{gym.about.tag}</GlassTag>
          </div>
          <h2 data-reveal className="display mt-6 text-[clamp(2.75rem,6vw,4.5rem)]">
            <span className="text-volt">{gym.about.headlineAccent}</span>
            <br />
            {gym.about.headlineMain}
          </h2>
          <p data-reveal className="mt-6 max-w-[48ch] leading-relaxed text-mist">
            {gym.about.body}
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <GlassButton variant="volt" onClick={onBookTrial}>
              Book a free trial
            </GlassButton>
            <GlassButton
              variant="clear"
              href={gym.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="h-4 w-4 text-volt" aria-hidden="true" />
              Open in Google Maps
            </GlassButton>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
          <figure data-reveal className="group relative col-span-2 overflow-hidden rounded-3xl">
            <img
              src={gym.about.image}
              alt={gym.about.imageAlt}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover saturate-[0.85] transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />
            <figcaption className="lg lg-smoke absolute bottom-4 left-4 right-4 max-w-fit rounded-full px-4 py-2 text-xs font-semibold text-foam">
              <span>{gym.about.imageCaption}</span>
            </figcaption>
          </figure>

          {gym.about.stats.map((stat) => (
            <div
              key={stat.label}
              data-reveal
              className={
                stat.highlight
                  ? 'flex aspect-square flex-col justify-between rounded-3xl bg-volt p-6 text-abyss sm:aspect-[5/4]'
                  : 'flex aspect-square flex-col justify-between rounded-3xl border border-white/8 bg-deep p-6 sm:aspect-[5/4]'
              }
            >
              <p
                className={`text-sm font-semibold uppercase tracking-[0.1em] ${
                  stat.highlight ? 'text-abyss' : 'text-mist'
                }`}
              >
                {stat.label}
              </p>
              <p
                className={`display text-[clamp(3.25rem,8vw,6rem)] ${
                  stat.highlight ? 'text-abyss' : 'text-foam'
                }`}
              >
                <span data-count={stat.value}>{stat.value}</span>
                {stat.suffix && (
                  <span className={stat.highlight ? 'text-abyss' : 'text-volt'}>
                    {stat.suffix}
                  </span>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
