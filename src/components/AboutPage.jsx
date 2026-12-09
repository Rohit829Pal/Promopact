import { HERO_IMAGE } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief & Deck Planning',
    description:
      'Share your audience, deck category, and branding direction. We help define card dimensions, customization scope, and box style.',
  },
  {
    step: '02',
    title: 'Artwork & Layout Setup',
    description:
      'Adapt card backs, court cards, jokers, and tuck-box dielines so every visual element aligns cleanly with your brand identity.',
  },
  {
    step: '03',
    title: 'Precision Printing & Coating',
    description:
      'Cards are printed for crisp color vibrancy on reliable playing-card board stocks and finished with smooth protective coatings.',
  },
  {
    step: '04',
    title: 'Packaging & Bulk Dispatch',
    description:
      'Finished decks are collated, packed into custom tuck boxes or rigid presentation cases, and prepared for event or retail distribution.',
  },
];

const CRAFT_PILLARS = [
  {
    title: 'Custom Card Faces & Backs',
    detail:
      'Personalize card backs alone or customize all 54 cards including court characters, pips, and promotional inserts.',
  },
  {
    title: 'Tuck Boxes & Rigid Gift Cases',
    detail:
      'Choose standard printed tuck boxes, windowed retail packaging, or rigid gift boxes suited for corporate and collector editions.',
  },
  {
    title: 'Consistent Handling & Feel',
    detail:
      'Balanced card stiffness and smooth surface coatings support comfortable shuffling and repeated tabletop play.',
  },
];

export default function AboutPage({ onNavigate }) {
  return (
    <div className="bg-[#FAF7F2]">
      {/* Page Hero / Banner */}
      <section className="cardstock-pattern text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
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
            <span className="font-semibold text-[#E5C272]">About Us</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C272]">
                <SuitIcon suit="club" className="h-3.5 w-3.5" />
                <span>About A India Print House</span>
              </div>

              <h1 className="font-display mt-5 text-3xl font-semibold leading-tight text-white sm:text-5xl">
                Crafting Custom Playing Cards With Precision &amp; Purpose
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
                A India Print House is a dedicated manufacturer of customized playing
                cards and specialty card decks. We partner with brands, corporate teams,
                educational publishers, and creative agencies to turn ideas into tactile,
                memorable decks.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="/collection"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/collection');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#9E2A2B] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#B83234]"
                >
                  <span>Explore Card Collection</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C89B3C]/70 hover:bg-white/10"
                >
                  <span>Request Custom Quote</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#C89B3C]/30 bg-[#1B2333] shadow-2xl">
                <img
                  src={HERO_IMAGE}
                  alt="Custom linen-textured playing cards and gold-foil embossed tuck box crafted by A India Print House"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Capabilities */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E2A2B]">
                Who We Are
              </span>
              <h2 className="font-display mt-3 text-3xl font-semibold text-[#121824] sm:text-4xl">
                Designed to Be Kept, Shuffled, and Remembered
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                Unlike disposable promotional giveaways, a well-crafted deck of playing
                cards stays on coffee tables, travel bags, and office desks for years.
                At A India Print House, our focus is on uniting sharp print clarity with
                dependable card stocks and custom packaging.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                Whether you need corporate gifting decks, event promotional campaigns,
                destination souvenir decks, or structured educational flash cards, our
                production process adapts cleanly to your visual standards.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {CRAFT_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-2xl border border-[#E2DACB] bg-white p-5 shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#121824] text-xs font-bold text-[#E5C272]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#121824]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Manufacturing Process */}
      <section className="paper-grain border-y border-[#E6DFD3] bg-[#F4EFE6] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E2A2B]">
              How We Work
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#121824] sm:text-4xl">
              From Concept to Finished Custom Deck
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E2DACB] bg-white p-6 shadow-sm"
              >
                <span className="font-display text-2xl font-bold text-[#9E2A2B]">
                  {item.step}
                </span>
                <h3 className="font-display mt-3 text-xl font-semibold text-[#121824]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2DACB] bg-white p-6 shadow-sm">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#121824]">
                Ready to discuss your custom card deck?
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Share your card category and packaging preferences with our team.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#9E2A2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#7F1D1D]"
            >
              <span>Go to Enquiry Page</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
