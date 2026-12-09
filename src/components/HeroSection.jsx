import { HERO_IMAGE } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

export default function HeroSection({ onNavigate }) {
  return (
    <section
      id="top"
      className="cardstock-pattern relative overflow-hidden text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C272]">
            <SuitIcon suit="diamond" className="h-3.5 w-3.5 text-[#C89B3C]" />
            <span>Customized Playing Cards &amp; Specialty Decks</span>
          </div>

          <h1 className="font-display mt-5 text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            Custom Playing Cards Crafted for Memorable Brands
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
            A India Print House manufactures bespoke playing cards, branded promotional
            decks, souvenir sets, and educational flash cards—combining crisp print
            craftsmanship with custom packaging built around your brand.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#enquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#enquiry');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E2A2B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#9E2A2B]/25 transition-all hover:bg-[#B83234] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C272] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121824]"
            >
              <span>Request Custom Quote</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>

            <a
              href="#featured-work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#featured-work');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:border-[#C89B3C]/70 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C272]"
            >
              <span>Explore Featured Work</span>
            </a>
          </div>

          {/* Grounded Manufacturing Capabilities */}
          <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-white/12 pt-6 sm:max-w-lg sm:grid-cols-3 sm:gap-6">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                Customization
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#F9FAFB] sm:text-base">
                Faces, Backs &amp; Box
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                Card Stock
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#F9FAFB] sm:text-base">
                Durable &amp; Smooth
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
                Production
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#F9FAFB] sm:text-base">
                Bulk &amp; Brand Runs
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Hero Visual */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-[#C89B3C]/30 bg-[#1B2333] shadow-2xl shadow-black/50">
              <img
                src={HERO_IMAGE}
                alt="Custom-printed linen-textured luxury playing cards fanned beside a matte navy and gold-foil embossed tuck box"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>

            {/* Subtle editorial corner card badge */}
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/15 bg-[#192231]/95 px-4 py-3 backdrop-blur-sm sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C89B3C]/15 text-[#E5C272]">
                  <SuitIcon suit="spade" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5C272]">
                    End-to-End Deck Craft
                  </p>
                  <p className="text-xs text-[#D1D5DB] sm:text-sm">
                    Tailored artwork, finishes &amp; presentation boxes
                  </p>
                </div>
              </div>
              <span className="hidden text-xs font-medium text-[#9CA3AF] sm:inline">
                54-Card Custom Sets
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
