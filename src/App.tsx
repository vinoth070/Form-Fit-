import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AccessoriesSection } from './components/AccessoriesSection';
import { AppInstallSection } from './components/AppInstallSection';
import { CollectionGallery } from './components/CollectionGallery';
import { ContactSection } from './components/ContactSection';
import { DesktopCursorAccent } from './components/DesktopCursorAccent';
import { EditorialShowcaseSection } from './components/EditorialShowcaseSection';
import { FashionDiscoverySection } from './components/FashionDiscoverySection';
import { FeaturedCollections } from './components/FeaturedCollections';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HorizontalArrivals } from './components/HorizontalArrivals';
import { hasIntroPlayedThisSession, IntroOverlay } from './components/IntroOverlay';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PieceDetailModal } from './components/PieceDetailModal';
import { RunwaySectionHost } from './components/RunwaySectionHost';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SizeFitGuideModal, type SizeGuideTab } from './components/SizeFitGuideModal';
import { StoreExperienceSection } from './components/StoreExperienceSection';
import { TypographicStory } from './components/TypographicStory';
import { VisitSection } from './components/VisitSection';
import type { DiscoveryCategory, RunwayPiece } from './data/brand';

export default function App() {
  const [introDone, setIntroDone] = useState<boolean>(() => hasIntroPlayedThisSession());
  const [selectedPiece, setSelectedPiece] = useState<RunwayPiece | null>(null);
  const [activeCategory, setActiveCategory] = useState<DiscoveryCategory>('ALL LOOKS');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeGuideTab, setSizeGuideTab] = useState<SizeGuideTab>('shirts');

  const openSizeGuide = useCallback((tab: SizeGuideTab = 'shirts') => {
    setSizeGuideTab(tab);
    setSizeGuideOpen(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    if (!introDone) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone]);

  return (
    <div id="home" className="min-h-screen bg-[#080809] text-[#f3ede2]">
      {!introDone && <IntroOverlay onComplete={handleIntroComplete} />}

      <div
        aria-hidden={!introDone}
        inert={!introDone ? true : undefined}
        className="transition-opacity duration-500"
      >
        <Header />
        {introDone && <ScrollProgressBar />}

        <main>
          <RunwaySectionHost
            onSelectPiece={setSelectedPiece}
            onOpenSizeGuide={() => openSizeGuide('shirts')}
          />
          <TypographicStory />
          <FeaturedCollections onSelectCategory={setActiveCategory} />
          <FashionDiscoverySection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onOpenSizeGuide={openSizeGuide}
          />
          <CollectionGallery onOpenSizeGuide={openSizeGuide} />
          <HorizontalArrivals />
          <EditorialShowcaseSection />
          <AccessoriesSection />
          <AboutSection />
          <StoreExperienceSection />
          <VisitSection />
          <ContactSection />
          <AppInstallSection />
        </main>

        <Footer />
      </div>

      {introDone && <FloatingActions />}
      {introDone && <DesktopCursorAccent />}
      <OfflineIndicator />

      <PieceDetailModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
        onOpenSizeGuide={openSizeGuide}
      />

      <SizeFitGuideModal
        open={sizeGuideOpen}
        initialTab={sizeGuideTab}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
