import type { GymProfile } from '../gym.types';

export const fitnessCare: GymProfile = {
  slug: 'fitness-care',
  name: 'Fitness Care',
  tagline: 'Strength, Cardio, Zumba & Personal Training in Surat',
  city: 'Surat',
  shortLocation: 'Surat, Gujarat',
  fullAddress: 'Fitness Care Gym, Surat, Gujarat (Tap Google Maps for exact directions)',
  phoneDisplay: '+91 98752 75669',
  phoneHref: 'tel:+919875275669',
  whatsappHref:
    'https://wa.me/919875275669?text=Hi%20Fitness%20Care%2C%20I%20would%20like%20to%20know%20about%20morning%2Fevening%20batches%2C%20personal%20training%2C%20and%20book%20a%20free%20trial.',
  googleMapsUrl:
    'https://www.google.com/maps?rlz=1C5CHFA_enIN1149IN1150&udm&fvr=1&pvq=Cg0vZy8xMWg5a3Y3cHhfIhIKDGZpdG5lc3MgY2FyZRACGAOJAbrE0GvmYyNB&lqi=ChJmaXRuZXNzIGNhcmUgc3VyYXRIn6-PnaavgIAIWh4QABABGAAYARgCIhJmaXRuZXNzIGNhcmUgc3VyYXSSAQNneW0&vet=10CAAQoqAOahcKEwiYv53U79-YAxUAAAAAHQAAAAAQDQ..i&cs=1&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3be04593d890a595:0x412363e66bd0c4ba',
  googleShareUrl: 'https://share.google/STNUesPUOpbTrLTAa',
  openingHours: 'Morning & Evening Sessions • Daily',
  logo: {
    transparentUrl: '/clients/fitness-care/logo-transparent.png',
    markUrl: '/clients/fitness-care/logo-mark.png',
    alt: 'Fitness Care 3D metallic crest logo',
    rimColor: '#D4FF3F',
  },
  ownerAvatar: {
    imageUrl: '/clients/fitness-care/owner-avatar.png',
    alt: 'Fitness Care founder avatar pointing toward the 3D Fitness Care emblem',
    caption: 'Founder & Head Coach — Fitness Care, Surat',
  },
  seo: {
    title: 'Fitness Care Surat | Best Strength, Cardio, Zumba & Personal Training Gym',
    description:
      'Fitness Care in Surat, Gujarat. Spacious strength & functional floor, commercial cardio bay, Zumba & group fitness studio, morning & evening batches, and 1-on-1 personal training. Call +91 98752 75669.',
    keywords:
      'Fitness Care Surat, gym in Surat, best gym Surat, personal training Surat, Zumba and group fitness Surat, strength training gym Surat, cardio gym Surat',
  },
  hero: {
    tag: 'Fitness Care • Surat, Gujarat',
    headlineAccent: 'Go Big',
    headlineMain: 'At Fitness Care',
    description:
      'Surat’s high-energy strength, functional, cardio, and group fitness floor. Power racks, commercial treadmills, Zumba studio, morning & evening batches, and 1-on-1 personal training.',
    image: '/clients/fitness-care/hero-main.jpg',
    cardPrimaryValue: '4 Zones',
    cardPrimaryLabel: 'Strength, functional, cardio & Zumba studio',
    cardSecondaryText: 'Morning & evening batches plus 1-on-1 personal training',
  },
  marqueeTop: [
    'FITNESS CARE SURAT',
    'STRENGTH & FUNCTIONAL FLOOR',
    'ZUMBA & GROUP FITNESS STUDIO',
    'MORNING & EVENING SESSIONS',
    'PERSONAL TRAINING',
    'CALL +91 98752 75669',
  ],
  marqueeFooter: [
    'FITNESS CARE',
    'SURAT',
    'STRENGTH',
    'CARDIO',
    'ZUMBA',
    'PERSONAL TRAINING',
  ],
  about: {
    tag: 'About Fitness Care',
    headlineAccent: 'Installing muscles,',
    headlineMain: 'building discipline',
    body: 'Fitness Care brings together an open functional turf & rack arena, heavy free-weight strength floor, full commercial cardio bay, and a bright wooden-floor Zumba & group fitness studio—all guided by attentive coaches in Surat.',
    image: '/clients/fitness-care/strength-floor.jpg',
    imageAlt: 'Fitness Care strength floor with benches, dumbbells, and cable machines in Surat',
    imageCaption: 'Fitness Care — Surat, Gujarat',
    stats: [
      { label: 'Training Zones', value: 4, suffix: '+', highlight: true },
      { label: 'Strength & Cardio Units', value: 40, suffix: '+' },
      { label: 'Group Studio', value: 1, suffix: ' Hall' },
      { label: 'Daily Batches', value: 2, suffix: ' Shifts' },
    ],
  },
  services: [
    {
      title: 'Personal training',
      body: 'One-on-one coaching built around your physique goals, lifting form, and sustainable nutrition.',
      image: '/clients/fitness-care/strength-floor.jpg',
      alt: 'Fitness Care strength and personal training floor in Surat',
    },
    {
      title: 'Functional & strength',
      body: 'Multi-rack lifting bays, kettlebells, medicine balls, battle ropes, plyo boxes, and open turf lanes.',
      image: '/clients/fitness-care/hero-main.jpg',
      alt: 'Fitness Care functional training floor with squat racks and kettlebells',
    },
    {
      title: 'Cardio & Zumba studio',
      body: 'Commercial treadmills, ellipticals, spin bikes, plus a dedicated wooden-floor Zumba & group studio.',
      image: '/clients/fitness-care/zumba-studio.jpg',
      alt: 'Fitness Care wooden-floor Zumba and group fitness studio in Surat',
    },
  ],
  gallery: {
    tag: 'Inside Fitness Care',
    headlineAccent: 'Explore the gym',
    headlineMain: 'in interactive 3D',
    description:
      'Scroll, drag, or tap the Liquid Glass controls to flip through our Surat functional arena, strength floor, cardio bay, and Zumba studio.',
    cards: [
      {
        id: 'fc-functional',
        title: 'Functional & Squat Rack Arena',
        zone: 'Functional Floor',
        caption: 'Open turf ladder grid, squat racks, kettlebells, plyo boxes, and battle ropes',
        image: '/clients/fitness-care/hero-main.jpg',
      },
      {
        id: 'fc-cardio',
        title: 'Commercial Cardio Bay',
        zone: 'Cardio Zone',
        caption: 'Row of commercial treadmills, cross-trainers, and upright/recumbent bikes',
        image: '/clients/fitness-care/cardio-zone.jpg',
      },
      {
        id: 'fc-zumba',
        title: 'Zumba & Group Fitness Studio',
        zone: 'Group Studio',
        caption: 'Spacious wooden-floor studio with mirrors, steppers, and studio acoustics',
        image: '/clients/fitness-care/zumba-studio.jpg',
      },
      {
        id: 'fc-strength',
        title: 'Free-Weight & Bench Hall',
        zone: 'Strength Floor',
        caption: 'Full dumbbell racks, incline/flat benches, lat pulldown, and hypertrophy stations',
        image: '/clients/fitness-care/strength-floor.jpg',
      },
    ],
  },
  equipment: {
    tag: 'Equipment & Studios',
    headlineMain: 'Every zone built',
    headlineAccent: 'for real progress.',
    description:
      'From heavy free weights, squat racks, and functional turf to commercial treadmills and a dedicated Zumba & group studio—Fitness Care gives Surat members complete variety without crowding.',
    image: '/clients/fitness-care/cardio-zone.jpg',
    imageAlt: 'Fitness Care commercial cardio and conditioning bay in Surat',
    specs: [
      { value: 'Turf', label: 'Marked agility & functional training floor' },
      { value: 'Cardio', label: 'Commercial treadmills, ellipticals & bikes' },
      { value: 'Zumba', label: 'Dedicated wooden-floor group fitness studio' },
      { value: 'Surat', label: 'Morning, evening & 1-on-1 personal training' },
    ],
  },
  team: {
    tag: 'Coaching & Guidance',
    headlineAccent: 'Guided by coaches',
    headlineMain: 'who push your standard',
    description:
      'Whether you join our morning batch, evening batch, or 1-on-1 personal training, our coaches focus on safe mechanics, progressive strength, and consistency.',
    coaches: [
      {
        name: 'Strength & Lifting',
        role: 'Floor Coaching',
        focus: 'Barbell mechanics, hypertrophy, progressive overload',
        image: '/images/trainer-portrait.jpg',
        position: 'object-[center_20%]',
      },
      {
        name: 'Zumba & Conditioning',
        role: 'Group & Cardio',
        focus: 'High-energy group classes, fat loss, stamina',
        image: '/images/coach-2.jpg',
        position: 'object-top',
      },
      {
        name: '1-on-1 Transformation',
        role: 'Personal Training',
        focus: 'Custom workouts, physique sculpting, accountability',
        image: '/images/coach-3.jpg',
        position: 'object-[center_30%]',
      },
    ],
  },
  sessions: {
    tag: 'Sessions & Programs',
    headlineAccent: 'Choose your batch',
    headlineMain: 'call for membership plans',
    note: 'Flexible morning, evening, and personal training options available. Call +91 98752 75669 for current fees and a complimentary trial visit.',
    plans: [
      {
        name: 'Morning Session',
        timing: 'Morning Batch',
        note: 'High-energy start to your day on a fresh, clean floor',
        features: [
          'Full strength & functional arena access',
          'Complete commercial cardio bay included',
          'Floor trainer guidance and spotting',
          'Access to Zumba & group fitness zone',
        ],
        featured: false,
      },
      {
        name: 'Personal Training',
        badge: 'Most Requested',
        timing: 'Flexible 1-on-1 Slots',
        note: 'Dedicated personal coach focused 100% on your goals',
        features: [
          'Custom strength & fat-loss programming',
          'Form correction and rep-by-rep coaching',
          'Practical diet & recovery guidance',
          'Regular progress check-ins & accountability',
        ],
        featured: true,
      },
      {
        name: 'Evening Session',
        timing: 'Evening Batch',
        note: 'Unwind and lift hard after work or college',
        features: [
          'Full free-weight, rack & cable floor access',
          'Treadmills, ellipticals & conditioning bikes',
          'Motivating community training vibe',
          'Convenient Surat location with easy access',
        ],
        featured: false,
      },
    ],
  },
  booking: {
    tag: 'Book a Free Trial Visit',
    headlineAccent: 'Visit Fitness Care',
    headlineMain: 'in Surat today',
    description:
      'Stop by for a free trial session or call +91 98752 75669 directly for membership packages, morning/evening batch timings, and personal training slots.',
    perks: [
      'Free trial workout across strength, cardio, and functional zones',
      'Direct guidance on morning, evening, or personal training batches',
      'Open Google Maps directly for turn-by-turn directions to Fitness Care, Surat',
    ],
    sessionFocuses: [
      'Morning Session Inquiry',
      'Evening Session Inquiry',
      '1-on-1 Personal Training',
      'Zumba & Group Fitness Inquiry',
      'Free Trial Workout & Gym Tour',
    ],
    timeWindows: [
      'Morning Session (Early)',
      'Morning Session (Late)',
      'Evening Session (Early)',
      'Evening Session (Late)',
    ],
    placeholderName: 'Your full name',
  },
};
