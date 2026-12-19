import { useRef } from 'react';
import type { GymProfile } from '../config/gym.types';
import { GlassButton, GlassTag } from './GlassButton';
import { useReveal } from '../lib/motion';

interface TeamSectionProps {
  gym: GymProfile;
  onBookTrial: () => void;
}

export function TeamSection({ gym, onBookTrial }: TeamSectionProps) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section id="team" ref={root} className="bg-abyss py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div data-reveal>
            <GlassTag>{gym.team.tag}</GlassTag>
          </div>
          <h2 data-reveal className="display mt-6 text-[clamp(2.75rem,6vw,4.5rem)]">
            <span className="text-volt">{gym.team.headlineAccent}</span>
            <br />
            {gym.team.headlineMain}
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-[52ch] leading-relaxed text-mist">
            {gym.team.description}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gym.team.coaches.map((c) => (
            <article key={c.name} data-reveal className="group relative overflow-hidden rounded-3xl bg-deep">
              <img
                src={c.image}
                alt={`${c.name}, ${c.role}`}
                loading="lazy"
                className={`mono aspect-[4/5] w-full object-cover ${c.position ?? 'object-center'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/20 to-transparent" />
              <div className="lg lg-smoke absolute inset-x-3 bottom-3 rounded-2xl p-4">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="display text-2xl text-foam">{c.name}</h3>
                    <p className="text-sm font-semibold text-volt">{c.role}</p>
                    <p className="mt-1 text-xs text-foam/75">{c.focus}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-12 flex justify-center">
          <GlassButton variant="volt" size="lg" onClick={onBookTrial}>
            Book a session with a coach
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
