import { CRAFT_PILLARS } from '../data/hmaData';

export function CraftStory() {
  return (
    <section id="craft" className="py-16 md:py-24 border-b border-[#222428] bg-[#0E0F11]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#C8B28E] mb-2">
            Craft &amp; Tailoring
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#F3F1EC] mb-4">
            Understated by design. Built around cloth and cut.
          </h2>
          <p className="text-base text-[#A19E97] leading-relaxed">
            True quiet luxury avoids seasonal noise. HMA focuses on natural fabrics, clean seams, and tonal restraint that hold their presence year after year.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CRAFT_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="bg-[#131416] border border-[#24262B] rounded-xl p-7 flex flex-col justify-between gap-8"
            >
              <div>
                <p className="text-xs font-mono tabular-nums text-[#C8B28E] mb-4">
                  {pillar.number}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#F3F1EC] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#A19E97] leading-relaxed">{pillar.body}</p>
              </div>
              <p className="pt-4 border-t border-[#24262B] text-xs font-mono text-[#F3F1EC]">
                {pillar.spec}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
