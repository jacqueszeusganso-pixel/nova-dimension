import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Reveal, Parallax } from './PremiumEffects';

interface GalleryItem {
  id: string;
  title: string;
  image: string;
}

// Photos « coulisses » : déposez vos images dans src/assets/coulisses/
// (coulisse1.jpg, coulisse2.jpg, …). Elles remplacent automatiquement les
// photos par défaut, dans l'ordre alphabétique.
const coulisseFiles = import.meta.glob(
  '../assets/coulisses/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
) as Record<string, string>;

const DEFAULT_IMAGES = [
  '/images/gallery/backstage-01.jpg',
  '/images/gallery/backstage-02.jpg',
  '/images/gallery/backstage-03.jpg',
  '/images/gallery/backstage-04.jpg',
  '/images/gallery/backstage-05.jpg',
];

const CAPTIONS = [
  'Séance studio',
  'Direction artistique',
  'Backstage',
  'Préparation',
  'Regard brut',
  'Studio',
  'Lumière',
  'Instantané',
];

const customImages = Object.keys(coulisseFiles)
  .sort()
  .map((k) => coulisseFiles[k]);
const IMAGES = customImages.length > 0 ? customImages : DEFAULT_IMAGES;

const GALLERY_ITEMS: GalleryItem[] = IMAGES.map((image, i) => ({
  id: `coulisse-${i}`,
  title: CAPTIONS[i % CAPTIONS.length],
  image,
}));

const N = GALLERY_ITEMS.length;

// Renvoie l'écart le plus court (avec bouclage) entre deux index.
function shortestOffset(index: number, active: number) {
  let raw = index - active;
  if (raw > N / 2) raw -= N;
  if (raw < -N / 2) raw += N;
  return raw;
}

export default function VisualDiary() {
  const reduce = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Défilement automatique — pause au survol, coupé si reduced-motion ou < 2 photos.
  useEffect(() => {
    if (reduce || paused || N < 2) return;
    const id = setInterval(() => setSlideIndex((prev) => (prev + 1) % N), 3600);
    return () => clearInterval(id);
  }, [reduce, paused]);

  const handleNext = () => setSlideIndex((prev) => (prev + 1) % N);
  const handlePrev = () => setSlideIndex((prev) => (prev - 1 + N) % N);

  // Métriques de la scène 3D (réduites sur mobile).
  const spacing = isMobile ? 132 : 224; // décalage horizontal par cran
  const cardW = isMobile ? 188 : 260; // largeur de carte
  const rotate = isMobile ? 26 : 34; // inclinaison par cran (deg)
  const depth = isMobile ? 120 : 190; // recul en Z par cran

  return (
    <section
      className="bg-transparent py-24 px-6 md:px-12 xl:px-24 relative flex flex-col items-center justify-center border-t border-white/5 overflow-hidden"
      id="visual-diary-section"
    >
      <Reveal className="text-center max-w-md mx-auto mb-14 relative z-20" id="gallery-header-block">
        <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] font-sans block mb-3">
          CARNET VISUEL
        </span>
        <h2 className="font-display font-medium text-4xl sm:text-5xl text-white tracking-[-0.01em] leading-[1.05] mb-4">
          Dans les <span className="italic font-normal">coulisses</span>
        </h2>
        <p className="text-xs text-zinc-400 font-light font-sans leading-relaxed">
          Des instants bruts, avant que la lumière ne fasse d'un visage une icône.
        </p>
      </Reveal>

      {/* Scène coverflow 3D */}
      <Parallax speed={16} className="w-full flex items-center justify-center">
      <div
        className="relative w-full max-w-5xl h-[380px] sm:h-[440px] flex items-center justify-center"
        id="gallery-coverflow-stage"
        style={{ perspective: '1600px' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Faisceau lumineux central (argent) */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          id="coverflow-center-glow"
        >
          <div className="w-[140px] sm:w-[190px] h-[300px] sm:h-[380px] bg-gradient-to-b from-transparent via-white/70 to-transparent blur-[60px] opacity-25" />
        </div>

        {/* Reflet / halo au sol */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[70%] h-16 bg-white/5 blur-3xl rounded-full pointer-events-none" />

        <div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          id="coverflow-cards"
        >
          {GALLERY_ITEMS.map((item, index) => {
            const offset = shortestOffset(index, slideIndex);
            const dist = Math.abs(offset);
            const isActive = offset === 0;
            const visible = dist <= 2;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSlideIndex(index)}
                aria-label={isActive ? item.title : `Voir ${item.title}`}
                aria-current={isActive}
                className="absolute top-1/2 left-1/2 rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                style={{
                  width: cardW,
                  aspectRatio: '4 / 5',
                  marginLeft: -cardW / 2,
                  marginTop: (-cardW * 1.25) / 2,
                  transformStyle: 'preserve-3d',
                  zIndex: 100 - dist,
                  pointerEvents: visible ? 'auto' : 'none',
                }}
                animate={{
                  x: offset * spacing,
                  z: -dist * depth,
                  rotateY: offset * -rotate,
                  scale: isActive ? 1 : 1 - dist * 0.08,
                  opacity: visible ? 1 - dist * 0.22 : 0,
                }}
                transition={{ type: 'spring', stiffness: 240, damping: 30 }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover select-none"
                  draggable={false}
                />
                {/* Assombrissement des cartes latérales */}
                <div
                  className="absolute inset-0 bg-black transition-opacity duration-500"
                  style={{ opacity: isActive ? 0 : Math.min(0.55, dist * 0.28) }}
                />
                {/* Légende sur la carte active */}
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 font-sans block">
                      {String(index + 1).padStart(2, '0')} — Nova Dimension
                    </span>
                    <h3 className="text-sm font-black text-white font-sans uppercase tracking-tight mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
      </Parallax>

      {/* Contrôles */}
      <div className="flex items-center gap-4 mt-10 relative z-20" id="gallery-carousel-controls">
        <button
          onClick={handlePrev}
          className="w-11 h-11 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all cursor-pointer shadow-sm hover:border-white/25"
          aria-label="Image précédente"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="min-w-[3.5rem] text-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={slideIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-xs font-mono text-white/50 block"
            >
              {String(slideIndex + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
            </motion.span>
          </AnimatePresence>
        </div>

        <button
          onClick={handleNext}
          className="w-11 h-11 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all cursor-pointer shadow-sm hover:border-white/25"
          aria-label="Image suivante"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
