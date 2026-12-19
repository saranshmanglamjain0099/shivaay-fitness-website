import { useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, RotateCcw } from 'lucide-react';
import {
  GymCardCarousel,
  type GymCardItem,
} from '@/components/ui/3d-card-carousel';
import type { GymProfile } from '../config/gym.types';
import { GlassButton, GlassTag } from './GlassButton';
import { useReveal } from '../lib/motion';

interface GallerySectionProps {
  gym: GymProfile;
  onBookTrial: () => void;
}

export function GallerySection({ gym, onBookTrial }: GallerySectionProps) {
  const root = useRef<HTMLElement>(null);
  const [cards, setCards] = useState<GymCardItem[]>(gym.gallery.cards);
  const [hasCustomPhotos, setHasCustomPhotos] = useState(false);

  useReveal(root);

  const handleUploadPhotos = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    const uploaded: GymCardItem[] = files.map((file, idx) => {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
      return {
        id: `custom-${Date.now()}-${idx}`,
        title: cleanName || `Club Photo ${idx + 1}`,
        zone: 'Club Gallery',
        caption: `${gym.name} space preview`,
        image: URL.createObjectURL(file),
      };
    });

    setCards((prev) => (hasCustomPhotos ? [...uploaded, ...prev] : [...uploaded, ...gym.gallery.cards]));
    setHasCustomPhotos(true);
    e.target.value = '';
  };

  const handleReset = () => {
    setCards(gym.gallery.cards);
    setHasCustomPhotos(false);
  };

  return (
    <section id="gallery" ref={root} className="bg-night py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div data-reveal>
              <GlassTag>{gym.gallery.tag}</GlassTag>
            </div>
            <h2 data-reveal className="display mt-6 text-[clamp(2.75rem,6vw,4.5rem)]">
              <span className="text-volt">{gym.gallery.headlineAccent}</span>
              <br />
              {gym.gallery.headlineMain}
            </h2>
            <p data-reveal className="mt-5 max-w-[50ch] leading-relaxed text-mist">
              {gym.gallery.description}
            </p>
          </div>

          <div data-reveal className="flex flex-wrap items-center gap-3">
            <label className="lg lg-clear lg-interactive inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide text-foam focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-volt">
              <span className="inline-flex items-center gap-2">
                <ImagePlus className="h-4 w-4 text-volt" aria-hidden="true" />
                Add photos
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleUploadPhotos}
                className="sr-only"
              />
            </label>

            {hasCustomPhotos && (
              <GlassButton variant="clear" size="md" onClick={handleReset}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset gallery
              </GlassButton>
            )}

            <GlassButton variant="volt" size="md" onClick={onBookTrial}>
              See it in person
            </GlassButton>
          </div>
        </div>

        <div data-reveal className="mt-12">
          <GymCardCarousel cards={cards} locationLabel={`${gym.name} • ${gym.city}`} />
        </div>
      </div>
    </section>
  );
}
