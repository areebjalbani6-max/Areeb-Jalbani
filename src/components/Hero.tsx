import { Eye, Image as ImageIcon, ShoppingBag, Star } from 'lucide-react';
import {
  BRAND_PILLARS,
  HERO_BANNER_PATH,
  HERO_CAMPAIGN,
  PRODUCTS,
  WINTER_CATEGORIES,
  WOMEN_SHOWCASE_SLOTS,
  type ProductItem,
} from '../data/hmaData';
import { getAverageRating, getStatsForProduct, type ProductStats } from '../utils/productStats';

import type { CollectionCategoryFilter, CollectionRoute } from './CollectionPage';

export type ShopDepartment = 'MEN' | 'WOMEN';

interface HeroProps {
  selectedDepartment: ShopDepartment;
  isOwnerLoggedIn: boolean;
  productStats: Record<string, ProductStats>;
  onViewProduct: (product: ProductItem) => void;
  onOpenCollection: (route: CollectionRoute) => void;
}

export function Hero({
  selectedDepartment,
  isOwnerLoggedIn,
  productStats,
  onViewProduct,
  onOpenCollection,
}: HeroProps) {
  const currentYear = new Date().getFullYear();

  const openDepartmentCollection = (dept: ShopDepartment) => {
    onOpenCollection({
      department: dept,
      season: 'Winter',
      category: 'All',
      title: dept === 'MEN' ? 'MEN — Fall / Winter' : 'WOMEN — Winter / Fall',
      subtitle: `${dept} · ${currentYear} Seasonal Edit`,
    });
  };

  return (
    <section id="home" className="pb-14 md:pb-20 border-b border-[#E5E5E5] bg-white">
      {/* Full-Width FITTED-Style Campaign Banner with Bottom-Center Discover + MEN / WOMEN */}
      <div className="relative w-full h-[460px] sm:h-[580px] lg:h-[660px] bg-[#EFECE6] overflow-hidden">
        <img
          src={HERO_BANNER_PATH}
          alt="HMA Clothing Campaign Banner"
          className="w-full h-full object-cover object-[center_18%]"
        />

        {/* Subtle Bottom Contrast Scrim for Clean Button Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/50 via-black/15 to-transparent pointer-events-none"
        />

        {/* Bottom-Center Overlay: Discover + MEN / WOMEN */}
        <div className="absolute inset-x-0 bottom-7 sm:bottom-9 px-6 flex flex-col items-center justify-end text-center gap-2.5">
          <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-white/95">
            Discover
          </span>
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => openDepartmentCollection('MEN')}
              aria-pressed={selectedDepartment === 'MEN'}
              className={`rounded-none border px-8 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-150 min-w-[122px] min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                selectedDepartment === 'MEN'
                  ? 'border-white bg-white text-[#111111]'
                  : 'border-white/90 bg-black/30 text-white hover:bg-white hover:text-[#111111]'
              }`}
            >
              MEN
            </button>

            <button
              type="button"
              onClick={() => openDepartmentCollection('WOMEN')}
              aria-pressed={selectedDepartment === 'WOMEN'}
              className={`rounded-none border px-8 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-150 min-w-[122px] min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                selectedDepartment === 'WOMEN'
                  ? 'border-white bg-white text-[#111111]'
                  : 'border-white/90 bg-black/30 text-white hover:bg-white hover:text-[#111111]'
              }`}
            >
              WOMEN
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6">
        {/* Two Clean Centered Lines for HMA Below the Banner */}
        <div className="pt-12 md:pt-14 pb-10 border-b border-[#E5E5E5] text-center max-w-2xl mx-auto space-y-1.5">
          <p className="text-sm sm:text-base text-[#111111] leading-relaxed">
            {HERO_CAMPAIGN.introLineOne}
          </p>
          <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
            {HERO_CAMPAIGN.introLineTwo}
          </p>
        </div>

        {/* MEN — Fall / Winter 2026 (Centered Simple Medium Bold Text, Not Thick) */}
        <DepartmentShowcaseRow
          id="men-fall-winter"
          title="MEN — Fall / Winter"
          year={currentYear}
          department="MEN"
          isOwnerLoggedIn={isOwnerLoggedIn}
          productStats={productStats}
          onViewProduct={onViewProduct}
          onOpenCategory={(category, subtitle) =>
            onOpenCollection({
              department: 'MEN',
              category: category as CollectionCategoryFilter,
              title: `MEN — ${category}`,
              subtitle,
            })
          }
          onViewAll={() => openDepartmentCollection('MEN')}
        />

        {/* WOMEN — Winter / Fall 2026 (Centered Simple Medium Bold Text, Not Thick) */}
        <DepartmentShowcaseRow
          id="women-winter-fall"
          title="WOMEN — Winter / Fall"
          year={currentYear}
          department="WOMEN"
          isOwnerLoggedIn={isOwnerLoggedIn}
          productStats={productStats}
          onViewProduct={onViewProduct}
          onOpenCategory={(category, subtitle) =>
            onOpenCollection({
              department: 'WOMEN',
              category: category as CollectionCategoryFilter,
              title: `WOMEN — ${category}`,
              subtitle,
            })
          }
          onViewAll={() => openDepartmentCollection('WOMEN')}
        />

        {/* Full-Width 4-Column Structural Brand Pillars */}
        <div className="mt-14 pt-10 border-t border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BRAND_PILLARS.map((item) => (
            <div key={item.index} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-xs text-[#666666]">
                <span className="font-sans tabular-nums font-medium text-[#7A6345]">
                  {item.index}
                </span>
                <span aria-hidden="true">·</span>
                <span>{item.label}</span>
              </div>
              <p className="text-sm font-semibold text-[#111111] tracking-tight">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface DepartmentShowcaseRowProps {
  id: string;
  title: string;
  year: number;
  department: ShopDepartment;
  isOwnerLoggedIn: boolean;
  productStats: Record<string, ProductStats>;
  onViewProduct: (product: ProductItem) => void;
  onOpenCategory: (category: string, subtitle: string) => void;
  onViewAll: () => void;
}

function DepartmentShowcaseRow({
  id,
  title,
  year,
  department,
  isOwnerLoggedIn,
  productStats,
  onViewProduct,
  onOpenCategory,
  onViewAll,
}: DepartmentShowcaseRowProps) {
  const matchingWinterProducts = PRODUCTS.filter(
    (item) => item.season === 'Winter' && item.departments.includes(department),
  ).slice(0, 4);

  const remainingSlotCount = Math.max(0, 4 - matchingWinterProducts.length);
  const categorySource = department === 'WOMEN' ? WOMEN_SHOWCASE_SLOTS : WINTER_CATEGORIES;
  const upcomingSlots = categorySource.slice(0, remainingSlotCount);

  return (
    <div id={id} className="pt-12 md:pt-14 pb-12 border-b border-[#E5E5E5] last:border-b-0">
      {/* Centered Simple Medium-Weight Heading with Dynamic Year Directly Beside Winter/Fall */}
      <div className="text-center mb-8">
        <h2 className="font-sans text-sm sm:text-base font-semibold tracking-[0.18em] uppercase text-[#111111] inline-flex flex-wrap items-center justify-center gap-2.5">
          <span>{title}</span>
          <span className="font-sans tabular-nums font-medium text-[#555555]">{year}</span>
        </h2>
      </div>

      {/* 4-Card Clean FITTED-Style Product Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {matchingWinterProducts.map((product) => {
          const stats = getStatsForProduct(productStats, product.id);
          const avgRating = getAverageRating(stats);
          const filledStars = Math.round(avgRating);
          const leadPhoto = product.images[0]?.src ?? null;

          return (
            <article key={`${department}-${product.id}`} className="group flex flex-col bg-white">
              <button
                type="button"
                onClick={() => onViewProduct(product)}
                className="relative aspect-[3/4] w-full bg-[#F5F4F1] overflow-hidden flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#111111]"
              >
                {leadPhoto ? (
                  <img
                    src={leadPhoto}
                    alt={product.name}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="px-4 text-center flex flex-col items-center gap-2">
                    <ImageIcon className="w-6 h-6 text-[#999999]" />
                    <span className="text-xs text-[#666666]">Photo Pending</span>
                  </div>
                )}
              </button>

              <div className="pt-3 flex flex-col gap-1 flex-1 justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => onViewProduct(product)}
                    className="text-left block w-full"
                  >
                    <h3 className="font-sans text-xs sm:text-sm font-bold text-[#111111] group-hover:underline underline-offset-4 leading-snug">
                      {product.name}
                    </h3>
                  </button>
                  <div className="flex flex-wrap items-center gap-2 mt-1 font-sans tabular-nums">
                    {product.originalPriceFormatted && (
                      <span className="text-xs text-[#888888] line-through">
                        {product.originalPriceFormatted}
                      </span>
                    )}
                    <span className="text-xs sm:text-sm font-medium text-[#111111]">
                      {product.priceFormatted}
                    </span>
                    {product.discountLabel && (
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-red-700">
                        {product.discountLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-sans tabular-nums text-[#666666]">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-3 h-3 text-[#444444]" />
                      <span>{stats.views}</span>
                    </span>
                    {isOwnerLoggedIn && (
                      <span className="inline-flex items-center gap-1 text-[#301A0A]">
                        <ShoppingBag className="w-3 h-3" />
                        <span>{stats.bought}</span>
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-0.5" aria-label="Product rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3 h-3 ${
                          star <= filledStars
                            ? 'fill-[#D97706] text-[#D97706]'
                            : 'text-[#CCCCCC]'
                        }`}
                      />
                    ))}
                  </span>
                </div>
              </div>
            </article>
          );
        })}

        {/* Remaining slots up to 4 cleanly point to department categories */}
        {upcomingSlots.map((slot) => (
          <article key={`${department}-slot-${slot.id}`} className="group flex flex-col bg-white">
            <button
              type="button"
              onClick={() => onOpenCategory(slot.title, slot.subtitle)}
              className="aspect-[3/4] w-full bg-[#F5F4F1] flex flex-col items-center justify-center p-5 text-center gap-2 focus-visible:outline-2 focus-visible:outline-[#111111] group-hover:bg-[#EFECE6] transition-colors"
            >
              <ImageIcon className="w-6 h-6 text-[#999999]" />
              <span className="text-xs font-medium text-[#444444]">{slot.title}</span>
              <span className="text-[11px] text-[#777777]">Arriving Soon</span>
            </button>

            <div className="pt-3 flex flex-col gap-1 flex-1 justify-between">
              <div>
                <button
                  type="button"
                  onClick={() => onOpenCategory(slot.title, slot.subtitle)}
                  className="text-left block w-full"
                >
                  <h3 className="text-xs sm:text-sm font-normal text-[#111111] group-hover:underline underline-offset-4 leading-snug">
                    {department} {slot.title}
                  </h3>
                </button>
                <p className="text-xs text-[#666666] mt-0.5">{slot.subtitle}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* ~0.5 inch (36-40px) below the 4 images: Centered View All button */}
      <div className="mt-9 flex justify-center">
        <button
          type="button"
          onClick={onViewAll}
          className="border border-[#111111] bg-white hover:bg-[#111111] text-[#111111] hover:text-white px-10 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-150"
        >
          View All
        </button>
      </div>
    </div>
  );
}
