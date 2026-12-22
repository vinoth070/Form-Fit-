import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AccessoriesSection } from './components/AccessoriesSection';
import { CollectionGallery } from './components/CollectionGallery';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { IntroOverlay } from './components/IntroOverlay';
import { PieceDetailModal } from './components/PieceDetailModal';
import { RunwaySectionHost } from './components/RunwaySectionHost';
import { VisitSection } from './components/VisitSection';
import type { RunwayPiece } from './data/brand';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<RunwayPiece | null>(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  // Lock body scroll briefly while intro overlay is active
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

        <main>
          <RunwaySectionHost onSelectPiece={setSelectedPiece} />
          <CollectionGallery />
          <AccessoriesSection />
          <AboutSection />
          <VisitSection />
        </main>

        <Footer />
      </div>

      <PieceDetailModal
        piece={selectedPiece}
        onClose={() => setSelectedPiece(null)}
      />
    </div>
  );
}
