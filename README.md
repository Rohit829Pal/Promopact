# A India Print House — Custom Playing Cards Landing Page

A responsive single-page website built for **A India Print House**, showcasing custom-printed playing cards, specialty decks, featured brand-inspired projects, manufacturing strengths, and an interactive enquiry form.

## Technology Stack

- **React 19** (`react`, `react-dom`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`) + custom CSS (`src/index.css`)
- **Vite** for development server and production bundling

## Setup & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Lint code
npm run lint

# 4. Build for production
npm run build

# 5. Preview production build locally
npm run preview
```

## Implemented Features

- **Responsive Header & Collection Dropdown (`src/components/Header.jsx`)**: Sticky navigation bar with Home, About, a **Collection** dropdown (desktop hover/click menu + mobile accordion submenu), Featured Work, Why Us, and Enquire links, plus an accessible mobile menu drawer.
- **Dedicated About & Collection Views (`src/components/AboutPage.jsx`, `src/components/CollectionPage.jsx`)**: Dedicated About Us page with 4-step manufacturing workflow and a Collection page with interactive category filters and matching deck showcases, alongside the main landing page sections.
- **Hero Section (`src/components/HeroSection.jsx`)**: Editorial headline, concise introduction to A India Print House, dual calls to action, and custom playing card product photography.
- **About Section (`src/components/AboutSection.jsx`)**: Overview of custom card-printing capabilities across card faces, backs, and bespoke packaging.
- **Product Categories (`src/components/CategoriesSection.jsx`)**: Six interactive category cards (*Premium Decks*, *Promotional Cards*, *Corporate / Branded*, *Educational / Flash*, *Souvenir Decks*, and *Poker & Card Games*) with hover/focus elevation and one-click enquiry pre-selection.
- **Featured Work (`src/components/FeaturedWorkSection.jsx`)**: Category-filterable showcase featuring four brand-inspired custom deck concepts (*Royal Enfield*, *Netflix*, *MakeMyTrip*, and *CRED*).
- **Why Choose Us (`src/components/WhyChooseUsSection.jsx`)**: Four core strengths covering print quality, customized designs and packaging, quality card materials, and bulk-order capability.
- **Contact / Enquiry Form (`src/components/EnquirySection.jsx`)**: Client-side validation for Name, Phone, Email, Interest/Category, and Message fields, accessible inline errors, category pre-fill integration, and a confirmation view upon valid submission.

## Static / Demo Notes

- **Enquiry Submission**: Form validation and submission confirmation run entirely on the client side; no backend API or email-sending service is connected.
- **Showcase Images & Brand Concepts**: Custom product images in `src/assets/cards/` are studio-style showcase visuals created for portfolio demonstration, and featured brand decks represent custom concept examples.
- **Deployment**: Ready for static deployment on Vercel, Netlify, or similar platforms via `npm run build` (`dist/`).
