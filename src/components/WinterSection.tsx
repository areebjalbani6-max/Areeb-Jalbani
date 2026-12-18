import { useState } from 'react';
import { Eye, Image as ImageIcon, ShoppingBag, SlidersHorizontal, Star } from 'lucide-react';
import {
  PRODUCTS,
  WINTER_CATEGORIES,
  type ProductItem,
  type WinterCategory,
} from '../data/hmaData';
import { getAverageRating, getStatsForProduct, type ProductStats } from '../utils/productStats';
import type { ShopDepartment } from './Hero';

interface WinterSectionProps {
  activeCategory: WinterCategory;
  selectedDepartment: ShopDepartment;
  isOwnerLoggedIn: boolean;
  onSelectCategory: (category: WinterCategory) => void;
  productStats: Record<string, ProductStats>;
  onViewProduct: (product: ProductItem) => void;
}

const WINTER_TABS: WinterCategory[] = ['All', 'Jackets & Sweater', 'Polos', 'Bottoms'];
const AVAILABLE_SIZES = ['S', 'M', 'L', 'XL'] as const;
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'most-viewed' | 'best-selling';

export function WinterSection({
  activeCategory,
  selectedDepartment,
  isOwnerLoggedIn,
  onSelectCategory,
  productStats,
  onViewProduct,
}: WinterSectionProps) {
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size],
    );
  };

  const resetFilters = () => {
    setSelectedSizes([]);
    setMaxPrice(10000);
    onSelectCategory('All');
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedSizes.length > 0 || maxPrice < 10000 || activeCategory !== 'All';

  const visibleCategories =
    activeCategory === 'All'
      ? WINTER_CATEGORIES
      : WINTER_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const filteredProducts = PRODUCTS.filter((item) => {
    if (item.season !== 'Winter') return false;
    if (!item.departments.includes(selectedDepartment)) return false;
    if (activeCategory !== 'All' && item.category !== activeCategory) return false;
    if (item.pricePkr > maxPrice) return false;
    if (
      selectedSizes.length > 0 &&
      !selectedSizes.some((size) => item.sizes.includes(size))
    ) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.pricePkr - b.pricePkr;
    if (sortBy === 'price-desc') return b.pricePkr - a.pricePkr;
    if (sortBy === 'most-viewed') {
      return (
        getStatsForProduct(productStats, b.id).views -
        getStatsForProduct(productStats, a.id).views
      );
    }
    if (sortBy === 'best-selling' && isOwnerLoggedIn) {
      return (
        getStatsForProduct(productStats, b.id).bought -
        getStatsForProduct(productStats, a.id).bought
      );
    }
    return 0;
  });

  return (
    <section id="winter" className="py-14 md:py-20 border-b border-[#E5E5E5] bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#E5E5E5]">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7A6345] mb-2">
              {selectedDepartment} · Fall / Winter Collection
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#111111]">
              Winter
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Winter categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5F5F5] border border-[#E5E5E5] rounded-none self-start lg:self-auto"
          >
            {WINTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(tab)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#111111] ${
                    isSelected
                      ? 'bg-[#111111] text-white'
                      : 'text-[#555555] hover:text-[#111111]'
                  }`}
                >
                  {tab === 'All' ? 'All Winter' : tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* FITTED-style Shop Layout: Left Filters (Size S-XL + Single Price Range Rs. 0-10,000) & Right Ordered Product Grid */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-none border border-[#D4D4D4] bg-white text-xs font-semibold uppercase tracking-wider text-[#111111]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#111111]" />
              <span>Filters (Size &amp; Price)</span>
            </button>
            <span className="font-sans tabular-nums text-xs text-[#555555]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </span>
          </div>

          {/* Left Filter Sidebar */}
          <aside
            aria-label="Product filters"
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:block w-full lg:w-[248px] shrink-0 space-y-7 border border-[#E5E5E5] bg-[#FAFAFA] p-5 self-start`}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E5]">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]">
                Filter
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[11px] font-medium text-[#111111] hover:text-[#666666] underline underline-offset-4"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Size Filter: Vertical S, M, L, XL */}
            <div className="space-y-3 pb-6 border-b border-[#E5E5E5]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#555555]">
                Size
              </p>
              <div className="flex flex-col gap-2">
                {AVAILABLE_SIZES.map((size) => {
                  const active = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      aria-pressed={active}
                      className="flex items-center gap-2.5 py-1 text-left text-xs font-medium text-[#111111] hover:text-[#555555] transition-colors"
                    >
                      <span
                        className={`w-4 h-4 border flex items-center justify-center text-[10px] font-bold transition-colors ${
                          active
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-[#CCCCCC] bg-white text-transparent'
                        }`}
                      >
                        ✓
                      </span>
                      <span>{size}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Single Price Range Filter: Rs. 0 to Rs. 10,000 */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#555555]">
                Price Range
              </p>

              <p className="font-sans tabular-nums text-xs font-semibold text-[#111111]">
                Rs. 0 — Rs. {maxPrice.toLocaleString()}
              </p>

              <label className="block">
                <span className="sr-only">Filter price from Rs. 0 to Rs. 10,000</span>
                <input
                  type="range"
                  min={0}
                  max={10000}
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#111111] cursor-pointer"
                />
              </label>
            </div>
          </aside>

          {/* Right Product Grid Column */}
          <div className="flex-1 min-w-0">
            {/* Top Toolbar: Count + Sort */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="hidden lg:block font-sans tabular-nums text-xs text-[#555555]">
                Showing <strong className="text-[#111111]">{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
              </p>

              <div className="flex items-center gap-2 ml-auto">
                <label htmlFor="winter-sort" className="text-xs text-[#555555]">
                  Sort by:
                </label>
                <select
                  id="winter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="border border-[#D4D4D4] bg-white px-3 py-1.5 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="most-viewed">Most Viewed</option>
                  {isOwnerLoggedIn && <option value="best-selling">Best Selling (Owner)</option>}
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const stats = getStatsForProduct(productStats, product.id);
                  const avgRating = getAverageRating(stats);
                  const filledStars = Math.round(avgRating);
                  const singleLeadPhoto = product.images[0]?.src ?? null;

                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col border border-[#E5E5E5] bg-white hover:border-[#111111] transition-colors"
                    >
                      {/* Single Main Photo Only on Card (Click to view all 4 photos inside modal) */}
                      <button
                        type="button"
                        onClick={() => onViewProduct(product)}
                        className="relative aspect-[3/4] w-full bg-[#F5F4F1] border-b border-[#E5E5E5] overflow-hidden flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#111111]"
                      >
                        {singleLeadPhoto ? (
                          <img
                            src={singleLeadPhoto}
                            alt={product.name}
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        ) : (
                          <div className="px-6 text-center flex flex-col items-center gap-2.5">
                            <ImageIcon className="w-7 h-7 text-[#999999]" />
                            <span className="text-xs font-medium text-[#666666]">
                              Product Photo Pending
                            </span>
                          </div>
                        )}
                      </button>

                      {/* Clean FITTED-Style Product Summary Below Photo */}
                      <div className="p-4 flex flex-col gap-3 flex-1 justify-between bg-white">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.12em] text-[#666666] mb-1">
                            {product.category}
                          </p>
                          <button
                            type="button"
                            onClick={() => onViewProduct(product)}
                            className="text-left block w-full"
                          >
                            <h3 className="text-sm sm:text-base font-medium text-[#111111] group-hover:underline underline-offset-4 transition-colors leading-snug">
                              {product.name}
                            </h3>
                          </button>
                          <p className="font-sans tabular-nums text-sm font-semibold text-[#111111] mt-1.5">
                            {product.priceFormatted}
                          </p>
                        </div>

                        <div className="space-y-2.5 pt-2.5 border-t border-[#EEEEEE]">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans tabular-nums text-[#555555]">
                            <div className="flex items-center gap-3">
                              <span className="inline-flex items-center gap-1">
                                <Eye className="w-3.5 h-3.5 text-[#111111]" />
                                <strong className="text-[#111111]">{stats.views}</strong>
                                <span>{stats.views === 1 ? 'View' : 'Views'}</span>
                              </span>
                              {isOwnerLoggedIn && (
                                <span className="inline-flex items-center gap-1 text-[#301A0A]">
                                  <ShoppingBag className="w-3.5 h-3.5" />
                                  <strong>{stats.bought}</strong>
                                  <span>Bought</span>
                                </span>
                              )}
                            </div>

                            <span
                              className="inline-flex items-center gap-0.5"
                              aria-label={`${avgRating.toFixed(1)} out of 5 stars`}
                            >
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-3.5 h-3.5 ${
                                    star <= filledStars
                                      ? 'fill-[#D97706] text-[#D97706]'
                                      : 'text-[#CCCCCC]'
                                  }`}
                                />
                              ))}
                              {stats.ratingCount > 0 && (
                                <span className="ml-1 text-[10px] text-[#666666]">
                                  ({stats.ratingCount})
                                </span>
                              )}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] text-[#666666] tracking-wider">
                              {product.sizes.join(' · ')}
                            </span>
                            <button
                              type="button"
                              onClick={() => onViewProduct(product)}
                              className="text-xs font-semibold text-[#111111] hover:text-[#666666] transition-colors"
                            >
                              View Product →
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-10 text-center space-y-3">
                {PRODUCTS.some(
                  (item) =>
                    item.season === 'Winter' && item.departments.includes(selectedDepartment),
                ) ? (
                  <>
                    <p className="text-sm font-medium text-[#111111]">
                      No pieces match your selected Size or Price Range filter.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="px-4 py-2 border border-[#111111] text-xs font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      Reset Filters
                    </button>
                  </>
                ) : (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-[#111111]">
                      {selectedDepartment} collection is coming soon.
                    </p>
                    <p className="text-xs text-[#666666]">
                      Products for {selectedDepartment} will appear here as soon as they are added.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Category Cards Summary Row (Jackets & Sweater | Polos | Bottoms) */}
            <div
              className={`mt-10 pt-8 border-t border-[#E5E5E5] grid grid-cols-1 ${
                visibleCategories.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-3'
              } gap-5`}
            >
              {visibleCategories.map((cat) => {
                const count = PRODUCTS.filter(
                  (item) =>
                    item.season === 'Winter' &&
                    item.category === cat.id &&
                    item.departments.includes(selectedDepartment),
                ).length;

                return (
                  <article
                    key={cat.id}
                    id={cat.anchorId}
                    className="border border-[#E5E5E5] bg-[#FAFAFA] p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#666666] mb-2">
                        <span className="font-sans tabular-nums font-semibold text-[#7A6345]">
                          {cat.index}
                        </span>
                        <span>{cat.subtitle}</span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#111111] mb-1.5">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[#555555] leading-relaxed">{cat.description}</p>
                    </div>

                    <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-xs">
                      <span className="font-sans tabular-nums text-[#555555]">
                        {count} {count === 1 ? 'Piece Listed' : 'Pieces Listed'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectCategory(cat.id)}
                        className="text-[#111111] hover:text-[#666666] font-semibold"
                      >
                        {count > 0 ? 'Filter Category' : 'Awaiting Photos'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
