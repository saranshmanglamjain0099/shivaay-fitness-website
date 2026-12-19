import type { GymProfile } from '../config/gym.types';

interface TrialBookingPayload {
  name: string;
  contact: string;
  focus?: string;
  timeWindow: string;
}

/**
 * Builds a pre-filled WhatsApp (wa.me) booking URL for the active gym
 * containing the visitor's name, phone, session type, and preferred batch.
 */
export function buildTrialWhatsAppUrl(
  gym: GymProfile,
  { name, contact, focus, timeWindow }: TrialBookingPayload,
): string {
  const digits = gym.phoneHref.replace(/\D/g, '');
  const lines = [
    `Hi ${gym.name}, I would like to book a Free Trial!`,
    `Name: ${name.trim()}`,
    `Phone: ${contact.trim()}`,
    ...(focus ? [`Session: ${focus}`] : []),
    `Preferred Batch: ${timeWindow}`,
  ];
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}
