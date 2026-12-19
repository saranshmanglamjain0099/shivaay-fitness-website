import type { BrandConfiguration } from '../config/brand';
import type { GymProfile } from '../config/gym.types';
import { ThreeDLogo } from './ThreeDLogo';

interface BrandEmblemProps {
  brand: BrandConfiguration;
  gym: GymProfile;
  variant?: 'hero' | 'pavilion' | 'header';
  className?: string;
}

/**
 * Flexible gym emblem presenter.
 * - Header: crisp transparent icon mark + gym name.
 * - Hero & Pavilion: true WebGL Three.js 3D hovering metallic logo sculpture.
 */
export function BrandEmblem({
  brand,
  gym,
  variant = 'hero',
  className = '',
}: BrandEmblemProps) {
  const activeLogoUrl = brand.logoAssetUrl || gym.logo.transparentUrl;
  const activeTitle = brand.clientTitle || gym.name;

  if (variant === 'header') {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <img
          src={brand.logoAssetUrl || gym.logo.markUrl}
          alt={gym.logo.alt}
          className="h-8 w-auto max-w-[44px] object-contain"
        />
        <span className="display text-xl tracking-wide">{activeTitle}</span>
      </span>
    );
  }

  return (
    <div
      className={`flex items-center justify-center ${
        variant === 'pavilion' ? 'h-full w-full' : ''
      } ${className}`}
    >
      <ThreeDLogo
        logoUrl={activeLogoUrl}
        alt={gym.logo.alt}
        rimColor={gym.logo.rimColor}
        size={variant}
      />
    </div>
  );
}
