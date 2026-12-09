export type VehicleClassId = 'hatchback' | 'sedan' | 'suv';

export interface VehicleClassOption {
  id: VehicleClassId;
  label: string;
  shortLabel: string;
  examples: string;
  turnaround: string;
}

export interface DetailingService {
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  steps: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export interface VerifiedReview {
  id: string;
  author: string;
  rating: number;
  text: string;
  compact?: boolean;
}

export const STUDIO = {
  name: 'Royal Shine Detailing Studio',
  monogram: 'RS',
  rating: '5.0',
  reviewCount: 5,
  address: 'Street Number 62, Block A, Jinnah Garden, Islamabad, Pakistan',
  shortLocation: 'Block A, Jinnah Garden',
  streetLine: 'Street 62, Block A, Jinnah Garden',
  plusCode: 'H5FH+FV Islamabad, Pakistan',
  plusCodeShort: 'H5FH+FV Islamabad',
  hours: 'Open 24 Hours',
  hoursFull: 'Open 24 Hours (Mon–Sun)',
  phoneDisplay: '+92 345 9995065',
  phoneHref: 'tel:+923459995065',
  whatsappBase: 'https://wa.me/923459995065',
  identity: 'Women-Owned Studio · Islamabad',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Street+Number+62+Block+A+Jinnah+Garden+Islamabad+Pakistan',
  coordinates: {
    lat: 33.5736875,
    lng: 73.1796875,
  },
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_fortuner_studio_1796819763380.jpg',
  alt: 'Black Toyota Fortuner SUV freshly detailed with mirror-deep ceramic gloss inside Royal Shine Detailing Studio in Jinnah Garden, Islamabad',
  caption: 'Toyota Fortuner · Obsidian Ceramic Gloss',
};

export const NAV_SECTIONS = [
  {id: 'hero', index: '01', label: 'Hero'},
  {id: 'services', index: '02', label: 'Services'},
  {id: 'studio', index: '03', label: 'Studio'},
  {id: 'reviews', index: '04', label: 'Reviews'},
  {id: 'location', index: '05', label: 'Visit'},
] as const;

export const VEHICLE_CLASSES: VehicleClassOption[] = [
  {
    id: 'hatchback',
    label: 'Hatchback',
    shortLabel: 'Hatchback',
    examples: 'Alto / Cultus / Swift',
    turnaround: '2–5 hrs studio care',
  },
  {
    id: 'sedan',
    label: 'Sedan',
    shortLabel: 'Sedan',
    examples: 'Corolla / Civic / Yaris',
    turnaround: '3–6 hrs studio care',
  },
  {
    id: 'suv',
    label: 'SUV',
    shortLabel: 'SUV',
    examples: 'Fortuner / Sportage / Haval H6',
    turnaround: '4–8 hrs studio care',
  },
];

export const DETAILING_SERVICES: DetailingService[] = [
  {
    index: '01',
    title: 'Signature Exterior Detail & Deep Gloss',
    shortTitle: 'Exterior Detail',
    summary:
      'Decontamination wash, iron fallout removal, and hydrophobic sealant engineered to restore wet clarity after Islamabad dust and monsoon grime.',
    steps: [
      'pH-neutral snow foam pre-soak & two-bucket hand wash',
      'Clay bar decontamination & highway tar removal',
      'Deep alloy barrel, caliper & wheel-arch detailing',
      'Hydrophobic polymer gloss sealant & satin tyre dressing',
    ],
    image: '/src/assets/images/service_exterior_civic_1796819765788.jpg',
    imageAlt:
      'Metallic grey Honda Civic sedan after signature exterior detailing and gloss sealant at Royal Shine Detailing Studio in Jinnah Garden, Islamabad',
    imageCaption: 'Honda Civic · Signature Exterior Finish',
  },
  {
    index: '02',
    title: 'Complete Interior Sanitization & Restoration',
    shortTitle: 'Interior Restoration',
    summary:
      'Deep steam sanitization, odour elimination, and matte UV conditioning tailored for right-hand-drive Pakistani cabins.',
    steps: [
      'Dry-steam sanitization across AC vents, console & switches',
      'Deep hot-water fabric extraction & stain removal',
      'pH-balanced leather cleansing & non-greasy matte balm',
      'Antibacterial headliner, carpet & trunk detailing',
    ],
    image: '/src/assets/images/service_interior_rhd_1796819767482.jpg',
    imageAlt:
      'Right-hand drive Toyota Corolla sedan interior after complete cabin sanitization and leather restoration at Royal Shine Detailing Studio Islamabad',
    imageCaption: 'Right-Hand Drive Cabin · Matte Restoration',
  },
  {
    index: '03',
    title: 'Multi-Stage Paint Correction & Ceramic Shield',
    shortTitle: 'Paint Correction & Ceramic',
    summary:
      'Machine-levelled swirl and oxidation removal locked under a high-solids ceramic layer built to resist harsh UV and hard-water spotting.',
    steps: [
      'Clearcoat inspection under calibrated daylight LEDs',
      'Multi-stage rotary & dual-action swirl elimination',
      'IPA panel wipe for surgical surface bonding',
      'High-gloss ceramic shield application & infrared curing',
    ],
    image: '/src/assets/images/service_ceramic_correction_1796819767882.jpg',
    imageAlt:
      'Black Toyota Fortuner hood receiving multi-stage paint correction and ceramic coating at Royal Shine Detailing Studio in Islamabad',
    imageCaption: 'Toyota Fortuner · Multi-Stage Ceramic Shield',
  },
  {
    index: '04',
    title: 'Engine Bay Degreasing & Headlight Clarity',
    shortTitle: 'Engine Bay & Headlights',
    summary:
      'Sensor-safe engine bay restoration paired with multi-grit optical headlight resurfacing for sharp night visibility on Islamabad Expressway.',
    steps: [
      'Waterproof masking of alternator & sensitive harnesses',
      'Controlled steam degreasing & residue-free agitation',
      'Dry-touch OEM satin dressing for plastics & hoses',
      'Multi-stage headlight sanding, polishing & UV clear seal',
    ],
    image: '/src/assets/images/service_headlight_engine_1796819768825.jpg',
    imageAlt:
      'Crystal-clear restored Toyota LED headlight lens and degreased satin-dressed engine bay at Royal Shine Detailing Studio Islamabad',
    imageCaption: 'Toyota Bay & Optics · OEM Satin Clarity',
  },
];

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: 'lakki-marwat',
    author: 'Lakki Marwat',
    rating: 5,
    text: 'Excellent service and outstanding work! Very professional team, great attention to detail, and amazing results. Highly recommended for anyone looking for the best car detailing service.',
  },
  {
    id: 'hashir-khan',
    author: 'Hashir Khan',
    rating: 5,
    text: 'Mashallah! Excellent work, excellent service and excellent style. Special care is taken to keep the vehicles clean and beautiful.',
  },
  {
    id: 'javed-ali',
    author: 'Javed Ali',
    rating: 5,
    text: 'Good',
    compact: true,
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `${STUDIO.whatsappBase}?text=${encodeURIComponent(message)}`;
}
