import { useCallback, useEffect, useState } from 'react';
import AboutPage from './components/AboutPage';
import AboutSection from './components/AboutSection';
import CategoriesSection from './components/CategoriesSection';
import CollectionPage from './components/CollectionPage';
import ContactPage from './components/ContactPage';
import EnquirySection from './components/EnquirySection';
import FeaturedWorkPage from './components/FeaturedWorkPage';
import FeaturedWorkSection from './components/FeaturedWorkSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import { ENQUIRY_CATEGORIES, PRODUCT_CATEGORIES } from './data/siteData';

const VALID_COLLECTION_IDS = new Set(PRODUCT_CATEGORIES.map((c) => c.id));

function normalizePath(rawPath) {
  if (!rawPath) return '/';
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned || '/';
}

function getPageTitle(path) {
  if (path === '/about') {
    return 'About Us | A India Print House';
  }
  if (path === '/collection') {
    return 'Card Collection | A India Print House';
  }
  if (path.startsWith('/collection/')) {
    const id = path.slice('/collection/'.length);
    const cat = PRODUCT_CATEGORIES.find((c) => c.id === id);
    return cat
      ? `${cat.title} | Collection | A India Print House`
      : 'Card Collection | A India Print House';
  }
  if (path === '/featured-work') {
    return 'Featured Work | A India Print House';
  }
  if (path === '/contact') {
    return 'Contact & Enquiry | A India Print House';
  }
  return 'A India Print House | Custom Playing Cards & Specialty Card Decks';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname),
  );
  const [selectedCategory, setSelectedCategory] = useState(ENQUIRY_CATEGORIES[0]);
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(currentPath);
  }, [currentPath]);

  const navigate = useCallback((targetPath) => {
    const nextPath = normalizePath(targetPath);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setCurrentPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEnquireCategory = useCallback(
    (categoryName) => {
      if (categoryName) {
        setSelectedCategory(categoryName);
      }
      setSubmittedEnquiry(null);
      navigate('/contact');
    },
    [navigate],
  );

  const handleOpenCollection = useCallback(
    (collectionId) => {
      if (!collectionId || collectionId === 'all') {
        navigate('/collection');
      } else {
        navigate(`/collection/${collectionId}`);
      }
    },
    [navigate],
  );

  const activeCollectionId = currentPath.startsWith('/collection/')
    ? (() => {
        const id = currentPath.slice('/collection/'.length);
        return VALID_COLLECTION_IDS.has(id) ? id : 'all';
      })()
    : 'all';

  const isAboutPage = currentPath === '/about';
  const isCollectionPage =
    currentPath === '/collection' || currentPath.startsWith('/collection/');
  const isFeaturedPage = currentPath === '/featured-work';
  const isContactPage = currentPath === '/contact';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#141820]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#121824] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header currentPath={currentPath} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {isAboutPage ? (
          <AboutPage onNavigate={navigate} />
        ) : isCollectionPage ? (
          <CollectionPage
            activeCollectionId={activeCollectionId}
            onNavigate={navigate}
            onEnquireCategory={handleEnquireCategory}
          />
        ) : isFeaturedPage ? (
          <FeaturedWorkPage
            onNavigate={navigate}
            onRequestSimilar={handleEnquireCategory}
          />
        ) : isContactPage ? (
          <ContactPage
            onNavigate={navigate}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            submittedEnquiry={submittedEnquiry}
            onSubmitSuccess={setSubmittedEnquiry}
            onResetEnquiry={() => setSubmittedEnquiry(null)}
          />
        ) : (
          <>
            <HeroSection onNavigate={navigate} />
            <AboutSection onOpenAboutPage={() => navigate('/about')} />
            <CategoriesSection
              onSelectCategory={handleEnquireCategory}
              onOpenCollectionPage={handleOpenCollection}
              highlightedCategoryId=""
            />
            <FeaturedWorkSection onRequestSimilar={handleEnquireCategory} />
            <WhyChooseUsSection onNavigate={navigate} />
            <EnquirySection
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              submittedEnquiry={submittedEnquiry}
              onSubmitSuccess={setSubmittedEnquiry}
              onResetEnquiry={() => setSubmittedEnquiry(null)}
            />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
