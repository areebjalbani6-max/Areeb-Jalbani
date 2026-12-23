export type WinterCategory = 'All' | 'Jackets & Sweater' | 'Polos' | 'Bottoms';
export type SummerCategory = 'All' | 'Polos' | 'T-Shirts';

export type PolicyType = 'shipping' | 'exchange';

export interface CategorySlot {
  id: string;
  anchorId: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface PolicyDetails {
  id: PolicyType;
  label: string;
  title: string;
  highlight: string;
  points: string[];
}

export interface ProductImageSlot {
  label: string;
  src: string | null;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<WinterCategory, 'All'> | Exclude<SummerCategory, 'All'> | 'Shoes';
  season: 'Winter' | 'Summer' | 'Footwear';
  departments: Array<'MEN' | 'WOMEN'>;
  pricePkr: number;
  priceFormatted: string;
  originalPricePkr?: number;
  originalPriceFormatted?: string;
  discountLabel?: string;
  description: string;
  fabric: string;
  sizes: string[];
  soldOutSizes?: string[];
  sizeStock?: Record<string, number>;
  highlights?: string[];
  images: ProductImageSlot[];
}

export const HMA_LOGO_PATH = '/assets/aistudio/HMA_473be09d.png';
export const HERO_BANNER_PATH = '/assets/aistudio/Introspective_Editorial_Studio_Portrait_d4fe630c.png';
export const HMA_CHOCOLATE_HEX = '#301A0A';
export const HMA_CONTACT_NUMBER = '03342211901';
export const HMA_WHATSAPP_NUMBER = '923342211901';
export const FREE_DELIVERY_THRESHOLD = 5000;
export const STANDARD_DELIVERY_FEE = 250;

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${HMA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const HERO_CAMPAIGN = {
  eyebrow: 'HMA Clothing',
  headline: 'Effortless Style. Built to Endure.',
  introLineOne:
    'HMA Clothing brings together tailored silhouettes, natural fabrics, and refined everyday comfort for Men and Women across Pakistan.',
  introLineTwo:
    'Every piece is cut with clean proportion and durable craftsmanship—built to wear effortlessly across every season.',
};

export const BRAND_PILLARS = [
  {
    index: '01',
    label: 'Fabrication',
    value: 'Natural Weaves',
    detail: 'Breathable linens, fine-gauge cottons, and structured wool blends.',
  },
  {
    index: '02',
    label: 'Silhouette',
    value: 'Measured Proportion',
    detail: 'Clean shoulder lines and effortless drape for daily wear.',
  },
  {
    index: '03',
    label: 'Identity',
    value: 'Refined Craft',
    detail: 'Zero loud branding—defined solely by cut, cloth, and finish.',
  },
  {
    index: '04',
    label: 'Service',
    value: 'Nationwide Pakistan COD',
    detail: 'Reliable courier delivery across Pakistan with 7-day exchange support.',
  },
];

export const WINTER_CATEGORIES: Array<CategorySlot & { id: Exclude<WinterCategory, 'All'> }> = [
  {
    id: 'Jackets & Sweater',
    anchorId: 'jackets-sweater',
    index: '01.',
    title: 'Jackets & Sweater',
    subtitle: 'Outerwear & Heavy Knits',
    description:
      'Structured overshirts, brushed twill jackets, and fine-gauge winter sweaters—ready for your garment photography.',
  },
  {
    id: 'Polos',
    anchorId: 'polos',
    index: '02.',
    title: 'Polos',
    subtitle: 'Knit & Collar Essentials',
    description:
      'Long-sleeve and open-collar pointelle polos cut for clean layering under outerwear.',
  },
  {
    id: 'Bottoms',
    anchorId: 'bottoms',
    index: '03.',
    title: 'Bottoms',
    subtitle: 'Pleated Trousers & Chinos',
    description:
      'Tailored wool-blend trousers and relaxed straight-cut bottoms with refined drape.',
  },
];

export const SUMMER_CATEGORIES: Array<CategorySlot & { id: Exclude<SummerCategory, 'All'> }> = [
  {
    id: 'Polos',
    anchorId: 'summer-polos',
    index: '01.',
    title: 'Polos',
    subtitle: 'Breathable Knit & Piqué',
    description:
      'Lightweight combed cotton and open-collar summer polos tailored for clean warm-weather structure.',
  },
  {
    id: 'T-Shirts',
    anchorId: 't-shirts',
    index: '02.',
    title: 'T-Shirts',
    subtitle: 'Heavyweight & Supima Tees',
    description:
      'Minimalist crew-neck and relaxed-fit t-shirts in dense, breathable cotton jersey—ready for your garment photography.',
  },
];

export const SHOES_CATEGORY: CategorySlot = {
  id: 'Shoes',
  anchorId: 'shoes',
  index: '01.',
  title: 'Shoes',
  subtitle: 'Loafers, Boots & Everyday Leather',
  description:
    'Clean-profile leather loafers, suede desert boots, and minimalist everyday footwear—ready for your product photography.',
};

export const POLICIES: Record<PolicyType, PolicyDetails> = {
  shipping: {
    id: 'shipping',
    label: 'Delivery Policy',
    title: 'Pakistan-Wide Delivery Policy',
    highlight: 'HMA sirf Pakistan ke andar fast aur reliable courier delivery faraham karta hai.',
    points: [
      'Delivery Coverage: Orders are shipped exclusively across all major cities and towns within Pakistan.',
      'Dispatch & Transit: Confirmed orders are dispatched within 24–48 business hours and arrive in 2–5 working days.',
      'Payment Method: Cash on Delivery (COD) is available nationwide so you can pay comfortably at your doorstep.',
      'Order Support: For delivery tracking or urgent dispatch queries, call or WhatsApp 03342211901.',
    ],
  },
  exchange: {
    id: 'exchange',
    label: 'Exchange Policy',
    title: '7-Day Exchange Policy',
    highlight: 'Delivery ke 7 din ke andar aap apna item asani se exchange kar sakte hain.',
    points: [
      '7-Day Window: Exchange requests are accepted within 7 days from the date your order is delivered.',
      'Item Condition: Garments must be unworn, unwashed, and returned in original packaging with all HMA tags intact.',
      'Size or Piece Exchange: If the size or fit is not right, you can smoothly exchange it for another size or an item of equal value.',
      'Simple Process: Message us on WhatsApp or call 03342211901 with your order details and our team will assist you right away.',
      'Sale Items Note: Exchanges during promotional sales are subject to available size stock.',
    ],
  },
};

export const WOMEN_SHOWCASE_SLOTS: Array<{ id: string; title: string; subtitle: string }> = [
  { id: 'Jackets & Sweater', title: 'Jackets & Sweater', subtitle: 'Outerwear & Knitwear' },
  { id: 'Polos', title: 'Polos', subtitle: 'Knit & Collar Essentials' },
  { id: 'T-Shirts', title: 'T-Shirts', subtitle: 'Everyday Cotton Tees' },
  { id: 'Bottoms', title: 'Bottoms', subtitle: 'Tailored Trousers' },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'classic-black-utility-jacket',
    name: 'Classic Black Utility Jacket',
    category: 'Jackets & Sweater',
    season: 'Winter',
    departments: ['MEN'],
    pricePkr: 4199,
    priceFormatted: 'Rs. 4,199',
    originalPricePkr: 5999,
    originalPriceFormatted: 'Rs. 5,999',
    discountLabel: '30% OFF',
    description:
      'Structured matte-black winter utility jacket featuring crisp utility pockets, clean collar tailoring, and a relaxed everyday drape built for cold-weather layering.',
    fabric: 'Heavyweight brushed cotton-twill outer with smooth interior lining',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: ['S', 'M', 'XL'],
    sizeStock: { S: 0, M: 0, L: 1, XL: 0 },
    highlights: [
      'Structured point collar & dual chest flap pockets',
      'Contrast matte-ivory snap button closure',
      'Tailored straight hem for clean winter layering',
    ],
    images: [
      { label: 'Front View', src: '/assets/products/classic-black-utility-jacket-1.jpg' },
      { label: 'Side Profile', src: '/assets/products/classic-black-utility-jacket-2.jpg' },
      { label: 'Detail Look', src: '/assets/products/classic-black-utility-jacket-3.jpg' },
      { label: 'Studio Fit', src: '/assets/products/classic-black-utility-jacket-4.jpg' },
    ],
  },
  {
    id: 'ivory-pleated-trouser',
    name: 'CREAM MODERN SIDE TAB GHURKA PANTS',
    category: 'Bottoms',
    season: 'Winter',
    departments: ['MEN'],
    pricePkr: 2799,
    priceFormatted: 'Rs. 2,799',
    originalPricePkr: 3999,
    originalPriceFormatted: 'Rs. 3,999',
    discountLabel: '30% OFF',
    description:
      'Crisp cream modern single-pleat Gurkha pants crafted with a structured high-rise waistband, brushed metal side-tab buckle detail, and a clean tapered straight leg.',
    fabric: 'Breathable structured cotton-twill blend with soft interior waistband finish',
    sizes: ['30', '32', '34', '36', '38'],
    soldOutSizes: [],
    highlights: [
      'Single front pleats with clean tailored leg drape',
      'Adjustable metal side-tab & center clasp waistband',
      'Dual buttoned welt back pockets & crisp straight hem',
    ],
    images: [
      { label: 'Side Profile', src: '/assets/products/ivory-pleated-trouser-4.jpg' },
      { label: 'Full Front', src: '/assets/products/ivory-pleated-trouser-1.jpg' },
      { label: 'Waistband Detail', src: '/assets/products/ivory-pleated-trouser-2.jpg' },
      { label: 'Back View', src: '/assets/products/ivory-pleated-trouser-3.jpg' },
    ],
  },
  {
    id: 'maroon-relaxed-fit-polo-shirt',
    name: 'MAROON RELAXED FIT POLO SHIRT (MEN)',
    category: 'Polos',
    season: 'Summer',
    departments: ['MEN'],
    pricePkr: 2513,
    priceFormatted: 'Rs. 2,513',
    originalPricePkr: 3590,
    originalPriceFormatted: 'Rs. 3,590',
    discountLabel: '30% OFF',
    description:
      'Relaxed-fit deep maroon short-sleeve polo shirt in clean smooth solid cotton featuring an open camp collar, tonal maroon buttons down the front placket, and a crisp everyday drape.',
    fabric: 'Smooth plain solid cotton blend with soft matte finish',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: [],
    highlights: [
      'Clean smooth solid deep maroon cotton fabric',
      'Open camp collar with tonal maroon button-down placket',
      'Relaxed everyday fit tailored to pair with cream trousers',
    ],
    images: [
      { label: 'Side Profile', src: '/assets/products/maroon-clean-side.jpg' },
      { label: 'Front View', src: '/assets/products/maroon-clean-front.jpg' },
      { label: 'Collar Detail', src: '/assets/products/maroon-clean-detail.jpg' },
      { label: 'Back View', src: '/assets/products/maroon-clean-back.jpg' },
    ],
  },
  {
    id: 'navy-relaxed-fit-polo-shirt',
    name: 'NAVY RELAXED FIT POLO SHIRT (MEN)',
    category: 'Polos',
    season: 'Summer',
    departments: ['MEN'],
    pricePkr: 2513,
    priceFormatted: 'Rs. 2,513',
    originalPricePkr: 3590,
    originalPriceFormatted: 'Rs. 3,590',
    discountLabel: '30% OFF',
    description:
      'Relaxed-fit deep navy blue short-sleeve polo shirt in clean smooth solid cotton featuring an open camp collar, tonal navy buttons down the front placket, and a crisp everyday drape.',
    fabric: 'Smooth plain solid cotton blend with soft matte finish',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: [],
    highlights: [
      'Clean smooth solid deep navy cotton fabric',
      'Open camp collar with tonal navy button-down placket',
      'Relaxed everyday fit tailored to pair with cream trousers',
    ],
    images: [
      { label: 'Side Profile', src: '/assets/products/navy-deep-side.jpg' },
      { label: 'Front View', src: '/assets/products/navy-deep-front.jpg' },
      { label: 'Collar Detail', src: '/assets/products/navy-deep-detail.jpg' },
      { label: 'Back View', src: '/assets/products/navy-deep-back.jpg' },
    ],
  },
  {
    id: 'women-brown-long-sleeve-polo',
    name: 'BROWN LONG SLEEVE POLO (WOMEN)',
    category: 'Polos',
    season: 'Winter',
    departments: ['WOMEN'],
    pricePkr: 2793,
    priceFormatted: 'Rs. 2,793',
    originalPricePkr: 3990,
    originalPriceFormatted: 'Rs. 3,990',
    discountLabel: '30% OFF',
    description:
      'Relaxed deep chocolate-brown long-sleeve polo sweatshirt featuring a soft fold-over collar, 3-button front placket, dropped shoulders, ribbed cuffs, and subtle side slits for effortless everyday winter styling.',
    fabric: 'Soft heavyweight brushed cotton fleece with smooth matte finish',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOutSizes: [],
    highlights: [
      'Deep chocolate-brown smooth brushed cotton fleece',
      'Relaxed dropped shoulders with 3-button collar placket',
      'Ribbed sleeve cuffs and clean straight hem with side slits',
    ],
    images: [
      { label: 'Front View', src: '/assets/products/women-brown-polo-1.jpg' },
      { label: 'Side Profile', src: '/assets/products/women-brown-polo-2.jpg' },
      { label: 'Collar Detail', src: '/assets/products/women-brown-polo-3.jpg' },
      { label: 'Back View', src: '/assets/products/women-brown-polo-4.jpg' },
    ],
  },
];

