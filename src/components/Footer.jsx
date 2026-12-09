import { PRODUCT_CATEGORIES } from '../data/siteData';
import { SuitIcon } from './SuitIcon';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#121824] text-[#D1D5DB]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#E5C272] ring-1 ring-[#C89B3C]/30">
                <SuitIcon suit="spade" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  A India Print House
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#9CA3AF]">
                  Customized Playing Cards
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              Manufacturer of customized playing cards, promotional decks, corporate gift
              sets, souvenir cards, and educational flash cards.
            </p>
          </div>

          {/* Pages Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C272]">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="transition-colors hover:text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLinkClick(e, '/about')}
                  className="transition-colors hover:text-white"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/collection"
                  onClick={(e) => handleLinkClick(e, '/collection')}
                  className="transition-colors hover:text-white"
                >
                  Collection
                </a>
              </li>
              <li>
                <a
                  href="/featured-work"
                  onClick={(e) => handleLinkClick(e, '/featured-work')}
                  className="transition-colors hover:text-white"
                >
                  Featured Work
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="transition-colors hover:text-white"
                >
                  Contact &amp; Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Product Collection */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C272]">
              Card Collection
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href={`/collection/${category.id}`}
                    onClick={(e) => handleLinkClick(e, `/collection/${category.id}`)}
                    className="transition-colors hover:text-white"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} A India Print House. All rights reserved.</p>
          <p>
            Brand inspiration:{' '}
            <a
              href="https://www.aiphplayingcards.in"
              target="_blank"
              rel="noreferrer"
              className="text-[#E5C272] hover:underline"
            >
              www.aiphplayingcards.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
