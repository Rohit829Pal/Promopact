import { FEATURED_DECKS, PRODUCT_CATEGORIES } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

export default function CollectionPage({
  activeCollectionId,
  onNavigate,
  onEnquireCategory,
}) {
  const selectedCategory =
    PRODUCT_CATEGORIES.find((cat) => cat.id === activeCollectionId) || null;

  const visibleCategories = selectedCategory ? [selectedCategory] : PRODUCT_CATEGORIES;

  const matchingDecks = selectedCategory
    ? FEATURED_DECKS.filter(
        (deck) =>
          deck.enquiryCategory === selectedCategory.title ||
          deck.category === selectedCategory.title,
      )
    : FEATURED_DECKS;

  return (
    <div className="bg-[#FAF7F2]">
      {/* Collection Page Header */}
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
            <a
              href="/collection"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/collection');
              }}
              className={selectedCategory ? 'hover:text-[#E5C272] transition-colors' : 'font-semibold text-[#E5C272]'}
            >
              Collection
            </a>
            {selectedCategory && (
              <>
                <span aria-hidden="true">/</span>
                <span className="font-semibold text-[#E5C272]">{selectedCategory.title}</span>
              </>
            )}
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C272]">
              <SuitIcon suit="diamond" className="h-3.5 w-3.5" />
              <span>Playing Card Collection</span>
            </div>

            <h1 className="font-display mt-5 text-3xl font-semibold leading-tight text-white sm:text-5xl">
              {selectedCategory
                ? selectedCategory.title
                : 'Explore All Custom Card Collections'}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
              {selectedCategory
                ? selectedCategory.description
                : 'Browse every playing card category crafted by A India Print House—from collector-grade premium decks to promotional, corporate, educational, souvenir, and poker editions.'}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar + Collection Cards */}
      <section className="paper-grain border-b border-[#E6DFD3] bg-[#F4EFE6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Collection Filter Pills */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter collection categories"
          >
            <a
              href="/collection"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/collection');
              }}
              aria-current={!selectedCategory ? 'page' : undefined}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                !selectedCategory
                  ? 'bg-[#121824] text-[#E5C272] shadow-sm'
                  : 'border border-[#DDD5C7] bg-white text-[#4B5563] hover:border-[#121824] hover:text-[#121824]'
              }`}
            >
              All Collections ({PRODUCT_CATEGORIES.length})
            </a>

            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = activeCollectionId === cat.id;
              return (
                <a
                  key={cat.id}
                  href={`/collection/${cat.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/collection/${cat.id}`);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? 'bg-[#9E2A2B] text-white shadow-sm'
                      : 'border border-[#DDD5C7] bg-white text-[#4B5563] hover:border-[#9E2A2B] hover:text-[#9E2A2B]'
                  }`}
                >
                  {cat.title}
                </a>
              );
            })}
          </div>

          {/* Collection Category Cards */}
          <div
            className={`mt-8 grid gap-6 ${
              visibleCategories.length === 1
                ? 'max-w-2xl'
                : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleCategories.map((category) => {
              const isRedSuit = category.suit === 'heart' || category.suit === 'diamond';
              return (
                <article
                  key={category.id}
                  className="deck-card group flex flex-col justify-between rounded-2xl border border-[#E2DACB] bg-white p-6 shadow-sm hover:border-[#C89B3C] hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border border-[#ECE5D8] bg-[#FAF7F2] transition-colors group-hover:bg-[#121824] ${
                          isRedSuit
                            ? 'text-[#9E2A2B] group-hover:text-[#F87171]'
                            : 'text-[#121824] group-hover:text-[#E5C272]'
                        }`}
                      >
                        <SuitIcon suit={category.suit} className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#6B7280] ring-1 ring-[#E8E0D2]">
                        {category.tagline}
                      </span>
                    </div>

                    <h2 className="font-display mt-5 text-2xl font-semibold text-[#121824]">
                      {category.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {category.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#F1ECE2] pt-4">
                      {category.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-[#374151]"
                        >
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C89B3C]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onEnquireCategory(category.title)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#9E2A2B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7F1D1D]"
                    >
                      <span>Request Quote for {category.title}</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Sample Decks */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E2A2B]">
                Sample Showcases
              </span>
              <h2 className="font-display mt-2 text-2xl font-semibold text-[#121824] sm:text-3xl">
                {matchingDecks.length > 0
                  ? 'Featured Deck Examples'
                  : 'Custom Sample Decks Available on Request'}
              </h2>
            </div>

            {selectedCategory && (
              <a
                href="/collection"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/collection');
                }}
                className="text-sm font-semibold text-[#9E2A2B] hover:underline self-start sm:self-auto"
              >
                Show all collections
              </a>
            )}
          </div>

          {matchingDecks.length > 0 ? (
            <div className="mt-8 grid gap-7 sm:grid-cols-2">
              {matchingDecks.map((deck) => (
                <article
                  key={deck.id}
                  className="deck-card overflow-hidden rounded-2xl border border-[#E2DACB] bg-white shadow-sm hover:border-[#C89B3C] hover:shadow-xl"
                >
                  <div className="relative overflow-hidden bg-[#121824]">
                    <img
                      src={deck.image}
                      alt={deck.alt}
                      className="aspect-[16/10] w-full object-cover object-center"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#121824]/90 px-3.5 py-1 text-xs font-semibold text-[#E5C272] ring-1 ring-[#C89B3C]/35">
                      {deck.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-[#121824]">
                      {deck.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {deck.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => onEnquireCategory(deck.enquiryCategory)}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#9E2A2B] hover:underline"
                    >
                      <span>Plan Similar Deck</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#E2DACB] bg-white p-6 text-sm text-[#4B5563] sm:flex-row sm:items-center sm:justify-between">
              <p>
                Custom sample layouts for{' '}
                <span className="font-semibold text-[#121824]">
                  {selectedCategory?.title}
                </span>{' '}
                can be tailored to your artwork and box format.
              </p>
              <button
                type="button"
                onClick={() => onEnquireCategory(selectedCategory?.title)}
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#9E2A2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#7F1D1D]"
              >
                <span>Enquire Now</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
