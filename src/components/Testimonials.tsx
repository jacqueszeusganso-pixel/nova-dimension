import { Quote } from 'lucide-react';
import { Reveal } from './PremiumEffects';
import { testimonials } from '../data';

export default function Testimonials() {
  const has = testimonials.length > 0;

  return (
    <section
      className="bg-black/55 backdrop-blur-sm py-28 px-6 md:px-12 xl:px-24 border-t border-white/5"
      id="testimonials-section"
    >
      <Reveal className="max-w-3xl mb-14 relative z-10">
        <span className="text-brand-orange text-xs font-bold uppercase tracking-wide font-sans mb-3 block">
          Témoignages
        </span>
        <h2 className="font-display font-medium text-5xl sm:text-6xl md:text-7xl text-white tracking-[-0.02em] leading-[1.0]">
          Ce qu'on <span className="italic font-normal text-white/85">dit de nous</span>
        </h2>
      </Reveal>

      {has ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.id}
              delay={i * 0.08}
              className="border border-white/10 bg-white/[0.03] rounded-2xl p-7 flex flex-col justify-between h-full"
            >
              <div>
                <Quote className="w-6 h-6 text-white/30 mb-4" />
                <p className="text-base text-zinc-100 leading-relaxed font-display font-normal italic">
                  « {t.quote} »
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="text-sm font-bold text-white font-sans">{t.author}</div>
                {t.role && (
                  <div className="text-[10px] uppercase tracking-widest text-brand-orange font-mono-tech mt-0.5">
                    {t.role}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal className="max-w-5xl border border-dashed border-white/10 rounded-2xl py-12 text-center relative z-10">
          <p className="text-sm text-zinc-400 font-light">
            Les témoignages d'artistes et de partenaires apparaîtront ici.
          </p>
        </Reveal>
      )}
    </section>
  );
}
