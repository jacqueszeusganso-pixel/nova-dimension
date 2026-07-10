import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Magnetic } from './PremiumEffects';
import { BRAND } from '../data';

interface HeroProps {
  onSelectFaces: () => void;
  onContactClick: () => void;
}

const ROTATING_WORDS = [
  'Nova Faces',
  'Icônes de demain',
  'Talents rares',
  'Direction artistique',
  'Excellence & Discipline',
];

export default function Hero({ onSelectFaces, onContactClick }: HeroProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  // Parallaxe : le panneau de texte s'élève et s'estompe quand on quitte le hero.
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const panelOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[90vh] lg:min-h-screen flex flex-col justify-between pt-32 pb-16 px-6 md:px-12 xl:px-24 bg-transparent rounded-b-[40px] md:rounded-b-[80px] lg:rounded-b-[100px] overflow-hidden z-10"
      id="hero-section"
    >
      <div className="absolute inset-0 pointer-events-none z-0 bg-transparent" id="hero-silhouette-container" />

      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-start flex-grow mt-6 md:mt-12 mb-8 relative z-10 max-w-7xl mx-auto w-full gap-8">

        <motion.div
          className="w-full lg:max-w-[320px] flex flex-col text-left space-y-4 p-2"
          id="hero-side-panel"
          style={reduce ? undefined : { y: panelY, opacity: panelOpacity }}
        >

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-1"
            id="hero-brand-header"
          >
            <span className="text-white/40 font-mono text-[9px] uppercase tracking-[0.25em] font-medium block">
              Bienvenue dans l'univers de
            </span>
            <h1 className="font-sans font-black text-xl sm:text-2xl tracking-tight text-white uppercase leading-none">
              Nova <span className="text-brand-orange">Dimension</span>
            </h1>
          </motion.div>

          <div className="h-[1px] bg-white/10 w-16" />

          <div className="space-y-1" id="side-talent-parade">
            <span className="text-[9px] text-brand-orange uppercase tracking-[0.2em] font-bold block">
              Notre concept
            </span>
            <div className="h-[1.5em] overflow-visible flex items-center relative w-full" id="large-rotating-word-container">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={ROTATING_WORDS[wordIndex]}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 10, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs sm:text-sm font-semibold text-white/90 tracking-wide uppercase select-none font-sans"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.h2>
              </AnimatePresence>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3"
            id="hero-manifesto"
          >
            <p className="text-[10px] leading-relaxed text-white/50 font-normal font-sans max-w-[280px]">
              {BRAND.slogan}
            </p>
            <p className="text-[10px] leading-relaxed text-white/40 font-normal font-sans max-w-[280px]">
              {BRAND.description}
            </p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Magnetic>
              <motion.button
                onClick={onSelectFaces}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="pl-5 pr-2.5 py-1.5 rounded-full bg-white text-black text-xs font-bold font-sans flex items-center justify-between gap-3 hover:bg-zinc-100 transition-all cursor-pointer shadow-lg w-fit"
              >
                <span>Découvrir les Nova Faces</span>
                <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-white">
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </motion.button>
            </Magnetic>
            <Magnetic>
              <motion.button
                onClick={onContactClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="pl-5 pr-5 py-1.5 rounded-full border border-white/20 text-white text-xs font-bold font-sans hover:border-white transition-all cursor-pointer w-fit"
              >
                Nous contacter
              </motion.button>
            </Magnetic>
          </div>
        </motion.div>

        <div className="hidden lg:block lg:flex-grow h-full pointer-events-none" />
      </div>

      <div className="mt-16 lg:mt-24 relative z-10" id="hero-categories">
        <div className="border-t border-white/10 pt-8">
          <p className="text-white/50 text-xs sm:text-sm font-sans max-w-xl">
            <span className="text-white font-semibold">{BRAND.conceptTitle}</span> — {BRAND.conceptQuote}
          </p>
        </div>
      </div>
    </section>
  );
}
