import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HMA_LOGO_PATH } from '../data/hmaData';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Collection', href: '#collection' },
  { label: 'Craft', href: '#craft' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0C]/92 backdrop-blur-md border-b border-[#222428]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single brand lockup (crest + wordmark) */}
        <a
          href="#overview"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
        >
          <img
            src={HMA_LOGO_PATH}
            alt="HMA Monogram"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-md object-cover border border-[#34261E] shrink-0"
          />
          <span className="font-serif text-2xl font-semibold tracking-[0.18em] text-[#F3F1EC]">
            HMA
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A19E97]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] hover:underline underline-offset-4 decoration-[#C8B28E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#0B0B0C] bg-[#F3F1EC] hover:bg-[#E2DFD7] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B28E]"
          >
            Inquire
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#26282D] bg-[#141518] text-[#F3F1EC] hover:bg-[#1C1D21] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B28E]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#222428] bg-[#0B0B0C] px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-[#F3F1EC] border-b border-[#222428] last:border-b-0 hover:text-[#C8B28E] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-3 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-[#0B0B0C] bg-[#F3F1EC] hover:bg-[#E2DFD7] rounded-lg transition-colors duration-150"
            >
              Inquire
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
