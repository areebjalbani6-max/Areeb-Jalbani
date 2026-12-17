import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_PILLARS, HERO_CAMPAIGN, HMA_LOGO_PATH } from '../data/hmaData';

export function Hero() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="overview" className="pt-12 pb-16 md:pt-16 md:pb-24 border-b border-[#222428]">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* 2-Column Editorial Brand Profile Split */}
        <div className="rounded-xl border border-[#24262B] bg-[#121316] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-8 sm:p-12 md:p-14 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#C8B28E] mb-5">
                  {HERO_CAMPAIGN.eyebrow}
                </p>
                <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4rem)] font-semibold leading-[1.05] tracking-tight text-[#F3F1EC] mb-6">
                  {HERO_CAMPAIGN.headline}
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-[#A19E97] max-w-xl mb-10">
                  {HERO_CAMPAIGN.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B0B0C] bg-[#F3F1EC] hover:bg-[#E2DFD7] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B28E]"
                >
                  <span>View Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#craft"
                  className="inline-flex items-center py-2 text-sm font-medium text-[#F3F1EC] hover:text-[#C8B28E] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
                >
                  Craft &amp; Tailoring
                </a>
              </div>
            </div>

            {/* Right: HMA Brand Profile Crest Showcase */}
            <div className="lg:col-span-5 bg-[#2A1508] border-t lg:border-t-0 lg:border-l border-[#2D221B] flex items-center justify-center p-8 sm:p-10 min-h-[280px]">
              {!logoError ? (
                <img
                  src={HMA_LOGO_PATH}
                  alt="HMA Official Brand Profile Monogram"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full max-w-[300px] aspect-square object-contain rounded-lg"
                />
              ) : (
                <span className="font-serif text-5xl font-semibold tracking-[0.2em] text-[#F3F1EC]">
                  HMA
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Structural Brand Pillars Below Hero */}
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
