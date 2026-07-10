import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Artist } from '../types';

interface ArtistModalProps {
  artist: Artist | null;
  onClose: () => void;
  onContactClick: () => void;
}

export default function ArtistModal({ artist, onClose, onContactClick }: ArtistModalProps) {
  const [active, setActive] = useState(0);
  if (!artist) return null;

  const photos = artist.gallery.length > 0 ? artist.gallery : [artist.image];
  const hasGallery = photos.length > 1;
  const current = photos[Math.min(active, photos.length - 1)];

  const next = () => setActive((i) => (i + 1) % photos.length);
  const prev = () => setActive((i) => (i - 1 + photos.length) % photos.length);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/98 backdrop-blur-md overflow-y-auto"
        id="modal-overlay"
        data-lenis-prevent
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl artist-gradient border border-white/15 rounded-none overflow-hidden shadow-2xl shadow-black my-auto"
          id="modal-container"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-[60] w-10 h-10 rounded-none bg-black border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
            id="modal-close-btn"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12" id="modal-grid">
            {/* Colonne gauche : galerie */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col" id="modal-left-col">
              <div
                className={`relative aspect-[4/5] w-full overflow-hidden bg-black border-white/10 group ${hasGallery ? 'cursor-pointer' : ''}`}
                id="modal-artist-image-frame"
                onClick={hasGallery ? next : undefined}
                data-cursor={hasGallery ? 'Suivant' : undefined}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current}
                    src={current}
                    alt={`${artist.name} — photo ${active + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

                {/* Compteur + flèches */}
                {hasGallery && (
                  <>
                    <div className="absolute top-4 left-4 bg-black/70 border border-white/15 px-2.5 py-1 text-[10px] font-mono-tech text-white tracking-wider">
                      {String(active + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); prev(); }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black cursor-pointer"
                      aria-label="Photo précédente"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); next(); }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black cursor-pointer"
                      aria-label="Photo suivante"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-4 left-4 right-4 pointer-events-none" id="modal-artist-badge-name">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-zinc-300">
                    {artist.tag}
                  </p>
                  <h2 className="text-2xl md:text-3xl uppercase text-white tracking-tighter leading-tight mt-1 font-sans font-black">
                    {artist.name}
                  </h2>
                </div>
              </div>

              {/* Miniatures */}
              {hasGallery && (
                <div className="flex gap-2 p-3 overflow-x-auto bg-black/40 border-t border-white/10" id="modal-thumbnails">
                  {photos.map((photo, i) => (
                    <button
                      key={photo + i}
                      onClick={() => setActive(i)}
                      className={`shrink-0 w-14 h-16 overflow-hidden border transition-all cursor-pointer ${
                        i === active ? 'border-white opacity-100' : 'border-white/10 opacity-50 hover:opacity-90'
                      }`}
                      aria-label={`Voir la photo ${i + 1}`}
                      aria-current={i === active}
                    >
                      <img src={photo} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Colonne droite : bio, citation, spécialités */}
            <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between space-y-8" id="modal-right-col">
              <div className="space-y-6">
                <div className="space-y-2" id="modal-artist-role">
                  <h4 className="font-mono-tech text-[10px] text-zinc-500 uppercase tracking-widest">RÔLE</h4>
                  <p className="text-sm text-white font-sans font-medium">{artist.role}</p>
                </div>

                <div className="space-y-3" id="modal-artist-bio-sec">
                  <h4 className="font-mono-tech text-[10px] text-zinc-500 uppercase tracking-widest">01 / PORTRAIT</h4>
                  <p className="text-sm text-zinc-300 leading-relaxed font-light font-sans">
                    {artist.bio}
                  </p>
                  <p className="text-base italic text-white/90 font-display font-normal leading-relaxed pt-2">
                    {artist.quote}
                  </p>
                </div>

                <div className="space-y-4" id="modal-works-specialties-sec">
                  <h4 className="font-mono-tech text-[10px] text-zinc-500 uppercase tracking-widest">02 / SPÉCIALITÉS</h4>
                  <ul className="space-y-2.5">
                    {artist.specialties.map((spec, sIdx) => (
                      <li key={sIdx} className="flex items-center space-x-2.5 text-xs text-zinc-300">
                        <div className="glow-dot" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4" id="modal-bottom-actions">
                <p className="text-2xs text-zinc-500 font-mono-tech uppercase tracking-wide text-center sm:text-left">
                  BOOKING & COLLABORATIONS
                </p>
                <button
                  onClick={() => {
                    onClose();
                    onContactClick();
                  }}
                  className="bg-white text-black font-mono-tech text-2xs uppercase tracking-widest py-3.5 px-6 hover:bg-zinc-200 transition-colors cursor-pointer w-full sm:w-auto rounded-none border border-white"
                  id="modal-cta-collab"
                >
                  Initier un Brief de Réservation
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
