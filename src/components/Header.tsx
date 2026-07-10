import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onContactClick: () => void;
  onJoinClick: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Manifeste', section: 'artistic-vision-section' },
  { label: 'Nova Faces', section: 'roster-section' },
  { label: 'Sorties', section: 'releases-section' },
];

export default function Header({ onContactClick, onJoinClick, onNavigateToSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Verrouille le défilement du corps quand le menu mobile est ouvert.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const go = (section: string) => {
    setMenuOpen(false);
    onNavigateToSection(section);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-40 bg-black/40 backdrop-blur-md md:bg-transparent md:backdrop-blur-none py-6 px-6 md:px-12 xl:px-24 flex justify-between items-center"
        id="main-header"
      >
        <div
          onClick={() => onNavigateToSection('hero-top')}
          className="flex items-center cursor-pointer group"
          id="header-logo"
        >
          <span className="font-sans text-xl font-extrabold tracking-tight text-white">
            NOVA DIMENSION
          </span>
        </div>

        {/* Navigation desktop */}
        <nav className="hidden md:flex items-center space-x-8" id="header-nav">
          {NAV_LINKS.map((link) => (
            <button
              key={link.section}
              onClick={() => onNavigateToSection(link.section)}
              className="text-white/80 hover:text-white text-xs font-sans font-medium transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={onJoinClick}
            className="text-white/80 hover:text-white text-xs font-sans font-medium transition-colors cursor-pointer"
          >
            Nous Rejoindre
          </button>
        </nav>

        {/* CTA desktop + bouton menu mobile */}
        <div className="flex items-center gap-3" id="header-cta-group">
          <motion.button
            onClick={onContactClick}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="hidden md:flex pl-5 pr-2.5 py-1.5 rounded-full bg-white text-black text-xs font-bold font-sans items-center justify-between gap-3 hover:bg-zinc-100 transition-all cursor-pointer shadow-lg"
            id="btn-get-in-touch"
          >
            <span>Nous contacter</span>
            <div className="w-7 h-7 rounded-full bg-brand-orange flex items-center justify-center text-white" id="header-cta-arrow">
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </div>
          </motion.button>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden w-11 h-11 -mr-2 flex items-center justify-center text-white cursor-pointer"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.header>

      {/* Menu mobile plein écran */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col md:hidden"
            id="mobile-menu"
            data-lenis-prevent
          >
            <div className="flex justify-between items-center py-6 px-6">
              <span className="font-sans text-xl font-extrabold tracking-tight text-white">
                NOVA DIMENSION
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="w-11 h-11 -mr-2 flex items-center justify-center text-white cursor-pointer"
                aria-label="Fermer le menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center gap-2 px-8" id="mobile-menu-nav">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.section}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => go(link.section)}
                  className="text-left font-display font-medium text-5xl text-white py-3 border-b border-white/10 cursor-pointer active:text-white/60"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + NAV_LINKS.length * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  setMenuOpen(false);
                  onJoinClick();
                }}
                className="text-left font-display font-medium text-5xl text-white py-3 border-b border-white/10 cursor-pointer active:text-white/60"
              >
                Nous Rejoindre
              </motion.button>
            </nav>

            <div className="p-8">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onContactClick();
                }}
                className="w-full py-4 rounded-full bg-white text-black text-sm font-bold font-sans flex items-center justify-center gap-3 active:bg-zinc-200 transition-colors cursor-pointer"
              >
                <span>Nous contacter</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
