/**
 * Central image slot registry for Dinesh Acrylic House.
 * Drop your custom studio photography paths into the values below
 * or preview replacements live using the Admin Photo Switcher in the footer.
 */
export const PRODUCT_IMAGES: Record<ProductImageSlot, string> = {
  'gold-mirror.jpg': '',
  'pvc-sunboard.jpg': '',
  'clear-cast-acrylic.jpg': '',
  'multicolor-acrylic.jpg': '',
  'polycarbonate-sheet.jpg': '',
  'light-diffuser.jpg': '',
  'eva-sheets.jpg': '',
  'pvc-sheet.jpg': '',
};

export type ProductImageSlot =
  | 'gold-mirror.jpg'
  | 'pvc-sunboard.jpg'
  | 'clear-cast-acrylic.jpg'
  | 'multicolor-acrylic.jpg'
  | 'polycarbonate-sheet.jpg'
  | 'light-diffuser.jpg'
  | 'eva-sheets.jpg'
  | 'pvc-sheet.jpg';

export const BUSINESS_INFO = {
  brandShort: 'DAH',
  brandName: 'DINESH ACRYLIC HOUSE',
  legalName: 'Dinesh Acrylic LLP',
  website: 'dineshacrylicllp.in',
  phoneDisplay: '+91 98101 19505',
  phoneRaw: '919810119505',
  landline: '011-46019505',
  gst: '07ABBPY2824J1ZF',
  hours: 'Monday – Saturday, 10:00 AM – 7:00 PM',
  hoursClosed: 'Sunday Closed',
  branches: [
    {
      id: 'delhi',
      label: 'Main Branch — New Delhi',
      city: 'New Delhi',
      hubName: 'Paharganj Hub',
      address:
        '2976, Gali Number 3, Bazar Sangatrashan, Chuna Mandi, Paharganj, New Delhi, Delhi 110055',
      mapQuery: '2976 Gali Number 3 Bazar Sangatrashan Chuna Mandi Paharganj New Delhi 110055',
      features: 'Full Sheet Stock · Same-Day CNC & Laser Cut · Pickup Desk',
    },
    {
      id: 'neemrana',
      label: 'Rajasthan Branch — Neemrana',
      city: 'Neemrana, Alwar',
      hubName: 'RIICO Industrial Hub',
      address:
        'Shop No. 2, Subh Laxmi Complex, RIICO Industrial Area, Near Hanuman Market Subzi Mandi, Neemrana, Alwar, Rajasthan',
      mapQuery: 'Subh Laxmi Complex RIICO Industrial Area Neemrana Alwar Rajasthan',
      features: 'Industrial Bulk Dispatch · OEM Supply · Highway Freight Access',
    },
  ],
  trustSignals: [
    { label: '5.0★ Google Rating', detail: 'Delhi & Neemrana Verified' },
    { label: 'IndiaMART Trust Seal', detail: 'Verified Supplier' },
    { label: 'Payment Protected', detail: 'Safe B2B & Retail Orders' },
    { label: '95% Response Rate', detail: 'Fast Quote Turnaround' },
  ],
} as const;

export interface HeroFinish {
  id: string;
  name: string;
  shortName: string;
  watermark: string;
  imageSlot: ProductImageSlot;
  accentHex: string;
  glowRgba: string;
  secondaryGlowRgba: string;
  surfaceGradient: string;
  edgeColor: string;
  edgeHighlight: string;
  thickness: string;
  clarity: string;
  finishLabel: string;
  priceLabel: string;
  categoryKey: CalcCategoryKey;
  swatchHex: string;
  description: string;
  isMirror?: boolean;
  isTransparent?: boolean;
}

