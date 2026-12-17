import { SHOES_CATEGORY } from '../data/hmaData';
import type { ShopDepartment } from './Hero';

interface ShoesSectionProps {
  selectedDepartment: ShopDepartment;
}

export function ShoesSection({ selectedDepartment }: ShoesSectionProps) {
  return (
    <section id="shoes" className="py-16 md:py-24 border-b border-[#222428]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#C8B28E] mb-2">
              Footwear Edit · {selectedDepartment}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#F3F1EC]">
              Shoes
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <article className="rounded-xl border border-[#24262B] bg-[#131416] p-7 flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#A19E97] mb-4">
                <span className="font-mono tabular-nums text-[#C8B28E]">{SHOES_CATEGORY.index}</span>
                <span>{SHOES_CATEGORY.subtitle}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F3F1EC] mb-3">
                {SHOES_CATEGORY.title}
              </h3>
              <p className="text-sm text-[#A19E97] leading-relaxed max-w-2xl">
                {SHOES_CATEGORY.description}
              </p>
            </div>

            <div className="pt-5 border-t border-[#24262B] flex items-center justify-between text-xs">
              <span className="font-mono tabular-nums text-[#A19E97]">0 Pieces Listed</span>
              <span className="text-[#C8B28E]">Awaiting Photos</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
