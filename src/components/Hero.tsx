import { BRAND_PILLARS, HERO_CAMPAIGN } from '../data/hmaData';

export type ShopDepartment = 'MEN' | 'WOMEN';

interface HeroProps {
  selectedDepartment: ShopDepartment;
  onSelectDepartment: (dept: ShopDepartment) => void;
}

export function Hero({ selectedDepartment, onSelectDepartment }: HeroProps) {
  const handleSelectDepartment = (dept: ShopDepartment) => {
    onSelectDepartment(dept);
    const el = document.getElementById('winter');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-8 pb-16 md:pt-10 md:pb-24 border-b border-[#222428]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Full-Width Home Feature Thumbnail Frame (FITTED-style bottom-center MEN / WOMEN boxed buttons) */}
        <div className="relative rounded-none border border-[#24262B] bg-gradient-to-b from-[#17181C] via-[#121316] to-[#0D0E10] min-h-[420px] sm:min-h-[500px] lg:min-h-[540px] flex flex-col justify-between p-8 sm:p-12">
          {/* Top / Center Editorial Context (ready to sit cleanly over campaign photo once provided) */}
          <div className="my-auto text-center max-w-2xl mx-auto pb-16">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C8B28E] mb-4">
              {HERO_CAMPAIGN.eyebrow}
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-tight text-[#F3F1EC] mb-4">
              {HERO_CAMPAIGN.headline}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#A19E97] max-w-lg mx-auto">
              {HERO_CAMPAIGN.subtitle}
            </p>
          </div>

          {/* Centered slightly above bottom edge: Discover + Compact Square-Bordered MEN & WOMEN Buttons */}
          <div className="pb-2 sm:pb-4 flex flex-col items-center justify-end text-center gap-3">
            <span className="text-xs tracking-[0.18em] uppercase text-[#C8B28E]">
              Discover
            </span>
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => handleSelectDepartment('MEN')}
                aria-pressed={selectedDepartment === 'MEN'}
                className={`rounded-none border px-7 py-2.5 text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-150 min-w-[116px] min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B28E] ${
                  selectedDepartment === 'MEN'
                    ? 'border-[#F3F1EC] bg-[#F3F1EC] text-[#0B0B0C]'
                    : 'border-[#F3F1EC]/75 bg-transparent text-[#F3F1EC] hover:bg-[#F3F1EC] hover:text-[#0B0B0C]'
                }`}
              >
                MEN
              </button>

              <button
                type="button"
                onClick={() => handleSelectDepartment('WOMEN')}
                aria-pressed={selectedDepartment === 'WOMEN'}
                className={`rounded-none border px-7 py-2.5 text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-150 min-w-[116px] min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B28E] ${
                  selectedDepartment === 'WOMEN'
                    ? 'border-[#F3F1EC] bg-[#F3F1EC] text-[#0B0B0C]'
                    : 'border-[#F3F1EC]/75 bg-transparent text-[#F3F1EC] hover:bg-[#F3F1EC] hover:text-[#0B0B0C]'
                }`}
              >
                WOMEN
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Structural Brand Pillars Below */}
        <div className="mt-12 pt-10 border-t border-[#222428] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BRAND_PILLARS.map((item) => (
            <div key={item.index} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-xs text-[#A19E97]">
                <span className="font-mono tabular-nums text-[#C8B28E]">{item.index}</span>
                <span aria-hidden="true">·</span>
                <span>{item.label}</span>
              </div>
              <p className="text-base font-semibold text-[#F3F1EC] tracking-tight">
                {item.value}
              </p>
              <p className="text-sm text-[#A19E97] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
