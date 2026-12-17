import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  HMA_CONTACT_NUMBER,
  HMA_LOGO_PATH,
  type PolicyType,
  type SummerCategory,
  type WinterCategory,
} from '../data/hmaData';

import type { ShopDepartment } from './Hero';

interface NavbarProps {
  selectedDepartment: ShopDepartment;
  onSelectDepartment: (dept: ShopDepartment) => void;
  onSelectWinterCategory: (category: WinterCategory) => void;
  onSelectSummerCategory: (category: SummerCategory) => void;
  onOpenPolicy: (policy: PolicyType) => void;
}

type DepartmentMenuAction = 'Jackets & Sweater' | 'Polos' | 'T-Shirts' | 'Bottoms' | 'Shoes';

const MEN_SUBMENU: Array<{ label: string; action: DepartmentMenuAction }> = [
  { label: 'Jackets & Sweater', action: 'Jackets & Sweater' },
  { label: 'Polos', action: 'Polos' },
  { label: 'T-Shirts', action: 'T-Shirts' },
  { label: 'Bottoms', action: 'Bottoms' },
  { label: 'Shoes', action: 'Shoes' },
];

const WOMEN_SUBMENU: Array<{ label: string; action: Exclude<DepartmentMenuAction, 'Shoes'> }> = [
  { label: 'Jackets & Sweater', action: 'Jackets & Sweater' },
  { label: 'Polos', action: 'Polos' },
  { label: 'T-Shirts', action: 'T-Shirts' },
  { label: 'Bottoms', action: 'Bottoms' },
];

const WINTER_SUBMENU: Array<{ label: Exclude<WinterCategory, 'All'> }> = [
  { label: 'Jackets & Sweater' },
];

const SUMMER_SUBMENU: Array<{ label: Exclude<SummerCategory, 'All'> }> = [
  { label: 'Polos' },
  { label: 'T-Shirts' },
];

