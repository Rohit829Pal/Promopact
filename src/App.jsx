import { useCallback, useState } from 'react';
import AboutPage from './components/AboutPage';
import AboutSection from './components/AboutSection';
import CategoriesSection from './components/CategoriesSection';
import CollectionPage from './components/CollectionPage';
import EnquirySection from './components/EnquirySection';
import FeaturedWorkSection from './components/FeaturedWorkSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import { ENQUIRY_CATEGORIES, PRODUCT_CATEGORIES } from './data/siteData';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [activeCollectionId, setActiveCollectionId] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState(ENQUIRY_CATEGORIES[0]);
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

  const handleNavigatePage = useCallback((page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (href) => {
      if (href === '#enquiry') {
        scrollToTarget('#enquiry');
        return;
      }

      if (activePage !== 'home') {
        setActivePage('home');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => scrollToTarget(href));
        });
      } else {
        scrollToTarget(href);
      }
    },
    [activePage, scrollToTarget],
  );

  const handleSelectCollection = useCallback((collectionId) => {
    setActiveCollectionId(collectionId);
    setActivePage('collection');

    if (collectionId !== 'all') {
      const matched = PRODUCT_CATEGORIES.find((cat) => cat.id === collectionId);
      if (matched) {
        setSelectedCategory(matched.title);
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        onNavigateSection={handleNavigateSection}
        onSelectCollection={handleSelectCollection}
      />

      <main id="main-content" className="flex-1">
        {activePage === 'about' && (
          <AboutPage
            onNavigatePage={handleNavigatePage}
            onOpenCollection={() => handleSelectCollection('all')}
            onGoEnquiry={() => scrollToTarget('#enquiry')}
          />
        )}

        {activePage === 'collection' && (
          <CollectionPage
            activeCollectionId={activeCollectionId}
            onSelectCollectionFilter={setActiveCollectionId}
            onNavigatePage={handleNavigatePage}
            onEnquireCategory={handleSelectCategory}
          />
        )}

        {activePage === 'home' && (
          <>
            <HeroSection onNavigate={handleNavigateSection} />
            <AboutSection onOpenAboutPage={() => handleNavigatePage('about')} />
            <CategoriesSection
              onSelectCategory={handleSelectCategory}
              onOpenCollectionPage={handleSelectCollection}
              highlightedCategoryId={
                activeCollectionId !== 'all' ? activeCollectionId : ''
              }
            />
            <FeaturedWorkSection onRequestSimilar={handleSelectCategory} />
            <WhyChooseUsSection onNavigate={handleNavigateSection} />
          </>
        )}

        <EnquirySection
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          submittedEnquiry={submittedEnquiry}
          onSubmitSuccess={setSubmittedEnquiry}
          onResetEnquiry={() => setSubmittedEnquiry(null)}
        />
      </main>

      <Footer
        onNavigatePage={handleNavigatePage}
        onNavigateSection={handleNavigateSection}
        onSelectCollection={handleSelectCollection}
      />
    </div>
  );
}