export const HERO_FINISHES: HeroFinish[] = [
  {
    id: 'gold-mirror',
    name: 'Royal Gold Mirror',
    shortName: 'Gold Mirror',
    watermark: 'GOLD MIRROR',
    imageSlot: 'gold-mirror.jpg',
    accentHex: '#F2C14E',
    glowRgba: 'rgba(242, 193, 78, 0.28)',
    secondaryGlowRgba: 'rgba(180, 120, 18, 0.22)',
    surfaceGradient:
      'linear-gradient(135deg, #593e0c 0%, #c89626 18%, #fce69a 36%, #9b6f16 52%, #f4cb5d 70%, #6f4d0e 86%, #e7bc55 100%)',
    edgeColor: '#d49d27',
    edgeHighlight: '#fff1b8',
    thickness: '2 mm – 3 mm',
    clarity: '99.4% Reflection',
    finishLabel: 'Mirror Gold (PE Masked)',
    priceLabel: '₹50 / sq ft',
    categoryKey: 'acrylic-mirror',
    swatchHex: '#E5B43B',
    description:
      'High-gloss vacuum-metallized gold reflective face with scratch-protected masking film for signage, mandirs, and luxury interiors.',
    isMirror: true,
  },
  {
    id: 'clear-cast',
    name: 'Electric Cyan Clear Cast',
    shortName: 'Clear Cast',
    watermark: 'CAST ACRYLIC',
    imageSlot: 'clear-cast-acrylic.jpg',
    accentHex: '#22D3EE',
    glowRgba: 'rgba(34, 211, 238, 0.26)',
    secondaryGlowRgba: 'rgba(6, 118, 165, 0.24)',
    surfaceGradient:
      'linear-gradient(135deg, rgba(190, 245, 255, 0.34) 0%, rgba(255, 255, 255, 0.14) 28%, rgba(34, 211, 238, 0.22) 55%, rgba(165, 243, 252, 0.38) 78%, rgba(14, 116, 144, 0.25) 100%)',
    edgeColor: '#67e8f9',
    edgeHighlight: '#ecfeff',
    thickness: '1.5 mm – 25 mm',
    clarity: '92% Optical Trans.',
    finishLabel: '100% Virgin Cast',
    priceLabel: 'Wholesale Rate',
    categoryKey: 'clear-cast',
    swatchHex: '#22D3EE',
    description:
      'Water-clear virgin MMA cast acrylic engineered for museum displays, illuminated signage, machine guards, and bubble-free laser edges.',
    isTransparent: true,
  },
  {
    id: 'ember-ruby',
    name: 'Ember Ruby Red',
    shortName: 'Ruby Red',
    watermark: 'RUBY ACRYLIC',
    imageSlot: 'multicolor-acrylic.jpg',
    accentHex: '#FB7185',
    glowRgba: 'rgba(225, 29, 72, 0.28)',
    secondaryGlowRgba: 'rgba(136, 19, 55, 0.25)',
    surfaceGradient:
      'linear-gradient(135deg, #4c0519 0%, #be123c 25%, #fb7185 45%, #881337 64%, #e11d48 82%, #3f0415 100%)',
    edgeColor: '#f43f5e',
    edgeHighlight: '#fecdd3',
    thickness: '2 mm – 12 mm',
    clarity: 'Deep Jewel Gloss',
    finishLabel: 'Translucent & Opaque',
    priceLabel: 'Bulk Rates',
    categoryKey: 'colored-acrylic',
    swatchHex: '#E11D48',
    description:
      'Rich pigment-through cast acrylic with glowing laser-cut crimson edges built for backlit brand letters and architectural partitions.',
  },
  {
    id: 'volt-emerald',
    name: 'Neon Emerald Green',
    shortName: 'Emerald Green',
    watermark: 'NEON EMERALD',
    imageSlot: 'multicolor-acrylic.jpg',
    accentHex: '#34D399',
    glowRgba: 'rgba(16, 185, 129, 0.26)',
    secondaryGlowRgba: 'rgba(6, 95, 70, 0.24)',
    surfaceGradient:
      'linear-gradient(135deg, #022c22 0%, #059669 24%, #6ee7b7 44%, #065f46 66%, #10b981 84%, #03221a 100%)',
    edgeColor: '#34d399',
    edgeHighlight: '#d1fae5',
    thickness: '2 mm – 10 mm',
    clarity: 'Fluorescent Edge',
    finishLabel: 'UV-Stabilized Gloss',
    priceLabel: 'Bulk Rates',
    categoryKey: 'colored-acrylic',
    swatchHex: '#10B981',
    description:
      'Vibrant fluorescent-edge emerald acrylic that captures ambient daylight for retail displays, trophies, and LED-accented panels.',
  },
  {
    id: 'midnight-violet',
    name: 'Midnight Violet',
    shortName: 'Midnight Violet',
    watermark: 'POLYCARBONATE',
    imageSlot: 'polycarbonate-sheet.jpg',
    accentHex: '#A78BFA',
    glowRgba: 'rgba(139, 92, 246, 0.28)',
    secondaryGlowRgba: 'rgba(76, 29, 149, 0.25)',
    surfaceGradient:
      'linear-gradient(135deg, #1e1b4b 0%, #6d28d9 25%, #c4b5fd 46%, #4c1d95 66%, #7c3aed 85%, #171238 100%)',
    edgeColor: '#a78bfa',
    edgeHighlight: '#ede9fe',
    thickness: '2 mm – 16 mm',
    clarity: 'High Impact Satin',
    finishLabel: 'Cast & Solid Grade',
    priceLabel: 'Wholesale Rate',
    categoryKey: 'polycarbonate',
    swatchHex: '#8B5CF6',
    description:
      'Ultra-deep violet optical finish combining architectural elegance with weather-resistant durability for interiors and signage.',
  },
];

