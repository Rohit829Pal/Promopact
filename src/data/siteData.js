import credDeckImg from '../assets/cards/cred-executive-deck.jpg';
import heroLuxuryDeckImg from '../assets/cards/hero-luxury-deck.jpg';
import makemytripDeckImg from '../assets/cards/makemytrip-souvenir-deck.jpg';
import netflixDeckImg from '../assets/cards/netflix-promo-deck.jpg';
import royalEnfieldDeckImg from '../assets/cards/royal-enfield-deck.jpg';

export const HERO_IMAGE = heroLuxuryDeckImg;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Categories', href: '#categories' },
  { label: 'Featured Work', href: '#featured-work' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Enquire', href: '#enquiry' },
];

export const PRODUCT_CATEGORIES = [
  {
    id: 'premium',
    title: 'Premium Decks',
    suit: 'spade',
    tagline: 'Collector & luxury editions',
    description:
      'Refined playing card decks featuring crisp detailing, specialty finishes, and custom-crafted presentation boxes designed to leave a lasting impression.',
    highlights: ['Custom tuck & rigid boxes', 'Foil & tactile finishes', 'Full face customization'],
  },
  {
    id: 'promotional',
    title: 'Promotional Cards',
    suit: 'heart',
    tagline: 'Campaigns & brand activations',
    description:
      'High-impact branded card decks created for product launches, trade shows, festival promotions, and memorable customer giveaways.',
    highlights: ['Brand-matched artwork', 'Custom back & box branding', 'Event-ready packaging'],
  },
  {
    id: 'corporate',
    title: 'Corporate / Branded',
    suit: 'diamond',
    tagline: 'Executive & client gifting',
    description:
      'Thoughtful corporate gift decks tailored to your visual identity for client appreciation, employee milestones, and partner kits.',
    highlights: ['Logo & palette alignment', 'Gift box presentation', 'Consistent batch quality'],
  },
  {
    id: 'educational',
    title: 'Educational / Flash',
    suit: 'club',
    tagline: 'Learning & activity decks',
    description:
      'Custom flash cards, visual study aids, and interactive learning decks built for schools, trainers, publishers, and ed-tech brands.',
    highlights: ['Clear legible typography', 'Rounded corner handling', 'Custom deck sizes'],
  },
  {
    id: 'souvenir',
    title: 'Souvenir Decks',
    suit: 'spade',
    tagline: 'Travel, heritage & keepsakes',
    description:
      'Illustrated keepsake playing cards showcasing destinations, cultural motifs, museums, and hospitality experiences.',
    highlights: ['54 unique face artworks', 'Retail-ready display boxes', 'Rich color fidelity'],
  },
  {
    id: 'card-games',
    title: 'Poker & Card Games',
    suit: 'heart',
    tagline: 'Tabletop & specialty games',
    description:
      'Standard poker decks and bespoke tabletop card games engineered for smooth shuffling, reliable snap, and repeated play.',
    highlights: ['Smooth slip coatings', 'Custom game rules & inserts', 'Durable card stock'],
  },
];

export const STRENGTHS = [
  {
    id: 'print-quality',
    number: '01',
    title: 'Vibrant Print Quality',
    description:
      'Sharp line work, balanced ink density, and accurate brand color reproduction ensure every card face and back looks crisp across the entire deck.',
  },
  {
    id: 'custom-packaging',
    number: '02',
    title: 'Customized Designs & Packaging',
    description:
      'From bespoke card backs and illustrated court cards to custom tuck boxes and rigid gift cases, every element is tailored around your concept.',
  },
  {
    id: 'quality-materials',
    number: '03',
    title: 'Quality Card Materials',
    description:
      'Crafted with dependable playing-card board stocks and smooth protective coatings for clean shuffling, comfortable handling, and lasting durability.',
  },
  {
    id: 'bulk-capability',
    number: '04',
    title: 'Bulk-Order Capability',
    description:
      'Scalable manufacturing workflows built to support corporate gifting runs, national promotional campaigns, and institutional card distributions.',
  },
];

export const ENQUIRY_CATEGORIES = [
  'Premium Decks',
  'Promotional Cards',
  'Corporate / Branded',
  'Educational / Flash',
  'Souvenir Decks',
  'Poker & Card Games',
  'Custom / Multiple Categories',
];

export const FEATURED_DECKS = [
  {
    id: 'royal-enfield',
    title: 'Royal Enfield — Heritage Riders Deck',
    category: 'Corporate / Branded',
    enquiryCategory: 'Corporate / Branded',
    image: royalEnfieldDeckImg,
    alt: 'Custom charcoal and antique brass-gold embossed motorcycle heritage playing card deck and fanned Ace of Spades',
    summary:
      'Matte charcoal tuck box accented with metallic brass detailing and custom-illustrated Ace of Spades celebrating heritage motorcycling culture.',
  },
  {
    id: 'netflix',
    title: 'Netflix — Premiere Night Edition',
    category: 'Promotional',
    enquiryCategory: 'Promotional Cards',
    image: netflixDeckImg,
    alt: 'Crimson-red and matte obsidian geometric promotional playing card deck with rigid collector box',
    summary:
      'High-contrast obsidian and crimson collector packaging crafted for promotional launches, creator kits, and branded campaign giveaways.',
  },
  {
    id: 'makemytrip',
    title: 'MakeMyTrip — Cultural Routes Deck',
    category: 'Souvenir',
    enquiryCategory: 'Souvenir Decks',
    image: makemytripDeckImg,
    alt: 'Illustrated travel and architectural souvenir playing cards fanned beside a colorful printed tuck box',
    summary:
      'Vibrant travel-inspired deck featuring bespoke destination artwork across card faces and a retail-ready illustrated souvenir box.',
  },
  {
    id: 'cred',
    title: 'CRED — Executive Collector’s Deck',
    category: 'Premium',
    enquiryCategory: 'Premium Decks',
    image: credDeckImg,
    alt: 'Minimalist slate-black and brushed silver foil executive corporate gifting playing card deck and rigid box',
    summary:
      'Minimalist matte-black presentation box paired with brushed metallic accents for curated executive gifting and member editions.',
  },
];

