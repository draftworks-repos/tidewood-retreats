export type StayType = 'Coastal' | 'Backwater' | 'Heritage' | 'Forest' | 'Mountain' | 'Desert';

export interface ResortAmenity {
  icon:
    | 'bed'
    | 'bath'
    | 'wifi'
    | 'pool'
    | 'wind'
    | 'coffee'
    | 'trees'
    | 'utensils'
    | 'sun';
  label: string;
  count: number;
}

export interface ResortInfoItem {
  icon: 'clock' | 'logout' | 'user' | 'car' | 'calendar';
  label: string;
}

export interface Resort {
  slug: string;
  name: string;
  destination: string;
  region: string;
  stayType: StayType;
  pricePerNight: number;
  originalPricePerNight: number;
  discountLabel?: string;
  rating: number;
  reviewCount: number;
  imageKey: string;
  image: string;
  gallery: { key: string; url: string; alt: string }[];
  tagline: string;
  description: string;
  extendedDescription: string;
  maxGuests: number;
  suiteSummary: string;
  highlights: string[];
  amenities: ResortAmenity[];
  stayInfo: ResortInfoItem[];
}

export interface SpaSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  priceINR: number;
  imageKey: string;
  image: string;
}

export interface ExperienceItem {
  id: string;
  category: 'Spa' | 'Dining' | 'Activities';
  title: string;
  resortNote: string;
  duration: string;
  summary: string;
  details: string;
  imageKey: string;
  image: string;
}

export interface OfferItem {
  id: string;
  label: string;
  title: string;
  summary: string;
  validity: string;
  discountText: string;
  applicableSlug: string;
  applicableName: string;
}

export interface RatePlan {
  id: 'regular' | 'breakfast' | 'retreat';
  label: string;
  description: string;
  multiplier: number;
}

export const ASSETS = {
  hero_main: 'https://images.pexels.com/photos/35386131/pexels-photo-35386131.jpeg?auto=compress&cs=tinysrgb&w=2400',
  resort_goa: 'https://images.pexels.com/photos/15298798/pexels-photo-15298798.jpeg?auto=compress&cs=tinysrgb&w=1600',
  resort_kerala: 'https://images.pexels.com/photos/19078107/pexels-photo-19078107.jpeg?auto=compress&cs=tinysrgb&w=1600',
  resort_udaipur: 'https://images.unsplash.com/photo-1770665567877-72ee8a7c9051?auto=format&fit=crop&w=1600&q=80',
  resort_coorg: 'https://images.pexels.com/photos/8430887/pexels-photo-8430887.jpeg?auto=compress&cs=tinysrgb&w=1600',
  resort_andaman: 'https://images.pexels.com/photos/28843917/pexels-photo-28843917.jpeg?auto=compress&cs=tinysrgb&w=1600',
  resort_manali: 'https://images.pexels.com/photos/13457599/pexels-photo-13457599.jpeg?auto=compress&cs=tinysrgb&w=1600',
  resort_rishikesh: 'https://images.pexels.com/photos/16209398/pexels-photo-16209398.jpeg?auto=compress&cs=tinysrgb&w=1600',
  resort_jaisalmer: 'https://images.pexels.com/photos/40849747/pexels-photo-40849747.jpeg?auto=compress&cs=tinysrgb&w=1600',
  room_1: 'https://images.pexels.com/photos/12805883/pexels-photo-12805883.jpeg?auto=compress&cs=tinysrgb&w=1600',
  room_2: 'https://images.pexels.com/photos/8082564/pexels-photo-8082564.jpeg?auto=compress&cs=tinysrgb&w=1600',
  room_3: 'https://images.pexels.com/photos/39040572/pexels-photo-39040572.jpeg?auto=compress&cs=tinysrgb&w=1600',
  room_4: 'https://images.pexels.com/photos/5461604/pexels-photo-5461604.jpeg?auto=compress&cs=tinysrgb&w=1600',
  room_5: 'https://images.pexels.com/photos/37869455/pexels-photo-37869455.jpeg?auto=compress&cs=tinysrgb&w=1600',
  room_6: 'https://images.pexels.com/photos/29000313/pexels-photo-29000313.jpeg?auto=compress&cs=tinysrgb&w=1600',
  spa_main: 'https://images.pexels.com/photos/40663854/pexels-photo-40663854.jpeg?auto=compress&cs=tinysrgb&w=1600',
  spa_1: 'https://images.pexels.com/photos/9780957/pexels-photo-9780957.jpeg?auto=compress&cs=tinysrgb&w=1600',
  spa_2: 'https://images.pexels.com/photos/36884096/pexels-photo-36884096.jpeg?auto=compress&cs=tinysrgb&w=1600',
  dining_1: 'https://images.pexels.com/photos/33298718/pexels-photo-33298718.jpeg?auto=compress&cs=tinysrgb&w=1600',
  dining_2: 'https://images.pexels.com/photos/37286890/pexels-photo-37286890.jpeg?auto=compress&cs=tinysrgb&w=1600',
  exp_nature: 'https://images.pexels.com/photos/32192385/pexels-photo-32192385.jpeg?auto=compress&cs=tinysrgb&w=1600',
  exp_water: 'https://images.pexels.com/photos/14013253/pexels-photo-14013253.jpeg?auto=compress&cs=tinysrgb&w=1600',
  exp_culture: 'https://images.pexels.com/photos/15531178/pexels-photo-15531178.jpeg?auto=compress&cs=tinysrgb&w=1600',
  about_wide: 'https://images.pexels.com/photos/35386131/pexels-photo-35386131.jpeg?auto=compress&cs=tinysrgb&w=2400',
  cta_pool: 'https://images.pexels.com/photos/31817153/pexels-photo-31817153.jpeg?auto=compress&cs=tinysrgb&w=2400',
} as const;

