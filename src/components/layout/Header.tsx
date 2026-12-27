'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import wordmarkMaroonSrc from '../../assets4/Wordmark - Transparent Background (Maroon)(1).png';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  ChevronDown,
  Search,
  FileText,
  User,
  LogOut,
  ChevronRight,
  GraduationCap,
  Package,
  BookOpen,
  Briefcase,
  Sparkles,
  Calendar,
  Flower2,
  ShieldCheck,
  Heart,
  Baby,
  ShoppingCart,
  Clock
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useFifteenMinuteCall } from '../../context/FifteenMinuteCallContext';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';
import { useAuth } from '../../context/AuthContext';
import { SmartSearch } from '../seyol/SmartSearch';

interface NavLinkItem {
  name: string;
  href: string;
  key?: string;
  shortName?: string;
  longName?: string;
}

const PRODUCT_DROPDOWN_ITEMS = [
  { name: 'Soothing Baby Massage Oil', href: '/products/soothing-baby-massage-oil' },
  {
    name: 'Nourishing Baby Massage Oil',
    href: '/products/nourishing-baby-massage-oil-traditional-herbal',
  },
  {
    name: 'Gentle Baby Bath Powder',
    href: '/products/gentle-baby-bath-powder-nalangu-maavu',
  },
  { name: 'Tummy Comfort Roll-On', href: '/products/colic-relief-tummy-roll-on' },
  {
    name: 'Restorative Mother Massage Oil',
    href: '/products/restorative-mother-postpartum-massage-oil',
  },
  {
    name: 'Rejuvenating Herbal Bath Sachet',
    href: '/products/warming-mother-herbal-bath-sachet-vethu-kuli',
  },
  { name: 'Traditional Prasava Legiyam', href: '/products/traditional-prasava-legiyam' },
  { name: 'Traditional Sambirani Care Set', href: '/products/traditional-sambirani-care-set' },
  { name: 'Ayurvedic Baby Kajal', href: '/products/ayurvedic-baby-kajal' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, openCart } = useCart();
  const { openCallBooking } = useFifteenMinuteCall();
  const { openEnquiry } = useQuickEnquiry();
  const { isAuthenticated, user, openAuthModal, logout } = useAuth();
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Instant route pre-warming
  useEffect(() => {
    const routes = ['/', '/services', '/classes', '/products', '/resources', '/our-story', '/careers'];
    routes.forEach((route) => {
      try {
        router.prefetch(route);
      } catch (e) {}
    });
  }, [router]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/portal')) {
    return null;
  }

  const handleMouseEnter = (menuKey: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menuKey);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const getDropdownAlignmentClass = (key?: string) => {
    switch (key) {
      case 'services':
        return 'left-0';
      case 'classes':
        return 'left-0';
      case 'products':
        return 'left-1/2 -translate-x-1/2';
      case 'resources':
        return 'right-0';
      default:
        return 'left-1/2 -translate-x-1/2';
    }
  };

  const navLinks: NavLinkItem[] = [
    { name: 'Start Here', href: '/' },
    { name: 'Services', href: '/services', key: 'services' },
    { name: 'Classes', href: '/classes', key: 'classes' },
    { name: 'Products', href: '/products', key: 'products' },
    { name: 'Careers & Training', shortName: 'Careers', longName: 'Careers & Training', href: '/careers' },
    { name: 'Resources', href: '/resources' },
    { name: 'Our Story', href: '/our-story' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center pt-1.5 sm:pt-2 px-2 sm:px-3 pointer-events-none">
      {/* Mobile Backdrop Overlay when menu is open */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs lg:hidden pointer-events-auto z-40 animate-fadeIn"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="pointer-events-auto w-full max-w-[1280px] relative z-50 flex flex-col">
        
        {/* ── Sleek White Floating Navbar Container ── */}
        <div className="w-full bg-white rounded-xl sm:rounded-2xl h-[58px] sm:h-[64px] px-3 sm:px-4 xl:px-6 shadow-[0_4px_30px_rgba(0,0,0,0.08)] flex items-center justify-between gap-1.5 sm:gap-3 border border-neutral-200/80">
          
          {/* ── Left: SEYOL Wordmark Logo ── */}
          <Link
            href="/"
            className="shrink-0 flex items-center pr-1 cursor-pointer group"
          >
            <div className="relative w-[72px] xs:w-[80px] sm:w-[90px] h-[22px] sm:h-[26px] shrink-0">
              <Image
                src={wordmarkMaroonSrc}
                alt="SEYOL Mother & Baby Care"
                fill
                priority
                unoptimized
                className="object-contain object-left group-hover:scale-105 transition-transform duration-200"
              />
            </div>
          </Link>

          {/* ── Center: Desktop Navigation Bar with Dropdowns (64px height centered) ── */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1 shrink font-heading text-[12.5px] xl:text-[13.5px] font-semibold text-neutral-800 tracking-wide leading-none h-[64px]">
            {navLinks.map((link) => {
              const isCurrentRoute = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href)) || (link.href === '/' && pathname === '/start-here');
              const isDropdownOpen = link.key && activeDropdown === link.key;
              const isHighlighted = isDropdownOpen || (isCurrentRoute && !activeDropdown);

              if (link.key) {
                return (
                  <div
                    key={link.name}
                    className="relative group flex items-center h-[64px]"
                    onMouseEnter={() => handleMouseEnter(link.key!)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <Link
                      href={link.href}
                      prefetch={true}
                      onClick={() => setActiveDropdown(null)}
                      className={`relative flex items-center space-x-0.5 px-1.5 xl:px-2.5 py-2 whitespace-nowrap rounded-lg transition-all duration-150 cursor-pointer ${
                        isHighlighted
                          ? 'text-[#7B1131] font-bold'
                          : 'text-neutral-700 hover:text-black hover:bg-neutral-50/80'
                      }`}
                    >
                      <span className="relative whitespace-nowrap">
                        {link.longName ? (
                          <>
                            <span className="hidden xl:inline">{link.longName}</span>
                            <span className="xl:hidden">{link.shortName}</span>
                          </>
                        ) : (
                          link.name
                        )}
                        {isCurrentRoute && !isDropdownOpen && (
                          <span className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] bg-[#7B1131] rounded-full" />
                        )}
                      </span>
                      <ChevronDown className={`w-2.5 h-2.5 transition-transform duration-200 ml-0.5 shrink-0 ${isDropdownOpen ? 'rotate-180 text-[#7B1131]' : 'opacity-60'}`} />
                    </Link>

                    {/* Dropdown Menu Container */}
                    <div
                      onMouseEnter={() => handleMouseEnter(link.key!)}
                      onMouseLeave={handleMouseLeave}
                      className={`absolute top-[58px] ${getDropdownAlignmentClass(link.key)} pt-2 transition-all duration-200 z-[9999] pointer-events-auto ${
                        isDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                      }`}
                    >
                      {/* Services Dropdown (Clean 1 Column matching Classes) */}
                      {link.key === 'services' && (
                        <div
                          className="w-[460px] bg-white border border-neutral-200 shadow-[0_25px_60px_rgba(0,0,0,0.22)] rounded-3xl p-4 text-left"
                          style={{ backgroundColor: '#ffffff' }}
                        >
                          <div className="space-y-0.5 max-h-[480px] overflow-y-auto pr-1">
                            {[
                              { name: 'Preconception Support', href: '/services/preconception-support' },
                              { name: 'Prenatal Massage', href: '/services/prenatal-massage-therapy' },
                              { name: 'Birth Doula Support', href: '/services/birth-doula-support' },
                              { name: 'Postpartum Massage & Wrap', href: '/services/postpartum-massage-and-wrap' },
                              { name: 'Signature Infant Massage & Bath', href: '/services/infant-massage-and-bath' },
                              { name: 'Mother & Baby Combo Packages', href: '/services/mother-and-baby-combo-packages' },
                              { name: 'Stay-In Confinement Nanny', href: '/services/stay-in-confinement-nanny-support' },
                              { name: 'Hourly Newborn Support', href: '/services/hourly-newborn-support' },
                              { name: 'Lactation & Feeding Support', href: '/services/lactation-and-breastfeeding-support' },
                              { name: 'General Consultation', href: '/services/holistic-care-guidance-consultation' },
                            ].map((svc) => (
                              <Link
                                key={svc.name}
                                href={svc.href}
                                onClick={() => setActiveDropdown(null)}
                                className="px-3.5 py-2 hover:bg-[#FAF6EE] rounded-xl transition-all block group/item"
                              >
                                <div className="text-xs sm:text-[13px] font-bold text-neutral-900 group-hover/item:text-[#7B1131] transition-colors leading-snug">
                                  {svc.name}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Classes Dropdown */}
                      {link.key === 'classes' && (
                        <div
                          className="w-[460px] bg-white border border-neutral-200 shadow-[0_25px_60px_rgba(0,0,0,0.22)] rounded-3xl p-4 text-left"
                          style={{ backgroundColor: '#ffffff' }}
                        >
                          <div className="space-y-0.5 max-h-[480px] overflow-y-auto pr-1">
                            {[
                              { name: 'Traditional Baby Massage & Bath Class', href: '/classes/traditional-baby-massage-and-bath-workshop' },
                              { name: 'Newborn Care Class for New Parents', href: '/classes/newborn-care-essentials-for-modern-parents' },
                              { name: 'Postpartum & Confinement Preparation Class', href: '/classes/postpartum-and-confinement-preparation' },
                              { name: 'Birth Preparation Class', href: '/classes/preparing-for-birth-with-seyol' },
                              { name: 'Breastfeeding & Bottle Feeding Class', href: '/classes/breastfeeding-and-bottle-feeding-basics' },
                              { name: 'Prenatal Movement & Comfort Class', href: '/classes/prenatal-movement-and-pelvic-comfort' },
                              { name: 'Pregnancy & Postpartum Nutrition Class', href: '/classes/pregnancy-to-postpartum-traditional-nourishment' },
                              { name: 'Family & Helper Newborn Care Class', href: '/classes/partner-and-family-preparation-for-baby' },
                              { name: 'Birth, Newborn Care & Postpartum Preparation Package', href: '/classes/birth-newborn-care-and-postpartum-preparation-package' },
                              { name: 'Premium Birth, Newborn Care & Postpartum Nutrition Package', href: '/classes/premium-birth-newborn-care-and-postpartum-nutrition-package' },
                              { name: 'Newborn Care, Massage, Bath & Feeding Class Package', href: '/classes/newborn-care-massage-bath-and-feeding-class-package' },
                            ].map((cls) => (
                              <Link
                                key={cls.name}
                                href={cls.href}
                                onClick={() => setActiveDropdown(null)}
                                className="px-3.5 py-2 hover:bg-[#FAF6EE] rounded-xl transition-all block group/item"
                              >
                                <div className="text-xs sm:text-[13px] font-bold text-neutral-900 group-hover/item:text-[#7B1131] transition-colors leading-snug">
                                  {cls.name}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Products Dropdown */}
                      {link.key === 'products' && (
                        <div
                          className="w-[460px] bg-white border border-neutral-200 shadow-[0_25px_60px_rgba(0,0,0,0.22)] rounded-3xl p-4 text-left"
                          style={{ backgroundColor: '#ffffff' }}
                        >
                          <div className="space-y-0.5 max-h-[480px] overflow-y-auto pr-1">
                            {PRODUCT_DROPDOWN_ITEMS.map((prod) => (
                              <Link
                                key={prod.name}
                                href={prod.href}
                                onClick={() => setActiveDropdown(null)}
                                className="px-3.5 py-2 hover:bg-[#FAF6EE] rounded-xl transition-all block group/item"
                              >
                                <div className="text-xs sm:text-[13px] font-bold text-neutral-900 group-hover/item:text-[#7B1131] transition-colors leading-snug">
                                  {prod.name}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Resources Dropdown */}
                      {link.key === 'resources' && (
                        <div
                          className="w-[480px] bg-white border border-neutral-200 shadow-[0_25px_60px_rgba(0,0,0,0.22)] rounded-3xl p-5 text-left"
                          style={{ backgroundColor: '#ffffff' }}
                        >
                          <div className="space-y-1">
                            {[
                              { name: 'The Sacred 40-Day Confinement Guide', desc: 'Traditional South Indian postpartum recovery handbook', href: '/resources' },
                              { name: 'Hospital Bag & Birth Sanctuary Checklist', desc: 'Essential items for labour, hospital, and home return', href: '/resources' },
                              { name: 'Newborn Sleep & Feeding Log Tracker', desc: 'Daily milestone monitoring template', href: '/resources' },
                              { name: 'Video Tutorials & Ritual Demonstrations', desc: 'Belly binding, bath holds, and infant massage techniques', href: '/resources' },
                              { name: 'Clinical Safety & Evidence FAQ', desc: 'Answers vetted by certified doulas and matrons', href: '/resources' },
                            ].map((res) => (
                              <Link
                                key={res.name}
                                href={res.href}
                                onClick={() => setActiveDropdown(null)}
                                className="p-2.5 hover:bg-[#FAF6EE] rounded-xl transition-all block group/item"
                              >
                                <div className="text-xs font-bold text-neutral-900 group-hover/item:text-[#7B1131] transition-colors">
                                  {res.name}
                                </div>
                                <div className="text-[11px] text-neutral-500 truncate">
                                  {res.desc}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  prefetch={true}
                  className={`relative flex items-center px-1.5 xl:px-2.5 py-2 whitespace-nowrap rounded-lg transition-all duration-150 ${
                    isHighlighted
                      ? 'text-[#7B1131] font-bold'
                      : 'text-neutral-700 hover:text-black hover:bg-neutral-50/80'
                  }`}
                >
                  <span className="relative whitespace-nowrap">
                    {link.longName ? (
                      <>
                        <span className="hidden xl:inline">{link.longName}</span>
                        <span className="xl:hidden">{link.shortName}</span>
                      </>
                    ) : (
                      link.name
                    )}
                    {isCurrentRoute && (
                      <span className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] bg-[#7B1131] rounded-full" />
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* ── Right: Action Buttons (Search, Profile, Cart, CTA) ── */}
          <div className="flex items-center space-x-1 sm:space-x-1.5 shrink-0">
            
            {/* 1. Search Button */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search SEYOL Care"
              className="w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] lg:w-8 lg:h-8 rounded-full flex items-center justify-center text-neutral-600 hover:text-[#7B1131] hover:bg-[#FAF6EE] transition-all cursor-pointer shrink-0"
              title="Search SEYOL Care"
            >
              <Search className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </button>

            {/* 2. User Profile Pill Button */}
            {isAuthenticated && user ? (
              <div className="relative group/profile flex items-center shrink-0">
                <Link
                  href="/portal"
                  prefetch={true}
                  className="flex items-center space-x-1 sm:space-x-1.5 px-2.5 sm:px-3 h-[32px] sm:h-[36px] rounded-full bg-[#FAF5F7] hover:bg-[#F3EBF0] text-[#7B1131] border border-[#E8D7DC] text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs shrink-0"
                  title="My Care Portal"
                >
                  <div className="relative w-4 h-4 rounded-full overflow-hidden border border-[#7B1131]/40 shrink-0">
                    <Image src={user.avatar} alt={user.name} fill unoptimized className="object-cover" />
                  </div>
                  <span className="truncate max-w-[55px] sm:max-w-[70px] text-[#7B1131] font-bold text-[11px] sm:text-[11.5px]">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-2.5 h-2.5 text-[#7B1131]" />
                </Link>

                {/* Profile Dropdown */}
                <div className="absolute right-0 top-full pt-2 w-60 hidden group-hover/profile:block z-50 animate-fadeIn">
                  <div className="bg-[#FAF6EE] rounded-2xl p-3.5 border border-[#7B1131]/30 shadow-warm-lg space-y-2.5 text-xs text-brown">
                    <div className="flex items-center space-x-2.5 pb-2 border-b border-cream-border">
                      <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#7B1131] shrink-0">
                        <Image src={user.avatar} alt={user.name} fill unoptimized className="object-cover" />
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-bold text-brown truncate">{user.name}</div>
                        <div className="text-[10px] text-[#7B1131] font-semibold truncate">{user.eddOrBabyAge}</div>
                      </div>
                    </div>

                    <Link
                      href="/portal"
                      className="w-full py-2 px-3 rounded-xl bg-[#7B1131] text-cream-light font-bold flex items-center justify-between hover:bg-[#650E28] transition-colors shadow-xs"
                    >
                      <div className="flex items-center space-x-1.5">
                        <FileText className="w-3.5 h-3.5 text-gold-light" />
                        <span>My Care Portal</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-gold-light" />
                    </Link>

                    <button
                      onClick={logout}
                      className="w-full py-1.5 px-3 rounded-xl text-left text-brown-muted hover:text-[#7B1131] hover:bg-white flex items-center space-x-1.5 transition-colors font-semibold"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal()}
                className="flex items-center space-x-1 sm:space-x-1.5 px-2.5 sm:px-3 h-[32px] sm:h-[36px] rounded-full bg-[#FAF5F7] hover:bg-[#F3EBF0] text-[#7B1131] border border-[#E8D7DC] text-[11px] sm:text-xs font-bold transition-all cursor-pointer shadow-2xs shrink-0"
                title="Log in to SEYOL Portal"
              >
                <div className="w-4 h-4 rounded-full bg-[#7B1131]/10 flex items-center justify-center shrink-0">
                  <User className="w-2.5 h-2.5 text-[#7B1131]" />
                </div>
                <span>Ananya</span>
                <ChevronDown className="w-2.5 h-2.5 text-[#7B1131]" />
              </button>
            )}

            {/* 3. Shopping Cart Button */}
            <Link
              href="/cart"
              aria-label="View Shopping Cart"
              className="relative w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] lg:w-8 lg:h-8 rounded-full flex items-center justify-center text-neutral-600 hover:text-[#7B1131] hover:bg-[#FAF6EE] transition-all cursor-pointer shrink-0"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#7B1131] text-white text-[9px] font-bold min-w-[16px] h-[16px] px-0.5 rounded-full flex items-center justify-center ring-1.5 ring-white shadow-2xs leading-none">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            {/* 4. Book a 15-Minute Call Button */}
            <button
              onClick={() => openCallBooking()}
              aria-label="Book a 15-Minute Call"
              className="px-3 xl:px-4 h-[32px] sm:h-[36px] rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white text-[10.5px] xl:text-[11.5px] font-heading font-bold tracking-wide transition-all duration-150 whitespace-nowrap cursor-pointer shadow-xs flex items-center justify-center shrink-0 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Book a 15-Minute Call</span>
            </button>

            {/* 5. Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="lg:hidden w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] rounded-full bg-[#FAF6EE] hover:bg-[#F2ECE1] border border-[#EADBCC] text-[#7B1131] flex items-center justify-center transition-colors duration-200 shrink-0 cursor-pointer ml-0.5"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>

        {/* ── Mobile Drawer Navigation (Centered & perfectly aligned below floating bar) ── */}
        {mobileMenuOpen && (
          <div className="lg:hidden w-full mt-2 bg-white rounded-2xl sm:rounded-3xl border border-neutral-200 shadow-[0_16px_40px_rgba(58,29,29,0.14)] p-4 animate-fadeIn max-h-[calc(100dvh-85px)] overflow-y-auto">
            <div className="flex flex-col space-y-1.5 font-sans text-sm">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href)) || (link.href === '/' && pathname === '/start-here');
                if (link.key === 'products') {
                  return (
                    <div key={link.name} className="flex flex-col space-y-1">
                      <div
                        className={`rounded-xl font-semibold transition-colors flex items-center justify-between ${
                          isActive
                            ? 'bg-[#7B1131] text-white shadow-xs'
                            : 'text-neutral-800 hover:bg-[#FAF6EE] hover:text-[#7B1131]'
                        }`}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex-1 px-3.5 py-2.5 text-[13.5px]"
                        >
                          {link.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((prev) => !prev)}
                          aria-label="Toggle Products Submenu"
                          aria-expanded={mobileProductsOpen}
                          className="px-3.5 py-2.5 cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              mobileProductsOpen ? 'rotate-180' : ''
                            } ${isActive ? 'text-white/90' : 'text-neutral-500'}`}
                          />
                        </button>
                      </div>

                      {mobileProductsOpen && (
                        <div className="pl-3 ml-3 border-l border-[#EAE1D5] flex flex-col space-y-0.5 py-1">
                          {PRODUCT_DROPDOWN_ITEMS.map((prod) => (
                            <Link
                              key={prod.name}
                              href={prod.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                                pathname === prod.href
                                  ? 'bg-[#FAF0EB] text-[#7B1131]'
                                  : 'text-neutral-700 hover:bg-[#FAF6EE] hover:text-[#7B1131]'
                              }`}
                            >
                              {prod.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#7B1131] text-white shadow-xs'
                        : 'text-neutral-800 hover:bg-[#FAF6EE] hover:text-[#7B1131]'
                    }`}
                  >
                    <span className="text-[13.5px]">{link.name}</span>
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white/80' : 'text-neutral-400'}`} />
                  </Link>
                );
              })}

              <div className="pt-3 flex flex-col space-y-2 border-t border-neutral-100 mt-1">
                <Link
                  href="/portal"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#FAF6EE] text-[#7B1131] border border-[#7B1131]/30 hover:border-[#7B1131] font-bold text-center text-xs shadow-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#7B1131]" />
                  <span>My SEYOL Care Portal</span>
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 px-4 rounded-xl bg-white text-[#7B1131] border border-neutral-200 hover:border-[#7B1131] font-bold text-center text-xs shadow-2xs flex items-center justify-between transition-colors cursor-pointer"
                >
                  <div className="flex items-center space-x-2">
                    <ShoppingCart className="w-4 h-4 text-[#7B1131]" />
                    <span>Shopping Cart</span>
                  </div>
                  {totalItems > 0 && (
                    <span className="bg-[#7B1131] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {totalItems} {totalItems === 1 ? 'item' : 'items'}
                    </span>
                  )}
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openCallBooking();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-center text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Clock className="w-3.5 h-3.5 text-white" />
                  <span>Book a 15-Minute Call</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Global Smart Search Modal */}
      <SmartSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
};

export default Header;
