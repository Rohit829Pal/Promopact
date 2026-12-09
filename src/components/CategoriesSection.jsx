import { PRODUCT_CATEGORIES } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

export default function CategoriesSection({
  onSelectCategory,
  onOpenCollectionPage,
  highlightedCategoryId,
}) {
  return (
    <section
      id="categories"
      className="paper-grain border-y border-[#E6DFD3] bg-[#F4EFE6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E2A2B]">
              <SuitIcon suit="heart" className="h-3.5 w-3.5" />
              <span>Product Collection</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#121824] sm:text-4xl">
              Card Decks Tailored to Every Purpose
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Explore our core playing card and specialty deck categories. Select any
              category to pre-fill an enquiry for your custom project.
            </p>
          </div>

          {onOpenCollectionPage && (
            <button
              type="button"
              onClick={() => onOpenCollectionPage('all')}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#121824] bg-white px-5 py-2.5 text-sm font-semibold text-[#121824] transition-colors hover:bg-[#121824] hover:text-white sm:self-auto"
            >
              <span>View Collection Page</span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* 6 Category Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_CATEGORIES.map((category) => {
            const isRedSuit = category.suit === 'heart' || category.suit === 'diamond';
            const isHighlighted = highlightedCategoryId === category.id;

            return (
              <article
                key={category.id}
                id={`category-${category.id}`}
                className={`deck-card group flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-sm hover:border-[#C89B3C] hover:shadow-xl focus-within:border-[#C89B3C] focus-within:shadow-xl ${
                  isHighlighted
                    ? 'border-[#9E2A2B] ring-2 ring-[#9E2A2B]/25 shadow-lg'
                    : 'border-[#E2DACB]'
                }`}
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
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${
                        isHighlighted
                          ? 'bg-[#9E2A2B] text-white ring-[#9E2A2B]'
                          : 'bg-[#FAF7F2] text-[#6B7280] ring-[#E8E0D2]'
                      }`}
                    >
                      {category.tagline}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-semibold text-[#121824]">
                    {category.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {category.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#F1ECE2] pt-4">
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

                <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#9E2A2B] transition-colors hover:text-[#7F1D1D] focus:outline-none focus-visible:underline"
                  >
                    <span>Enquire</span>
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  {onOpenCollectionPage && (
                    <button
                      type="button"
                      onClick={() => onOpenCollectionPage(category.id)}
                      className="text-xs font-semibold text-[#6B7280] transition-colors hover:text-[#121824]"
                    >
                      View Details
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
