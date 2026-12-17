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

export const HMA_LOGO_PATH = '/assets/aistudio/HMA_473be09d.png';
export const HMA_CONTACT_NUMBER = '03342211901';

export const HERO_CAMPAIGN = {
  eyebrow: 'HMA Clothing · Quiet Luxury Apparel',
  headline: 'Quiet tailoring. Built to endure.',
  subtitle:
    'HMA Clothing is an understated house for Men and Women focused on natural drape, refined proportion, and enduring restraint across Winter and Summer edits.',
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
    value: 'Understated Craft',
    detail: 'Zero loud branding—defined solely by cut, cloth, and finish.',
  },
  {
    index: '04',
    label: 'Service',
    value: 'Nationwide Pakistan COD',
    detail: 'Reliable courier delivery across Pakistan with 15-day exchange support.',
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
    title: '15-Day Exchange Policy',
    highlight: 'Sirf 15 din ke andar aap apna garment exchange kar sakte hain.',
    points: [
      '15-Day Window: Exchange requests are accepted strictly within 15 days from the date of delivery.',
      'Garment Condition: Items must be unworn, unwashed, and returned in original packaging with all HMA tags attached.',
      'Size & Piece Exchange: If the fit is not right, you can exchange for another size or piece of equal value within 15 days.',
      'How to Request: Contact our team at 03342211901 with your order reference to arrange your exchange.',
    ],
  },
};
