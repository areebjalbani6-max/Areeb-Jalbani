import {
  HMA_CONTACT_NUMBER,
  HMA_LOGO_PATH,
  type PolicyType,
  type SummerCategory,
  type WinterCategory,
} from '../data/hmaData';

interface FooterProps {
  isOwnerLoggedIn: boolean;
  onSelectWinterCategory: (category: WinterCategory) => void;
  onSelectSummerCategory: (category: SummerCategory) => void;
  onOpenPolicy: (policy: PolicyType) => void;
  onOpenOwnerLogin: () => void;
}

export function Footer({
  isOwnerLoggedIn,
  onSelectWinterCategory,
  onSelectSummerCategory,
  onOpenPolicy,
  onOpenOwnerLogin,
}: FooterProps) {
  const jumpToWinterCategory = (category: WinterCategory) => {
    onSelectWinterCategory(category);
    const el = document.getElementById('winter');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToSummerCategory = (category: SummerCategory) => {
    onSelectSummerCategory(category);
    const el = document.getElementById('summer');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E5E5E5] bg-white py-10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 font-serif text-lg font-semibold tracking-[0.18em] text-[#111111]"
          >
            <img
              src={HMA_LOGO_PATH}
              alt="HMA Monogram"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-md object-contain bg-[#241206] border border-[#4A3628]"
            />
            <span>HMA</span>
          </a>
          <span aria-hidden="true" className="text-[#D4D4D4]">
            ·
          </span>
          <p className="text-xs text-[#666666]">© 2026 HMA Clothing. All rights reserved.</p>
          <span aria-hidden="true" className="text-[#D4D4D4]">
            ·
          </span>
          <a
            href={`tel:${HMA_CONTACT_NUMBER}`}
            className="text-xs font-sans tabular-nums tracking-wide font-semibold text-[#111111] hover:text-[#7A6345] transition-colors"
          >
            {HMA_CONTACT_NUMBER}
          </a>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#555555]"
        >
          <a href="#home" className="hover:text-[#111111] transition-colors">
            Home
          </a>
          <button
            type="button"
            onClick={() => jumpToWinterCategory('All')}
            className="hover:text-[#111111] transition-colors"
          >
            Winter
          </button>
          <button
            type="button"
            onClick={() => jumpToSummerCategory('All')}
            className="hover:text-[#111111] transition-colors"
          >
            Summer
          </button>
          <button
            type="button"
            onClick={() => jumpToWinterCategory('Jackets & Sweater')}
            className="hover:text-[#111111] transition-colors"
          >
            Jackets &amp; Sweater
          </button>
          <button
            type="button"
            onClick={() => jumpToWinterCategory('Polos')}
            className="hover:text-[#111111] transition-colors"
          >
            Polos
          </button>
          <button
            type="button"
            onClick={() => jumpToSummerCategory('T-Shirts')}
            className="hover:text-[#111111] transition-colors"
          >
            T-Shirts
          </button>
          <button
            type="button"
            onClick={() => jumpToWinterCategory('Bottoms')}
            className="hover:text-[#111111] transition-colors"
          >
            Bottoms
          </button>
          <a href="#shoes" className="hover:text-[#111111] transition-colors">
            Shoes
          </a>
          <a href="#contact" className="hover:text-[#111111] transition-colors">
            Contact
          </a>
          <button
            type="button"
            onClick={() => onOpenPolicy('shipping')}
            className="hover:text-[#111111] transition-colors"
          >
            Delivery Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenPolicy('exchange')}
            className="hover:text-[#111111] transition-colors"
          >
            Exchange Policy
          </button>
          <button
            type="button"
            onClick={onOpenOwnerLogin}
            className="hover:text-[#111111] transition-colors"
          >
            {isOwnerLoggedIn ? 'Owner Overview' : 'Owner Login'}
          </button>
        </nav>
      </div>
    </footer>
  );
}
