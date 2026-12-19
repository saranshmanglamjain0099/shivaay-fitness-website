import { useRef, useState, type ChangeEvent } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RotateCcw, Upload, X } from 'lucide-react';
import type { BrandConfiguration } from '../config/brand';
import type { GymProfile } from '../config/gym.types';
import { BrandEmblem } from './BrandEmblem';
import { GlassButton, GlassTag } from './GlassButton';

interface EmblemPavilionProps {
  brand: BrandConfiguration;
  gym: GymProfile;
  onUpdateBrand: (next: BrandConfiguration) => void;
  onBookTrial: () => void;
}

/** Spacious interactive WebGL 3D logo stage. Move pointer across the stage to rotate in 3D. */
export function EmblemPavilion({
  brand,
  gym,
  onUpdateBrand,
  onBookTrial,
}: EmblemPavilionProps) {
  const root = useRef<HTMLElement>(null);
  const [replay, setReplay] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: replay === 0 ? { trigger: '[data-stage]', start: 'top 72%' } : undefined,
        });
        tl.fromTo(
          '[data-stage]',
          { autoAlpha: 0, scale: 0.92, y: 36 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 1.0 },
        ).fromTo(
          '[data-stage-ring]',
          { scale: 0.45, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 1.3, stagger: 0.14, ease: 'expo.out' },
          0.15,
        );
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [replay, brand.logoAssetUrl], revertOnUpdate: true },
  );

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateBrand({ ...brand, logoAssetUrl: reader.result });
        setReplay((n) => n + 1);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <section id="brand" ref={root} className="relative overflow-hidden bg-abyss py-28 sm:py-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt/8 blur-[140px]"
      />

      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <GlassTag>{gym.name} • 3D Emblem</GlassTag>
        <h2 className="display mt-6 text-[clamp(2.5rem,5.5vw,4rem)]">
          A name worth <span className="text-volt">training under</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-mist">
          Hover over the emblem to rotate the 3D sculpted {gym.name} crest in real time.
        </p>

        <div className="mt-14 flex justify-center">
          <div
            data-stage
            className="lg lg-smoke relative grid aspect-[16/10] w-full max-w-3xl place-items-center rounded-[36px] px-6 py-10"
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
              <div className="relative z-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row sm:gap-2">
                <figure className="relative flex shrink-0 flex-col items-center sm:-mr-6">
                  <img
                    src={gym.ownerAvatar.imageUrl}
                    alt={gym.ownerAvatar.alt}
                    loading="lazy"
                    className="h-44 w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] sm:h-60"
                  />
                  {gym.ownerAvatar.caption && (
                    <figcaption className="lg lg-smoke mt-1 rounded-full px-3 py-1 text-[11px] font-semibold text-foam/90">
                      <span>{gym.ownerAvatar.caption}</span>
                    </figcaption>
                  )}
                </figure>
                <BrandEmblem brand={brand} gym={gym} variant="pavilion" className="w-full max-w-md" />
              </div>
            ) : (
              <BrandEmblem brand={brand} gym={gym} variant="pavilion" className="relative z-10 w-full" />
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <GlassButton variant="clear" size="sm" onClick={() => setReplay((n) => n + 1)}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Replay reveal
          </GlassButton>
          <label className="lg lg-clear lg-interactive inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold tracking-wide text-foam focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-volt">
            <span className="inline-flex items-center gap-2">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Test another 3D logo
            </span>
            <input type="file" accept="image/*,.svg" onChange={onFile} className="sr-only" />
          </label>
          {brand.logoAssetUrl && (
            <GlassButton
              variant="clear"
              size="sm"
              onClick={() => {
                onUpdateBrand({ ...brand, logoAssetUrl: null });
                setReplay((n) => n + 1);
              }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Reset to {gym.name}
            </GlassButton>
          )}
        </div>

        <div className="mt-12">
          <GlassButton variant="volt" size="lg" onClick={onBookTrial}>
            Reserve your free trial
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
