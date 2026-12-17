export function CollectionGrid() {
  return (
    <section id="collection" className="py-16 md:py-24 border-b border-[#222428]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#C8B28E] mb-2">
              Curated Wardrobe
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-[#F3F1EC]">
              The Collection
            </h2>
          </div>
          <p className="text-xs font-mono tabular-nums text-[#A19E97]">
            0 Pieces Published
          </p>
        </div>

        <div className="rounded-xl border border-[#24262B] bg-[#131416] px-6 py-16 sm:py-20 text-center">
          <p className="text-xs font-medium tracking-wide text-[#C8B28E] mb-3">
            Awaiting Garment Photography
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F3F1EC] mb-3">
            Your HMA pieces will appear here.
          </h3>
          <p className="text-sm text-[#A19E97] max-w-md mx-auto leading-relaxed">
            No placeholder garments are listed. Share your product photos, names, and prices whenever you are ready to publish them to this dark showcase.
          </p>
        </div>
      </div>
    </section>
  );
}
