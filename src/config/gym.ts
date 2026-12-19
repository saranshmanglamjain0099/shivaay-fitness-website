import { beingBalancedPilates } from './clients/being-balanced-pilates';
import { fitnessCare } from './clients/fitness-care';
import { legacyFitness } from './clients/legacy-fitness';
import { muscleParkGym } from './clients/muscle-park-gym';
import { shivaayFitness } from './clients/shivaay-fitness';
import type { GymProfile } from './gym.types';

/**
 * Registry of all configured gym & studio clients.
 * Preview any client anytime by appending `?gym=<slug>` to the URL:
 * - http://localhost:5173/?gym=legacy-fitness
 * - http://localhost:5173/?gym=muscle-park-gym
 * - http://localhost:5173/?gym=being-balanced-pilates
 * - http://localhost:5173/?gym=fitness-care
 * - http://localhost:5173/?gym=shivaay-fitness
 */
export const gymRegistry: Record<string, GymProfile> = {
  'legacy-fitness': legacyFitness,
  'muscle-park-gym': muscleParkGym,
  'being-balanced-pilates': beingBalancedPilates,
  'fitness-care': fitnessCare,
  'shivaay-fitness': shivaayFitness,
};

/** Default client when no `?gym=` query param is passed */
export const DEFAULT_GYM_SLUG = 'shivaay-fitness';

export function resolveActiveGym(): GymProfile {
  if (typeof window !== 'undefined') {
    const slug = new URLSearchParams(window.location.search).get('gym');
    if (slug && gymRegistry[slug]) {
      return gymRegistry[slug];
    }
  }
  return gymRegistry[DEFAULT_GYM_SLUG];
}

export const activeGym: GymProfile = resolveActiveGym();
