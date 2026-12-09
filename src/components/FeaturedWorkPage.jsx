import { useState } from 'react';
import { FEATURED_DECKS } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

const FILTER_OPTIONS = ['All', 'Corporate / Branded', 'Promotional', 'Souvenir', 'Premium'];

const BRAND_MENTIONS = [
  'YouTube',
  'Adobe',
  'Royal Enfield',
  'Netflix',
  'CRED',
  'MakeMyTrip',
];

export default function FeaturedWorkPage({ onNavigate, onRequestSimilar }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleDecks =
    activeFilter === 'All'
      ? FEATURED_DECKS
      : FEATURED_DECKS.filter((deck) => deck.category === activeFilter);

  return (
    <div className="bg-[#FAF7F2]">
      {/* Page Banner */}
      <section className="cardstock-pattern text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#D1D5DB]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#E5C272] transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#E5C272]">Featured Work</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C272]">
              <SuitIcon suit="spade" className="h-3.5 w-3.5" />
              <span>Featured Portfolio</span>
            </div>

            <h1 className="font-display mt-5 text-3xl font-semibold leading-tight text-white sm:text-5xl">
              Custom Deck Concepts &amp; Brand Showcases
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
              Explore sample decks inspired by leading entertainment, automotive,
              fintech, and travel brands—demonstrating custom card backs, face motifs,
              and bespoke packaging styles.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter featured decks by category"
            >
              {FILTER_OPTIONS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={isActive}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      isActive
                        ? 'bg-[#121824] text-[#E5C272] shadow-sm'
                        : 'border border-[#DDD5C7] bg-white text-[#4B5563] hover:border-[#121824] hover:text-[#121824]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#9E2A2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7F1D1D] sm:self-auto"
            >
              <span>Start Your Custom Project</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-8 grid gap-7 sm:grid-cols-2">
            {visibleDecks.map((deck) => (
              <article
                key={deck.id}
                className="deck-card group overflow-hidden rounded-2xl border border-[#E2DACB] bg-white shadow-sm hover:border-[#C89B3C] hover:shadow-xl"
              >
                <div className="relative overflow-hidden bg-[#121824]">
                  <img
                    src={deck.image}
                    alt={deck.alt}
                    className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-[#121824]/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#E5C272] ring-1 ring-[#C89B3C]/35">
                    {deck.category}
                  </span>
                </div>

                <div className="p-6">
                  <h2 className="font-display text-xl font-semibold text-[#121824] sm:text-2xl">
                    {deck.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {deck.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F1ECE2] pt-4">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#6B7280]">
                      Custom Deck &amp; Box Concept
                    </span>
                    <button
                      type="button"
                      onClick={() => onRequestSimilar(deck.enquiryCategory)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E2A2B] transition-colors hover:text-[#7F1D1D]"
                    >
                      <span>Plan Similar Deck</span>
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Brand Styles Highlight */}
          <div className="mt-12 rounded-2xl border border-[#E2DACB] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#121824]">
                  Brand-Style Inspirations Across Our Portfolio
                </h2>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Showcase concepts inspired by styles featured on www.aiphplayingcards.in.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {BRAND_MENTIONS.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-full border border-[#E5DEC9] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-semibold text-[#121824]"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