export const RATE_PLANS: RatePlan[] = [
  {
    id: 'regular',
    label: 'Best Flexible Rate',
    description: 'Room only with free date changes up to 7 days before arrival.',
    multiplier: 1,
  },
  {
    id: 'breakfast',
    label: 'Stay & Morning Table',
    description: 'Daily seasonal breakfast for all guests and early check-in when open.',
    multiplier: 1.12,
  },
  {
    id: 'retreat',
    label: 'Full Tidewood Retreat',
    description: 'Breakfast, one coastal or forest dinner, and a 60-minute spa ritual.',
    multiplier: 1.28,
  },
];

export const RESORTS: Resort[] = [
  {
    slug: 'solis-cove-goa',
    name: 'Solis Cove',
    destination: 'Goa',
    region: 'South Goa, India',
    stayType: 'Coastal',
    pricePerNight: 24500,
    originalPricePerNight: 29500,
    discountLabel: '17% Off',
    rating: 4.9,
    reviewCount: 184,
    imageKey: 'resort_goa',
    image: ASSETS.resort_goa,
    gallery: [
      { key: 'resort_goa', url: ASSETS.resort_goa, alt: 'Solis Cove coastal pool and villas in South Goa' },
      { key: 'room_1', url: ASSETS.room_1, alt: 'Solis Cove teak and linen ocean suite interior' },
      { key: 'room_2', url: ASSETS.room_2, alt: 'Solis Cove shaded veranda bedroom with garden light' },
    ],
    tagline: 'Low-slung laterite villas tucked behind casuarina groves and a calm southern cove.',
    description:
      'Set along a quiet stretch of South Goa, Solis Cove pairs hand-dressed laterite walls, raw lime plaster, and generous teak decks facing the Arabian Sea.',
    extendedDescription:
      'Each villa opens straight onto a sheltered plunge pool and shaded sit-out where salt breezes move through woven cane shutters. Days begin with swim-outs at low tide, Konkan coffee delivered to the porch, and long evenings over charcoal-grilled catch beneath the palms. Our quiet bay remains free of beach shacks, giving guests uninterrupted horizon views from sunrise through dusk.',
    maxGuests: 4,
    suiteSummary: '1 Pool Villa, 2–4 Guests',
    highlights: ['Private cove access', 'Heated saltwater pool', 'Konkan open kitchen'],
    amenities: [
      { icon: 'bed', label: 'Bedrooms', count: 2 },
      { icon: 'bath', label: 'Bathrooms', count: 2 },
      { icon: 'pool', label: 'Plunge Pool', count: 1 },
      { icon: 'wifi', label: 'Fibre Wi-Fi', count: 1 },
      { icon: 'wind', label: 'Climate Control', count: 3 },
      { icon: 'coffee', label: 'Espresso Bar', count: 1 },
      { icon: 'sun', label: 'Sun Loungers', count: 4 },
      { icon: 'utensils', label: 'Dining Decks', count: 2 },
      { icon: 'trees', label: 'Palm Gardens', count: 1 },
    ],
    stayInfo: [
      { icon: 'clock', label: 'Check-in: 3:00 PM' },
      { icon: 'logout', label: 'Check-out: 11:30 AM' },
      { icon: 'user', label: 'Minimum age to check in: 18' },
      { icon: 'car', label: 'Private EV parking: 2 bays' },
    ],
  },
  {
    slug: 'kaveri-drift-kerala',
    name: 'Kaveri Drift',
    destination: 'Kerala',
    region: 'Kumarakom, Kerala',
    stayType: 'Backwater',
    pricePerNight: 21000,
    originalPricePerNight: 24500,
    discountLabel: '14% Off',
    rating: 4.8,
    reviewCount: 142,
    imageKey: 'resort_kerala',
    image: ASSETS.resort_kerala,
    gallery: [
      { key: 'resort_kerala', url: ASSETS.resort_kerala, alt: 'Kaveri Drift waterfront pavilion along Kerala backwaters' },
      { key: 'room_3', url: ASSETS.room_3, alt: 'Kaveri Drift calm timber bedroom with lake breeze' },
      { key: 'room_4', url: ASSETS.room_4, alt: 'Kaveri Drift natural stone bath and lounge corner' },
    ],
    tagline: 'Timber lagoon pavilions facing mirror-still lotus canals and coconut bunds.',
    description:
      'Kaveri Drift rests on an island garden in Kumarakom where water sets the rhythm of every hour. Crafted from reclaimed rosewood and clay Mangalore tiles, each pavilion sits inches from the tide.',
    extendedDescription:
      'Step off your timber verandah into a traditional kettuvallam for dawn birdwatching across the reed beds, or linger beside the lotus court as rain rolls over Vembanad Lake. Our resident Ayurvedic practitioners prepare warm herbal oils daily from gardens behind the kitchen, tailoring treatments to seasonal humidity and travel fatigue.',
    maxGuests: 3,
    suiteSummary: '1 Lagoon Pavilion, 2–3 Guests',
    highlights: ['Private jetty', 'Resident Ayurvedic vaidya', 'Dawn canoe rides'],
    amenities: [
      { icon: 'bed', label: 'Bedrooms', count: 1 },
      { icon: 'bath', label: 'Open Bath', count: 1 },
      { icon: 'pool', label: 'Infinity Pool', count: 1 },
      { icon: 'wifi', label: 'Fibre Wi-Fi', count: 1 },
      { icon: 'wind', label: 'Air Conditioning', count: 2 },
      { icon: 'coffee', label: 'Tea Pavilion', count: 1 },
      { icon: 'sun', label: 'Deck Chairs', count: 2 },
      { icon: 'utensils', label: 'Canal Dining', count: 1 },
      { icon: 'trees', label: 'Spice Grove', count: 1 },
    ],
    stayInfo: [
      { icon: 'clock', label: 'Check-in: 2:30 PM' },
      { icon: 'logout', label: 'Check-out: 11:00 AM' },
      { icon: 'user', label: 'Minimum age to check in: 16' },
      { icon: 'car', label: 'Boat transfer & parking included' },
    ],
  },
  {
    slug: 'mewar-terrace-udaipur',
    name: 'Mewar Terrace',
    destination: 'Udaipur',
    region: 'Udaipur, Rajasthan',
    stayType: 'Heritage',
    pricePerNight: 32000,
    originalPricePerNight: 38000,
    discountLabel: '16% Off',
    rating: 4.9,
    reviewCount: 211,
    imageKey: 'resort_udaipur',
    image: ASSETS.resort_udaipur,
    gallery: [
      { key: 'resort_udaipur', url: ASSETS.resort_udaipur, alt: 'Mewar Terrace sandstone courtyard and lake view in Udaipur' },
      { key: 'room_5', url: ASSETS.room_5, alt: 'Mewar Terrace serene plaster and brass suite' },
      { key: 'room_6', url: ASSETS.room_6, alt: 'Mewar Terrace arched daylight bedroom overlooking the hills' },
    ],
    tagline: 'A sandstone lakefront house restored with hand-trowelled lime, quiet courtyards, and Aravalli light.',
    description:
      'Overlooking the western ridge of the Aravallis, Mewar Terrace strips away royal excess in favour of calm sandstone proportion, shaded colonnades, and brass lantern evenings.',
    extendedDescription:
      'Twelve spacious suites frame either still reflection courts or open water terraces where egrets gather at first light. Dinner is served slowly on the upper rooftop with heirloom Rajasthani grains, roasted winter greens, and small-batch cellar pours. Morning boat crossings into old Udaipur are arranged privately from our stone ghat.',
    maxGuests: 4,
    suiteSummary: '1 Courtyard Suite, 2–4 Guests',
    highlights: ['Stone lake ghat', 'Rooftop candlelit table', 'Handcrafted sandstone suites'],
    amenities: [
      { icon: 'bed', label: 'Bedrooms', count: 2 },
      { icon: 'bath', label: 'Marble Baths', count: 2 },
      { icon: 'pool', label: 'Courtyard Pool', count: 1 },
      { icon: 'wifi', label: 'Fibre Wi-Fi', count: 1 },
      { icon: 'wind', label: 'Climate Control', count: 3 },
      { icon: 'coffee', label: 'Chai Salon', count: 1 },
      { icon: 'sun', label: 'Daybeds', count: 3 },
      { icon: 'utensils', label: 'Roof Kitchen', count: 1 },
      { icon: 'trees', label: 'Citrus Court', count: 1 },
    ],
    stayInfo: [
      { icon: 'clock', label: 'Check-in: 3:00 PM' },
      { icon: 'logout', label: 'Check-out: 12:00 PM' },
      { icon: 'user', label: 'Minimum age to check in: 18' },
      { icon: 'car', label: 'Valet parking: 2 bays' },
    ],
  },
  {
    slug: 'mist-ridge-coorg',
    name: 'Mist Ridge',
    destination: 'Coorg',
    region: 'Kodagu, Karnataka',
    stayType: 'Forest',
    pricePerNight: 18500,
    originalPricePerNight: 22000,
    discountLabel: '16% Off',
    rating: 4.7,
    reviewCount: 129,
    imageKey: 'resort_coorg',
    image: ASSETS.resort_coorg,
    gallery: [
      { key: 'resort_coorg', url: ASSETS.resort_coorg, alt: 'Mist Ridge hillside cabin surrounded by Coorg coffee forest' },
      { key: 'room_2', url: ASSETS.room_2, alt: 'Mist Ridge warm wood suite with forest window' },
      { key: 'room_1', url: ASSETS.room_1, alt: 'Mist Ridge reading lounge overlooking misty valley' },
    ],
    tagline: 'Timber estate cabins perched above 40 acres of shade-grown coffee and cardamom.',
    description:
      'Set at 1,100 metres inside a working Kodagu plantation, Mist Ridge welcomes cool monsoon fog, woodsmoke hearth evenings, and single-estate filter coffee roasted on site.',
    extendedDescription:
      'Glass-walled forest suites sit lightly on stilts between silver oaks so roots and seasonal streams pass undisturbed underneath. Guided naturalists lead early ridge walks to spot Malabar whistling thrushes before returning for steamed akki roti and wild honey breakfast on the main deck.',
    maxGuests: 4,
    suiteSummary: '1 Estate Cabin, 2–4 Guests',
    highlights: ['40-acre coffee estate', 'Wood-fired hearth', 'Naturalist trail walks'],
    amenities: [
      { icon: 'bed', label: 'Bedrooms', count: 2 },
      { icon: 'bath', label: 'Bathrooms', count: 2 },
      { icon: 'pool', label: 'Heated Lap Pool', count: 1 },
      { icon: 'wifi', label: 'Fibre Wi-Fi', count: 1 },
      { icon: 'wind', label: 'Dehumidifier', count: 2 },
      { icon: 'coffee', label: 'Roastery Bar', count: 1 },
      { icon: 'sun', label: 'Verandah Beds', count: 2 },
      { icon: 'utensils', label: 'Estate Table', count: 1 },
      { icon: 'trees', label: 'Forest Trails', count: 4 },
    ],
    stayInfo: [
      { icon: 'clock', label: 'Check-in: 2:00 PM' },
      { icon: 'logout', label: 'Check-out: 11:00 AM' },
      { icon: 'user', label: 'Minimum age to check in: 16' },
      { icon: 'car', label: 'Estate parking: 2 bays' },
    ],
  },
  {
    slug: 'coral-haven-andaman',
    name: 'Coral Haven',
    destination: 'Andaman',
    region: 'Havelock Island, Andaman',
    stayType: 'Coastal',
    pricePerNight: 29500,
    originalPricePerNight: 35000,
    discountLabel: '16% Off',
    rating: 4.9,
    reviewCount: 96,
    imageKey: 'resort_andaman',
    image: ASSETS.resort_andaman,
    gallery: [
      { key: 'resort_andaman', url: ASSETS.resort_andaman, alt: 'Coral Haven beach retreat facing turquoise Andaman water' },
      { key: 'room_4', url: ASSETS.room_4, alt: 'Coral Haven breezy whitewashed bedroom suite' },
      { key: 'room_3', url: ASSETS.room_3, alt: 'Coral Haven shaded timber lounge beside the sea' },
    ],
    tagline: 'Barefoot island villas shaded by towering mahua trees beside a living reef.',
    description:
      'Accessible by ferry or seaplane from Port Blair, Coral Haven puts you steps from powdery white sand, clear lagoon shallows, and quiet nights lit only by tide lamps.',
    extendedDescription:
      'Built entirely with sustainably harvested Andaman padauk and woven thatch, every suite carries its own rinse shower, reef-safe snorkel kit, and shaded hammock lawn. Join our marine biologist for sunrise kayak crossings through the mangroves or charter a wooden skiff to secluded outer coral walls.',
    maxGuests: 3,
    suiteSummary: '1 Beach Villa, 2–3 Guests',
    highlights: ['House coral reef', 'Mangrove kayaking', 'Padauk timber villas'],
    amenities: [
      { icon: 'bed', label: 'Bedrooms', count: 1 },
      { icon: 'bath', label: 'Outdoor Showers', count: 2 },
      { icon: 'pool', label: 'Lagoon Pool', count: 1 },
      { icon: 'wifi', label: 'Satellite Wi-Fi', count: 1 },
      { icon: 'wind', label: 'Air Conditioning', count: 2 },
      { icon: 'coffee', label: 'Morning Bar', count: 1 },
      { icon: 'sun', label: 'Beach Cabanas', count: 2 },
      { icon: 'utensils', label: 'Reef Kitchen', count: 1 },
      { icon: 'trees', label: 'Mahua Canopy', count: 1 },
    ],
    stayInfo: [
      { icon: 'clock', label: 'Check-in: 1:30 PM' },
      { icon: 'logout', label: 'Check-out: 10:30 AM' },
      { icon: 'user', label: 'Minimum age to check in: 18' },
      { icon: 'car', label: 'Jetty pickup arranged' },
    ],
  },
  {
    slug: 'deodar-lodge-manali',
    name: 'Deodar Lodge',
    destination: 'Manali',
    region: 'Kullu Valley, Himachal',
    stayType: 'Mountain',
    pricePerNight: 19800,
    originalPricePerNight: 23500,
    discountLabel: '16% Off',
    rating: 4.8,
    reviewCount: 158,
    imageKey: 'resort_manali',
    image: ASSETS.resort_manali,
    gallery: [
      { key: 'resort_manali', url: ASSETS.resort_manali, alt: 'Deodar Lodge alpine timber residence in Kullu Valley' },
      { key: 'room_6', url: ASSETS.room_6, alt: 'Deodar Lodge warm oak suite with mountain daylight' },
      { key: 'room_5', url: ASSETS.room_5, alt: 'Deodar Lodge quiet fireplace corner and wool textiles' },
    ],
    tagline: 'A cedar and river-stone mountain lodge high above the apple orchards of upper Manali.',
    description:
      'Framing wide snow-line views across the Beas valley, Deodar Lodge pairs traditional kath-kuni masonry with deep radiant-heated floors, woollen weaves, and cedar saunas.',
    extendedDescription:
      'Whether you arrive for crisp autumn orchard walks or hushed winter snowfall, days unfold slowly between hot pine infusions, mountain picnics packed in brass tiffins, and trout roasted over apricot wood. A short uphill path links the lodge straight into quiet deodar reserve trails.',
    maxGuests: 4,
    suiteSummary: '1 Alpine Suite, 2–4 Guests',
    highlights: ['Cedar barrel sauna', 'Heated slate floors', 'Private orchard path'],
    amenities: [
      { icon: 'bed', label: 'Bedrooms', count: 2 },
      { icon: 'bath', label: 'Heated Baths', count: 2 },
      { icon: 'pool', label: 'Cedar Sauna', count: 1 },
      { icon: 'wifi', label: 'Fibre Wi-Fi', count: 1 },
      { icon: 'wind', label: 'Floor Heating', count: 4 },
      { icon: 'coffee', label: 'Hearth Lounge', count: 1 },
      { icon: 'sun', label: 'Snow Decks', count: 2 },
      { icon: 'utensils', label: 'Orchard Dining', count: 1 },
      { icon: 'trees', label: 'Apple Groves', count: 1 },
    ],
    stayInfo: [
      { icon: 'clock', label: 'Check-in: 2:00 PM' },
      { icon: 'logout', label: 'Check-out: 11:00 AM' },
      { icon: 'user', label: 'Minimum age to check in: 16' },
      { icon: 'car', label: 'Heated garage: 2 bays' },
    ],
  },
  {
    slug: 'ganga-still-rishikesh',
    name: 'Ganga Still',
    destination: 'Rishikesh',
    region: 'Shivpuri, Uttarakhand',
    stayType: 'Mountain',
    pricePerNight: 17500,
    originalPricePerNight: 21000,
    discountLabel: '17% Off',
    rating: 4.8,
    reviewCount: 173,
    imageKey: 'resort_rishikesh',
    image: ASSETS.resort_rishikesh,
    gallery: [
      { key: 'resort_rishikesh', url: ASSETS.resort_rishikesh, alt: 'Ganga Still riverfront sanctuary in the Rishikesh foothills' },
      { key: 'room_1', url: ASSETS.room_1, alt: 'Ganga Still meditative white linen suite' },
      { key: 'room_4', url: ASSETS.room_4, alt: 'Ganga Still quiet verandah facing the river valley' },
    ],
    tagline: 'A riverfront breathwork and stillness sanctuary perched above the emerald upper Ganges.',
    description:
      'Set twenty minutes upriver from Rishikesh town, Ganga Still offers quiet terracotta cottages angled toward white-sand river bends and Sal forest ridges.',
    extendedDescription:
      'Morning yoga takes place on an open slate shala accompanied solely by river current and wind through the hills. Our plant-forward kitchen cooks seasonal Garhwali millet bowls, fermented tonics, and slow-simmered broths harvested from terraced kitchen beds. Evenings conclude around an unhurried stone firepit beside the water.',
    maxGuests: 2,
    suiteSummary: '1 River Cottage, 2 Guests',
    highlights: ['Open-air yoga shala', 'Plant-forward table', 'Private river cove'],
    amenities: [
      { icon: 'bed', label: 'Bedrooms', count: 1 },
      { icon: 'bath', label: 'Stone Baths', count: 1 },
      { icon: 'pool', label: 'Spring Plunge', count: 1 },
      { icon: 'wifi', label: 'Fibre Wi-Fi', count: 1 },
      { icon: 'wind', label: 'Climate Control', count: 2 },
      { icon: 'coffee', label: 'Herbal Apothecary', count: 1 },
      { icon: 'sun', label: 'River Decks', count: 2 },
      { icon: 'utensils', label: 'Satvik Kitchen', count: 1 },
      { icon: 'trees', label: 'Sal Reserve', count: 1 },
    ],
    stayInfo: [
      { icon: 'clock', label: 'Check-in: 2:30 PM' },
      { icon: 'logout', label: 'Check-out: 11:00 AM' },
      { icon: 'user', label: 'Minimum age to check in: 18' },
      { icon: 'car', label: 'Private parking: 2 bays' },
    ],
  },
  {
    slug: 'dune-house-jaisalmer',
    name: 'Dune House',
    destination: 'Jaisalmer',
    region: 'Thar Desert, Rajasthan',
    stayType: 'Desert',
    pricePerNight: 26800,
    originalPricePerNight: 31500,
    discountLabel: '15% Off',
    rating: 4.9,
    reviewCount: 114,
    imageKey: 'resort_jaisalmer',
    image: ASSETS.resort_jaisalmer,
    gallery: [
      { key: 'resort_jaisalmer', url: ASSETS.resort_jaisalmer, alt: 'Dune House warm sandstone desert camp in Jaisalmer' },
      { key: 'room_5', url: ASSETS.room_5, alt: 'Dune House lime-washed desert suite in warm dusk light' },
      { key: 'room_2', url: ASSETS.room_2, alt: 'Dune House tactile wool and travertine bedroom' },
    ],
    tagline: 'Minimal sandstone pavilions sitting lightly on untouched golden crests of the Thar.',
    description:
      'Far beyond the crowded camp belt, Dune House frames endless wind-ribbed sand ridges with cool lime walls, shaded wind-catchers, and remarkably clear night skies.',
    extendedDescription:
      'Spend bright afternoons reading beside the recessed desert plunge pool or riding quiet tracks toward abandoned stepwells with local trackers. At dusk, brass lanterns guide guests to a long communal table set between the dunes for open-fire desert cuisine and telescope stargazing guided by our resident astronomer.',
    maxGuests: 3,
    suiteSummary: '1 Dune Pavilion, 2–3 Guests',
    highlights: ['Dark-sky stargazing', 'Recessed desert pool', 'Private dune dining'],
    amenities: [
      { icon: 'bed', label: 'Bedrooms', count: 1 },
      { icon: 'bath', label: 'Limestone Baths', count: 1 },
      { icon: 'pool', label: 'Desert Pool', count: 1 },
      { icon: 'wifi', label: 'Fibre Wi-Fi', count: 1 },
      { icon: 'wind', label: 'Climate Control', count: 2 },
      { icon: 'coffee', label: 'Dusk Bar', count: 1 },
      { icon: 'sun', label: 'Star Beds', count: 2 },
      { icon: 'utensils', label: 'Dune Table', count: 1 },
      { icon: 'trees', label: 'Native Scrub', count: 1 },
    ],
    stayInfo: [
      { icon: 'clock', label: 'Check-in: 3:00 PM' },
      { icon: 'logout', label: 'Check-out: 11:00 AM' },
      { icon: 'user', label: 'Minimum age to check in: 18' },
      { icon: 'car', label: '4x4 transfer & parking' },
    ],
  },
];

