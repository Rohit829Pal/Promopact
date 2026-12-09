import { STRENGTHS } from '../data/siteData';
import { ArrowRightIcon, SuitIcon } from './SuitIcon';

export default function WhyChooseUsSection({ onNavigate }) {
  return (
    <section
      id="why-us"
      className="cardstock-pattern relative overflow-hidden py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5C272]">
              <SuitIcon suit="spade" className="h-3.5 w-3.5" />
              <span>Why Choose Us</span>
            </div>

            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built for Color Accuracy, Tactile Feel &amp; Reliable Scale
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#D1D5DB]">
              Every custom deck represents your brand in someone’s hands. We combine
              print precision, durable materials, and tailored packaging so your cards
              look sharp and handle effortlessly.
            </p>

            <div className="mt-8">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/60 bg-[#C89B3C]/15 px-6 py-3 text-sm font-semibold text-[#FDE68A] transition-all hover:bg-[#C89B3C] hover:text-[#121824] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C272]"
              >
                <span>Discuss Your Card Project</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right 4 Strengths Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {STRENGTHS.map((strength) => (
              <div
                key={strength.id}
                className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-[#C89B3C]/45 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[#E5C272]">
                    {strength.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#9E2A2B]" aria-hidden="true" />
                </div>

                <h3 className="font-display mt-4 text-xl font-semibold text-white">
                  {strength.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#D1D5DB]">
                  {strength.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
