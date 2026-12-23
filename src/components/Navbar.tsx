import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import {
  HMA_CONTACT_NUMBER,
  HMA_LOGO_PATH,
  type PolicyType,
  type SummerCategory,
  type WinterCategory,
} from '../data/hmaData';

import type { CollectionCategoryFilter, CollectionRoute } from './CollectionPage';
import type { ShopDepartment } from './Hero';

interface NavbarProps {
  selectedDepartment: ShopDepartment;
  cartCount: number;
  isOwnerLoggedIn: boolean;
  onSelectDepartment: (dept: ShopDepartment) => void;
  onOpenCollection: (route: CollectionRoute) => void;
  onOpenContact: () => void;
  onOpenPolicy: (policy: PolicyType) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenOwnerLogin: () => void;
  onNavigateHome: () => void;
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
  cartCount,
  isOwnerLoggedIn,
  onSelectDepartment,
  onOpenCollection,
  onOpenContact,
  onOpenPolicy,
  onOpenSearch,
  onOpenCart,
  onOpenOwnerLogin,
  onNavigateHome,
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

  const navigateToHome = () => {
    closeAllDropdowns();
    setMobileOpen(false);
    onNavigateHome();
  };

  const navigateToCollection = (route: CollectionRoute) => {
    closeAllDropdowns();
    setMobileOpen(false);
    onOpenCollection(route);
  };

  const jumpToWinterCategory = (category: WinterCategory) => {
    navigateToCollection({
      season: 'Winter',
      category: category as CollectionCategoryFilter,
      title: category === 'All' ? 'Winter Collection' : category,
      subtitle: 'Fall / Winter Apparel',
    });
  };

  const jumpToSummerCategory = (category: SummerCategory) => {
    navigateToCollection({
      season: 'Summer',
      category: category as CollectionCategoryFilter,
      title: category === 'All' ? 'Summer Collection' : category,
      subtitle: 'Warm-Weather Edit',
    });
  };

  const jumpToStandaloneCategory = (
    category: 'Jackets & Sweater' | 'Polos' | 'T-Shirts' | 'Bottoms',
    subtitle: string,
  ) => {
    navigateToCollection({
      category,
      title: category,
      subtitle,
    });
  };

  const handleSelectDepartmentItem = (
    dept: ShopDepartment,
    action: DepartmentMenuAction,
  ) => {
    onSelectDepartment(dept);
    navigateToCollection({
      department: dept,
      season: action === 'Shoes' ? 'Footwear' : 'All',
      category: action,
      title: `${dept} — ${action}`,
      subtitle: `${dept} Collection`,
    });
  };

  const jumpToContactSection = () => {
    closeAllDropdowns();
    setMobileOpen(false);
    onOpenContact();
  };

  const handleOpenPolicy = (policy: PolicyType) => {
    closeAllDropdowns();
    setMobileOpen(false);
    onOpenPolicy(policy);
  };

