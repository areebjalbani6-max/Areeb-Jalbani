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
    <section id="summer" className="py-16 md:py-24 border-b border-[#222428] bg-[#0E0F11]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#C8B28E] mb-2">
              Warm-Weather Edit · {selectedDepartment}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#F3F1EC]">
              Summer
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter Summer categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#141518] border border-[#24262B] rounded-lg self-start lg:self-auto"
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
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C8B28E] ${
                    isSelected
                      ? 'bg-[#F3F1EC] text-[#0B0B0C]'
                      : 'text-[#A19E97] hover:text-[#F3F1EC]'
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
              className="rounded-xl border border-[#24262B] bg-[#131416] p-7 flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#A19E97] mb-4">
                  <span className="font-mono tabular-nums text-[#C8B28E]">{cat.index}</span>
                  <span>{cat.subtitle}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F3F1EC] mb-3">
                  {cat.title}
                </h3>
                <p className="text-sm text-[#A19E97] leading-relaxed">{cat.description}</p>
              </div>

              <div className="pt-5 border-t border-[#24262B] flex items-center justify-between text-xs">
                <span className="font-mono tabular-nums text-[#A19E97]">0 Pieces Listed</span>
                <span className="text-[#C8B28E]">Awaiting Photos</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