export function Navbar({
  selectedDepartment,
  onSelectDepartment,
  onSelectWinterCategory,
  onSelectSummerCategory,
  onOpenPolicy,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menMenuOpen, setMenMenuOpen] = useState(false);
  const [womenMenuOpen, setWomenMenuOpen] = useState(false);
  const [winterMenuOpen, setWinterMenuOpen] = useState(false);
  const [summerMenuOpen, setSummerMenuOpen] = useState(false);
  const [contactMenuOpen, setContactMenuOpen] = useState(false);
  const [policyMenuOpen, setPolicyMenuOpen] = useState(false);

  const menRef = useRef<HTMLDivElement>(null);
  const womenRef = useRef<HTMLDivElement>(null);
  const winterRef = useRef<HTMLDivElement>(null);
  const summerRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const policyRef = useRef<HTMLDivElement>(null);

  const closeAllDropdowns = () => {
    setMenMenuOpen(false);
    setWomenMenuOpen(false);
    setWinterMenuOpen(false);
    setSummerMenuOpen(false);
    setContactMenuOpen(false);
    setPolicyMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menRef.current && !menRef.current.contains(target)) {
        setMenMenuOpen(false);
      }
      if (womenRef.current && !womenRef.current.contains(target)) {
        setWomenMenuOpen(false);
      }
      if (winterRef.current && !winterRef.current.contains(target)) {
        setWinterMenuOpen(false);
      }
      if (summerRef.current && !summerRef.current.contains(target)) {
        setSummerMenuOpen(false);
      }
      if (contactRef.current && !contactRef.current.contains(target)) {
        setContactMenuOpen(false);
      }
      if (policyRef.current && !policyRef.current.contains(target)) {
        setPolicyMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllDropdowns();
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const jumpToWinterCategory = (category: WinterCategory) => {
    onSelectWinterCategory(category);
    closeAllDropdowns();
    setMobileOpen(false);
    const el = document.getElementById('winter');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToSummerCategory = (category: SummerCategory) => {
    onSelectSummerCategory(category);
    closeAllDropdowns();
    setMobileOpen(false);
    const el = document.getElementById('summer');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToShoesSection = () => {
    closeAllDropdowns();
    setMobileOpen(false);
    const el = document.getElementById('shoes');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectDepartmentItem = (
    dept: ShopDepartment,
    action: DepartmentMenuAction,
  ) => {
    onSelectDepartment(dept);
    if (action === 'Jackets & Sweater') {
      jumpToWinterCategory('Jackets & Sweater');
    } else if (action === 'Polos') {
      onSelectWinterCategory('Polos');
      onSelectSummerCategory('Polos');
      closeAllDropdowns();
      setMobileOpen(false);
      const el = document.getElementById('winter');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'T-Shirts') {
      jumpToSummerCategory('T-Shirts');
    } else if (action === 'Bottoms') {
      jumpToWinterCategory('Bottoms');
    } else if (action === 'Shoes') {
      jumpToShoesSection();
    }
  };

  const jumpToContactSection = () => {
    closeAllDropdowns();
    setMobileOpen(false);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenPolicy = (policy: PolicyType) => {
    closeAllDropdowns();
    setMobileOpen(false);
    onOpenPolicy(policy);
  };

  return (
    <>
      {/* Centered Brand Header Band (slightly offset below top, above nav options) */}
      <div className="bg-[#0B0B0C] border-b border-[#1D1F24]">
        <div className="max-w-[1200px] mx-auto px-6 pt-5 pb-4 flex items-center justify-between lg:justify-center">
          <a
            href="#home"
            className="inline-flex items-center gap-3.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
          >
            <img
              src={HMA_LOGO_PATH}
              alt="HMA Monogram"
              referrerPolicy="no-referrer"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-contain bg-[#241206] border border-[#4A3628] shadow-md shrink-0"
            />
            <span className="font-serif text-3xl sm:text-4xl font-semibold tracking-[0.22em] text-[#F3F1EC]">
              HMA
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#26282D] bg-[#141518] text-[#F3F1EC] hover:bg-[#1C1D21] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8B28E]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Navigation Options Row Below Centered Brand */}
      <header className="sticky top-0 z-40 bg-[#0B0B0C]/95 backdrop-blur-md border-b border-[#222428]">
        <div className="hidden lg:flex max-w-[1200px] mx-auto px-6 h-12 items-center justify-center">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium text-[#A19E97]"
          >
            <a
              href="#home"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] hover:underline underline-offset-4 decoration-[#C8B28E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
            >
              Home
            </a>

            {/* MEN dropdown: Jackets & Sweater, Polos, T-Shirts, Bottoms, Shoes */}
            <div ref={menRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !menMenuOpen;
                  closeAllDropdowns();
                  setMenMenuOpen(next);
                }}
                aria-expanded={menMenuOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm ${
                  selectedDepartment === 'MEN' ? 'text-[#F3F1EC]' : ''
                }`}
              >
                <span>MEN</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    menMenuOpen ? 'rotate-180 text-[#C8B28E]' : ''
                  }`}
                />
              </button>

              {menMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 rounded-lg border border-[#26282D] bg-[#131416] p-1.5 shadow-xl space-y-0.5">
                  {MEN_SUBMENU.map((sub) => (
                    <button
                      key={sub.action}
                      type="button"
                      onClick={() => handleSelectDepartmentItem('MEN', sub.action)}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#F3F1EC] hover:bg-[#1B1C20] rounded-md transition-colors"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* WOMEN dropdown: Jackets & Sweater, Polos, T-Shirts, Bottoms (no Shoes) */}
            <div ref={womenRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !womenMenuOpen;
                  closeAllDropdowns();
                  setWomenMenuOpen(next);
                }}
                aria-expanded={womenMenuOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm ${
                  selectedDepartment === 'WOMEN' ? 'text-[#F3F1EC]' : ''
                }`}
              >
                <span>WOMEN</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    womenMenuOpen ? 'rotate-180 text-[#C8B28E]' : ''
                  }`}
                />
              </button>

              {womenMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 rounded-lg border border-[#26282D] bg-[#131416] p-1.5 shadow-xl space-y-0.5">
                  {WOMEN_SUBMENU.map((sub) => (
                    <button
                      key={sub.action}
                      type="button"
                      onClick={() => handleSelectDepartmentItem('WOMEN', sub.action)}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#F3F1EC] hover:bg-[#1B1C20] rounded-md transition-colors"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Winter dropdown: Jackets & Sweater */}
            <div ref={winterRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !winterMenuOpen;
                  closeAllDropdowns();
                  setWinterMenuOpen(next);
                }}
                aria-expanded={winterMenuOpen}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
              >
                <span>Winter</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    winterMenuOpen ? 'rotate-180 text-[#C8B28E]' : ''
                  }`}
                />
              </button>

              {winterMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 rounded-lg border border-[#26282D] bg-[#131416] p-1.5 shadow-xl">
                  {WINTER_SUBMENU.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => jumpToWinterCategory(sub.label)}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#F3F1EC] hover:bg-[#1B1C20] rounded-md transition-colors"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Summer dropdown: Polos, T-Shirts */}
            <div ref={summerRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !summerMenuOpen;
                  closeAllDropdowns();
                  setSummerMenuOpen(next);
                }}
                aria-expanded={summerMenuOpen}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
              >
                <span>Summer</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    summerMenuOpen ? 'rotate-180 text-[#C8B28E]' : ''
                  }`}
                />
              </button>

              {summerMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-44 rounded-lg border border-[#26282D] bg-[#131416] p-1.5 shadow-xl space-y-0.5">
                  {SUMMER_SUBMENU.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => jumpToSummerCategory(sub.label)}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#F3F1EC] hover:bg-[#1B1C20] rounded-md transition-colors"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#jackets-sweater"
              onClick={(e) => {
                e.preventDefault();
                jumpToWinterCategory('Jackets & Sweater');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] hover:underline underline-offset-4 decoration-[#C8B28E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
            >
              Jackets &amp; Sweater
            </a>

            <a
              href="#polos"
              onClick={(e) => {
                e.preventDefault();
                jumpToWinterCategory('Polos');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] hover:underline underline-offset-4 decoration-[#C8B28E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
            >
              Polos
            </a>

            <a
              href="#t-shirts"
              onClick={(e) => {
                e.preventDefault();
                jumpToSummerCategory('T-Shirts');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] hover:underline underline-offset-4 decoration-[#C8B28E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
            >
              T-Shirts
            </a>

            <a
              href="#bottoms"
              onClick={(e) => {
                e.preventDefault();
                jumpToWinterCategory('Bottoms');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] hover:underline underline-offset-4 decoration-[#C8B28E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
            >
              Bottoms
            </a>

            {/* Contact dropdown to the right of Bottoms */}
            <div ref={contactRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !contactMenuOpen;
                  closeAllDropdowns();
                  setContactMenuOpen(next);
                }}
                aria-expanded={contactMenuOpen}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
              >
                <span>Contact</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    contactMenuOpen ? 'rotate-180 text-[#C8B28E]' : ''
                  }`}
                />
              </button>

              {contactMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-[#26282D] bg-[#131416] p-2 shadow-xl space-y-1">
                  <a
                    href={`tel:${HMA_CONTACT_NUMBER}`}
                    className="flex items-center justify-between px-3 py-2 text-xs font-medium text-[#F3F1EC] hover:bg-[#1B1C20] rounded-md transition-colors"
                  >
                    <span className="text-[#A19E97]">Number</span>
                    <span className="font-sans tabular-nums tracking-wide font-semibold text-[#C8B28E]">
                      {HMA_CONTACT_NUMBER}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={jumpToContactSection}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-[#F3F1EC] hover:bg-[#1B1C20] rounded-md transition-colors"
                  >
                    Send Message
                  </button>
                </div>
              )}
            </div>

            {/* Policy dropdown to the right of Contact */}
            <div ref={policyRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  const next = !policyMenuOpen;
                  closeAllDropdowns();
                  setPolicyMenuOpen(next);
                }}
                aria-expanded={policyMenuOpen}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#F3F1EC] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8B28E] rounded-sm"
              >
                <span>Policy</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    policyMenuOpen ? 'rotate-180 text-[#C8B28E]' : ''
                  }`}
                />
              </button>

              {policyMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-lg border border-[#26282D] bg-[#131416] p-1.5 shadow-xl space-y-0.5">
                  <button
                    type="button"
                    onClick={() => handleOpenPolicy('shipping')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-[#F3F1EC] hover:bg-[#1B1C20] rounded-md transition-colors"
                  >
                    Delivery Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenPolicy('exchange')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-[#F3F1EC] hover:bg-[#1B1C20] rounded-md transition-colors"
                  >
                    Exchange Policy
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#222428] bg-[#0B0B0C] px-6 py-4 max-h-[80vh] overflow-y-auto">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#F3F1EC] border-b border-[#222428] hover:text-[#C8B28E]"
              >
                Home
              </a>

              <div className="py-3 border-b border-[#222428]">
                <button
                  type="button"
                  onClick={() => {
                    onSelectDepartment('MEN');
                    jumpToWinterCategory('All');
                  }}
                  className="text-base font-medium text-[#F3F1EC] hover:text-[#C8B28E] mb-2 block"
                >
                  MEN
                </button>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#A19E97]">
                  {MEN_SUBMENU.map((sub) => (
                    <button
                      key={sub.action}
                      type="button"
                      onClick={() => handleSelectDepartmentItem('MEN', sub.action)}
                      className="text-left py-1 hover:text-[#F3F1EC]"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3 border-b border-[#222428]">
                <button
                  type="button"
                  onClick={() => {
                    onSelectDepartment('WOMEN');
                    jumpToWinterCategory('All');
                  }}
                  className="text-base font-medium text-[#F3F1EC] hover:text-[#C8B28E] mb-2 block"
                >
                  WOMEN
                </button>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#A19E97]">
                  {WOMEN_SUBMENU.map((sub) => (
                    <button
                      key={sub.action}
                      type="button"
                      onClick={() => handleSelectDepartmentItem('WOMEN', sub.action)}
                      className="text-left py-1 hover:text-[#F3F1EC]"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3 border-b border-[#222428]">
                <button
                  type="button"
                  onClick={() => jumpToWinterCategory('All')}
                  className="text-base font-medium text-[#F3F1EC] hover:text-[#C8B28E] mb-2 block"
                >
                  Winter
                </button>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#A19E97]">
                  {WINTER_SUBMENU.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => jumpToWinterCategory(sub.label)}
                      className="text-left py-1 hover:text-[#F3F1EC]"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3 border-b border-[#222428]">
                <button
                  type="button"
                  onClick={() => jumpToSummerCategory('All')}
                  className="text-base font-medium text-[#F3F1EC] hover:text-[#C8B28E] mb-2 block"
                >
                  Summer
                </button>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#A19E97]">
                  {SUMMER_SUBMENU.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => jumpToSummerCategory(sub.label)}
                      className="text-left py-1 hover:text-[#F3F1EC]"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => jumpToWinterCategory('Jackets & Sweater')}
                className="text-left py-3 text-base font-medium text-[#F3F1EC] border-b border-[#222428] hover:text-[#C8B28E]"
              >
                Jackets &amp; Sweater
              </button>

              <button
                type="button"
                onClick={() => jumpToWinterCategory('Polos')}
                className="text-left py-3 text-base font-medium text-[#F3F1EC] border-b border-[#222428] hover:text-[#C8B28E]"
              >
                Polos
              </button>

              <button
                type="button"
                onClick={() => jumpToSummerCategory('T-Shirts')}
                className="text-left py-3 text-base font-medium text-[#F3F1EC] border-b border-[#222428] hover:text-[#C8B28E]"
              >
                T-Shirts
              </button>

              <button
                type="button"
                onClick={() => jumpToWinterCategory('Bottoms')}
                className="text-left py-3 text-base font-medium text-[#F3F1EC] border-b border-[#222428] hover:text-[#C8B28E]"
              >
                Bottoms
              </button>

              <div className="py-3 border-b border-[#222428]">
                <button
                  type="button"
                  onClick={jumpToContactSection}
                  className="text-base font-medium text-[#F3F1EC] hover:text-[#C8B28E] mb-1.5 block"
                >
                  Contact
                </button>
                <a
                  href={`tel:${HMA_CONTACT_NUMBER}`}
                  className="pl-4 text-sm font-sans tabular-nums tracking-wide font-semibold text-[#C8B28E] block py-1"
                >
                  {HMA_CONTACT_NUMBER}
                </a>
              </div>

              <div className="py-3 border-b border-[#222428]">
                <span className="text-base font-medium text-[#F3F1EC] mb-2 block">Policy</span>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#A19E97]">
                  <button
                    type="button"
                    onClick={() => handleOpenPolicy('shipping')}
                    className="text-left py-1 hover:text-[#F3F1EC]"
                  >
                    Delivery Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenPolicy('exchange')}
                    className="text-left py-1 hover:text-[#F3F1EC]"
                  >
                    Exchange Policy
                  </button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
