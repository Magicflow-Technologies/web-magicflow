import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/magicflowData';
import type { PillarId } from '../types/magicflow';
import { AiCircuitIcon, OperationCubeIcon, WebSystemsIcon } from './BrandIcons';

export const PillarIcon: React.FC<{ id: PillarId; className?: string }> = ({ id, className }) => {
  switch (id) {
    case 'operacion':
      return <OperationCubeIcon className={className} />;
    case 'ia-whatsapp':
      return <AiCircuitIcon className={className} />;
    case 'desarrollo-web':
      return <WebSystemsIcon className={className} />;
  }
};

export const ModularCardsSection: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-28 px-5 sm:px-8">
      {/* Subtle cobalt ambient glow behind cards */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[320px] rounded-full bg-blue-600/10 blur-[125px]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-400 mb-4">
            Arquitectura Modular
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-[1.15]">
            Soluciones para potenciar
            <br className="hidden sm:inline" /> lo que ya funciona
          </h2>
          <p className="mt-5 text-slate-400 text-base sm:text-[17px] leading-relaxed">
            Reforzamos tus puntos débiles y automatizamos procesos sin empezar de cero ni detener tu operación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {SOLUTION_PILLARS.map((pillar) => {
            const isHighlighted = pillar.accent === 'violet';
            return (
              <Link
                key={pillar.id}
                to={`/soluciones?pilar=${pillar.id}`}
                className={`group modular-card ${
                  isHighlighted ? 'modular-card-violet' : ''
                } rounded-2xl p-7 sm:p-8 flex flex-col justify-between min-h-[370px]`}
              >
                <div>
                  <span className="font-display text-2xl font-medium text-slate-500 tracking-tight">
                    {pillar.number}
                  </span>

                  <div className="my-7 flex justify-center">
                    <div className="transition-transform duration-300 group-hover:scale-105">
                      <PillarIcon id={pillar.id} className="w-[78px] h-[78px]" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl sm:text-[22px] font-semibold text-white leading-snug mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {pillar.cardSummary ?? pillar.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 group-hover:text-blue-300 transition-colors whitespace-nowrap">
                    <span>Explorar alcance</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 group-hover:text-slate-400 whitespace-nowrap">
                    {pillar.timeline}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
