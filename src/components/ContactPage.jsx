import EnquirySection from './EnquirySection';
import { SuitIcon } from './SuitIcon';

export default function ContactPage({
  onNavigate,
  selectedCategory,
  onCategoryChange,
  submittedEnquiry,
  onSubmitSuccess,
  onResetEnquiry,
}) {
  return (
    <div className="bg-[#FAF7F2]">
      {/* Page Banner */}
      <section className="cardstock-pattern text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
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
            <span className="font-semibold text-[#E5C272]">Contact &amp; Enquiry</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C89B3C]/40 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C272]">
              <SuitIcon suit="heart" className="h-3.5 w-3.5" />
              <span>Get in Touch</span>
            </div>

            <h1 className="font-display mt-5 text-3xl font-semibold leading-tight text-white sm:text-5xl">
              Request a Custom Playing Card Quote
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
              Share your deck category, customization preferences, and timeline below.
              Whether it is a promotional launch, corporate gift, or custom card game,
              we are ready to help.
            </p>
          </div>
        </div>
      </section>

      <EnquirySection
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
        submittedEnquiry={submittedEnquiry}
        onSubmitSuccess={onSubmitSuccess}
        onResetEnquiry={onResetEnquiry}
      />
    </div>
  );
}
