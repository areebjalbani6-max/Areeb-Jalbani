import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  Image as ImageIcon,
  ShoppingBag,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { PRODUCTS, type ProductItem } from '../data/hmaData';
import { getAverageRating, getStatsForProduct, type ProductStats } from '../utils/productStats';
import type { ShopDepartment } from './Hero';

export type CollectionCategoryFilter =
  | 'All'
  | 'Jackets & Sweater'
  | 'Polos'
  | 'T-Shirts'
  | 'Bottoms'
  | 'Shoes';

export interface CollectionRoute {
  department?: ShopDepartment;
  season?: 'Winter' | 'Summer' | 'Footwear' | 'All';
  category: CollectionCategoryFilter;
  title: string;
  subtitle: string;
}

interface CollectionPageProps {
  route: CollectionRoute;
  isOwnerLoggedIn: boolean;
  productStats: Record<string, ProductStats>;
  onBackHome: () => void;
  onViewProduct: (product: ProductItem) => void;
}

const AVAILABLE_SIZES = ['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36', '38'] as const;
const FILTER_PRICE_MAX = 11990;
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'most-viewed' | 'best-selling';

function getProductSizeStock(product: ProductItem, size: string): number {
  if (product.sizeStock && typeof product.sizeStock[size] === 'number') {
    return Math.max(0, product.sizeStock[size]);
  }
  if (!product.sizes.includes(size)) return 0;
  if ((product.soldOutSizes ?? []).includes(size)) return 0;
  return 1;
}

export function CollectionPage({
  route,
  isOwnerLoggedIn,
  productStats,
  onBackHome,
  onViewProduct,
}: CollectionPageProps) {
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(FILTER_PRICE_MAX);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedSizes([]);
    setMaxPrice(FILTER_PRICE_MAX);
    setSortBy('featured');
    setMobileFiltersOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route.department, route.season, route.category, route.title]);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size],
    );
  };

  const resetFilters = () => {
    setSelectedSizes([]);
    setMaxPrice(FILTER_PRICE_MAX);
    setSortBy('featured');
  };

  const baseCollectionProducts = PRODUCTS.filter((item) => {
    if (route.department && !item.departments.includes(route.department)) return false;
    if (route.season && route.season !== 'All' && item.season !== route.season) return false;
    if (route.category !== 'All' && item.category !== route.category) return false;
    return true;
  });

  const sizeStockCounts: Record<string, number> = Object.fromEntries(
    AVAILABLE_SIZES.map((size) => [
      size,
      baseCollectionProducts.reduce((sum, item) => sum + getProductSizeStock(item, size), 0),
    ]),
  );

  const filteredProducts = baseCollectionProducts
    .filter((item) => {
      if (item.pricePkr > maxPrice) return false;
      if (
        selectedSizes.length > 0 &&
        !selectedSizes.some((size) => getProductSizeStock(item, size) > 0)
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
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

  const hasActiveFilters = selectedSizes.length > 0 || maxPrice < FILTER_PRICE_MAX;

  return (
    <section className="py-8 md:py-14 bg-white min-h-[70vh]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Top Breadcrumb + Back to Home */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E5E5E5]">
          <nav aria-label="Breadcrumb" className="text-xs text-[#666666] flex items-center gap-2">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-[#111111] transition-colors"
            >
              Home
            </button>
            {route.department && (
              <>
                <span>/</span>
                <span>{route.department}</span>
              </>
            )}
            <span>/</span>
            <span className="text-[#111111] font-medium">{route.title}</span>
          </nav>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:text-[#666666] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
        </div>

        {/* Dedicated Collection Header */}
        <div className="mb-10 pb-6 border-b border-[#E5E5E5]">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7A6345] mb-2">
            {route.subtitle}
          </p>
          <h1 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#111111]">
            {route.title}
          </h1>
        </div>

        {/* FITTED Left Filter Sidebar + Right Product Grid */}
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
              <span>Filters (Price &amp; Size)</span>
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

            {/* Price Range Filter: Rs. 0 to Rs. 11,990 */}
            <div className="space-y-3 pb-6 border-b border-[#E5E5E5]">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">
                PRICE
              </p>

              <div className="flex items-center justify-between font-sans tabular-nums text-xs text-[#111111]">
                <span className="border border-[#D4D4D4] bg-white px-2.5 py-1.5 font-medium">
                  Rs.0
                </span>
                <span className="text-[#888888]">—</span>
                <span className="border border-[#D4D4D4] bg-white px-2.5 py-1.5 font-medium">
                  Rs.{maxPrice.toLocaleString()}
                </span>
              </div>

              <label className="block pt-1">
                <span className="sr-only">Filter price from Rs. 0 to Rs. 11,990</span>
                <input
                  type="range"
                  min={0}
                  max={FILTER_PRICE_MAX}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#111111] cursor-pointer"
                />
              </label>

              <div className="flex items-center justify-between font-sans tabular-nums text-[11px] text-[#666666]">
                <span>Rs.0</span>
                <span>Rs.11,990</span>
              </div>
            </div>

            {/* Size Filter: Vertical S, M, L, XL, XXL, 30, 32, 34, 36, 38 with real stock counts */}
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]">
                SIZE
              </p>
              <div className="flex flex-col gap-1.5">
                {AVAILABLE_SIZES.map((size) => {
                  const active = selectedSizes.includes(size);
                  const count = sizeStockCounts[size] ?? 0;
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
                      <span className="font-sans tabular-nums">
                        {size}{' '}
                        <span className={count > 0 ? 'text-[#111111]' : 'text-[#777777]'}>
                          ({count})
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Right Product Grid Column */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="hidden lg:block font-sans tabular-nums text-xs text-[#555555]">
                Showing <strong className="text-[#111111]">{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
              </p>

              <div className="flex items-center gap-2 ml-auto">
                <label htmlFor="collection-sort" className="text-xs text-[#555555]">
                  Sort by:
                </label>
                <select
                  id="collection-sort"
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
                            <h3 className="font-sans text-sm sm:text-base font-bold text-[#111111] group-hover:underline underline-offset-4 transition-colors leading-snug">
                              {product.name}
                            </h3>
                          </button>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5 font-sans tabular-nums">
                            {product.originalPriceFormatted && (
                              <span className="text-xs text-[#888888] line-through">
                                {product.originalPriceFormatted}
                              </span>
                            )}
                            <span className="text-sm font-semibold text-[#111111]">
                              {product.priceFormatted}
                            </span>
                            {product.discountLabel && (
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-red-700 bg-red-50 px-1.5 py-0.5 border border-red-200">
                                {product.discountLabel}
                              </span>
                            )}
                          </div>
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
              <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-12 text-center space-y-4">
                {baseCollectionProducts.length > 0 ? (
                  <>
                    <p className="text-sm font-medium text-[#111111]">
                      No pieces match your selected Size or Price Range filter.
                    </p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="px-5 py-2.5 border border-[#111111] text-xs font-semibold text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      Reset Filters
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-base font-medium text-[#111111]">
                      {route.title} collection is coming soon.
                    </p>
                    <p className="text-xs text-[#666666] max-w-md mx-auto">
                      Pieces for {route.title} will be displayed here as soon as photos are
                      uploaded.
                    </p>
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="px-6 py-2.5 border border-[#111111] bg-white text-xs font-semibold uppercase tracking-wider text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                    >
                      Back to Home
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
