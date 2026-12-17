import { HMA_LOGO_PATH } from '../data/hmaData';

export function Footer() {
  return (
    <footer className="border-t border-[#222428] bg-[#0B0B0C] py-10">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <a
            href="#overview"
            className="inline-flex items-center gap-2.5 font-serif text-lg font-semibold tracking-[0.18em] text-[#F3F1EC]"
          >
            <img
              src={HMA_LOGO_PATH}
              alt="HMA Monogram"
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-sm object-cover border border-[#34261E]"
            />
            <span>HMA</span>
          </a>
          <span aria-hidden="true" className="text-[#3C3E44]">
            ·
          </span>
          <p className="text-xs text-[#A19E97]">
            © 2026 HMA Clothing. All rights reserved.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#A19E97]"
        >
          <a href="#overview" className="hover:text-[#F3F1EC] transition-colors">
            Overview
          </a>
          <a href="#collection" className="hover:text-[#F3F1EC] transition-colors">
            Collection
          </a>
          <a href="#craft" className="hover:text-[#F3F1EC] transition-colors">
            Craft
          </a>
          <a href="#contact" className="hover:text-[#F3F1EC] transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
