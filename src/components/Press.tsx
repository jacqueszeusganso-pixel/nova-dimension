import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './PremiumEffects';
import { pressItems } from '../data';

export default function Press() {
  const has = pressItems.length > 0;

  return (
    <section
      className="bg-black/55 backdrop-blur-sm py-28 px-6 md:px-12 xl:px-24 border-t border-white/5"
      id="press-section"
    >
      <Reveal className="max-w-3xl mb-14 relative z-10">
        <span className="text-brand-orange text-xs font-bold uppercase tracking-wide font-sans mb-3 block">
          Presse
        </span>
        <h2 className="font-display font-medium text-5xl sm:text-6xl md:text-7xl text-white tracking-[-0.02em] leading-[1.0]">
          Ils parlent de <span className="italic font-normal text-white/85">nous</span>
        </h2>
      </Reveal>

      {has ? (
        <div className="max-w-5xl border-t border-white/10">
          {pressItems.map((p) => (
            <a
              key={p.id}
              href={p.url || '#'}
              target={p.url ? '_blank' : undefined}
              rel="noreferrer"
              data-cursor="Lire"
              className="group flex items-center justify-between gap-6 py-6 border-b border-white/10 transition-all hover:px-2"
            >
              <div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono-tech mb-1">
                  {p.outlet}
                  {p.date ? ` · ${p.date}` : ''}
                </div>
                <div className="text-lg md:text-xl text-white/90 font-sans font-semibold group-hover:text-white transition-colors">
                  {p.title}
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white shrink-0 transition-colors" />
            </a>
          ))}
        </div>
      ) : (
        <Reveal className="max-w-5xl border border-dashed border-white/10 rounded-2xl py-12 text-center relative z-10">
          <p className="text-sm text-zinc-400 font-light">Les retombées presse apparaîtront ici.</p>
          <p className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-white/30 mt-3">
            Articles · Interviews · Radios
          </p>
        </Reveal>
      )}
    </section>
  );
}
