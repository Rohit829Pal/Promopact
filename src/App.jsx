import { useCallback, useState } from 'react';
import AboutSection from './components/AboutSection';
import CategoriesSection from './components/CategoriesSection';
import EnquirySection from './components/EnquirySection';
import FeaturedWorkSection from './components/FeaturedWorkSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import { ENQUIRY_CATEGORIES } from './data/siteData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(ENQUIRY_CATEGORIES[0]);
  const [highlightedCategoryId, setHighlightedCategoryId] = useState('');
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  const scrollToTarget = useCallback((href) => {
    if (!href || href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const id = href.startsWith('#') ? href.slice(1) : href;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCollection = useCallback(
    (category) => {
      setHighlightedCategoryId(category.id);
      setSelectedCategory(category.title);
      scrollToTarget(`#category-${category.id}`);
    },
    [scrollToTarget],
  );

  const handleSelectCategory = useCallback(
    (categoryName) => {
      setSelectedCategory(categoryName);
      setSubmittedEnquiry(null);
      scrollToTarget('#enquiry');
    },
    [scrollToTarget],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#141820]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#121824] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header
        onNavigate={scrollToTarget}
        onSelectCollection={handleSelectCollection}
      />

      <main id="main-content" className="flex-1">
        <HeroSection onNavigate={scrollToTarget} />
        <AboutSection />
        <CategoriesSection
          onSelectCategory={handleSelectCategory}
          highlightedCategoryId={highlightedCategoryId}
        />
        <FeaturedWorkSection onRequestSimilar={handleSelectCategory} />
        <WhyChooseUsSection onNavigate={scrollToTarget} />
        <EnquirySection
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          submittedEnquiry={submittedEnquiry}
          onSubmitSuccess={setSubmittedEnquiry}
          onResetEnquiry={() => setSubmittedEnquiry(null)}
        />
      </main>

      <Footer
        onNavigate={scrollToTarget}
        onSelectCategory={handleSelectCategory}
      />
    </div>
  );
}
