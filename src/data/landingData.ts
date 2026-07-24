export interface Ingredient {
  id: string;
  name: string;
  dosage: string;
  subtitle: string;
  description: string;
  bonus: string;
  benefits: string[];
  icon: string;
  tag: string;
  imageKey: 'shilajit' | 'fadogia' | 'prototest' | 'endoflo' | 'pregnenolone' | 'micronutrients';
}

export interface PackageOption {
  id: string;
  bottles: number;
  supplyDays: number;
  title: string;
  headline: string;
  description: string;
  pricePerBottle: number;
  originalTotal: number;
  totalPrice: number;
  discountPercent: string;
  badge?: string;
  isPopular?: boolean;
  freeShipping: boolean;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  location: string;
  verified: boolean;
  rating: number;
  title: string;
  comment: string;
  timeframe: string;
  metricChange: string;
  avatarSeed: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'shilajit',
    name: 'SHILAJIT',
    dosage: 'Purified Mineral Resin',
    subtitle: 'The Ancient Secret of Testosterone',
    description: 'A legendary Ayurvedic resin rich in essential fulvic minerals, clinically proven to help elevate natural testosterone levels, boost cellular energy, and restore overall male vitality.',
    bonus: 'Helps with ATP cellular energy production, muscle recovery, and vascular blood flow.',
    benefits: ['Elevates natural testosterone levels', 'Restores cellular energy & stamina', 'Rich in fulvic minerals'],
    icon: 'Sparkles',
    tag: 'Cellular Energy & Vitality',
    imageKey: 'shilajit'
  },
  {
    id: 'fadogia',
    name: 'FADOGIA AGRESTIS',
    dosage: '600 mg (10:1 Extract)',
    subtitle: 'Natural LH Stimulator',
    description: 'Helps activate Luteinizing Hormone (LH) in the pituitary gland, which directly signals your body to synthesize and produce more testosterone naturally.',
    bonus: 'Improves libido, mood, and motivation without causing hormonal suppression.',
    benefits: ['Activates pituitary LH signaling', 'Drives natural T-production', 'Sustains drive & motivation'],
    icon: 'Zap',
    tag: 'Natural LH Signal Catalyst',
    imageKey: 'fadogia'
  },
  {
    id: 'prototest',
    name: 'PROTOTEST™ (Protodioscin)',
    dosage: 'High-Purity Bioactive Extract',
    subtitle: 'Boosts Libido & Strength',
    description: 'Extracted from premium Tribulus terrestris, this standardized bioactive compound increases libido, supports natural testosterone synthesis, and improves athletic performance.',
    bonus: 'Helps accelerate post-workout recovery and strength gains.',
    benefits: ['Maximizes libido & male vigor', 'Supports natural T-synthesis', 'Enhances peak physical power'],
    icon: 'Flame',
    tag: 'Anabolic Bioactive Catalyst',
    imageKey: 'prototest'
  },
  {
    id: 'endoflo',
    name: 'ENDOFLO™',
    dosage: 'Exclusive Botanical Compound',
    subtitle: 'The Hormone Balancer',
    description: 'Our proprietary formula designed to modulate estrogen levels while promoting total hormonal equilibrium, physical resilience, and long-term vitality.',
    bonus: 'Promotes optimal hormone balance and actively reduces stress-induced cortisol.',
    benefits: ['Modulates estrogen levels', 'Shields against cortisol spikes', 'Maintains long-term hormonal balance'],
    icon: 'ShieldCheck',
    tag: 'Estrogen Modulator & Cortisol Shield',
    imageKey: 'endoflo'
  },
  {
    id: 'pregnenolone',
    name: 'PREGNENOLONE',
    dosage: 'Master Hormone Precursor',
    subtitle: 'Mood & Mental Agility',
    description: 'Known as the "mother hormone," this vital precursor contributes directly to cognitive sharpness, memory retention, and crucial steroid hormone synthesis pathways.',
    bonus: 'Helps combat brain fog, fatigue, and mood swings caused by low testosterone.',
    benefits: ['Clears cognitive brain fog', 'Supports master hormone pathways', 'Elevates mood & mental focus'],
    icon: 'Dna',
    tag: 'Cognitive Sharpness & Master Precursor',
    imageKey: 'pregnenolone'
  },
  {
    id: 'micronutrients',
    name: 'MICRONUTRIENT MATRIX',
    dosage: 'Boron, Zinc & Vitamin D3',
    subtitle: 'Recovery Foundation',
    description: 'Boron, Zinc, and Vitamin D3 in clinically proven bioavailable doses to eliminate nutritional deficiencies, strengthen immune defense, and optimize hormonal balance.',
    bonus: 'Supports deep restorative sleep, muscular strength, and overall physical endurance.',
    benefits: ['Clinical doses of Boron, Zinc & D3', 'Inhibits T-to-estrogen aromatase', 'Enhances sleep & muscle endurance'],
    icon: 'HeartPulse',
    tag: 'Essential Triple-CoFactor Matrix',
    imageKey: 'micronutrients'
  }
];

