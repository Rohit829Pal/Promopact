import { ArrowRightIcon, SuitIcon } from './SuitIcon';

const CAPABILITIES = [
  {
    title: 'Custom Card Faces & Backs',
    detail:
      'Adapt every court card, pip, joker, and card back to carry your brand story, campaign theme, or educational content.',
  },
  {
    title: 'Bespoke Tuck & Gift Packaging',
    detail:
      'Pair your deck with custom-printed tuck boxes or rigid presentation cases designed for retail shelves and executive gifting.',
  },
  {
    title: 'Consistent Print & Handling',
    detail:
      'Precision offset printing and protective coatings crafted for clean color vibrancy, smooth shuffling, and long-lasting usability.',
  },
];

export default function AboutSection({ onOpenAboutPage }) {
  return (
    <section id="about" className="bg-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Narrative Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E2A2B]">
              <SuitIcon suit="club" className="h-3.5 w-3.5" />
              <span>About A India Print House</span>
            </div>

            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#121824] sm:text-4xl">
              Dedicated Craftsmanship in Custom Playing Card Manufacturing
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
              A India Print House specializes in designing and manufacturing customized
              playing cards and specialty card decks for brands, agencies, institutions,
              and game creators. Whether you are planning a high-visibility promotional
              giveaway, an executive corporate gift, or an illustrated retail edition,
              every deck is produced with attention to tactile feel and visual detail.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              From artwork layout support and color calibration to custom tuck boxes and
              bulk dispatch, we make it straightforward to turn your concept into a
              finished, playable deck that people keep and use.
            </p>

            {onOpenAboutPage && (
              <div className="mt-7">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenAboutPage();
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#121824] px-6 py-2.5 text-sm font-semibold text-[#121824] transition-colors hover:bg-[#121824] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A2B]"
                >
                  <span>Read Full About Page</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>

          {/* Capabilities Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between border-b border-[#EFE9DC] pb-4">
                <h3 className="font-display text-xl font-semibold text-[#121824]">
                  What We Customize
                </h3>
                <span className="flex items-center gap-1.5 text-[#9E2A2B]" aria-hidden="true">
                  <SuitIcon suit="spade" className="h-4 w-4 text-[#121824]" />
                  <SuitIcon suit="heart" className="h-4 w-4" />
                  <SuitIcon suit="club" className="h-4 w-4 text-[#121824]" />
                  <SuitIcon suit="diamond" className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {CAPABILITIES.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl bg-[#FAF7F2] p-4 ring-1 ring-[#ECE5D8]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#121824] text-xs font-bold text-[#E5C272]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-base font-semibold text-[#121824]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
