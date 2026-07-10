import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Sliders, Eye, Award, ArrowRight } from 'lucide-react';
import { Reveal } from './PremiumEffects';
import { BRAND } from '../data';

interface CreativePillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: any;
  quote: string;
  category: string;
}

const CREATIVE_PILLARS: CreativePillar[] = [
  {
    id: 'excellence-discipline',
    title: 'Excellence & Discipline',
    subtitle: 'VISER LES PLUS HAUTS STANDARDS',
    description: "Nous visons les plus hauts standards dans chaque projet, en croyant que le talent s'épanouit grâce au travail et à la rigueur.",
    icon: Award,
    quote: '"Le talent sans discipline reste une promesse non tenue."',
    category: 'MÉTHODE',
  },
  {
    id: 'authenticite-creativite',
    title: 'Authenticité & Créativité',
    subtitle: "PRÉSERVER CE QUI REND CHAQUE ARTISTE UNIQUE",
    description: "Nous préservons l'identité unique de chaque artiste et repoussons les limites de l'expression artistique, plutôt que de suivre les tendances.",
    icon: Eye,
    quote: '"Créer, c\'est refuser la copie."',
    category: 'IDENTITÉ',
  },
  {
    id: 'integrite-impact',
    title: 'Intégrité & Impact',
    subtitle: 'DES CARRIÈRES QUI LAISSENT UNE EMPREINTE',
    description: "Nous construisons des relations fondées sur la confiance et le respect, pour produire des œuvres et des carrières qui laissent une empreinte durable.",
    icon: Sparkles,
    quote: '"Une carrière se construit sur la confiance, pas sur le bruit."',
    category: 'HÉRITAGE',
  },
];

export default function ArtisticSection() {
  const [activePillar, setActivePillar] = useState<CreativePillar>(CREATIVE_PILLARS[0]);

  return (
    <section
      className="bg-transparent backdrop-blur-sm bg-black/10 py-24 px-6 md:px-12 xl:px-24 border-t border-white/5 flex flex-col items-center relative overflow-hidden"
      id="artistic-vision-section"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:18px_18px]" />

      <Reveal className="text-center max-w-lg mx-auto mb-16 relative z-10" id="artistic-header-block">
        <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] font-sans block mb-3">
          MANIFESTE
        </span>
        <h2 className="font-display font-medium text-4xl sm:text-5xl text-white tracking-[-0.01em] leading-[1.05] mb-5">
          Mission <span className="italic font-normal">& Valeurs</span>
        </h2>
        <p className="text-xs text-zinc-400 font-light font-sans leading-relaxed">
          {BRAND.mission}
        </p>
      </Reveal>

      <div className="w-full max-w-5xl relative z-10 mb-16" id="artistic-values-block">
        <span className="text-[10px] font-mono-tech uppercase text-zinc-400 tracking-widest block mb-4 text-center">
          NOS VALEURS
        </span>

        {/* Les trois valeurs, cliquables */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="pillars-list-box">
          {CREATIVE_PILLARS.map((pillar) => {
            const isActive = activePillar.id === pillar.id;
            const IconComponent = pillar.icon;
            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(pillar)}
                className={`p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer flex flex-col gap-4 items-start h-full ${
                  isActive
                    ? 'bg-white text-neutral-900 border-white shadow-[0_8px_30px_rgba(0,0,0,0.5)]'
                    : 'bg-white/[0.03] text-zinc-200 border-white/10 hover:border-white/25 hover:bg-white/[0.06]'
                }`}
                id={`btn-pillar-${pillar.id}`}
              >
                <div className={`p-2.5 rounded-lg shrink-0 ${isActive ? 'bg-neutral-900 text-white' : 'bg-white/10 text-white'}`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <span className={`text-[8px] font-mono-tech tracking-wider uppercase px-2 py-0.5 rounded ${
                    isActive ? 'bg-black/10 text-neutral-600' : 'bg-white/10 text-zinc-400'
                  }`}>
                    {pillar.category}
                  </span>
                  <h3 className="text-base font-extrabold font-sans tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className={`text-[9px] font-sans font-semibold tracking-wider ${isActive ? 'text-neutral-500' : 'text-zinc-500'}`}>
                    {pillar.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Détail de la valeur sélectionnée */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-4 p-6 md:p-8 bg-white/[0.03] rounded-2xl border border-white/10 text-left"
            id="active-pillar-details-box"
          >
            <p className="text-sm text-zinc-300 font-light leading-relaxed font-sans max-w-3xl">
              {activePillar.description}
            </p>
            <div className="border-t border-white/10 pt-4 mt-4">
              <p className="text-lg md:text-xl italic text-white font-display font-normal leading-relaxed">
                {activePillar.quote}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="w-full max-w-4xl bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6" id="artistic-join-banner">
        <div className="flex items-center gap-4 text-left">
          <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white shrink-0">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-white font-sans uppercase tracking-wider">
              Vous êtes un créateur sans concessions ?
            </p>
            <p className="text-[11px] text-zinc-400 font-light font-sans mt-0.5">
              Si votre vision artistique refuse les filtres et bouscule l'ordre établi, rejoignez le roster Nova Dimension.
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            const el = document.getElementById('btn-join-the-roster');
            if (el) el.click();
          }}
          className="px-5 py-2.5 rounded-full text-xs font-bold font-sans bg-white text-black border border-white hover:bg-zinc-200 transition-colors shrink-0 cursor-pointer flex items-center gap-2"
          id="btn-apply-artistic-onboard"
        >
          <span>Postuler pour l'Intégration</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </section>
  );
}