export const PACKAGES: PackageOption[] = [
  {
    id: '1-bottle',
    bottles: 1,
    supplyDays: 30,
    title: '1 BOTTLE OF TOP T',
    headline: 'JUMPSTART YOUR COMEBACK:',
    description: 'Dip your toes into your transformation — feel the early spark.',
    pricePerBottle: 62.99,
    originalTotal: 69.99,
    totalPrice: 62.99,
    discountPercent: '10%',
    freeShipping: false,
    features: [
      '100% 60-day money-back-guarantee',
      'Made in the USA',
      'Independent testing to meet quality standard'
    ]
  },
  {
    id: '3-bottles',
    bottles: 3,
    supplyDays: 90,
    title: '3 BOTTLES OF TOP T',
    headline: 'THE 90-DAY RESET PLAN:',
    description: 'Reclaim your energy, drive, and motivation with full support.',
    pricePerBottle: 59.49,
    originalTotal: 209.97,
    totalPrice: 178.47,
    discountPercent: '15%',
    badge: 'POPULAR',
    isPopular: true,
    freeShipping: true,
    features: [
      'Free shipping',
      '100% 60-day money-back-guarantee',
      'Made in the USA',
      'Independent testing to meet quality standard'
    ]
  },
  {
    id: '5-bottles',
    bottles: 5,
    supplyDays: 150,
    title: '5 BOTTLES OF TOP T',
    headline: 'THE LONG-TERM EDGE:',
    description: 'Lock in your comeback. No gaps. Just results.',
    pricePerBottle: 52.49,
    originalTotal: 349.95,
    totalPrice: 262.46,
    discountPercent: '25%',
    freeShipping: true,
    features: [
      'Free shipping',
      '100% 60-day money-back-guarantee',
      'Made in the USA',
      'Independent testing to meet quality standard'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Marcus Vance',
    age: 42,
    location: 'Austin, TX',
    verified: true,
    rating: 5,
    title: 'Feels like I turned back the clock 15 years!',
    comment: 'Within 3 weeks of taking Top-T, my workout energy skyrocketed. I lost 12 lbs of stubborn gut fat and my bench press went up 25 lbs. My wife noticed the change in my drive immediately. Top-T is the real deal.',
    timeframe: 'Using Top-T for 3 Months',
    metricChange: '+184 ng/dL T-Levels Verified',
    avatarSeed: 'marcus'
  },
  {
    id: '2',
    name: 'David K.',
    age: 38,
    location: 'Miami, FL',
    verified: true,
    rating: 5,
    title: 'No more afternoon energy crashes',
    comment: 'I used to struggle getting through 3 PM at the office. Brain fog was ruining my focus. Top-T gave me clean, steady vitality from sunrise to sunset without any jitters or sleep issues.',
    timeframe: 'Using Top-T for 2 Months',
    metricChange: 'Fatigue Gone & Lean Muscle Up',
    avatarSeed: 'david'
  },
  {
    id: '3',
    name: 'Robert Hayes',
    age: 51,
    location: 'Denver, CO',
    verified: true,
    rating: 5,
    title: 'Natural ingredients that actually work!',
    comment: 'I was skeptical about natural T-boosters because most are junk. But Top-T has Fadogia and LJ100 in actual clinical dosages. My bloodwork confirmed my free T increased significantly after 60 days.',
    timeframe: 'Using Top-T for 4 Months',
    metricChange: 'Confirmed on Lab Bloodwork',
    avatarSeed: 'robert'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: 'How fast can I expect to see results with Top-T?',
    answer: 'Most men report noticeable improvements in daily energy, mental sharpness, and drive within the first 7 to 14 days. Significant physical changes in muscle recovery, lean composition, and stamina typically compound around weeks 3 to 6 as natural testosterone levels optimize.'
  },
  {
    question: 'Is Top-T 100% natural and safe?',
    answer: 'Yes! Top-T is formulated with 100% natural, scientifically studied herbs, minerals, and adaptogens. It contains no synthetic hormones, steroids, or harmful stimulants. It is manufactured in an FDA-registered, cGMP-certified facility in the USA under strict quality standards.'
  },
  {
    question: 'How should I take Top-T for maximum results?',
    answer: 'Take 2 easy-to-swallow capsules daily with water, preferably in the morning with a meal. For optimal results, consistency is key—we recommend taking Top-T continuously for at least 90 to 180 days to allow the ingredients to fully accumulate in your system.'
  },
  {
    question: 'Will I be charged any recurring subscription fees?',
    answer: 'No. This is a strict 1-time purchase. There are no hidden autoship charges, no recurring subscriptions, and no surprise billing. What you see today is all you will ever pay.'
  },
  {
    question: 'What if Top-T doesn’t work for me?',
    answer: 'Top-T comes with a 100% Risk-Free 60-Day Money-Back Guarantee. If you are not completely thrilled with your results for any reason, simply contact our support team within 60 days of purchase and return the bottles (even if empty) for a full, hassle-free refund.'
  }
];