  return (
    <>
      {/* Top Announcement Bar (Static centered bar) */}
      <div className="bg-[#111111] py-2 px-4 text-center">
        <p className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-sans tabular-nums text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-white">
          <span>Free Delivery over Rs. 5,000/-</span>
          <span aria-hidden="true" className="text-white/40">
            •
          </span>
          <span className="text-[#FDE68A] font-semibold">Year End Sale 30% OFF</span>
        </p>
      </div>

      {/* Centered Brand Header Band with Search Icon on Left (slightly above Home) */}
      <div className="bg-white border-b border-[#E5E5E5]">
        <div className="max-w-[1200px] mx-auto px-6 pt-5 pb-4 grid grid-cols-3 items-center">
          {/* Left: Product Search Icon (slightly above Home nav item) */}
          <div className="justify-self-start">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="inline-flex items-center gap-2 px-2.5 py-2 border border-[#D4D4D4] bg-white text-[#111111] hover:border-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <Search className="w-4 h-4 text-[#111111]" />
              <span className="hidden sm:inline text-xs font-medium tracking-wide">Search</span>
            </button>
          </div>

          {/* Center: HMA Monogram + Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateToHome();
            }}
            className="justify-self-center inline-flex items-center gap-3.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
          >
            <img
              src={HMA_LOGO_PATH}
              alt="HMA Monogram"
              referrerPolicy="no-referrer"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-contain bg-[#241206] border border-[#4A3628] shadow-sm shrink-0"
            />
            <span className="font-serif text-3xl sm:text-4xl font-semibold tracking-[0.22em] text-[#111111]">
              HMA
            </span>
          </a>

          {/* Right: Owner Login / Account + Cart Button + Mobile Menu Button */}
          <div className="justify-self-end flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenOwnerLogin}
              aria-label={isOwnerLoggedIn ? 'Owner Overview' : 'Owner Login'}
              title={isOwnerLoggedIn ? 'Owner Logged In' : 'Owner Login'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                isOwnerLoggedIn
                  ? 'border-[#301A0A] bg-[#301A0A] text-white'
                  : 'border-[#D4D4D4] bg-white text-[#111111] hover:border-[#111111]'
              }`}
            >
              <User className="w-4 h-4" />
              {isOwnerLoggedIn && (
                <span className="hidden sm:inline text-xs font-medium tracking-wide">Owner</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center gap-2 px-2.5 py-2 border border-[#D4D4D4] bg-white text-[#111111] hover:border-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <ShoppingBag className="w-4 h-4 text-[#111111]" />
              <span className="hidden sm:inline text-xs font-medium tracking-wide">Cart</span>
              {cartCount > 0 && (
                <span className="font-sans tabular-nums inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-[#111111] text-white text-[10px] font-semibold">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#D4D4D4] bg-white text-[#111111] hover:bg-[#F5F5F5] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Options Row Below Centered Brand */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E5E5]">
        <div className="hidden lg:flex max-w-[1200px] mx-auto px-6 h-12 items-center justify-center">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium text-[#555555]"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateToHome();
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] hover:underline underline-offset-4 decoration-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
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
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm ${
                  selectedDepartment === 'MEN' ? 'text-[#111111] font-semibold' : ''
                }`}
              >
                <span>MEN</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    menMenuOpen ? 'rotate-180 text-[#111111]' : ''
                  }`}
                />
              </button>

              {menMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 border border-[#E5E5E5] bg-white p-1.5 shadow-xl space-y-0.5">
                  {MEN_SUBMENU.map((sub) => (
                    <button
                      key={sub.action}
                      type="button"
                      onClick={() => handleSelectDepartmentItem('MEN', sub.action)}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] transition-colors"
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
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm ${
                  selectedDepartment === 'WOMEN' ? 'text-[#111111] font-semibold' : ''
                }`}
              >
                <span>WOMEN</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    womenMenuOpen ? 'rotate-180 text-[#111111]' : ''
                  }`}
                />
              </button>

              {womenMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 border border-[#E5E5E5] bg-white p-1.5 shadow-xl space-y-0.5">
                  {WOMEN_SUBMENU.map((sub) => (
                    <button
                      key={sub.action}
                      type="button"
                      onClick={() => handleSelectDepartmentItem('WOMEN', sub.action)}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] transition-colors"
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
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
              >
                <span>Winter</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    winterMenuOpen ? 'rotate-180 text-[#111111]' : ''
                  }`}
                />
              </button>

              {winterMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 border border-[#E5E5E5] bg-white p-1.5 shadow-xl">
                  {WINTER_SUBMENU.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => jumpToWinterCategory(sub.label)}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] transition-colors"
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
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
              >
                <span>Summer</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    summerMenuOpen ? 'rotate-180 text-[#111111]' : ''
                  }`}
                />
              </button>

              {summerMenuOpen && (
                <div className="absolute left-0 top-full mt-2 w-44 border border-[#E5E5E5] bg-white p-1.5 shadow-xl space-y-0.5">
                  {SUMMER_SUBMENU.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => jumpToSummerCategory(sub.label)}
                      className="w-full text-left px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] transition-colors"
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
                jumpToStandaloneCategory('Jackets & Sweater', 'Outerwear & Heavy Knits');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] hover:underline underline-offset-4 decoration-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
            >
              Jackets &amp; Sweater
            </a>

            <a
              href="#polos"
              onClick={(e) => {
                e.preventDefault();
                jumpToStandaloneCategory('Polos', 'Knit & Collar Essentials');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] hover:underline underline-offset-4 decoration-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
            >
              Polos
            </a>

            <a
              href="#t-shirts"
              onClick={(e) => {
                e.preventDefault();
                jumpToStandaloneCategory('T-Shirts', 'Heavyweight & Supima Tees');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] hover:underline underline-offset-4 decoration-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
            >
              T-Shirts
            </a>

            <a
              href="#bottoms"
              onClick={(e) => {
                e.preventDefault();
                jumpToStandaloneCategory('Bottoms', 'Pleated Trousers & Chinos');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] hover:underline underline-offset-4 decoration-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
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
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
              >
                <span>Contact</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    contactMenuOpen ? 'rotate-180 text-[#111111]' : ''
                  }`}
                />
              </button>

              {contactMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 border border-[#E5E5E5] bg-white p-2 shadow-xl space-y-1">
                  <a
                    href={`tel:${HMA_CONTACT_NUMBER}`}
                    className="flex items-center justify-between px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] transition-colors"
                  >
                    <span className="text-[#666666]">Number</span>
                    <span className="font-sans tabular-nums tracking-wide font-semibold text-[#111111]">
                      {HMA_CONTACT_NUMBER}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={jumpToContactSection}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] transition-colors"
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
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 hover:text-[#111111] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] rounded-sm"
              >
                <span>Policy</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    policyMenuOpen ? 'rotate-180 text-[#111111]' : ''
                  }`}
                />
              </button>

              {policyMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 border border-[#E5E5E5] bg-white p-1.5 shadow-xl space-y-0.5">
                  <button
                    type="button"
                    onClick={() => handleOpenPolicy('shipping')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] transition-colors"
                  >
                    Delivery Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenPolicy('exchange')}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-[#111111] hover:bg-[#F5F5F5] transition-colors"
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
          <div className="lg:hidden border-t border-[#E5E5E5] bg-white px-6 py-4 max-h-[80vh] overflow-y-auto">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToHome();
                }}
                className="py-3 text-base font-medium text-[#111111] border-b border-[#EEEEEE]"
              >
                Home
              </a>

              <div className="py-3 border-b border-[#EEEEEE]">
                <button
                  type="button"
                  onClick={() => {
                    onSelectDepartment('MEN');
                    navigateToCollection({
                      department: 'MEN',
                      season: 'Winter',
                      category: 'All',
                      title: 'MEN — Fall / Winter',
                      subtitle: 'MEN Seasonal Edit',
                    });
                  }}
                  className="text-base font-medium text-[#111111] mb-2 block"
                >
                  MEN
                </button>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#555555]">
                  {MEN_SUBMENU.map((sub) => (
                    <button
                      key={sub.action}
                      type="button"
                      onClick={() => handleSelectDepartmentItem('MEN', sub.action)}
                      className="text-left py-1 hover:text-[#111111]"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3 border-b border-[#EEEEEE]">
                <button
                  type="button"
                  onClick={() => {
                    onSelectDepartment('WOMEN');
                    navigateToCollection({
                      department: 'WOMEN',
                      season: 'Winter',
                      category: 'All',
                      title: 'WOMEN — Winter / Fall',
                      subtitle: 'WOMEN Seasonal Edit',
                    });
                  }}
                  className="text-base font-medium text-[#111111] mb-2 block"
                >
                  WOMEN
                </button>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#555555]">
                  {WOMEN_SUBMENU.map((sub) => (
                    <button
                      key={sub.action}
                      type="button"
                      onClick={() => handleSelectDepartmentItem('WOMEN', sub.action)}
                      className="text-left py-1 hover:text-[#111111]"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3 border-b border-[#EEEEEE]">
                <button
                  type="button"
                  onClick={() => jumpToWinterCategory('All')}
                  className="text-base font-medium text-[#111111] mb-2 block"
                >
                  Winter
                </button>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#555555]">
                  {WINTER_SUBMENU.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => jumpToWinterCategory(sub.label)}
                      className="text-left py-1 hover:text-[#111111]"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="py-3 border-b border-[#EEEEEE]">
                <button
                  type="button"
                  onClick={() => jumpToSummerCategory('All')}
                  className="text-base font-medium text-[#111111] mb-2 block"
                >
                  Summer
                </button>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#555555]">
                  {SUMMER_SUBMENU.map((sub) => (
                    <button
                      key={sub.label}
                      type="button"
                      onClick={() => jumpToSummerCategory(sub.label)}
                      className="text-left py-1 hover:text-[#111111]"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  jumpToStandaloneCategory('Jackets & Sweater', 'Outerwear & Heavy Knits')
                }
                className="text-left py-3 text-base font-medium text-[#111111] border-b border-[#EEEEEE]"
              >
                Jackets &amp; Sweater
              </button>

              <button
                type="button"
                onClick={() => jumpToStandaloneCategory('Polos', 'Knit & Collar Essentials')}
                className="text-left py-3 text-base font-medium text-[#111111] border-b border-[#EEEEEE]"
              >
                Polos
              </button>

              <button
                type="button"
                onClick={() => jumpToStandaloneCategory('T-Shirts', 'Heavyweight & Supima Tees')}
                className="text-left py-3 text-base font-medium text-[#111111] border-b border-[#EEEEEE]"
              >
                T-Shirts
              </button>

              <button
                type="button"
                onClick={() => jumpToStandaloneCategory('Bottoms', 'Pleated Trousers & Chinos')}
                className="text-left py-3 text-base font-medium text-[#111111] border-b border-[#EEEEEE]"
              >
                Bottoms
              </button>

              <div className="py-3 border-b border-[#EEEEEE]">
                <button
                  type="button"
                  onClick={jumpToContactSection}
                  className="text-base font-medium text-[#111111] mb-1.5 block"
                >
                  Contact
                </button>
                <a
                  href={`tel:${HMA_CONTACT_NUMBER}`}
                  className="pl-4 text-sm font-sans tabular-nums tracking-wide font-semibold text-[#111111] block py-1"
                >
                  {HMA_CONTACT_NUMBER}
                </a>
              </div>

              <div className="py-3 border-b border-[#EEEEEE]">
                <span className="text-base font-medium text-[#111111] mb-2 block">Policy</span>
                <div className="pl-4 flex flex-col gap-2 text-sm text-[#555555]">
                  <button
                    type="button"
                    onClick={() => handleOpenPolicy('shipping')}
                    className="text-left py-1 hover:text-[#111111]"
                  >
                    Delivery Policy
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenPolicy('exchange')}
                    className="text-left py-1 hover:text-[#111111]"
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
