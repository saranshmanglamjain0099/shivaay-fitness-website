import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import type { BrandConfiguration } from '../config/brand';
import type { GymProfile } from '../config/gym.types';
import { BrandEmblem } from './BrandEmblem';
import { GlassButton } from './GlassButton';

interface EmblemPavilionProps {
  brand: BrandConfiguration;
  gym: GymProfile;
  onUpdateBrand?: (next: BrandConfiguration) => void;
  onBookTrial: () => void;
}

/** Spacious, strictly centered WebGL 3D hovering logo showcase. */
export function EmblemPavilion({
  brand,
  gym,
  onBookTrial,
}: EmblemPavilionProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '[data-stage]', start: 'top 76%' },
        });
        tl.fromTo(
          '[data-stage]',
          { autoAlpha: 0, scale: 0.94, y: 28 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.95 },
        ).fromTo(
          '[data-stage-ring]',
          { scale: 0.5, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 1.2, stagger: 0.14, ease: 'expo.out' },
          0.12,
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [brand.logoAssetUrl], revertOnUpdate: true },
  );

  return (
    <section id="brand" ref={root} className="relative overflow-hidden bg-abyss py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/8 blur-[140px]"
      />

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <div className="flex justify-center">
          <div
            data-stage
            className="lg lg-smoke relative flex aspect-[16/10] w-full max-w-3xl items-center justify-center overflow-hidden rounded-[36px] p-4 sm:p-8"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
              <span data-stage-ring className="absolute h-[78%] aspect-square rounded-full border border-white/6" />
              <span data-stage-ring className="absolute h-[56%] aspect-square rounded-full border border-volt/15" />
              <span data-stage-ring className="absolute h-[34%] aspect-square rounded-full bg-volt/8 blur-2xl" />
            </div>
            <div
              aria-hidden="true"
              className="logo-sheen pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
            {gym.ownerAvatar ? (
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 sm:flex-row sm:gap-2">
                <figure className="relative flex shrink-0 flex-col items-center sm:-mr-6">
                  <img
                    src={gym.ownerAvatar.imageUrl}
                    alt={gym.ownerAvatar.alt}
                    loading="lazy"
                    className="h-36 w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] sm:h-56"
                  />
                  {gym.ownerAvatar.caption && (
                    <figcaption className="lg lg-smoke mt-1 rounded-full px-3 py-1 text-[11px] font-semibold text-foam/90">
                      <span>{gym.ownerAvatar.caption}</span>
                    </figcaption>
                  )}
                </figure>
                <BrandEmblem brand={brand} gym={gym} variant="pavilion" className="h-full w-full max-w-md" />
              </div>
            ) : (
              <BrandEmblem brand={brand} gym={gym} variant="pavilion" className="relative z-10 h-full w-full" />
            )}
          </div>
        </div>

        <div className="mt-10">
          <GlassButton variant="volt" size="lg" onClick={onBookTrial}>
            Reserve your free trial
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
