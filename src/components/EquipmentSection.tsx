import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { GymProfile } from '../config/gym.types';
import { GlassButton, GlassTag } from './GlassButton';

interface EquipmentSectionProps {
  gym: GymProfile;
  onBookTrial: () => void;
}

export function EquipmentSection({ gym, onBookTrial }: EquipmentSectionProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-equip-frame]',
          { clipPath: 'inset(12% 8% 12% 8% round 48px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 28px)',
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 25%', scrub: 0.8 },
          },
        );
        gsap.fromTo(
          '[data-equip-img]',
          { scale: 1.2 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
        gsap.from('[data-equip-text]', {
          autoAlpha: 0,
          y: 30,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-equip-frame]', start: 'top 55%' },
        });
        gsap.from('[data-spec]', {
          autoAlpha: 0,
          y: 40,
          scale: 0.92,
          stagger: 0.1,
          duration: 0.9,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '[data-equip-frame]', start: 'top 40%' },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="equipment" ref={root} className="bg-night px-3 py-24 sm:px-6 sm:py-32">
      <div data-equip-frame className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px]">
        <img
          data-equip-img
          src={gym.equipment.image}
          alt={gym.equipment.imageAlt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(7_10_12/0.62)_0%,rgb(7_10_12/0.4)_45%,rgb(7_10_12/0.94)_100%)]" />

        <div className="relative flex min-h-[720px] flex-col justify-between gap-16 p-6 sm:p-10 lg:p-14">
          <div className="max-w-2xl">
            <div data-equip-text>
              <GlassTag>{gym.equipment.tag}</GlassTag>
            </div>
            <h2 data-equip-text className="display mt-6 text-[clamp(2.75rem,6.5vw,5rem)]">
              {gym.equipment.headlineMain}
              <br />
              <span className="text-volt">{gym.equipment.headlineAccent}</span>
            </h2>
            <p data-equip-text className="mt-6 max-w-[46ch] leading-relaxed text-foam/85">
              {gym.equipment.description}
            </p>
            <div data-equip-text className="mt-8">
              <GlassButton variant="volt" onClick={onBookTrial}>
                Train on it free
              </GlassButton>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {gym.equipment.specs.map((s) => (
              <div key={s.label} data-spec className="lg lg-smoke rounded-3xl p-5 sm:p-6">
                <div>
                  <p className="display text-4xl text-foam sm:text-5xl">{s.value}</p>
                  <p className="mt-2 text-sm leading-snug text-foam/80">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
