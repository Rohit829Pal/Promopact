import { useState } from 'react';
import { FEATURED_DECKS } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

const FILTER_OPTIONS = ['All', 'Corporate / Branded', 'Promotional', 'Souvenir', 'Premium'];

export default function FeaturedWorkSection({ onRequestSimilar }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleDecks =
    activeFilter === 'All'
      ? FEATURED_DECKS
      : FEATURED_DECKS.filter((deck) => deck.category === activeFilter);

  return (
    <section id="featured-work" className="bg-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E2A2B]">
              <SuitIcon suit="diamond" className="h-3.5 w-3.5" />
              <span>Featured Work</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#121824] sm:text-4xl">
              Selected Brand &amp; Custom Deck Showcases
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Sample custom deck concepts inspired by leading consumer, lifestyle, and
              entertainment brands—illustrating how card faces, backs, and packaging
              adapt to distinct brand worlds.
            </p>
          </div>

          {/* Interactive Category Filter */}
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
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A2B] sm:text-sm ${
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
        </div>

        {/* Showcase Grid */}
        <div className="mt-10 grid gap-7 sm:grid-cols-2">
          {visibleDecks.map((deck) => (
            <article
              key={deck.id}
              className="deck-card group overflow-hidden rounded-2xl border border-[#E2DACB] bg-white shadow-sm hover:border-[#C89B3C] hover:shadow-xl focus-within:border-[#C89B3C] focus-within:shadow-xl"
            >
              <div className="relative overflow-hidden bg-[#121824]">
                <img
                  src={deck.image}
                  alt={deck.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#121824]/90 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#E5C272] backdrop-blur-sm ring-1 ring-[#C89B3C]/35">
                  {deck.category}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-[#121824] sm:text-2xl">
                  {deck.title}
                </h3>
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
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E2A2B] transition-colors hover:text-[#7F1D1D] focus:outline-none focus-visible:underline"
                  >
                    <span>Plan Similar Deck</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Brand Inspiration Strip */}
        <div className="mt-10 rounded-2xl border border-[#E5DEC9] bg-white px-5 py-4 text-center sm:px-8">
          <p className="text-xs leading-relaxed text-[#6B7280] sm:text-sm">
            Custom showcase concepts inspired by brand styles seen across our portfolio—including{' '}
            <span className="font-semibold text-[#121824]">
              YouTube, Adobe, Royal Enfield, Netflix, CRED, and MakeMyTrip
            </span>
            . Sample visuals are presented for portfolio demonstration.
          </p>
        </div>
      </div>
    </section>
  );
}
