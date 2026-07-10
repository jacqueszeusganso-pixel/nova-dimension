import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import VisualDiary from './components/VisualDiary';
import ArtisticSection from './components/ArtisticSection';
import Ticker from './components/Ticker';
import ArtistGrid from './components/ArtistGrid';
import Releases from './components/Releases';
import Stats from './components/Stats';
import Press from './components/Press';
import Testimonials from './components/Testimonials';
import ArtistModal from './components/ArtistModal';
import InquiryForm from './components/InquiryForm';
import { ScrollProgress, GrainOverlay, CustomCursor, SmoothScroll, Loader, smoothScrollTo } from './components/PremiumEffects';
import { Artist } from './types';
import { BRAND } from './data';
import { motion, useScroll, useTransform } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

export default function App() {
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);

  // Scroll-linked background animations
  const { scrollY } = useScroll();

  // L'image du hero reste en filigrane sur toute la page (ne tombe jamais à 0).
  const bgOpacity = useTransform(scrollY, [0, 500, 1200], [1.0, 0.55, 0.35]);
  const bgScale = useTransform(scrollY, [0, 1200], [1, 1.04]);
  // Parallaxe : le fond dérive vers le haut, plus lentement que le contenu.
  const bgY = useTransform(scrollY, [0, 1600], [0, -70]);

  // Inquiry form drawer state
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState<'contact' | 'join'>('contact');

  const handleOpenContact = () => {
    setDrawerType('contact');
    setIsDrawerOpen(true);
  };

  const handleOpenJoin = () => {
    setDrawerType('join');
    setIsDrawerOpen(true);
  };

  const handleNavigateToSection = (sectionId: string) => {
    smoothScrollTo(sectionId);
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black" id="hero-top">
      {/* Premium effects layer */}
      <SmoothScroll />
      <Loader />
      <ScrollProgress />
      <GrainOverlay />
      <CustomCursor />

      {/* Fixed Background Image */}
      <motion.div
        className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
        style={{ opacity: bgOpacity }}
      >
        {/* Couche image agrandie (12% de marge) pour absorber la dérive parallaxe sans bord vide */}
        <motion.div className="absolute -inset-y-[12%] inset-x-0" style={{ y: bgY, scale: bgScale }}>
          <picture>
            <source srcSet="/images/brand/hero-groupe.webp" type="image/webp" />
            <img
              src="/images/brand/hero-groupe.jpg"
              alt="Le roster Nova Dimension Records"
              fetchPriority="high"
              className="w-full h-full object-cover object-center select-none"
            />
          </picture>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/90" />
      </motion.div>

      <Header
        onContactClick={handleOpenContact}
        onJoinClick={handleOpenJoin}
        onNavigateToSection={handleNavigateToSection}
      />

      <main className="relative" id="main-content">
        <Hero onSelectFaces={() => handleNavigateToSection('roster-section')} onContactClick={handleOpenContact} />

        <VisualDiary />

        <ArtisticSection />

        <Stats />

        <Ticker />

        <ArtistGrid onSelectArtist={(artist) => setSelectedArtist(artist)} onJoinClick={handleOpenJoin} />

        <Releases />

        <Press />

        <Testimonials />
      </main>

      {/* Footer */}
      <footer className="bg-black/55 backdrop-blur-sm border-t border-white/5 py-12 px-6 md:px-12 xl:px-24 text-sm relative" id="main-footer">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10" id="footer-row">
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-2" id="footer-manifesto">
            <div className="flex items-center space-x-1">
              <span className="font-sans text-lg font-extrabold tracking-tight text-white">NOVA DIMENSION</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white block"></span>
            </div>
            <p className="text-3xs text-brand-text-muted font-mono uppercase tracking-widest max-w-xs">
              {BRAND.slogan}
            </p>
            <p className="text-3xs text-brand-text-muted font-mono uppercase tracking-widest">
              {BRAND.address}
            </p>
          </div>

          <div className="flex items-center space-x-4" id="footer-socials">
            <a href={BRAND.contact.tiktokLink} target="_blank" rel="noreferrer" className="px-4 h-9 rounded-full bg-white/5 border border-white/5 hover:border-white text-white flex items-center justify-center transition-all duration-300 text-xs font-bold">
              TikTok
            </a>
            <a href={BRAND.contact.whatsappCallLink} target="_blank" rel="noreferrer" className="px-4 h-9 rounded-full bg-white/5 border border-white/5 hover:border-white text-white flex items-center justify-center transition-all duration-300 text-xs font-bold">
              WhatsApp
            </a>
            <a href={`mailto:${BRAND.contact.email}`} className="px-4 h-9 rounded-full bg-white/5 border border-white/5 hover:border-white text-white flex items-center justify-center transition-all duration-300 text-xs font-bold">
              Email
            </a>
          </div>

          <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-1.5" id="footer-compliance">
            <p className="text-2xs text-brand-light-gray font-sans font-medium">
              &copy; {new Date().getFullYear()} NOVA DIMENSION. TOUS DROITS RÉSERVÉS.
            </p>
            <div className="flex items-center space-x-1.5 text-4xs font-mono text-brand-text-muted">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span>AGENCE ARTISTIQUE — LIBREVILLE, GABON</span>
            </div>
          </div>
        </div>
      </footer>

      {selectedArtist && (
        <ArtistModal
          artist={selectedArtist}
          onClose={() => setSelectedArtist(null)}
          onContactClick={handleOpenContact}
        />
      )}

      <InquiryForm
        isOpen={isDrawerOpen}
        type={drawerType}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
