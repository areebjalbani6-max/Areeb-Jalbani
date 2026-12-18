import { HMA_CONTACT_NUMBER, HMA_LOGO_PATH, type PolicyType } from '../data/hmaData';
import type { CollectionRoute } from './CollectionPage';

interface FooterProps {
  isOwnerLoggedIn: boolean;
  onNavigateHome: () => void;
  onOpenCollection: (route: CollectionRoute) => void;
  onOpenContact: () => void;
  onOpenPolicy: (policy: PolicyType) => void;
  onOpenOwnerLogin: () => void;
}

export function Footer({
  isOwnerLoggedIn,
  onNavigateHome,
  onOpenCollection,
  onOpenContact,
  onOpenPolicy,
  onOpenOwnerLogin,
}: FooterProps) {
  return (
    <footer className="border-t border-[#E5E5E5] bg-white py-10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2.5 font-serif text-lg font-semibold tracking-[0.18em] text-[#111111]"
          >
            <img
              src={HMA_LOGO_PATH}
              alt="HMA Monogram"
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-md object-contain bg-[#241206] border border-[#4A3628]"
            />
            <span>HMA</span>
          </button>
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
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#111111] transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                season: 'Winter',
                category: 'All',
                title: 'Winter Collection',
                subtitle: 'Fall / Winter Apparel',
              })
            }
            className="hover:text-[#111111] transition-colors"
          >
            Winter
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                season: 'Summer',
                category: 'All',
                title: 'Summer Collection',
                subtitle: 'Warm-Weather Apparel',
              })
            }
            className="hover:text-[#111111] transition-colors"
          >
            Summer
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                season: 'Winter',
                category: 'Jackets & Sweater',
                title: 'Jackets & Sweater',
                subtitle: 'Outerwear & Heavy Knits',
              })
            }
            className="hover:text-[#111111] transition-colors"
          >
            Jackets &amp; Sweater
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                category: 'Polos',
                title: 'Polos',
                subtitle: 'Knit & Collar Essentials',
              })
            }
            className="hover:text-[#111111] transition-colors"
          >
            Polos
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                season: 'Summer',
                category: 'T-Shirts',
                title: 'T-Shirts',
                subtitle: 'Heavyweight & Supima Tees',
              })
            }
            className="hover:text-[#111111] transition-colors"
          >
            T-Shirts
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                season: 'Winter',
                category: 'Bottoms',
                title: 'Bottoms',
                subtitle: 'Pleated Trousers & Chinos',
              })
            }
            className="hover:text-[#111111] transition-colors"
          >
            Bottoms
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenCollection({
                department: 'MEN',
                season: 'Footwear',
                category: 'Shoes',
                title: 'Shoes',
                subtitle: 'Loafers, Boots & Everyday Leather',
              })
            }
            className="hover:text-[#111111] transition-colors"
          >
            Shoes
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="hover:text-[#111111] transition-colors"
          >
            Contact
          </button>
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
