import { motion } from 'motion/react';
import { ArrowRight, Images } from 'lucide-react';
import { Reveal, Magnetic } from './PremiumEffects';
import { Artist } from '../types';
import { artistRoster, BRAND } from '../data';

interface ArtistGridProps {
  onSelectArtist: (artist: Artist) => void;
  onJoinClick: () => void;
}

export default function ArtistGrid({ onSelectArtist, onJoinClick }: ArtistGridProps) {
  return (
    <section
      className="bg-black/55 backdrop-blur-sm py-28 px-6 md:px-12 xl:px-24 relative"
      id="roster-section"
    >
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24 items-start relative z-10" id="intro-grid">
        <div className="lg:col-span-7 flex flex-col items-start" id="intro-left">
          <span className="text-brand-orange text-xs font-bold uppercase tracking-wide font-sans mb-3 block">
            {BRAND.conceptTitle}
          </span>
          <h2 className="font-display font-medium text-5xl sm:text-6xl md:text-7xl text-white tracking-[-0.02em] leading-[1.0] select-none">
            Chaque visage,<br />
            <span className="italic font-normal text-white/85">une œuvre artistique</span>
          </h2>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center lg:pl-10 space-y-6" id="intro-right">
          <p className="text-sm text-zinc-400 leading-relaxed font-light font-sans">
            {BRAND.conceptDescription} {BRAND.conceptQuote}
          </p>

          <div className="flex pt-2" id="intro-cta-wrapper">
            <Magnetic>
              <motion.button
                onClick={onJoinClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="pl-6 pr-2.5 py-1.5 rounded-full bg-brand-orange text-black text-xs font-bold font-sans flex items-center justify-between gap-4 cursor-pointer hover:bg-brand-orange-hover transition-all shadow-lg"
                id="btn-join-the-roster"
              >
                <span>Postuler pour rejoindre le roster</span>
                <div className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-white" id="cta-white-arrow-wrapper">
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </motion.button>
            </Magnetic>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10" id="artists-grid-cards">
        {artistRoster.map((artist, idx) => {
          return (
            <motion.div
              key={artist.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer flex flex-col h-full bg-zinc-950/40 border border-zinc-900 p-6 rounded-[32px] transition-all duration-500 hover:border-zinc-800 hover:bg-zinc-950/80 shadow-lg shadow-black/40"
              onClick={() => onSelectArtist(artist)}
              id={`artist-card-${artist.id}`}
              data-cursor="Voir"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-black mb-6 border border-white/5" id={`artist-image-container-${artist.id}`}>
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-103"
                />

                <div className="absolute top-4 left-4 bg-black/80 px-3.5 py-1.5 rounded-full border border-white/10" id={`category-badge-${artist.id}`}>
                  <span className="text-[9px] font-bold font-sans uppercase tracking-wider text-zinc-300">
                    {artist.tag}
                  </span>
                </div>

                {artist.gallery.length > 1 && (
                  <div className="absolute top-4 right-4 bg-black/80 px-2.5 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5" id={`gallery-count-${artist.id}`}>
                    <Images className="w-3 h-3 text-white" />
                    <span className="text-[9px] font-bold font-sans text-zinc-200">{artist.gallery.length}</span>
                  </div>
                )}

                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                   <div className="rounded-full bg-white text-black font-sans font-bold text-xs px-6 py-2.5 transition-all shadow-xl">
                     Voir le Dossier
                  </div>
                </div>
              </div>

              <div className="flex-grow space-y-3 px-1" id={`artist-meta-${artist.id}`}>
                <div className="space-y-1">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                    {artist.role.toUpperCase()}
                  </span>
                  <div className="flex justify-between items-baseline pt-1">
                    <h3 className="font-sans text-lg font-extrabold text-white group-hover:text-zinc-300 transition-colors duration-300">
                      {artist.name}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed font-light font-sans pt-3 border-t border-zinc-900">
                  {artist.bio}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