export const SPA_SLIDES: SpaSlide[] = [
  {
    id: 'tidal-bathhouse',
    title: 'Tidewood Spa & Bathhouse',
    subtitle: 'Coastal thermal pools & quiet timber suites',
    description:
      'Every Tidewood property anchors its rhythm in water, warmth, and unhurried rest. Move between heated mineral plunge pools, cedar steam rooms, and botanical oil rituals compounded in small batches using regional roots and sea salt.',
    duration: '90 min ritual',
    priceINR: 7200,
    imageKey: 'spa_main',
    image: ASSETS.spa_main,
  },
  {
    id: 'botanical-bodywork',
    title: 'Herbal Compress & Recovery',
    subtitle: 'Warm muslin poultices & deep rhythmic release',
    description:
      'Designed after long road journeys or hillside treks, steamed linen bundles filled with vetiver, wild turmeric, and lemongrass are pressed slowly along tight shoulders before a calm scalp and temple massage.',
    duration: '75 min ritual',
    priceINR: 6400,
    imageKey: 'spa_1',
    image: ASSETS.spa_1,
  },
  {
    id: 'evening-stillness',
    title: 'Evening Restorative Therapy',
    subtitle: 'Quiet candlelight suites & aromatic mineral mist',
    description:
      'An unhurried late-afternoon treatment combining dry brushing, warmed sesame oil, and guided breathwork so you step directly from the treatment room into deep coastal sleep.',
    duration: '60 min ritual',
    priceINR: 5800,
    imageKey: 'spa_2',
    image: ASSETS.spa_2,
  },
];

