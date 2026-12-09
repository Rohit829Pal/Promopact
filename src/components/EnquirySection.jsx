import { useState } from 'react';
import { ENQUIRY_CATEGORIES } from '../data/siteData';
import { ArrowRightIcon, CheckCircleIcon, SuitIcon } from './SuitIcon';

const INITIAL_FIELDS = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name or company contact name.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone number.';
  } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (7–15 digits).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.category.trim()) {
    errors.category = 'Please select an interest or deck category.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please share a brief note about your card project.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please provide at least a short description (10+ characters).';
  }

  return errors;
}

export default function EnquirySection({
  selectedCategory,
  onCategoryChange,
  submittedEnquiry,
  onSubmitSuccess,
  onResetEnquiry,
}) {
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'category') {
      onCategoryChange(value);
    } else {
      setFields((prev) => ({ ...prev, [name]: value }));
    }

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const values = { ...fields, category: selectedCategory };
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    onSubmitSuccess({
      name: fields.name.trim(),
      phone: fields.phone.trim(),
      email: fields.email.trim(),
      category: selectedCategory,
      message: fields.message.trim(),
    });
    setFields(INITIAL_FIELDS);
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#121824] placeholder:text-[#9CA3AF] transition-colors focus:outline-none focus:ring-2';

  return (
    <section
      id="enquiry"
      className="paper-grain border-t border-[#E6DFD3] bg-[#F4EFE6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E2A2B]">
              <SuitIcon suit="heart" className="h-3.5 w-3.5" />
              <span>Contact &amp; Enquiry</span>
            </div>

            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#121824] sm:text-4xl">
              Start Your Custom Deck Enquiry
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              Planning branded playing cards, corporate gifting sets, souvenir decks,
              or educational flash cards? Share your project idea and preferred category
              and our team will get back to you.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#E2DACB] bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-semibold text-[#121824]">
                What helps us prepare your quote
              </h3>
              <ul className="space-y-3 text-sm text-[#4B5563]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E2A2B]" />
                  <span>Deck category (Promotional, Corporate, Poker, Souvenir, or Flash Cards)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E2A2B]" />
                  <span>Customization scope (card backs only, custom faces, or rigid gift box)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E2A2B]" />
                  <span>Approximate order volume and target event or launch timeline</span>
                </li>
              </ul>

              <div className="border-t border-[#EFE9DC] pt-4 text-xs text-[#6B7280]">
                Reference inspiration:{' '}
                <a
                  href="https://www.aiphplayingcards.in"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#9E2A2B] underline-offset-4 hover:underline"
                >
                  www.aiphplayingcards.in
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2DACB] bg-white p-6 shadow-sm sm:p-8">
              {submittedEnquiry ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-6 text-[#14532D]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-6 w-6 shrink-0 text-[#15803D]" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#14532D]">
                        Enquiry Submitted Successfully
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#166534]">
                        Thank you, <span className="font-semibold">{submittedEnquiry.name}</span>.
                        Your custom deck enquiry for{' '}
                        <span className="font-semibold">{submittedEnquiry.category}</span> has
                        been recorded.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid gap-3 rounded-lg bg-white/80 p-4 text-xs text-[#374151] sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-[#6B7280]">
                        Email
                      </dt>
                      <dd className="mt-0.5 break-all text-sm font-medium text-[#121824]">
                        {submittedEnquiry.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold uppercase tracking-wider text-[#6B7280]">
                        Phone
                      </dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#121824]">
                        {submittedEnquiry.phone}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-semibold uppercase tracking-wider text-[#6B7280]">
                        Project Brief
                      </dt>
                      <dd className="mt-0.5 text-sm text-[#121824]">
                        {submittedEnquiry.message}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs text-[#166534]">
                    Demo note: This single-page showcase validates and confirms enquiries
                    in the browser without a backend server.
                  </p>

                  <button
                    type="button"
                    onClick={onResetEnquiry}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#121824] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121824]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-[#121824]"
                      >
                        Full Name <span className="text-[#9E2A2B]">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={fields.name}
                        onChange={handleChange}
                        placeholder="e.g. Aarav Sharma"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.name
                            ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                            : 'border-[#D8D0C2] focus:border-[#121824] focus:ring-[#121824]/15'
                        }`}
                      />
                      {errors.name && (
                        <p id="enquiry-name-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-semibold text-[#121824]"
                      >
                        Phone Number <span className="text-[#9E2A2B]">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={fields.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 98100 00000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.phone
                            ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                            : 'border-[#D8D0C2] focus:border-[#121824] focus:ring-[#121824]/15'
                        }`}
                      />
                      {errors.phone && (
                        <p id="enquiry-phone-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-sm font-semibold text-[#121824]"
                      >
                        Work or Personal Email <span className="text-[#9E2A2B]">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={fields.email}
                        onChange={handleChange}
                        placeholder="e.g. name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.email
                            ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                            : 'border-[#D8D0C2] focus:border-[#121824] focus:ring-[#121824]/15'
                        }`}
                      />
                      {errors.email && (
                        <p id="enquiry-email-error" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Interest / Category */}
                    <div>
                      <label
                        htmlFor="enquiry-category"
                        className="block text-sm font-semibold text-[#121824]"
                      >
                        Interest / Category <span className="text-[#9E2A2B]">*</span>
                      </label>
                      <select
                        id="enquiry-category"
                        name="category"
                        value={selectedCategory}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.category)}
                        aria-describedby={errors.category ? 'enquiry-category-error' : undefined}
                        className={`${inputBaseClass} ${
                          errors.category
                            ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                            : 'border-[#D8D0C2] focus:border-[#121824] focus:ring-[#121824]/15'
                        }`}
                      >
                        {ENQUIRY_CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                      {errors.category && (
                        <p
                          id="enquiry-category-error"
                          className="mt-1.5 text-xs font-medium text-[#DC2626]"
                        >
                          {errors.category}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-semibold text-[#121824]"
                    >
                      Project Message <span className="text-[#9E2A2B]">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={fields.message}
                      onChange={handleChange}
                      placeholder="Tell us about your deck concept, packaging preferences, or event goals..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                      className={`${inputBaseClass} resize-y ${
                        errors.message
                          ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
                          : 'border-[#D8D0C2] focus:border-[#121824] focus:ring-[#121824]/15'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        className="mt-1.5 text-xs font-medium text-[#DC2626]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#6B7280]">
                      Fields marked with <span className="text-[#9E2A2B]">*</span> are required.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E2A2B] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#7F1D1D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A2B] focus-visible:ring-offset-2"
                    >
                      <span>Submit Enquiry</span>
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
