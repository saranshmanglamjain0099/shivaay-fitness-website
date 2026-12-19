import { MapPin, Phone } from 'lucide-react';
import type { BrandConfiguration } from '../config/brand';
import type { GymProfile } from '../config/gym.types';
import { BrandEmblem } from './BrandEmblem';
import { GlassButton } from './GlassButton';
import { Marquee } from './Marquee';

interface FooterProps {
  brand: BrandConfiguration;
  gym: GymProfile;
  onBookTrial: () => void;
}

const navItems = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Training', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Coaches', href: '#team' },
  { label: 'Sessions', href: '#pricing' },
];

export function Footer({ brand, gym, onBookTrial }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-abyss text-foam">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-center sm:justify-between">
          <BrandEmblem brand={brand} gym={gym} variant="header" />
          <div className="flex flex-wrap items-center gap-4 text-sm text-mist">
            <a
              href={gym.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-foam transition-colors hover:text-volt"
            >
              <Phone className="h-4 w-4 text-volt" aria-hidden="true" />
              <span>{gym.phoneDisplay}</span>
            </a>
            <GlassButton variant="volt" size="sm" onClick={onBookTrial}>
              Book free trial
            </GlassButton>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5 space-y-6">
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="display text-3xl text-foam/85 transition-colors hover:text-volt sm:text-4xl"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <address className="not-italic space-y-2.5 border-t border-white/10 pt-5 text-sm text-mist">
              <p className="leading-relaxed">{gym.fullAddress}</p>
              <a
                href={gym.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-volt hover:underline"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>View {gym.name} on Google Maps</span>
              </a>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <div className="group overflow-hidden rounded-2xl">
              <img
                src={gym.gallery.cards[1]?.image ?? gym.hero.image}
                alt={`${gym.name} cardio floor`}
                loading="lazy"
                className="mono aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="group overflow-hidden rounded-2xl">
              <img
                src={gym.hero.image}
                alt={`${gym.name} main strength floor`}
                loading="lazy"
                className="mono aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-white/10 py-6">
        <Marquee
          items={gym.marqueeFooter}
          speed={26}
          reverse
          itemClassName="display text-4xl text-foam/25 sm:text-6xl"
        />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>{gym.name} — {gym.shortLocation}</span>
        <span>{gym.openingHours} • Call {gym.phoneDisplay}</span>
      </div>
    </footer>
  );
}