export const HOME_DINING_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'home-dining',
    category: 'Dining',
    title: 'Regional Open-Fire Tables',
    resortNote: 'Across all 8 retreats',
    duration: 'Breakfast, lunch & dusk dinner',
    summary:
      'Menus written each morning from line-caught coastal fish, estate-grown coffee, heritage millets, and orchard produce.',
    details:
      'Our kitchens work directly with fisherfolk, women-led spice collectives, and heirloom grain farmers within forty kilometres of each property. Dine barefoot on shaded decks or book a private lantern table tucked beside the water.',
    imageKey: 'dining_1',
    image: ASSETS.dining_1,
  },
  {
    id: 'home-nature',
    category: 'Activities',
    title: 'Guided Forest & Ridge Walks',
    resortNote: 'Coorg, Manali & Rishikesh',
    duration: '2–4 hours, dawn departures',
    summary:
      'Quiet trail walks with resident naturalists through cardamom valleys, deodar groves, and riverine bird sanctuaries.',
    details:
      'Each morning walk moves at an observational pace with binoculars, field notes, and warm flasks of spiced tea. Routes are adapted daily for season, weather, and guest comfort.',
    imageKey: 'exp_nature',
    image: ASSETS.exp_nature,
  },
  {
    id: 'home-water',
    category: 'Activities',
    title: 'Slow Water & Reef Journeys',
    resortNote: 'Goa, Kerala & Andaman',
    duration: 'Half-day private charters',
    summary:
      'Sunrise kayaking across still mangrove canals, guided reef snorkelling, and wooden skiff crossings at golden hour.',
    details:
      'All water outings run in small private groups using low-impact craft, reef-safe gear, and local captains who know the tides and quiet coves by heart.',
    imageKey: 'exp_water',
    image: ASSETS.exp_water,
  },
];

