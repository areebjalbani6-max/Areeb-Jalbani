import { SHOES_CATEGORY } from '../data/hmaData';
import type { ShopDepartment } from './Hero';

interface ShoesSectionProps {
  selectedDepartment: ShopDepartment;
}

export function ShoesSection({ selectedDepartment }: ShoesSectionProps) {
  return (
    <section id="shoes" className="py-14 md:py-20 border-b border-[#E5E5E5] bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7A6345] mb-2">
              Footwear Edit · {selectedDepartment}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#111111]">
              Shoes
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <article className="border border-[#E5E5E5] bg-[#FAFAFA] p-7 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#666666] mb-4">
                <span className="font-sans tabular-nums font-semibold text-[#7A6345]">
                  {SHOES_CATEGORY.index}
                </span>
                <span>{SHOES_CATEGORY.subtitle}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111] mb-3">
                {SHOES_CATEGORY.title}
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed max-w-2xl">
                {SHOES_CATEGORY.description}
              </p>
            </div>

            <div className="pt-5 border-t border-[#E5E5E5] flex items-center justify-between text-xs">
              <span className="font-sans tabular-nums text-[#555555]">0 Pieces Listed</span>
              <span className="text-[#7A6345] font-medium">Awaiting Photos</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
