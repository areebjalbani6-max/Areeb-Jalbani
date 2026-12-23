import { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, Search, X } from 'lucide-react';
import {
  PRODUCTS,
  type ProductItem,
} from '../data/hmaData';
import type { CollectionRoute } from './CollectionPage';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenCollection: (route: CollectionRoute) => void;
}

const CATEGORY_TARGETS: Array<{
  label: string;
  route: CollectionRoute;
}> = [
  {
    label: 'Jackets & Sweater',
    route: {
      season: 'Winter',
      category: 'Jackets & Sweater',
      title: 'Jackets & Sweater',
      subtitle: 'Outerwear & Heavy Knits',
    },
  },
  {
    label: 'Polos',
    route: {
      category: 'Polos',
      title: 'Polos',
      subtitle: 'Knit & Collar Essentials',
    },
  },
  {
    label: 'T-Shirts',
    route: {
      season: 'Summer',
      category: 'T-Shirts',
      title: 'T-Shirts',
      subtitle: 'Heavyweight & Supima Tees',
    },
  },
  {
    label: 'Bottoms',
    route: {
      season: 'Winter',
      category: 'Bottoms',
      title: 'Bottoms',
      subtitle: 'Pleated Trousers & Chinos',
    },
  },
  {
    label: 'Shoes',
    route: {
      department: 'MEN',
      season: 'Footwear',
      category: 'Shoes',
      title: 'Shoes',
      subtitle: 'Loafers, Boots & Everyday Leather',
    },
  },
];

export function SearchModal({
  open,
  onClose,
  onSelectProduct,
  onOpenCollection,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = PRODUCTS.filter((item) => {
    if (!trimmed) return true;
    const haystack = [
      item.name,
      item.category,
      item.season,
      item.description,
      item.fabric,
      item.priceFormatted,
      String(item.pricePkr),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(trimmed);
  });

  const matchingCategories = CATEGORY_TARGETS.filter((cat) =>
    !trimmed ? false : cat.label.toLowerCase().includes(trimmed),
  );

  const handleCategoryClick = (item: (typeof CATEGORY_TARGETS)[number]) => {
    onClose();
    onOpenCollection(item.route);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl border border-[#E5E5E5] bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#E5E5E5] bg-[#FAFAFA]">
          <Search className="w-4 h-4 text-[#111111] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products (e.g. Classic Black Utility Jacket)..."
            className="w-full bg-transparent text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 flex items-center justify-center text-[#555555] hover:text-[#111111] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5 space-y-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666] mb-3">
              {trimmed ? `Products (${matchingProducts.length})` : 'Available Products'}
            </p>

            {matchingProducts.length > 0 ? (
              <div className="space-y-2.5">
                {matchingProducts.map((product) => {
                  const leadPhoto = product.images[0]?.src ?? null;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="w-full flex items-center gap-4 p-3 border border-[#E5E5E5] bg-white hover:border-[#111111] text-left transition-colors"
                    >
                      <div className="w-14 h-16 bg-[#F5F4F1] border border-[#E5E5E5] flex items-center justify-center shrink-0 overflow-hidden">
                        {leadPhoto ? (
                          <img
                            src={leadPhoto}
                            alt={product.name}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <ImageIcon className="w-4 h-4 text-[#999999]" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] uppercase tracking-[0.1em] text-[#7A6345]">
                          {product.season} · {product.category}
                        </p>
                        <p className="font-sans text-sm font-bold text-[#111111] truncate">
                          {product.name}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-0.5 font-sans tabular-nums">
                          {product.originalPriceFormatted && (
                            <span className="text-[11px] text-[#888888] line-through">
                              {product.originalPriceFormatted}
                            </span>
                          )}
                          <span className="text-xs font-semibold text-[#111111]">
                            {product.priceFormatted}
                          </span>
                          {product.discountLabel && (
                            <span className="text-[10px] font-semibold uppercase text-red-700">
                              {product.discountLabel}
                            </span>
                          )}
                        </div>
                      </div>

                      <span className="text-xs font-semibold text-[#111111] shrink-0">
                        View →
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-[#666666] py-4">
                No products matched &ldquo;{query}&rdquo;.
              </p>
            )}
          </div>

          {matchingCategories.length > 0 && (
            <div className="pt-4 border-t border-[#E5E5E5]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#666666] mb-2.5">
                Categories
              </p>
              <div className="flex flex-wrap gap-2">
                {matchingCategories.map((cat) => (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className="px-3 py-1.5 border border-[#D4D4D4] bg-white text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
