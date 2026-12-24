import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Filter,
  Layers,
  Sparkles,
  Target,
} from 'lucide-react';
import { CASE_STUDIES } from '../data/magicflowData';
import type { CaseStudy, PillarId } from '../types/magicflow';
import { RealCasesImpactSection } from '../components/RealCasesImpactSection';

type FilterValue = 'all' | PillarId;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Todos los casos' },
  { value: 'operacion', label: '01 · Consultoría e Integraciones' },
  { value: 'ia-whatsapp', label: '02 · IA y Automatización' },
  { value: 'desarrollo-web', label: '03 · Desarrollo Web y Sistemas' },
];

export const CasosPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    searchParams.get('caso') || CASE_STUDIES[0].id,
  );
  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const paramCase = searchParams.get('caso');
    if (paramCase && CASE_STUDIES.some((c) => c.id === paramCase)) {
      setSelectedCaseId(paramCase);
      setFilter('all');
    }
  }, [searchParams]);

  const filteredCases =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.pillar === filter);

  const activeCase: CaseStudy =
    filteredCases.find((item) => item.id === selectedCaseId) ??
    filteredCases[0] ??
    CASE_STUDIES[0];

  const handleSelectCase = (id: string, scrollToDetail = false) => {
    setFilter('all');
    setSelectedCaseId(id);
    setSearchParams({ caso: id }, { replace: true });
    if (scrollToDetail) {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pb-24">
      {/* Top Official Bento Showcase (Mockup 4) */}
      <RealCasesImpactSection
        onSelectCase={(id) => handleSelectCase(id, true)}
        showBottomCta={false}
      />

      {/* Detailed Interactive Case Explorer */}
      <section ref={detailRef} className="px-5 sm:px-8 pt-10 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-white/[0.08]">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <Filter className="w-4 h-4 text-blue-400" />
              <span>Explorar ficha técnica por pilar:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.map((opt) => {
                const isActive = filter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFilter(opt.value)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-blue-500/15 border-blue-500/55 text-blue-200 shadow-[0_0_16px_rgba(37,99,235,0.18)]'
                        : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Master-Detail Case Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Selector List */}
            <div className="lg:col-span-5 space-y-3.5">
              {filteredCases.map((item) => {
                const isSelected = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectCase(item.id)}
                    className={`w-full text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#131824]/95 border-blue-500/60 shadow-[0_0_28px_rgba(37,99,235,0.16)]'
                        : 'bg-[#0d1018]/75 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-blue-500/10 border border-blue-500/20 text-blue-300">
                        {item.vertical}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {item.timeframe}
                      </span>
                    </div>
                    <h2 className="font-display text-base font-semibold text-white leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-xs text-slate-400 line-clamp-2">{item.summary}</p>
                    <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                      <span className="text-slate-400">{item.pillarLabel}</span>
                      <span className="font-semibold text-blue-300">
                        {item.metrics[0]?.value}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Expanded Case Detail */}
            <div className="lg:col-span-7">
              <div className="modular-card rounded-3xl p-7 sm:p-9 space-y-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/15 border border-blue-500/30 text-blue-200">
                      {activeCase.vertical}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs bg-white/[0.05] border border-white/10 text-slate-300">
                      {activeCase.clientLabel}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    {activeCase.timeframe}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                    {activeCase.title}
                  </h2>
                  <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                    {activeCase.summary}
                  </p>
                </div>

                {/* KPI Strip */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {activeCase.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-[#090c13]/90 border border-blue-500/20 p-4 text-center"
                    >
                      <div className="font-display text-xl sm:text-2xl font-bold text-blue-300">
                        {m.value}
                      </div>
                      <div className="text-[11px] sm:text-xs text-slate-400 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Challenge & Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300 mb-2.5">
                      <Target className="w-4 h-4" />
                      <span>El Reto</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeCase.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-blue-500/[0.04] border border-blue-500/20 p-5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300 mb-2.5">
                      <Sparkles className="w-4 h-4" />
                      <span>Arquitectura Aplicada</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {activeCase.solution}
                    </p>
                  </div>
                </div>

                {/* Tech Stack Chips */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 mb-3">
                    <Layers className="w-3.5 h-3.5 text-blue-400" />
                    <span>Módulos implementados</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCase.architectureUsed.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-400">
                    ¿Tu empresa enfrenta un cuello de botella similar?
                  </span>
                  <Link
                    to={`/diagnostico?pilares=${activeCase.pillar}`}
                    className="btn-glow-cyan px-6 py-3 rounded-full text-sm inline-flex items-center gap-2"
                  >
                    <span>Replicar arquitectura en mi empresa</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