export const ALL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-spa-main',
    category: 'Spa',
    title: 'Thermal Pools & Quiet Bathhouses',
    resortNote: 'All 8 retreats',
    duration: 'Open 7:00 AM to 8:30 PM',
    summary:
      'Warm mineral basins, cedar steam rooms, and silent garden lounges designed to slow your pulse within minutes.',
    details:
      'Built with breathable lime plaster and natural stone, each bathhouse stays softly lit with daylight skylights by morning and beeswax lanterns at dusk.',
    imageKey: 'spa_main',
    image: ASSETS.spa_main,
  },
  {
    id: 'exp-spa-1',
    category: 'Spa',
    title: 'Botanical Oil & Poultice Rituals',
    resortNote: 'Kerala, Goa & Coorg',
    duration: '75–90 minutes',
    summary:
      'Tailored warm-oil bodywork using cold-pressed sesame, vetiver root, wild turmeric, and crushed curry leaf.',
    details:
      'Every session begins with a short tea consultation with our lead therapist so oil blends and pressure match the climate and your energy.',
    imageKey: 'spa_1',
    image: ASSETS.spa_1,
  },
  {
    id: 'exp-spa-2',
    category: 'Spa',
    title: 'Twilight Rest & Breathwork',
    resortNote: 'Rishikesh, Udaipur & Jaisalmer',
    duration: '60 minutes',
    summary:
      'Soundless candlelight suites paired with guided nasal breathwork and soothing facial acupressure.',
    details:
      'Ideal on your first evening after travel, helping settle jet lag and reset sleep naturally.',
    imageKey: 'spa_2',
    image: ASSETS.spa_2,
  },
  {
    id: 'exp-dining-1',
    category: 'Dining',
    title: 'Coast-to-Ridge Seasonal Kitchens',
    resortNote: 'All 8 retreats',
    duration: 'Daily menus',
    summary:
      'Unpretentious regional cooking rooted in wood smoke, hand-ground masalas, and produce picked that morning.',
    details:
      'Expect Konkan kokum curries in Goa, steaming appams in Kerala, slow-roasted winter greens in Udaipur, and trout smoked over apricot wood in Manali.',
    imageKey: 'dining_1',
    image: ASSETS.dining_1,
  },
  {
    id: 'exp-dining-2',
    category: 'Dining',
    title: 'Private Lantern Tables & Tasting Flights',
    resortNote: 'Goa, Udaipur & Jaisalmer',
    duration: 'Evening reservation',
    summary:
      'Four-course slow dinners hosted in dune hollows, lake terraces, or shaded palm groves with low-intervention pours.',
    details:
      'Each private table is accompanied by a brief story of the growers, cheesemakers, and small-batch brewers behind the courses.',
    imageKey: 'dining_2',
    image: ASSETS.dining_2,
  },
  {
    id: 'exp-act-nature',
    category: 'Activities',
    title: 'Dawn Trail & Birding Expeditions',
    resortNote: 'Coorg, Manali & Rishikesh',
    duration: '2–4 hours',
    summary:
      'Guided walks along estate ridges, alpine cedar stands, and misty river bends with local field naturalists.',
    details:
      'Includes field guides, optics, and breakfast hampers packed in reusable brass carriers.',
    imageKey: 'exp_nature',
    image: ASSETS.exp_nature,
  },
  {
    id: 'exp-act-water',
    category: 'Activities',
    title: 'Kayaks, Kettuvallams & Reef Swims',
    resortNote: 'Goa, Kerala & Andaman',
    duration: '2–5 hours',
    summary:
      'Quiet water outings paced by tide tables—from mangrove glides in Havelock to backwater dusk floats.',
    details:
      'Guided by certified local captains with small-group privacy and reef-safe provisions.',
    imageKey: 'exp_water',
    image: ASSETS.exp_water,
  },
  {
    id: 'exp-act-culture',
    category: 'Activities',
    title: 'Craft Studios & Living Heritage',
    resortNote: 'Udaipur, Jaisalmer & Kerala',
    duration: 'Half day',
    summary:
      'Unrushed visits to block-print ateliers, handloom weavers, sandstone carvers, and classical percussionists.',
    details:
      'Hosted directly with artisan families without shopping detours—focused purely on process, material, and conversation.',
    imageKey: 'exp_culture',
    image: ASSETS.exp_culture,
  },
];

