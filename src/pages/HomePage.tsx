import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { ModularCardsSection } from '../components/ModularCards';
import {
  InteractiveHeroHand,
  type HandPointerOffset,
} from '../components/InteractiveHeroHand';
import { EmpowermentArchitectureSection } from '../components/EmpowermentArchitecture';
import { RealCasesImpactSection } from '../components/RealCasesImpactSection';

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
          <div className="max-w-xl lg:max-w-[540px] text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/25 text-xs font-medium text-blue-200 mb-5 sm:mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
              <span>Technologies · Software · IA</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] xl:text-[64px] font-bold text-white tracking-tight leading-[1.07]">
              El futuro no es
              <br />
              mañana: es hoy.
            </h1>

            <p className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-[19px] text-slate-300/90 leading-relaxed max-w-md lg:max-w-lg">
              Potenciamos, blindamos y automatizamos tu software actual sin empezar de cero.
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

            {/* Subtle reassurance pills */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                Cero interrupción operativa
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                Compatible con tu ERP actual
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                Despliegue en semanas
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
