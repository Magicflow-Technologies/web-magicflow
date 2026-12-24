import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { ModularCardsSection } from '../components/ModularCards';
import {
  InteractiveHeroHand,
  type HandPointerOffset,
} from '../components/InteractiveHeroHand';
import { EmpowermentArchitectureSection } from '../components/EmpowermentArchitecture';
import { RealCasesImpactSection } from '../components/RealCasesImpactSection';

const HERO_SLIDES = [
  {
    id: 'futuro-hoy',
    line1: 'El futuro no es mañana,',
    line2: 'es hoy.',
  },
  {
    id: 'evoluciona-software',
    line1: 'Evoluciona tu software actual',
    line2: 'sin empezar de cero.',
  },
] as const;

const HERO_CAROUSEL_INTERVAL_MS = 5500;

const VERTICAL_LINKS = [
  { label: 'Gestión Patrimonial', caseId: 'gestion-patrimonial' },
  { label: 'Distribución Textil', caseId: 'distribucion-textil' },
  { label: 'Seguridad M365', caseId: 'seguridad-m365' },
  { label: 'Ecosistema BioVolt', caseId: 'ecosistema-biovolt' },
] as const;

const NEUTRAL_POINTER: HandPointerOffset = { nx: 0, ny: 0, active: false };

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const [handPointer, setHandPointer] = useState<HandPointerOffset>(NEUTRAL_POINTER);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isCarouselPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, HERO_CAROUSEL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isCarouselPaused]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setHandPointer({ nx, ny, active: true });
  };

  const handleHeroPointerLeave = () => {
    setHandPointer(NEUTRAL_POINTER);
  };

  const handleHeroPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') {
      setHandPointer({ nx: -0.35, ny: -0.4, active: true });
    }
  };

  const handleHeroPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') {
      setHandPointer(NEUTRAL_POINTER);
    }
  };

  return (
    <div>
      {/* HERO SECTION — Hand fused directly inside z-0 Hero background; all content stays untouched at z-10 */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        onPointerDown={handleHeroPointerDown}
        onPointerUp={handleHeroPointerUp}
        className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden"
      >
        {/* True background layer behind all Hero content */}
        <InteractiveHeroHand pointer={handPointer} />

        {/* Hero Main Content (z-10) */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 sm:pt-16 lg:pt-20 pb-52 sm:pb-64 lg:pb-12 flex-1 flex flex-col justify-center">
          <div className="max-w-2xl lg:max-w-[600px] xl:max-w-[660px] 2xl:max-w-[740px] text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/25 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-200 mb-6 sm:mb-7 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span className="inline-flex items-center gap-2">
                <span>TECHNOLOGIES</span>
                <span className="text-blue-400/55 font-normal" aria-hidden="true">|</span>
                <span>SOFTWARE</span>
                <span className="text-blue-400/55 font-normal" aria-hidden="true">|</span>
                <span>IA</span>
              </span>
            </div>

            {/* Rotating 2-line H1 carousel with zero layout shift */}
            <div
              onMouseEnter={() => setIsCarouselPaused(true)}
              onMouseLeave={() => setIsCarouselPaused(false)}
              onFocus={() => setIsCarouselPaused(true)}
              onBlur={() => setIsCarouselPaused(false)}
            >
              <h1 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] xl:text-[46px] 2xl:text-[52px] tracking-tight leading-[1.26] sm:leading-[1.24] grid">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <span
                      key={slide.id}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 block transition-all duration-700 ease-out ${
                        isActive
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-3 pointer-events-none select-none'
                      }`}
                    >
                      <span className="block font-medium text-white/95">
                        {slide.line1}
                      </span>
                      <span className="mt-1 sm:mt-1.5 inline-block pb-1 font-extrabold bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                        {slide.line2}
                      </span>
                    </span>
                  );
                })}
              </h1>

              {/* Minimal slide indicator */}
              <div
                className="mt-4 flex items-center gap-2"
                role="tablist"
                aria-label="Titulares principales"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Titular ${idx + 1}: ${slide.line1} ${slide.line2}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1 rounded-full transition-all duration-500 cursor-pointer ${
                        isActive
                          ? 'w-8 bg-gradient-to-r from-cyan-300 to-blue-500 shadow-[0_0_10px_rgba(56,189,248,0.5)]'
                          : 'w-2.5 bg-slate-600/70 hover:bg-slate-400/80'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <p className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-[18px] text-slate-300/90 leading-relaxed max-w-lg lg:max-w-[540px]">
              Conectamos sistemas, automatizamos procesos y sumamos IA sin reemplazar el software que ya tienes.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                to="/diagnostico"
                className="btn-glow-cyan px-7 py-3.5 rounded-full text-sm sm:text-[15px] inline-flex items-center gap-2"
              >
                <span>Solicitar diagnóstico</span>
              </Link>
              <Link
                to="/soluciones"
                className="btn-glass-pill px-7 py-3.5 rounded-full text-sm sm:text-[15px] font-medium"
              >
                Ver soluciones
              </Link>
            </div>

            {/* Subtle reassurance pills — single horizontal row on desktop */}
            <div className="mt-8 flex flex-wrap md:flex-nowrap items-center gap-x-5 lg:gap-x-6 gap-y-2.5 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400/90 shrink-0" />
                <span>Cero interrupción operativa</span>
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400/90 shrink-0" />
                <span>Compatible con tu ERP actual</span>
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400/90 shrink-0" />
                <span>Despliegue en semanas</span>
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Glass Trust Pill Bar */}
        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pb-8 sm:pb-10">
          <div className="trust-pill-bar rounded-2xl px-5 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-7 gap-y-2 text-xs sm:text-sm text-slate-300">
            {VERTICAL_LINKS.map((item, idx) => (
              <React.Fragment key={item.caseId}>
                <Link
                  to={`/casos?caso=${item.caseId}`}
                  className="hover:text-blue-300 transition-colors font-medium tracking-wide"
                >
                  {item.label}
                </Link>
                {idx < VERTICAL_LINKS.length - 1 && (
                  <span className="text-blue-400/50 select-none" aria-hidden="true">
                    •
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* MODULAR ARCHITECTURE 3-CARD SECTION — Faithful to Mockup 2 */}
      <ModularCardsSection />

      {/* ARQUITECTURA DE POTENCIACIÓN — Faithful to Mockup 3 */}
      <EmpowermentArchitectureSection />

      {/* CASOS REALES & IMPACTO — Faithful to Mockup 4 (with bottom CTA bar) */}
      <RealCasesImpactSection />
    </div>
  );
};