export const PRODUCT_CATEGORIES = [
  'All',
  'Acrylic Sheet',
  'Mirror Sheet',
  'Polycarbonate Sheet',
  'Sun Board Sheet',
  'PVC Sheet',
  'Eva Sheets',
  'Light Diffuser Sheet',
] as const;

export type ProductCategoryFilter = (typeof PRODUCT_CATEGORIES)[number];

export type VisualVariant =
  | 'gold-mirror'
  | 'pvc-sunboard'
  | 'clear-cast'
  | 'multicolor'
  | 'polycarbonate'
  | 'pvc-sheet'
  | 'light-diffuser'
  | 'eva-sheets';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategoryFilter, 'All'>;
  imageSlot: ProductImageSlot;
  visualVariant: VisualVariant;
  priceText: string;
  priceNote: string;
  badge: string;
  specs: { label: string; value: string }[];
  calcCategory: CalcCategoryKey;
  defaultThickness: string;
  defaultColor: string;
  summary: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'acrylic-gold-mirror',
    name: 'Acrylic Golden Mirror Sheets',
    category: 'Mirror Sheet',
    imageSlot: 'gold-mirror.jpg',
    visualVariant: 'gold-mirror',
    priceText: '₹50 / sq ft',
    priceNote: 'Standard 4×6 ft (₹1,200 / sheet est.)',
    badge: 'Best Seller',
    specs: [
      { label: 'Thickness', value: '2 mm' },
      { label: 'Color', value: 'Gold Mirror' },
      { label: 'Sheet Size', value: '4×6 ft' },
    ],
    calcCategory: 'acrylic-mirror',
    defaultThickness: '2mm',
    defaultColor: '#E5B43B',
    summary:
      'Flawless reflective gold coating with shatter-resistant acrylic core and protective masking film for laser cutting.',
  },
  {
    id: 'pvc-sunboard-8ft',
    name: '8 Feet PVC Sunboard Sheet',
    category: 'Sun Board Sheet',
    imageSlot: 'pvc-sunboard.jpg',
    visualVariant: 'pvc-sunboard',
    priceText: '₹250 / Sheet',
    priceNote: 'Commercial Signage Grade',
    badge: 'Ready Stock',
    specs: [
      { label: 'Thickness', value: '3 mm' },
      { label: 'Color', value: 'Matte White' },
      { label: 'Usage', value: 'Commercial' },
    ],
    calcCategory: 'pvc-sunboard',
    defaultThickness: '3mm',
    defaultColor: '#F4F4F6',
    summary:
      'Ultra-flat rigid white foam board ideal for UV flatbed printing, retail branding, exhibition stands, and wall cladding.',
  },
  {
    id: 'crystal-clear-cast',
    name: 'Crystal Clear Cast Acrylic Sheet',
    category: 'Acrylic Sheet',
    imageSlot: 'clear-cast-acrylic.jpg',
    visualVariant: 'clear-cast',
    priceText: 'Wholesale Price',
    priceNote: 'Direct factory slab pricing',
    badge: 'Laser Grade',
    specs: [
      { label: 'Thickness', value: '1.5 mm – 25 mm' },
      { label: 'Clarity', value: '92% Optical' },
      { label: 'Grade', value: '100% Virgin Cast' },
    ],
    calcCategory: 'clear-cast',
    defaultThickness: '5mm',
    defaultColor: '#22D3EE',
    summary:
      'Zero-yellowing UV-resistant transparent cast acrylic that flame-polishes cleanly for enclosures, displays, and furniture.',
  },
  {
    id: 'multi-color-cast',
    name: 'Multi-Color Cast Acrylic Sheets',
    category: 'Acrylic Sheet',
    imageSlot: 'multicolor-acrylic.jpg',
    visualVariant: 'multicolor',
    priceText: 'Bulk Rates',
    priceNote: '100+ stock shades ready',
    badge: 'Custom Cut',
    specs: [
      { label: 'Range', value: '100+ Shades' },
      { label: 'Finish', value: 'Gloss & Matte' },
      { label: 'Cut', value: 'CNC / Laser Ready' },
    ],
    calcCategory: 'colored-acrylic',
    defaultThickness: '3mm',
    defaultColor: '#E11D48',
    summary:
      'Full spectrum translucent, fluorescent, pastel, and opaque colored sheets engineered for 3D signage and retail interiors.',
  },
  {
    id: 'polycarbonate-sheets',
    name: 'Polycarbonate Sheets',
    category: 'Polycarbonate Sheet',
    imageSlot: 'polycarbonate-sheet.jpg',
    visualVariant: 'polycarbonate',
    priceText: 'Wholesale Price',
    priceNote: 'Multi-wall & Solid Compact',
    badge: 'High Impact',
    specs: [
      { label: 'Types', value: 'Twinwall & Solid' },
      { label: 'Impact', value: '250× Glass Strength' },
      { label: 'Coat', value: 'UV Protected' },
    ],
    calcCategory: 'polycarbonate',
    defaultThickness: '5mm',
    defaultColor: '#67E8F9',
    summary:
      'Virtually unbreakable roofing, skylight, canopy, and industrial safety glazing sheets engineered for extreme weather.',
  },
  {
    id: 'pvc-rigid-flexible',
    name: 'PVC Rigid & Flexible Sheets',
    category: 'PVC Sheet',
    imageSlot: 'pvc-sheet.jpg',
    visualVariant: 'pvc-sheet',
    priceText: 'Wholesale Price',
    priceNote: 'Industrial & Signage Supply',
    badge: 'Waterproof',
    specs: [
      { label: 'Grade', value: 'Rigid & Flexible' },
      { label: 'Resistance', value: 'Chemical & Moisture' },
      { label: 'Usage', value: 'Signage & Fab.' },
    ],
    calcCategory: 'pvc-sunboard',
    defaultThickness: '5mm',
    defaultColor: '#CBD5E1',
    summary:
      'Flame-retardant, waterproof industrial PVC panels built for fabrication tanks, electrical insulation, and outdoor displays.',
  },
  {
    id: 'light-diffuser-sheets',
    name: 'Light Diffuser Sheets',
    category: 'Light Diffuser Sheet',
    imageSlot: 'light-diffuser.jpg',
    visualVariant: 'light-diffuser',
    priceText: 'Wholesale Price',
    priceNote: 'Hotspot-free illumination',
    badge: 'LED Ready',
    specs: [
      { label: 'Glow', value: 'Uniform Diffusion' },
      { label: 'Finish', value: 'Opal / Frosted' },
      { label: 'Usage', value: 'Backlit Signage' },
    ],
    calcCategory: 'diffuser',
    defaultThickness: '3mm',
    defaultColor: '#FFFBEB',
    summary:
      'Optical micro-textured diffuser panels designed to eliminate LED bulb hotspots across ceilings, lightboxes, and signage.',
  },
  {
    id: 'eva-sheets',
    name: 'EVA Sheets',
    category: 'Eva Sheets',
    imageSlot: 'eva-sheets.jpg',
    visualVariant: 'eva-sheets',
    priceText: 'Bulk Rates',
    priceNote: 'Custom density & rolls',
    badge: 'Multi-Color',
    specs: [
      { label: 'Material', value: 'Closed-Cell Foam' },
      { label: 'Colors', value: 'Vibrant Spectrum' },
      { label: 'Usage', value: 'Craft & Packaging' },
    ],
    calcCategory: 'eva-foam',
    defaultThickness: '3mm',
    defaultColor: '#FB923C',
    summary:
      'Flexible, shock-absorbing EVA foam sheets in vivid colors for protective packaging inserts, footwear, and craft die-cuts.',
  },
];

