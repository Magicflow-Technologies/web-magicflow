import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/magicflowData';
import type { PillarId } from '../types/magicflow';
import { PillarIcon } from '../components/ModularCards';

const VALID_PILLARS: PillarId[] = ['operacion', 'ia-whatsapp', 'desarrollo-web'];

export const SolucionesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const handleGoBack = () => {
    if (window.history.state && typeof window.history.state.idx === 'number' && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };
  const initialParam = searchParams.get('pilar') as PillarId | null;
  const [activePillarId, setActivePillarId] = useState<PillarId>(
    initialParam && VALID_PILLARS.includes(initialParam) ? initialParam : 'operacion',
  );
  const [bundleSelection, setBundleSelection] = useState<PillarId[]>(['operacion', 'ia-whatsapp']);

  useEffect(() => {
    const param = searchParams.get('pilar') as PillarId | null;
    if (param && VALID_PILLARS.includes(param)) {
      setActivePillarId(param);
    }
  }, [searchParams]);

  const activePillar =
    SOLUTION_PILLARS.find((p) => p.id === activePillarId) ?? SOLUTION_PILLARS[0];

  const handleSelectPillar = (id: PillarId) => {
    setActivePillarId(id);
    setSearchParams({ pilar: id }, { replace: true });
  };

  const toggleBundleItem = (id: PillarId) => {
    setBundleSelection((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id],
    );
  };

  const estimatedWeeks =
    bundleSelection.includes('desarrollo-web')
      ? 'Según alcance (por hitos)'
      : bundleSelection.length === 1
        ? '2 - 4 semanas'
        : bundleSelection.length === 2
          ? '4 - 6 semanas (en paralelo)'
          : '6 - 8 semanas (hoja de ruta por fases)';

  return (
    <div className="pb-24">
      {/* Page Hero */}
      <section className="relative pt-8 sm:pt-12 pb-12 px-5 sm:px-8 border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <button
              type="button"
              onClick={handleGoBack}
              className="btn-glass-pill px-4 py-2 rounded-full text-sm font-medium inline-flex items-center gap-2 text-slate-200 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-blue-400" />
              <span>Regresar</span>
            </button>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-300/90 mb-4">
              Soluciones Modulares
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight max-w-3xl mx-auto leading-[1.15]">
              Descubre qué procesos de tu negocio ya puedes automatizar
            </h1>
            <p className="mt-5 text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Hay tareas que hoy haces a mano —cotizar, cobranza, inventarios— y probablemente no sabías que pueden correr solas.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Pillar Tabs */}
      <section className="px-5 sm:px-8 pt-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {SOLUTION_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={`text-left rounded-2xl p-5 border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#131824]/90 border-blue-500/60 shadow-[0_0_28px_rgba(37,99,235,0.16)]'
                      : 'bg-[#0d1018]/70 border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono text-xs px-2.5 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-blue-500/15 text-blue-300 border border-blue-500/30'
                          : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      Pilar {pillar.number}
                    </span>
                    <PillarIcon id={pillar.id} className="w-10 h-10" />
                  </div>
                  <h2 className="font-display text-base sm:text-lg font-semibold text-white">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                    {pillar.cardSummary ?? pillar.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Deep Dive */}
          <div
            className={`modular-card ${
              activePillar.accent === 'violet' ? 'modular-card-violet' : ''
            } rounded-3xl p-7 sm:p-10`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-white/10">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-3">
                  <PillarIcon id={activePillar.id} className="w-14 h-14" />
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-300">
                      Módulo {activePillar.number}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {activePillar.title}
                    </h2>
                  </div>
                </div>
                <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
                  {activePillar.summary}
                </p>
              </div>

              {/* Pillar Key Metrics */}
              <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <Clock className="w-4 h-4 text-blue-400 mb-2" />
                  <div className="font-display text-sm sm:text-base font-bold text-white">
                    {activePillar.timeline}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {activePillar.timelineLabel ?? 'Implementación'}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  {activePillar.downtimeIcon === 'layers' ? (
                    <Layers className="w-4 h-4 text-emerald-400 mb-2" />
                  ) : (
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mb-2" />
                  )}
                  <div className="font-display text-sm sm:text-base font-bold text-white">
                    {activePillar.downtime}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {activePillar.downtimeLabel ?? 'Continuidad'}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <TrendingUp className="w-4 h-4 text-blue-300 mb-2" />
                  <div className="font-display text-sm sm:text-base font-bold text-white">
                    {activePillar.roiEstimate}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {activePillar.roiLabel ?? 'Impacto medio'}
                  </div>
                </div>
              </div>
            </div>

            {/* Capabilities Grid */}
            <div className="py-8">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-5">
                Entregables y capacidades incluidas
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activePillar.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className="rounded-2xl bg-[#090c13]/80 border border-white/10 p-5 hover:border-blue-500/35 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <h4 className="font-display text-base font-semibold text-white">
                        {cap.title}
                      </h4>
                      <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 shrink-0">
                        {cap.tag}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">{cap.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes + Integrations */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-white/10">
              <div className="lg:col-span-7">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-4">
                  Qué logras en tu operación
                </h3>
                <ul className="space-y-3">
                  {activePillar.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-3">
                    Herramientas y tecnologías
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activePillar.integrations.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-slate-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`/diagnostico?pilares=${activePillar.id}`}
                    className="btn-glow-cyan px-6 py-3 rounded-full text-sm inline-flex items-center gap-2"
                  >
                    <span>Evaluar este módulo</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={handleGoBack}
                    className="btn-glass-pill px-5 py-3 rounded-full text-sm font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-blue-400" />
                    <span>Regresar</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Scope Builder */}
      <section className="px-5 sm:px-8 pt-16">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl bg-[#0d1018]/85 border border-white/10 p-7 sm:p-10 backdrop-blur-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Combinador de Alcance</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Arma tu hoja de ruta modular
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Selecciona uno o varios pilares para estimar tiempos y pre-cargar tu sesión de diagnóstico.
                </p>
              </div>
              <div className="rounded-2xl bg-blue-500/10 border border-blue-500/25 px-5 py-3.5 shrink-0">
                <div className="text-[11px] uppercase tracking-wider text-blue-300">
                  Despliegue estimado
                </div>
                <div className="font-display text-lg font-bold text-white mt-0.5">
                  {estimatedWeeks}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {SOLUTION_PILLARS.map((pillar) => {
                const selected = bundleSelection.includes(pillar.id);
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => toggleBundleItem(pillar.id)}
                    className={`rounded-2xl p-5 border text-left transition-all cursor-pointer ${
                      selected
                        ? 'bg-blue-500/10 border-blue-500/55 shadow-[0_0_24px_rgba(37,99,235,0.12)]'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-slate-400">{pillar.number}</span>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                          selected
                            ? 'bg-blue-500 border-blue-400 text-white'
                            : 'border-white/20 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">{pillar.timeline}</div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Layers className="w-4 h-4 text-blue-400" />
                <span>
                  {bundleSelection.length}{' '}
                  {bundleSelection.length === 1 ? 'módulo seleccionado' : 'módulos seleccionados'} ·
                  Garantía de cero paro operativo
                </span>
              </div>
              <Link
                to={`/diagnostico?pilares=${bundleSelection.join(',')}`}
                className="btn-glow-cyan px-7 py-3 rounded-full text-sm inline-flex items-center gap-2"
              >
                <span>Solicitar diagnóstico con esta selección</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
