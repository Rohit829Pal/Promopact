# A India Print House — Custom Playing Cards Website

A responsive multi-page React website built for **A India Print House**, showcasing custom-printed playing cards, product collections, featured brand-inspired projects, manufacturing strengths, and a validated enquiry form.

## Technology Stack

- **React 19** (`react`, `react-dom`) with History API client-side routing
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

## Pages & Implemented Features

- **Home (`/`)**: Complete landing page overview featuring the Hero banner, About preview, 6 Product Collection cards, Featured Work showcase, Why Choose Us strengths, and quick Enquiry form.
- **About (`/about`, `src/components/AboutPage.jsx`)**: Dedicated brand story page with customization pillars and a 4-step manufacturing workflow.
- **Collection (`/collection` & `/collection/:id`, `src/components/CollectionPage.jsx`)**: Accessible via the **Collection** dropdown menu (desktop hover/click panel and mobile accordion submenu) with interactive category filters across all 6 collections (*Premium Decks*, *Promotional Cards*, *Corporate / Branded*, *Educational / Flash*, *Souvenir Decks*, and *Poker & Card Games*).
- **Featured Work (`/featured-work`, `src/components/FeaturedWorkPage.jsx`)**: Category-filterable portfolio showcasing brand-inspired custom deck concepts (*Royal Enfield*, *Netflix*, *MakeMyTrip*, and *CRED*).
- **Contact & Enquiry (`/contact`, `src/components/ContactPage.jsx` + `src/components/EnquirySection.jsx`)**: Client-side validated enquiry form for Name, Phone, Email, Interest/Category (auto pre-filled from category/deck CTAs), and Message, with confirmation summary on submission.
- **Hosting Rewrites (`public/_redirects`, `vercel.json`)**: Configured so direct refreshes on `/about`, `/collection`, `/featured-work`, or `/contact` resolve cleanly on Netlify and Vercel.

## Static / Demo Notes

- **Enquiry Submission**: Form validation and submission confirmation run on the client side; no backend API or email-sending service is connected.
- **Showcase Images & Brand Concepts**: Product images in `src/assets/cards/` are studio-style showcase visuals created for portfolio demonstration, and featured brand decks represent custom concept examples.
