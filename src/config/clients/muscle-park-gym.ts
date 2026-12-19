import type { GymProfile } from '../gym.types';

export const muscleParkGym: GymProfile = {
  slug: 'muscle-park-gym',
  name: 'The Muscle Park Gym',
  tagline: '2-Floor Bodybuilding, CrossFit, Cardio, Zumba & Sports Training in Indrapuri, Bhopal',
  city: 'Bhopal',
  shortLocation: 'Indrapuri B Sector, Bhopal',
  fullAddress:
    'Beside Bank of India, Indrapuri B Sector, Sector A, Indrapuri, Bhopal, Madhya Pradesh 462022',
  phoneDisplay: '098931 54786',
  phoneHref: 'tel:+919893154786',
  whatsappHref:
    'https://wa.me/919893154786?text=Hi%20The%20Muscle%20Park%20Gym%2C%20I%20would%20like%20to%20know%20about%20membership%20plans%2C%20batch%20timings%2C%20and%20book%20a%20free%20trial.',
  googleMapsUrl: 'https://maps.app.goo.gl/9Qs4jfUJRXKsER779',
  googleShareUrl: 'https://maps.app.goo.gl/9Qs4jfUJRXKsER779',
  openingHours: 'Open till 10:30 PM • Opens 8:00 AM Sun',
  logo: {
    transparentUrl: '/clients/muscle-park-gym/logo-transparent.png',
    markUrl: '/clients/muscle-park-gym/logo-mark.png',
    alt: 'The Muscle Park Gym 3D hovering crest logo',
    rimColor: '#D4FF3F',
  },
  seo: {
    title: 'The Muscle Park Gym Indrapuri Bhopal | 2-Floor Bodybuilding, CrossFit, Cardio & Zumba',
    description:
      'The Muscle Park Gym beside Bank of India, Indrapuri B Sector, Sector A, Indrapuri, Bhopal 462022. 2-floor space for Bodybuilding, Cardio, CrossFit, Zumba, Aerobics, Weight Loss, Weight Gain, Flexibility & Sports Training. Call 098931 54786.',
    keywords:
      'The Muscle Park Gym Bhopal, Muscle Park Indrapuri, gym in Indrapuri Bhopal, bodybuilding gym Indrapuri, CrossFit gym Bhopal, Zumba Aerobics Indrapuri Bhopal, gym near Bank of India Indrapuri',
  },
  hero: {
    tag: '2-Floor Fitness Arena • Indrapuri, Bhopal',
    headlineAccent: 'Two Floors of',
    headlineMain: 'Pure Muscle',
    description:
      'Indrapuri’s full-scale 2-floor training destination beside Bank of India. Bodybuilding, CrossFit, Cardio, Zumba, Aerobics, Weight Loss & Gain, Flexibility, and Sports Training under one roof.',
    image: '/clients/muscle-park-gym/hero-hall.jpg',
    cardPrimaryValue: '2 Floors',
    cardPrimaryLabel: 'Dedicated space for bodybuilding, CrossFit & cardio',
    cardSecondaryText: 'Open late till 10:30 PM • Call 098931 54786 for a free trial',
  },
  marqueeTop: [
    'THE MUSCLE PARK GYM BHOPAL',
    '2 FLOORS SPACE',
    'BODYBUILDING • CROSSFIT • CARDIO',
    'ZUMBA • AEROBICS • FLEXIBILITY',
    'WEIGHT LOSS • WEIGHT GAIN • SPORTS TRAINING',
    'INDRAPURI • CALL 098931 54786',
  ],
  marqueeFooter: [
    'THE MUSCLE PARK',
    'INDRAPURI BHOPAL',
    'BODYBUILDING',
    'CROSSFIT',
    'CARDIO',
    'ZUMBA & AEROBICS',
  ],
  about: {
    tag: 'About The Muscle Park Gym',
    headlineAccent: 'Two spacious floors,',
    headlineMain: 'ten complete disciplines',
    body: 'Located beside Bank of India in Indrapuri B Sector, Sector A, Bhopal, The Muscle Park Gym spans 2 dedicated floors engineered for serious bodybuilding, CrossFit conditioning, cardio, Zumba, aerobics, weight loss/gain transformations, flexibility, and sports performance.',
    image: '/clients/muscle-park-gym/hero-athlete.jpg',
    imageAlt: 'The Muscle Park Gym training floor and community in Indrapuri Bhopal',
    imageCaption: 'Beside Bank of India, Indrapuri B Sector, Sector A, Bhopal 462022',
    stats: [
      { label: 'Full Training Floors', value: 2, suffix: ' Floors', highlight: true },
      { label: 'Fitness Disciplines', value: 10, suffix: '+' },
      { label: 'Open Late Until', value: 10, suffix: ':30 PM' },
      { label: 'Daily Shifts', value: 2, suffix: ' Batches' },
    ],
  },
  services: [
    {
      title: 'Bodybuilding & strength',
      body: 'Heavy free weights, bench press stations, plate-loaded machines, and structured weight-gain & hypertrophy coaching.',
      image: '/clients/muscle-park-gym/bench-strength.jpg',
      alt: 'Heavy bench press and bodybuilding floor at The Muscle Park Gym Indrapuri',
    },
    {
      title: 'CrossFit & sports training',
      body: 'Explosive athletic conditioning, CrossFit circuits, agility work, and flexibility training built for peak performance.',
      image: '/clients/muscle-park-gym/hero-athlete.jpg',
      alt: 'Athletic strength and CrossFit training community at The Muscle Park Gym Bhopal',
    },
    {
      title: 'Cardio, Zumba & weight loss',
      body: 'High-burn cardio equipment, energetic Zumba & Aerobics sessions, and sustainable weight-loss transformation plans.',
      image: '/clients/muscle-park-gym/equipment-zone.jpg',
      alt: 'Cardio and equipment floor at The Muscle Park Gym Indrapuri Bhopal',
    },
  ],
  gallery: {
    tag: 'Inside The Muscle Park',
    headlineAccent: 'Tour both floors',
    headlineMain: 'in interactive 3D',
    description:
      'Scroll, drag, or tap the Liquid Glass controls to flip through our Indrapuri 2-floor bodybuilding arena, bench stations, and strength zones.',
    cards: [
      {
        id: 'mp-main-hall',
        title: 'Main Industrial Training Hall',
        zone: '2-Floor Arena',
        caption: 'Spacious dark industrial gym with blue backlit mirrors & warm LED lines',
        image: '/clients/muscle-park-gym/hero-hall.jpg',
      },
      {
        id: 'mp-community',
        title: 'Bodybuilding & Lifting Floor',
        zone: 'Bodybuilding',
        caption: 'Energetic Indrapuri lifting community with commercial strength machines',
        image: '/clients/muscle-park-gym/hero-athlete.jpg',
      },
      {
        id: 'mp-bench',
        title: 'Heavy Free-Weight & Bench Bay',
        zone: 'Strength Zone',
        caption: 'Spotted heavy barbell pressing, calibrated plates, and strength coaching',
        image: '/clients/muscle-park-gym/bench-strength.jpg',
      },
      {
        id: 'mp-equipment',
        title: 'Commercial Machine & Mirror Floor',
        zone: 'Equipment',
        caption: 'Plate-loaded & selectorized stations across 2 full floors in Indrapuri',
        image: '/clients/muscle-park-gym/equipment-zone.jpg',
      },
    ],
  },
  equipment: {
    tag: '2-Floor Facilities',
    headlineMain: 'Built for bodybuilding,',
    headlineAccent: 'CrossFit & cardio.',
    description:
      'Every facility you need under one Indrapuri roof—Bodybuilding, Cardio, CrossFit, Zumba, Aerobics, Weight Loss, Weight Gain, Flexibility Training, and Sports Training across 2 spacious floors.',
    image: '/clients/muscle-park-gym/equipment-zone.jpg',
    imageAlt: 'The Muscle Park Gym commercial equipment and mirror bay in Indrapuri Bhopal',
    specs: [
      { value: '2 Floors', label: 'Expansive multi-level training space' },
      { value: 'CrossFit', label: 'Bodybuilding, CrossFit & sports conditioning' },
      { value: 'Zumba', label: 'Cardio, Zumba, aerobics & flexibility' },
      { value: '10:30 PM', label: 'Open late daily beside Bank of India, Indrapuri' },
    ],
  },
  team: {
    tag: 'Training & Transformations',
    headlineAccent: 'Coached results for',
    headlineMain: 'every fitness goal',
    description:
      'Whether your goal is bodybuilding mass, fat loss, CrossFit stamina, flexibility, or competitive sports conditioning, our Indrapuri trainers guide every step.',
    coaches: [
      {
        name: 'Bodybuilding & Gain',
        role: 'Hypertrophy Coaching',
        focus: 'Heavy compound lifts, muscle gain, competition prep',
        image: '/clients/muscle-park-gym/bench-strength.jpg',
        position: 'object-center',
      },
      {
        name: 'CrossFit & Sports',
        role: 'Athletic Performance',
        focus: 'Functional power, agility, sports & flexibility training',
        image: '/clients/muscle-park-gym/hero-athlete.jpg',
        position: 'object-top',
      },
      {
        name: 'Fat Loss & Zumba',
        role: 'Cardio & Aerobics',
        focus: 'Weight loss programming, Zumba, Aerobics & stamina',
        image: '/clients/muscle-park-gym/hero-hall.jpg',
        position: 'object-center',
      },
    ],
  },
  sessions: {
    tag: 'Programs & Sessions',
    headlineAccent: 'Pick your program',
    headlineMain: 'call for membership plans',
    note: 'Open late until 10:30 PM (8:00 AM Sunday) beside Bank of India, Indrapuri, Bhopal. Call 098931 54786 for current membership plans, batch timings, and a free trial.',
    plans: [
      {
        name: 'Bodybuilding & Gym',
        badge: '2-Floor Access',
        timing: 'Morning & Evening Batches',
        note: 'Complete strength, weight gain, and physique training',
        features: [
          'Full 2-floor bodybuilding & free-weight access',
          'Commercial cardio & conditioning equipment',
          'Weight loss & weight gain floor guidance',
          'Open late until 10:30 PM for flexible schedules',
        ],
        featured: true,
      },
      {
        name: 'CrossFit & Sports',
        timing: 'High-Intensity Batches',
        note: 'Athletic power, CrossFit conditioning & flexibility',
        features: [
          'Structured CrossFit & functional workouts',
          'Sports-specific speed, power & endurance',
          'Dedicated flexibility & mobility training',
          'Energetic group & trainer-led environment',
        ],
        featured: false,
      },
      {
        name: 'Zumba, Aerobics & PT',
        timing: 'Group & 1-on-1 Slots',
        note: 'High-burn group cardio or dedicated personal training',
        features: [
          'Energetic Zumba & Aerobics sessions',
          '1-on-1 personal training available on request',
          'Targeted weight loss & transformation tracking',
          'Convenient Indrapuri B Sector location',
        ],
        featured: false,
      },
    ],
  },
  booking: {
    tag: 'Book a Free Trial Visit',
    headlineAccent: 'Visit The Muscle Park',
    headlineMain: 'in Indrapuri today',
    description:
      'Drop in beside Bank of India, Indrapuri B Sector, Bhopal, or call 098931 54786 directly for membership fees, morning/evening batches, CrossFit, Zumba, and personal training.',
    perks: [
      'Tour both floors and try our bodybuilding, CrossFit, and cardio zones free',
      'Open daily till 10:30 PM (opens 8:00 AM Sunday) beside Bank of India, Indrapuri',
      'Call 098931 54786 for instant membership & trial details',
    ],
    sessionFocuses: [
      'Bodybuilding & Gym Floor',
      'CrossFit & Sports Training',
      'Zumba & Aerobics Batch',
      'Weight Loss / Weight Gain Transformation',
      '1-on-1 Personal Training Inquiry',
    ],
    timeWindows: [
      'Morning Batch',
      'Afternoon / Flex Slot',
      'Evening Batch (Up to 10:30 PM)',
    ],
    placeholderName: 'Your full name',
  },
};