export interface ThicknessSpec {
  mm: string;
  numeric: number;
  label: string;
  edgePx: number;
  clarity: string;
  useCase: string;
  multiplier: number;
}

export const THICKNESS_SPECS: ThicknessSpec[] = [
  {
    mm: '2mm',
    numeric: 2,
    label: '2 mm',
    edgePx: 5,
    clarity: '99% Flat Mirror / Flex',
    useCase: 'Gold mirror art, wall decals, menu holders & slim frames',
    multiplier: 1.0,
  },
  {
    mm: '3mm',
    numeric: 3,
    label: '3 mm',
    edgePx: 8,
    clarity: '92% Optical Cast',
    useCase: '3D signage letters, LED lightboxes, trophies & displays',
    multiplier: 1.38,
  },
  {
    mm: '5mm',
    numeric: 5,
    label: '5 mm',
    edgePx: 12,
    clarity: '91.5% Edge-Polished',
    useCase: 'Partitions, shelves, retail counters & laser-cut panels',
    multiplier: 2.15,
  },
  {
    mm: '8mm',
    numeric: 8,
    label: '8 mm',
    edgePx: 18,
    clarity: '90.8% Heavy Duty',
    useCase: 'Architectural dividers, nameplates & structural glazing',
    multiplier: 3.25,
  },
  {
    mm: '10mm',
    numeric: 10,
    label: '10 mm',
    edgePx: 22,
    clarity: '90.2% Architectural',
    useCase: 'Podiums, machine guards, museum cases & table tops',
    multiplier: 4.1,
  },
  {
    mm: '12mm',
    numeric: 12,
    label: '12 mm+',
    edgePx: 28,
    clarity: '89.5% Slab Grade',
    useCase: 'Luxury furniture, heavy awards & CNC-routed 3D logos (up to 25mm)',
    multiplier: 5.05,
  },
];

