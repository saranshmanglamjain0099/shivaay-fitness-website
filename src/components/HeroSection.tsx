import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDownRight, Dumbbell, Phone } from 'lucide-react';
import type { BrandConfiguration } from '../config/brand';
import type { GymProfile } from '../config/gym.types';
import { BrandEmblem } from './BrandEmblem';
import { GlassButton, GlassTag } from './GlassButton';

interface HeroSectionProps {
  brand: BrandConfiguration;
  gym: GymProfile;
  onBookTrial: () => void;
}

export function HeroSection({ brand, gym, onBookTrial }: HeroSectionProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
        tl.from('[data-hero-bg]', { scale: 1.16, duration: 2.2, ease: 'power2.out' }, 0)
          .from('[data-hero-shade]', { autoAlpha: 0, duration: 1.1 }, 0)
          .from('[data-hero-emblem]', { autoAlpha: 0, y: 18, scale: 0.9, duration: 0.9 }, 0.15)
          .from('[data-hero-tag]', { autoAlpha: 0, y: 12, duration: 0.6 }, 0.45)
          .from('[data-hero-line]', { yPercent: 110, duration: 1.0, stagger: 0.12 }, 0.55)
          .from('[data-hero-copy]', { autoAlpha: 0, y: 24, duration: 0.85, stagger: 0.1 }, 0.95)
          .from('[data-hero-card]', { autoAlpha: 0, y: 36, scale: 0.94, duration: 0.95, stagger: 0.14 }, 1.1);

        gsap.to('[data-hero-bg]', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-hero-content]', {
          yPercent: -10,
          autoAlpha: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        gsap.to('[data-hero-card]', {
          y: -8,
          duration: 3,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          stagger: 0.8,
          delay: 2.2,
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [brand.logoAssetUrl, gym.slug] },
  );

  return (
    <section
      id="top"
      ref={root}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-abyss pb-16 pt-28 sm:pb-20"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <img
          data-hero-bg
          src={gym.hero.image}
          alt=""
          className="h-full w-full object-cover object-[60%_center] saturate-[0.72] will-change-transform"
        />
        <div
          data-hero-shade
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(7_10_12/0.94)_0%,rgb(7_10_12/0.74)_48%,rgb(7_10_12/0.22)_100%),linear-gradient(0deg,rgb(7_10_12/1)_0%,rgb(7_10_12/0)_42%)]"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
        <div data-hero-content className="lg:col-span-8">
          <div data-hero-emblem className="mb-4 -ml-2 flex items-end gap-1">
            {gym.ownerAvatar && (
              <img
                src={gym.ownerAvatar.imageUrl}
                alt={gym.ownerAvatar.alt}
                className="h-32 w-auto shrink-0 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] sm:h-40 -mr-4"
              />
            )}
            <BrandEmblem brand={brand} gym={gym} variant="hero" />
          </div>

          <div data-hero-tag className="mb-5">
            <GlassTag>{gym.hero.tag}</GlassTag>
          </div>

          <h1 className="display text-[clamp(3.75rem,12vw,9.5rem)]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero-line className="block text-volt">
                {gym.hero.headlineAccent}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero-line className="block text-foam">
                {gym.hero.headlineMain}
              </span>
            </span>
          </h1>

          <p data-hero-copy className="mt-6 max-w-[48ch] text-base leading-relaxed text-mist sm:text-lg">
            {gym.hero.description}
          </p>

          <div data-hero-copy className="mt-8 flex flex-wrap items-center gap-3">
            <GlassButton variant="volt" size="lg" onClick={onBookTrial}>
              Book your free trial
              <ArrowDownRight className="h-4 w-4 -rotate-90" aria-hidden="true" />
            </GlassButton>
            <GlassButton variant="clear" size="lg" href={gym.phoneHref}>
              <Phone className="h-4 w-4 text-volt" aria-hidden="true" />
              Call {gym.phoneDisplay}
            </GlassButton>
          </div>
        </div>

        <div className="hidden flex-col items-end gap-4 lg:col-span-4 lg:flex">
          <div data-hero-card className="lg lg-clear w-64 rounded-3xl p-5">
            <div>
              <p className="display text-5xl text-foam">{gym.hero.cardPrimaryValue}</p>
              <p className="mt-1 text-sm text-mist">{gym.hero.cardPrimaryLabel}</p>
            </div>
          </div>
          <div data-hero-card className="lg lg-clear flex w-64 items-center gap-4 rounded-3xl p-5">
            <span className="lg lg-volt grid h-11 w-11 shrink-0 place-items-center rounded-full">
              <Dumbbell className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-snug text-foam/90">{gym.hero.cardSecondaryText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
