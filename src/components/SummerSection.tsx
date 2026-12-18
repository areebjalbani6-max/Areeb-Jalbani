import { SUMMER_CATEGORIES, type SummerCategory } from '../data/hmaData';
import type { ShopDepartment } from './Hero';

interface SummerSectionProps {
  activeCategory: SummerCategory;
  selectedDepartment: ShopDepartment;
  onSelectCategory: (category: SummerCategory) => void;
}

const SUMMER_TABS: SummerCategory[] = ['All', 'Polos', 'T-Shirts'];

export function SummerSection({
  activeCategory,
  selectedDepartment,
  onSelectCategory,
}: SummerSectionProps) {
  const visibleCategories =
    activeCategory === 'All'
      ? SUMMER_CATEGORIES
      : SUMMER_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="summer" className="py-14 md:py-20 border-b border-[#E5E5E5] bg-[#FAFAFA]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7A6345] mb-2">
              Warm-Weather Edit · {selectedDepartment}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#111111]">
              Summer
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Summer categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E5E5E5] rounded-none self-start lg:self-auto"
          >
            {SUMMER_TABS.map((tab) => {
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
                  {tab === 'All' ? 'All Summer' : tab}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${
            visibleCategories.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'
          } gap-6`}
        >
          {visibleCategories.map((cat) => (
            <article
              key={cat.id}
              id={cat.anchorId}
              className="border border-[#E5E5E5] bg-white p-7 flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#666666] mb-4">
                  <span className="font-sans tabular-nums font-semibold text-[#7A6345]">
                    {cat.index}
                  </span>
                  <span>{cat.subtitle}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mb-3">
                  {cat.title}
                </h3>
                <p className="text-sm text-[#555555] leading-relaxed">{cat.description}</p>
              </div>

              <div className="pt-5 border-t border-[#E5E5E5] flex items-center justify-between text-xs">
                <span className="font-sans tabular-nums text-[#555555]">0 Pieces Listed</span>
                <span className="text-[#7A6345] font-medium">Awaiting Photos</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
