export interface BrandConfiguration {
  /** Optional display title for an agency client. Leave empty for pure emblem presentation. */
  clientTitle: string;
  /** Coastal location descriptor shown in architectural captions */
  locationLabel: string;
  /** Optional static path or data URL to a custom client logo (SVG or PNG) */
  logoAssetUrl: string | null;
}

/**
 * Central brand slot configuration.
 * Drop any client's logo file into `public/logo.svg` (or set `logoAssetUrl: '/logo.svg'`)
 * and update `clientTitle` to tailor the entire sanctuary for a specific gym brand.
 */
export const defaultBrandConfig: BrandConfiguration = {
  clientTitle: '',
  locationLabel: 'Odisha Oceanfront Sanctuary',
  logoAssetUrl: null,
};
