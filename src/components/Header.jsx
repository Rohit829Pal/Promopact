import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

export default function Header({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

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
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A2B] rounded-lg pr-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#121824] text-[#C89B3C] shadow-sm ring-1 ring-[#C89B3C]/30 transition-transform duration-200 group-hover:scale-105">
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
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-[#374151] transition-colors hover:text-[#9E2A2B] focus:outline-none focus-visible:text-[#9E2A2B] focus-visible:underline underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#enquiry"
            onClick={(e) => handleLinkClick(e, '#enquiry')}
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
          className="border-t border-[#E4DDD1] bg-[#FAF7F2] px-4 pb-5 pt-3 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#1F2937] transition-colors hover:bg-[#EFE8DB] hover:text-[#9E2A2B]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-[#E4DDD1]">
            <a
              href="#enquiry"
              onClick={(e) => handleLinkClick(e, '#enquiry')}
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