export type CalcCategoryKey =
  | 'acrylic-mirror'
  | 'clear-cast'
  | 'colored-acrylic'
  | 'pvc-sunboard'
  | 'polycarbonate'
  | 'diffuser'
  | 'eva-foam';

export interface CalcCategoryConfig {
  key: CalcCategoryKey;
  label: string;
  shortLabel: string;
  pricingMode: 'sqft' | 'sheet';
  baseRate2mmPerSqFt: number; // Used for sqft-based pricing
  baseSheetPrice3mm?: number; // Exact ₹250/sheet anchor for 3mm PVC Sunboard (8x4 ft)
  note: string;
  defaultSize: '4x6' | '8x4';
  availableColors: { name: string; hex: string }[];
}

export const CALC_CATEGORIES: CalcCategoryConfig[] = [
  {
    key: 'acrylic-mirror',
    label: 'Acrylic Mirror Sheet',
    shortLabel: 'Acrylic Mirror',
    pricingMode: 'sqft',
    baseRate2mmPerSqFt: 50, // Exact prompt anchor: ₹50 / sq ft for 2mm Gold Mirror
    note: 'Anchored at ₹50 / sq ft for 2 mm Gold Mirror (4×6 ft = ₹1,200).',
    defaultSize: '4x6',
    availableColors: [
      { name: 'Royal Gold', hex: '#E5B43B' },
      { name: 'Rose Gold', hex: '#E09F9D' },
      { name: 'Chrome Silver', hex: '#CBD5E1' },
      { name: 'Bronze Tint', hex: '#A97142' },
    ],
  },
  {
    key: 'pvc-sunboard',
    label: 'PVC Sunboard Sheet',
    shortLabel: 'PVC Sunboard',
    pricingMode: 'sheet',
    baseRate2mmPerSqFt: 7.8125,
    baseSheetPrice3mm: 250, // Exact prompt anchor: ₹250 / sheet for 3mm 8×4 ft White
    note: 'Anchored at ₹250 / sheet for 3 mm White (8×4 ft commercial grade).',
    defaultSize: '8x4',
    availableColors: [
      { name: 'Matte White', hex: '#F4F4F6' },
      { name: 'Jet Black', hex: '#27272A' },
      { name: 'Signal Grey', hex: '#94A3B8' },
    ],
  },
  {
    key: 'clear-cast',
    label: 'Crystal Clear Cast Acrylic',
    shortLabel: 'Clear Cast',
    pricingMode: 'sqft',
    baseRate2mmPerSqFt: 42,
    note: 'Estimated factory wholesale rate; final slab quote confirmed on WhatsApp.',
    defaultSize: '8x4',
    availableColors: [
      { name: 'Ice Clear', hex: '#22D3EE' },
      { name: 'Pure Crystal', hex: '#E2E8F0' },
      { name: 'Smoke Grey', hex: '#64748B' },
    ],
  },
  {
    key: 'colored-acrylic',
    label: 'Colored Cast Acrylic',
    shortLabel: 'Colored Acrylic',
    pricingMode: 'sqft',
    baseRate2mmPerSqFt: 48,
    note: 'Over 100+ stock colors including translucent, fluorescent & opaque.',
    defaultSize: '4x6',
    availableColors: [
      { name: 'Ember Ruby', hex: '#E11D48' },
      { name: 'Volt Emerald', hex: '#10B981' },
      { name: 'Midnight Violet', hex: '#8B5CF6' },
      { name: 'Amber Gold', hex: '#F59E0B' },
      { name: 'Cobalt Blue', hex: '#2563EB' },
    ],
  },
  {
    key: 'polycarbonate',
    label: 'Polycarbonate Sheet',
    shortLabel: 'Polycarbonate',
    pricingMode: 'sqft',
    baseRate2mmPerSqFt: 56,
    note: 'Available in Multi-wall (twinwall) and Solid UV-coated compact sheets.',
    defaultSize: '8x4',
    availableColors: [
      { name: 'Crystal Clear', hex: '#67E8F9' },
      { name: 'Ocean Blue', hex: '#0284C7' },
      { name: 'Bronze Smoke', hex: '#78350F' },
      { name: 'Opal White', hex: '#E5E7EB' },
    ],
  },
  {
    key: 'diffuser',
    label: 'Light Diffuser Sheet',
    shortLabel: 'Diffuser',
    pricingMode: 'sqft',
    baseRate2mmPerSqFt: 52,
    note: 'Optical hotspot-free LED diffusion grade for commercial lightboxes.',
    defaultSize: '4x6',
    availableColors: [
      { name: 'Opal Warm', hex: '#FFFBEB' },
      { name: 'Cool Milk White', hex: '#F8FAFC' },
      { name: 'Frosted Ice', hex: '#E0F2FE' },
    ],
  },
  {
    key: 'eva-foam',
    label: 'EVA Foam Sheet',
    shortLabel: 'EVA Foam',
    pricingMode: 'sqft',
    baseRate2mmPerSqFt: 28,
    note: 'Custom density foam sheets for packaging inserts, crafts & industrial gaskets.',
    defaultSize: '4x6',
    availableColors: [
      { name: 'Tangerine', hex: '#FB923C' },
      { name: 'Charcoal', hex: '#3F3F46' },
      { name: 'Teal Pulse', hex: '#14B8A6' },
      { name: 'Crimson', hex: '#EF4444' },
    ],
  },
];

export interface SavedBooking {
  id: string;
  createdAt: string;
  type: 'custom-cut' | 'quote' | 'cad-laser';
  customerName: string;
  phone: string;
  email: string;
  branch: 'delhi' | 'neemrana';
  pickupDate: string;
  pickupSlot: string;
  productLabel: string;
  thickness: string;
  colorName: string;
  dimensionsText: string;
  quantity: number;
  edgeFinish?: string;
  cadFileName?: string;
  estimatedTotal: number;
  notes?: string;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}
