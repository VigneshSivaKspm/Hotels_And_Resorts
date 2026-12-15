export const HIGHLIGHTS = [
  {
    value: '48',
    label: 'Thoughtfully Designed Stays',
    icon: 'BedDouble',
  },
  {
    value: '12 Acres',
    label: 'Nature-Inspired Retreat',
    icon: 'Trees',
  },
  {
    value: '3',
    label: 'Distinct Dining Experiences',
    icon: 'Utensils',
  },
  {
    value: 'All Day',
    label: 'Thoughtful Guest Hospitality',
    icon: 'ConciergeBell',
  },
];

export const ACCOMMODATIONS = [
  {
    id: 'private-pool-villa',
    number: '03',
    category: 'Signature Sanctuary',
    title: 'Private Pool Villa',
    featured: true,
    layout: 'featured',
    description:
      'Discover complete privacy in a refined standalone villa with your own pool, outdoor lounge and uninterrupted connection with nature.',
    tariff: '₹24,500 per night',
    tariffNote: 'Illustrative demo tariff',
    image: '/images/room-villa.webp',
    alt: 'Contemporary tropical luxury villa with a private plunge pool, warm teak wooden deck and lush forest greenery at Aurevia Retreats',
    specs: [
      { label: '1,200 sq. ft.', icon: 'Maximize2' },
      { label: '4 Guests', icon: 'UsersRound' },
      { label: 'Private pool', icon: 'Waves' },
      { label: 'Outdoor lounge', icon: 'Armchair' },
      { label: 'Premium bath amenities', icon: 'Sparkles' },
    ],
  },
  {
    id: 'garden-deluxe-room',
    number: '01',
    category: 'Garden Wing',
    title: 'Garden Deluxe Room',
    featured: false,
    layout: 'pair',
    description:
      'A peaceful retreat featuring natural textures, contemporary comforts and a private view of the surrounding gardens.',
    tariff: '₹8,500 per night',
    tariffNote: 'Illustrative demo tariff',
    image: '/images/room-garden.webp',
    alt: 'Elegant luxury hotel bedroom featuring warm natural materials, cream bedding and tranquil garden-facing windows',
    specs: [
      { label: '420 sq. ft.', icon: 'Maximize2' },
      { label: '2 Guests', icon: 'UsersRound' },
      { label: 'King-size bed', icon: 'BedDouble' },
      { label: 'Garden view', icon: 'Trees' },
      { label: 'Private balcony', icon: 'Sun' },
    ],
  },
  {
    id: 'mountain-view-suite',
    number: '02',
    category: 'Ridge Pavilion',
    title: 'Mountain View Suite',
    featured: false,
    layout: 'pair',
    description:
      'Wake up to panoramic landscapes from a beautifully appointed suite designed for slow mornings and memorable evenings.',
    tariff: '₹12,500 per night',
    tariffNote: 'Illustrative demo tariff',
    image: '/images/room-mountain.webp',
    alt: 'Spacious luxury resort suite with floor-to-ceiling windows overlooking misty green South Indian mountains',
    specs: [
      { label: '650 sq. ft.', icon: 'Maximize2' },
      { label: '3 Guests', icon: 'UsersRound' },
      { label: 'King-size bed', icon: 'BedDouble' },
      { label: 'Mountain view', icon: 'Mountain' },
      { label: 'Separate lounge', icon: 'Armchair' },
    ],
  },
  {
    id: 'family-retreat-suite',
    number: '04',
    category: 'Shared Living',
    title: 'Family Retreat Suite',
    featured: false,
    layout: 'horizontal',
    description:
      'A thoughtfully designed family sanctuary offering generous living spaces, comfortable bedrooms and room for shared experiences.',
    tariff: '₹17,500 per night',
    tariffNote: 'Illustrative demo tariff',
    image: '/images/room-family.webp',
    alt: 'Premium family resort suite featuring a spacious sunlit lounge, adjoining bedroom and warm contemporary interiors',
    specs: [
      { label: '950 sq. ft.', icon: 'Maximize2' },
      { label: '5 Guests', icon: 'UsersRound' },
      { label: 'Two bedrooms', icon: 'BedDouble' },
      { label: 'Spacious living area', icon: 'Armchair' },
      { label: 'Garden-facing terrace', icon: 'Trees' },
    ],
  },
];