export const OFFERS: OfferItem[] = [
  {
    id: 'long-tide',
    label: 'Extended Stay',
    title: 'Stay Four, Pay Three',
    summary:
      'Reserve any four consecutive mid-week nights across our coastal or forest retreats and your fourth night is hosted by us with daily breakfast.',
    validity: 'Valid for stays until 30 Sep 2027',
    discountText: 'Save up to 25%',
    applicableSlug: 'solis-cove-goa',
    applicableName: 'Solis Cove & Mist Ridge',
  },
  {
    id: 'two-landscapes',
    label: 'Twin Escape',
    title: 'Sea to Backwater Journey',
    summary:
      'Pair two nights at Solis Cove in South Goa with three nights at Kaveri Drift in Kerala and receive private airport transfers on both legs.',
    validity: 'Year-round direct enquiries',
    discountText: 'Complimentary transfers',
    applicableSlug: 'kaveri-drift-kerala',
    applicableName: 'Solis Cove & Kaveri Drift',
  },
  {
    id: 'early-season',
    label: 'Advance Booking',
    title: 'Reserve 45 Days Early',
    summary:
      'Plan ahead for Udaipur, Manali, or Jaisalmer peak evenings and unlock 16% off our flexible rate plus one complimentary spa ritual.',
    validity: 'Limited suites per month',
    discountText: '16% off + spa credit',
    applicableSlug: 'mewar-terrace-udaipur',
    applicableName: 'Udaipur, Manali & Jaisalmer',
  },
];

export const DESTINATIONS = Array.from(new Set(RESORTS.map((r) => r.destination)));
export const STAY_TYPES: StayType[] = [
  'Coastal',
  'Backwater',
  'Heritage',
  'Forest',
  'Mountain',
  'Desert',
];
export const MAX_PRICE = Math.max(...RESORTS.map((r) => r.pricePerNight));
export const MIN_PRICE = Math.min(...RESORTS.map((r) => r.pricePerNight));

export function getResortBySlug(slug: string): Resort | undefined {
  return RESORTS.find((r) => r.slug === slug);
}
