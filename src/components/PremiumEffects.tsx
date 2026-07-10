import { useEffect, useRef, useState, ReactNode } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import Lenis from 'lenis';

/* ------------------------------------------------------------------ */
/*  Smooth scroll à inertie (Lenis) — la fondation du rendu premium   */
/* ------------------------------------------------------------------ */
let activeLenis: Lenis | null = null;

// Défilement fluide vers une section (utilisé par la nav). Repli natif si Lenis est off.
export function smoothScrollTo(target: string | HTMLElement, offset = -80) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (!el) return;
  if (activeLenis) {
    activeLenis.scrollTo(el, { offset, duration: 1.3 });
  } else {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export function lenisStop() {
  activeLenis?.stop();
}
export function lenisStart() {
  activeLenis?.start();
}

export function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return; // respecte "réduire les animations"

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });
    activeLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      activeLenis = null;
    };
  }, [reduce]);

  return null;
}

/* ------------------------------------------------------------------ */
/*  Barre de progression de défilement (fine ligne argentée en haut)  */
/* ------------------------------------------------------------------ */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[100] bg-gradient-to-r from-white/0 via-white/80 to-white/0 pointer-events-none"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Grain cinématographique (texture fixe, très subtile)              */
/* ------------------------------------------------------------------ */
export function GrainOverlay() {
  // Bruit généré via SVG feTurbulence, encodé en data-URI.
  const noise =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
    );

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[70] pointer-events-none mix-blend-soft-light opacity-[0.06] nd-grain"
      style={{ backgroundImage: `url("${noise}")`, backgroundSize: '140px 140px' }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Curseur contextuel (point + anneau qui réagit au survol)          */
/* ------------------------------------------------------------------ */
export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<'default' | 'hover' | 'label'>('default');
  const [label, setLabel] = useState('');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // L'anneau suit avec une légère inertie, le point de près.
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 });
  const dotX = useSpring(x, { stiffness: 1100, damping: 45 });
  const dotY = useSpring(y, { stiffness: 1100, damping: 45 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.(
        '[data-cursor], a, button, [role="button"], .cursor-pointer, input, textarea'
      ) as HTMLElement | null;
      if (!target) {
        setVariant('default');
        setLabel('');
        return;
      }
      const dc = target.getAttribute('data-cursor');
      if (dc) {
        setVariant('label');
        setLabel(dc);
      } else {
        setVariant('hover');
        setLabel('');
      }
    };
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  const isLabel = variant === 'label';
  const isHover = variant === 'hover';

  return (
    <div aria-hidden className="fixed inset-0 pointer-events-none z-[95] hidden md:block">
      {/* Anneau / pastille de libellé */}
      <motion.div style={{ x: ringX, y: ringY }} className="absolute top-0 left-0">
        <motion.div
          animate={{
            width: isLabel ? 'auto' : isHover ? 54 : 32,
            height: isLabel ? 32 : isHover ? 54 : 32,
            paddingLeft: isLabel ? 14 : 0,
            paddingRight: isLabel ? 14 : 0,
            backgroundColor: isLabel ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0)',
            borderColor: isLabel ? 'rgba(255,255,255,0)' : 'rgba(255,255,255,0.55)',
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className="flex items-center justify-center rounded-full border -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
        >
          {isLabel && (
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-black font-sans">
              {label}
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Point central (masqué quand un libellé est affiché) */}
      {!isLabel && (
        <motion.div style={{ x: dotX, y: dotY }} className="absolute top-0 left-0">
          <div className="w-1.5 h-1.5 rounded-full bg-white -translate-x-1/2 -translate-y-1/2" />
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Révélation au défilement (fade + slide, une seule fois)           */
/* ------------------------------------------------------------------ */
interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  id?: string;
}

export function Reveal({ children, className, delay = 0, y = 16, id }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      id={id}
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Parallaxe au défilement (dérive verticale, lissée par Lenis)      */
/* ------------------------------------------------------------------ */
interface ParallaxProps {
  children: ReactNode;
  className?: string;
  id?: string;
  speed?: number; // amplitude (px) de la dérive dans chaque sens
}

export function Parallax({ children, className, id, speed = 24 }: ParallaxProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

  return (
    <motion.div ref={ref} id={id} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Bouton magnétique (attiré doucement vers le curseur)              */
/* ------------------------------------------------------------------ */
interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className, strength = 0.35 }: MagneticProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.3 });

  const handleMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * strength);
    y.set((e.clientY - rect.top - rect.height / 2) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`inline-flex ${className ?? ''}`}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Intro / loader de marque (révélation au premier chargement)       */
/* ------------------------------------------------------------------ */
export function Loader() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }
    lenisStop();
    document.body.style.overflow = 'hidden';

    const DURATION = 1300;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / DURATION);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 220);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  useEffect(() => {
    if (done) {
      document.body.style.overflow = '';
      lenisStart();
    }
  }, [done]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] bg-[#08090a] flex flex-col items-center justify-center"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="overflow-hidden px-4">
            <motion.h1
              initial={{ y: '115%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-medium text-4xl sm:text-6xl text-white tracking-[-0.01em] text-center"
            >
              Nova <span className="italic font-normal">Dimension</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, ease: 'easeInOut' }}
            className="mt-7 h-px w-40 bg-gradient-to-r from-transparent via-white/50 to-transparent origin-center"
          />

          <div className="absolute bottom-8 left-6 md:left-10 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
            Chargement
          </div>
          <div className="absolute bottom-8 right-6 md:right-10 font-mono text-xs text-white/60 tabular-nums">
            {String(count).padStart(3, '0')}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
