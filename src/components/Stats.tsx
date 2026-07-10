import { Reveal } from './PremiumEffects';
import { stats } from '../data';

export default function Stats() {
  if (stats.length === 0) {
    return (
      <section
        className="bg-black/55 backdrop-blur-sm py-16 px-6 md:px-12 xl:px-24 border-t border-white/5"
        id="stats-section"
      >
        <Reveal className="max-w-5xl mx-auto border border-dashed border-white/10 rounded-2xl py-10 text-center">
          <span className="text-[10px] font-mono-tech uppercase tracking-[0.3em] text-white/30">
            Chiffres clés — à compléter
          </span>
        </Reveal>
      </section>
    );
  }

  return (
    <section
      className="bg-black/55 backdrop-blur-sm py-20 px-6 md:px-12 xl:px-24 border-t border-white/5"
      id="stats-section"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08} className="text-center">
            <div className="font-display font-medium text-5xl md:text-6xl text-white tracking-[-0.02em]">
              {s.value}
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-zinc-400 font-mono-tech">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
