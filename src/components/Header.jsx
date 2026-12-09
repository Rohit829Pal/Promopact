import { useEffect, useRef, useState } from 'react';
import { PRODUCT_CATEGORIES } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

function ChevronDownIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Header({ currentPath, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [mobileCollectionOpen, setMobileCollectionOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setCollectionOpen(false);
        setMobileCollectionOpen(false);
      }
    };
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCollectionOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const closeAllMenus = () => {
    setMobileOpen(false);
    setCollectionOpen(false);
    setMobileCollectionOpen(false);
  };

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    closeAllMenus();
    onNavigate(path);
  };

  const isCollectionActive = currentPath.startsWith('/collection');

  const navItemClass = (isActive) =>
    `text-sm font-medium transition-colors focus:outline-none focus-visible:text-[#9E2A2B] ${
      isActive ? 'text-[#9E2A2B] font-semibold' : 'text-[#374151] hover:text-[#9E2A2B]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E4DDD1] shadow-sm'
          : 'bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A2B] rounded-lg pr-2"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#121824] text-[#C89B3C] shadow-sm ring-1 ring-[#C89B3C]/30 transition-transform duration-200 group-hover:scale-105">
            <SuitIcon suit="spade" className="h-5 w-5" />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="font-display truncate text-base font-bold tracking-tight text-[#121824] sm:text-xl">
              A India Print House
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6B7280]">
              Custom Playing Cards
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary Navigation">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-current={currentPath === '/' ? 'page' : undefined}
            className={navItemClass(currentPath === '/')}
          >
            Home
          </a>

          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            aria-current={currentPath === '/about' ? 'page' : undefined}
            className={navItemClass(currentPath === '/about')}
          >
            About
          </a>

          {/* Collection Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setCollectionOpen(true)}
            onMouseLeave={() => setCollectionOpen(false)}
          >
            <a
              href="/collection"
              onClick={(e) => handleLinkClick(e, '/collection')}
              aria-expanded={collectionOpen}
              aria-haspopup="true"
              aria-controls="desktop-collection-menu"
              aria-current={isCollectionActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 ${navItemClass(
                isCollectionActive || collectionOpen,
              )}`}
            >
              <span>Collection</span>
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform duration-200 ${
                  collectionOpen ? 'rotate-180 text-[#9E2A2B]' : ''
                }`}
              />
            </a>

            {collectionOpen && (
              <div
                id="desktop-collection-menu"
                role="menu"
                aria-label="Card Collection Categories"
                className="absolute left-1/2 top-full z-50 w-[26rem] -translate-x-1/2 pt-3"
              >
                <div className="overflow-hidden rounded-2xl border border-[#E2DACB] bg-white p-3 shadow-xl shadow-[#121824]/10">
                  <div className="mb-2 flex items-center justify-between px-2.5 pt-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E2A2B]">
                      Playing Card Collections
                    </span>
                    <a
                      href="/collection"
                      onClick={(e) => handleLinkClick(e, '/collection')}
                      className="text-xs font-semibold text-[#374151] hover:text-[#9E2A2B]"
                    >
                      View All
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {PRODUCT_CATEGORIES.map((category) => {
                      const isRed = category.suit === 'heart' || category.suit === 'diamond';
                      return (
                        <a
                          key={category.id}
                          href={`/collection/${category.id}`}
                          role="menuitem"
                          onClick={(e) => handleLinkClick(e, `/collection/${category.id}`)}
                          className="group flex items-start gap-2.5 rounded-xl p-2.5 text-left transition-colors hover:bg-[#FAF7F2] focus:bg-[#FAF7F2] focus:outline-none"
                        >
                          <span
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FAF7F2] ring-1 ring-[#ECE5D8] transition-colors group-hover:bg-[#121824] ${
                              isRed
                                ? 'text-[#9E2A2B] group-hover:text-[#F87171]'
                                : 'text-[#121824] group-hover:text-[#E5C272]'
                            }`}
                          >
                            <SuitIcon suit={category.suit} className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-[#121824] group-hover:text-[#9E2A2B]">
                              {category.title}
                            </span>
                            <span className="block truncate text-[11px] text-[#6B7280]">
                              {category.tagline}
                            </span>
                          </span>
                        </a>
                      );
                    })}
                  </div>

                  <div className="mt-2 border-t border-[#EFE9DC] pt-2">
                    <a
                      href="/featured-work"
                      onClick={(e) => handleLinkClick(e, '/featured-work')}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[#121824] transition-colors hover:bg-[#FAF7F2] hover:text-[#9E2A2B]"
                    >
                      <span>Explore Featured Brand Decks</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/featured-work"
            onClick={(e) => handleLinkClick(e, '/featured-work')}
            aria-current={currentPath === '/featured-work' ? 'page' : undefined}
            className={navItemClass(currentPath === '/featured-work')}
          >
            Featured Work
          </a>

          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            className={navItemClass(currentPath === '/contact')}
          >
            Contact
          </a>
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#9E2A2B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#7F1D1D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A2B] focus-visible:ring-offset-2"
          >
            <span>Request Quote</span>
            <ArrowRightIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDD5C8] bg-white text-[#121824] transition-colors hover:bg-[#F3EDE2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A2B] lg:hidden"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[#E4DDD1] bg-[#FAF7F2] px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-[#EFE8DB] ${
                  currentPath === '/' ? 'text-[#9E2A2B] font-semibold' : 'text-[#1F2937]'
                }`}
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="/about"
                onClick={(e) => handleLinkClick(e, '/about')}
                className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-[#EFE8DB] ${
                  currentPath === '/about' ? 'text-[#9E2A2B] font-semibold' : 'text-[#1F2937]'
                }`}
              >
                About
              </a>
            </li>

            {/* Mobile Collection Dropdown Accordion */}
            <li>
              <button
                type="button"
                onClick={() => setMobileCollectionOpen((prev) => !prev)}
                aria-expanded={mobileCollectionOpen}
                aria-controls="mobile-collection-submenu"
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-[#EFE8DB] ${
                  isCollectionActive ? 'text-[#9E2A2B] font-semibold' : 'text-[#1F2937]'
                }`}
              >
                <span>Collection</span>
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileCollectionOpen ? 'rotate-180 text-[#9E2A2B]' : ''
                  }`}
                />
              </button>

              {mobileCollectionOpen && (
                <ul
                  id="mobile-collection-submenu"
                  className="mt-1 space-y-1 rounded-xl border border-[#E4DDD1] bg-white p-2"
                >
                  <li>
                    <a
                      href="/collection"
                      onClick={(e) => handleLinkClick(e, '/collection')}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-[#9E2A2B] hover:bg-[#FAF7F2]"
                    >
                      <span>All Card Collections</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </li>
                  {PRODUCT_CATEGORIES.map((category) => (
                    <li key={category.id}>
                      <a
                        href={`/collection/${category.id}`}
                        onClick={(e) => handleLinkClick(e, `/collection/${category.id}`)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#374151] transition-colors hover:bg-[#FAF7F2] hover:text-[#9E2A2B]"
                      >
                        <SuitIcon
                          suit={category.suit}
                          className={`h-3.5 w-3.5 shrink-0 ${
                            category.suit === 'heart' || category.suit === 'diamond'
                              ? 'text-[#9E2A2B]'
                              : 'text-[#121824]'
                          }`}
                        />
                        <span>{category.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <a
                href="/featured-work"
                onClick={(e) => handleLinkClick(e, '/featured-work')}
                className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-[#EFE8DB] ${
                  currentPath === '/featured-work' ? 'text-[#9E2A2B] font-semibold' : 'text-[#1F2937]'
                }`}
              >
                Featured Work
              </a>
            </li>
            <li>
              <a
                href="/contact"
                onClick={(e) => handleLinkClick(e, '/contact')}
                className={`block rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-[#EFE8DB] ${
                  currentPath === '/contact' ? 'text-[#9E2A2B] font-semibold' : 'text-[#1F2937]'
                }`}
              >
                Contact
              </a>
            </li>
          </ul>
          <div className="mt-3 border-t border-[#E4DDD1] pt-3">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#9E2A2B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7F1D1D]"
            >
              <span>Request Custom Quote</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
