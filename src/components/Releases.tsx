import { motion } from 'motion/react';
import { Play, ArrowUpRight, Disc3 } from 'lucide-react';
import { Reveal } from './PremiumEffects';
import { releases, BRAND } from '../data';
import { Release } from '../types';

const PLATFORM_LABELS: Record<string, string> = {
  spotify: 'Spotify',
  youtube: 'YouTube',
  audiomack: 'Audiomack',
  soundcloud: 'SoundCloud',
  apple: 'Apple Music',
  deezer: 'Deezer',
};

function primaryLink(r: Release): string | undefined {
  const l = r.links || {};
  return l.spotify || l.youtube || l.audiomack || l.soundcloud || l.apple || l.deezer;
}

function ReleaseCard({ release, idx }: { release: Release; idx: number }) {
  const link = primaryLink(release);
  const links = release.links || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col"
    >
      <a
        href={link || '#'}
        target={link ? '_blank' : undefined}
        rel="noreferrer"
        data-cursor="Écouter"
        className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 block"
      >
        {release.cover ? (
          <img
            src={release.cover}
            alt={`${release.title} — ${release.artist}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/15">
            <Disc3 className="w-16 h-16" />
          </div>
        )}

        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-xl">
            <Play className="w-6 h-6 fill-black" />
          </div>
        </div>

        {release.type && (
          <span className="absolute top-3 left-3 bg-black/70 border border-white/10 px-2.5 py-1 text-[9px] uppercase tracking-wider text-zinc-200 rounded-full">
            {release.type}
          </span>
        )}
      </a>

      <div className="pt-4 space-y-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-extrabold text-white font-sans tracking-tight">{release.title}</h3>
          {release.year && <span className="text-xs font-mono text-white/40">{release.year}</span>}
        </div>
        <p className="text-[11px] text-brand-orange uppercase tracking-widest font-bold">{release.artist}</p>

        <div className="flex flex-wrap gap-2 pt-2">
          {Object.entries(links)
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <a
                key={k}
                href={v}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-full border border-white/10 text-zinc-300 hover:border-white hover:text-white transition-colors flex items-center gap-1"
              >
                {PLATFORM_LABELS[k] || k}
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
        </div>
      </div>
    </motion.div>
  );
}

function ComingSoon() {
  return (
    <Reveal className="relative z-10">
      <div className="border border-white/10 rounded-3xl bg-white/[0.02] p-10 md:p-16 flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="w-16 h-16 rounded-full border border-white/15 flex items-center justify-center text-white mb-6">
          <Disc3 className="w-7 h-7 animate-spin [animation-duration:6s]" />
        </div>
        <h3 className="font-display font-medium text-2xl md:text-3xl text-white mb-3">
          Les premières sorties arrivent bientôt
        </h3>
        <p className="text-sm text-zinc-400 font-light max-w-md leading-relaxed mb-8">
          Nos artistes sont en studio. Suivez Nova Dimension pour être les premiers à écouter les
          prochains sons.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={BRAND.contact.tiktokLink}
            target="_blank"
            rel="noreferrer"
            data-cursor="Suivre"
            className="px-5 h-11 rounded-full bg-white text-black text-xs font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors"
          >
            Suivre sur TikTok
          </a>
          <a
            href={BRAND.contact.whatsappCallLink}
            target="_blank"
            rel="noreferrer"
            className="px-5 h-11 rounded-full border border-white/15 text-white text-xs font-bold flex items-center hover:border-white transition-colors"
          >
            WhatsApp
          </a>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 w-full">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 mb-4">Bientôt disponible sur</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-white/40">
            <span>Spotify</span>
            <span className="text-white/15">·</span>
            <span>YouTube</span>
            <span className="text-white/15">·</span>
            <span>Apple Music</span>
            <span className="text-white/15">·</span>
            <span>Audiomack</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Releases() {
  const hasReleases = releases.length > 0;

  return (
    <section
      className="bg-black/55 backdrop-blur-sm py-28 px-6 md:px-12 xl:px-24 relative border-t border-white/5"
      id="releases-section"
    >
      <Reveal className="max-w-3xl mb-16 relative z-10" id="releases-header">
        <span className="text-brand-orange text-xs font-bold uppercase tracking-wide font-sans mb-3 block">
          Discographie
        </span>
        <h2 className="font-display font-medium text-5xl sm:text-6xl md:text-7xl text-white tracking-[-0.02em] leading-[1.0]">
          Nos <span className="italic font-normal text-white/85">sorties</span>
        </h2>
      </Reveal>

      {hasReleases ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10" id="releases-grid">
          {releases.map((r, idx) => (
            <ReleaseCard key={r.id} release={r} idx={idx} />
          ))}
        </div>
      ) : (
        <ComingSoon />
      )}
    </section>
  );
}
