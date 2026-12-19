import { useEffect, useState } from 'react';
import type { BrandConfiguration } from '../config/brand';
import type { GymProfile } from '../config/gym.types';
import { BrandEmblem } from './BrandEmblem';
import { GlassButton } from './GlassButton';

interface HeaderProps {
  brand: BrandConfiguration;
  gym: GymProfile;
  onBookTrial: () => void;
}

const links = [
  { label: 'About', href: '#about' },
  { label: 'Training', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Equipment', href: '#equipment' },
  { label: 'Coaches', href: '#team' },
  { label: 'Sessions', href: '#pricing' },
];

/** Floating Liquid Glass navigation capsule. */
export function Header({ brand, gym, onBookTrial }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <div
        className={`lg lg-smoke mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-5 pr-2 ${
          scrolled ? '[--lg-alpha:0.76]' : '[--lg-alpha:0.38]'
        }`}
        style={{ transition: '--lg-alpha 500ms ease' }}
      >
        <a href="#top" aria-label={`${gym.name} home`} className="rounded-full text-foam">
          <BrandEmblem brand={brand} gym={gym} variant="header" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-foam/80 transition-colors duration-200 hover:bg-white/8 hover:text-foam"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <GlassButton variant="volt" size="sm" onClick={onBookTrial}>
          Free trial
        </GlassButton>
      </div>
    </header>
  );
}
