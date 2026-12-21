import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';

interface FlowTrack {
  id: number;
  left: string;
  center: string;
  right: string;
  glowClass: string;
  summary: string;
}

const FLOW_TRACKS: FlowTrack[] = [
  {
    id: 0,
    left: 'ERP / Software',
    center: 'APIs & Conectores',
    right: 'WhatsApp & Web',
    glowClass: 'border-slate-300/60 bg-white/10 text-white shadow-[0_0_20px_rgba(226,232,240,0.16)]',
    summary:
      'Conectamos tu ERP o software actual mediante APIs tipadas para atender pedidos, consultas y portales web 24/7 sin tocar el código base.',
  },
  {
    id: 1,
    left: 'Microsoft 365',
    center: 'Seguridad Zero Trust',
    right: 'Pagos Automáticos',
    glowClass: 'border-blue-400/75 bg-blue-500/15 text-white shadow-[0_0_22px_rgba(59,130,246,0.28)]',
    summary:
      'Blindamos identidades con Entra ID y políticas Zero Trust para ejecutar cobranza, conciliación y flujos financieros auditables.',
  },
  {
    id: 2,
    left: 'Bases de Datos',
    center: 'Motor IA',
    right: 'Control en Nube',
    glowClass: 'border-blue-500/80 bg-blue-600/18 text-white shadow-[0_0_24px_rgba(37,99,235,0.3)]',
    summary:
      'Activamos un motor IA sobre tus datos existentes con telemetría y control operativo centralizado en infraestructura VPS continua.',
  },
];

const PROCESS_STEPS = [
  { num: '01', label: 'Diagnóstico Técnico' },
  { num: '02', label: 'Diseño Seguro' },
  { num: '03', label: 'Despliegue sin Fricción' },
  { num: '04', label: 'Soporte Continuo' },
] as const;

export const EmpowermentArchitectureSection: React.FC = () => {
  const [activeTrack, setActiveTrack] = useState<number | null>(null);

  const selectedTrack = activeTrack !== null ? FLOW_TRACKS[activeTrack] : null;

  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-8 border-t border-white/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full bg-blue-600/12 blur-[120px]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-400 mb-3.5">
            Arquitectura de Potenciación
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-[1.14]">
            Cómo conectamos e impulsamos
            <br className="hidden sm:inline" /> tu operación
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base lg:text-[17px] leading-relaxed">
            Una capa inteligente y segura sobre tus sistemas actuales, sin detener tu negocio.
          </p>
        </div>

        {/* 3-Column Connected Architecture Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_76px_1.06fr_76px_1fr] items-center gap-4 lg:gap-0">
          {/* LEFT BOX */}
          <div className="rounded-2xl bg-[#0e121b]/85 border border-white/12 p-5 sm:p-6 backdrop-blur-xl">
            <h3 className="text-center font-display text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-300 mb-5">
              Sistema Actual (Intacto)
            </h3>
            <div className="space-y-3.5">
              {FLOW_TRACKS.map((track) => {
                const highlighted = activeTrack === track.id;
                return (
                  <button
                    key={track.left}
                    type="button"
                    onMouseEnter={() => setActiveTrack(track.id)}
                    onMouseLeave={() => setActiveTrack(null)}
                    onClick={() => setActiveTrack(highlighted ? null : track.id)}
                    className={`w-full py-3.5 px-4 rounded-xl text-sm font-medium border text-center transition-all cursor-pointer ${
                      highlighted
                        ? track.glowClass
                        : 'bg-[#151a26]/85 border-white/10 text-slate-200 hover:border-blue-400/45'
                    }`}
                  >
                    {track.left}
                  </button>
                );
              })}
            </div>
          </div>

          {/* LEFT -> CENTER CONNECTORS (Brushed Silver & Royal Cobalt) */}
          <div className="hidden lg:flex items-center justify-center h-[230px]" aria-hidden="true">
            <svg viewBox="0 0 80 220" className="w-full h-full overflow-visible" fill="none">
              <path
                d="M0 42 H28 C40 42 40 94 52 94 H80"
                stroke="#cbd5e1"
                strokeWidth={activeTrack === 0 ? 2.4 : 1.5}
                strokeOpacity={activeTrack === null || activeTrack === 0 ? 0.85 : 0.22}
              />
              <path
                d="M0 42 H28 C40 42 40 94 52 94 H80"
                stroke="#ffffff"
                strokeWidth="2.2"
                className="animate-circuit-flow"
                strokeOpacity={activeTrack === null || activeTrack === 0 ? 0.9 : 0.15}
              />

              <path
                d="M0 110 H80"
                stroke="#60a5fa"
                strokeWidth={activeTrack === 1 ? 2.4 : 1.5}
                strokeOpacity={activeTrack === null || activeTrack === 1 ? 0.9 : 0.22}
              />
              <path
                d="M0 110 H80"
                stroke="#bfdbfe"
                strokeWidth="2.2"
                className="animate-circuit-flow"
                strokeOpacity={activeTrack === null || activeTrack === 1 ? 0.95 : 0.15}
              />

              <path
                d="M0 178 H28 C40 178 40 126 52 126 H80"
                stroke="#2563eb"
                strokeWidth={activeTrack === 2 ? 2.6 : 1.6}
                strokeOpacity={activeTrack === null || activeTrack === 2 ? 0.95 : 0.22}
              />
              <path
                d="M0 178 H28 C40 178 40 126 52 126 H80"
                stroke="#93c5fd"
                strokeWidth="2.2"
                className="animate-circuit-flow"
                strokeOpacity={activeTrack === null || activeTrack === 2 ? 0.95 : 0.15}
              />
            </svg>
          </div>
          <div className="flex lg:hidden justify-center py-0.5 text-blue-400/75" aria-hidden="true">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* CENTER FRAME: CAPA MAGICFLOW */}
          <div className="capa-magicflow-frame">
            <div className="capa-magicflow-inner p-5 sm:p-6">
              <h3 className="text-center font-display text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-blue-300 mb-5">
                Capa MagicFlow
              </h3>
              <div className="space-y-3.5">
                {FLOW_TRACKS.map((track) => {
                  const highlighted = activeTrack === track.id;
                  return (
                    <button
                      key={track.center}
                      type="button"
                      onMouseEnter={() => setActiveTrack(track.id)}
                      onMouseLeave={() => setActiveTrack(null)}
                      onClick={() => setActiveTrack(highlighted ? null : track.id)}
                      className={`w-full py-3.5 px-4 rounded-xl text-sm font-semibold border text-center transition-all cursor-pointer ${
                        highlighted
                          ? track.glowClass
                          : 'bg-[#171d2c]/90 border-white/14 text-white hover:border-blue-400/60'
                      }`}
                    >
                      {track.center}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CENTER -> RIGHT CONNECTORS */}
          <div className="hidden lg:flex items-center justify-center h-[230px]" aria-hidden="true">
            <svg viewBox="0 0 80 220" className="w-full h-full overflow-visible" fill="none">
              <path
                d="M0 94 H28 C40 94 40 42 52 42 H80"
                stroke="#cbd5e1"
                strokeWidth={activeTrack === 0 ? 2.4 : 1.5}
                strokeOpacity={activeTrack === null || activeTrack === 0 ? 0.85 : 0.22}
              />
              <path
                d="M0 94 H28 C40 94 40 42 52 42 H80"
                stroke="#ffffff"
                strokeWidth="2.2"
                className="animate-circuit-flow"
                strokeOpacity={activeTrack === null || activeTrack === 0 ? 0.9 : 0.15}
              />

              <path
                d="M0 110 H80"
                stroke="#60a5fa"
                strokeWidth={activeTrack === 1 ? 2.4 : 1.5}
                strokeOpacity={activeTrack === null || activeTrack === 1 ? 0.9 : 0.22}
              />
              <path
                d="M0 110 H80"
                stroke="#bfdbfe"
                strokeWidth="2.2"
                className="animate-circuit-flow"
                strokeOpacity={activeTrack === null || activeTrack === 1 ? 0.95 : 0.15}
              />

              <path
                d="M0 126 H28 C40 126 40 178 52 178 H80"
                stroke="#2563eb"
                strokeWidth={activeTrack === 2 ? 2.6 : 1.6}
                strokeOpacity={activeTrack === null || activeTrack === 2 ? 0.95 : 0.22}
              />
              <path
                d="M0 126 H28 C40 126 40 178 52 178 H80"
                stroke="#93c5fd"
                strokeWidth="2.2"
                className="animate-circuit-flow"
                strokeOpacity={activeTrack === null || activeTrack === 2 ? 0.95 : 0.15}
              />
            </svg>
          </div>
          <div className="flex lg:hidden justify-center py-0.5 text-slate-400" aria-hidden="true">
            <ArrowDown className="w-5 h-5" />
          </div>

          {/* RIGHT BOX */}
          <div className="rounded-2xl bg-[#0e121b]/85 border border-white/12 p-5 sm:p-6 backdrop-blur-xl">
            <h3 className="text-center font-display text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-300 mb-5">
              Operación 24/7
            </h3>
            <div className="space-y-3.5">
              {FLOW_TRACKS.map((track) => {
                const highlighted = activeTrack === track.id;
                return (
                  <button
                    key={track.right}
                    type="button"
                    onMouseEnter={() => setActiveTrack(track.id)}
                    onMouseLeave={() => setActiveTrack(null)}
                    onClick={() => setActiveTrack(highlighted ? null : track.id)}
                    className={`w-full py-3.5 px-4 rounded-xl text-sm font-medium border text-center transition-all cursor-pointer ${
                      highlighted
                        ? track.glowClass
                        : 'bg-[#151a26]/85 border-white/10 text-slate-200 hover:border-blue-400/45'
                    }`}
                  >
                    {track.right}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Flow Detail Hint */}
        <div className="mt-5 min-h-[44px] flex items-center justify-center">
          <p className="text-xs sm:text-sm text-center text-slate-300/90 max-w-2xl px-4 transition-opacity duration-200">
            {selectedTrack ? (
              <>
                <span className="font-semibold text-blue-300">
                  {selectedTrack.left} → {selectedTrack.center} → {selectedTrack.right}:{' '}
                </span>
                {selectedTrack.summary}
              </>
            ) : (
              <span className="text-slate-500">
                Pasa el cursor o toca cualquier módulo del diagrama para explorar su flujo de conexión.
              </span>
            )}
          </p>
        </div>

        {/* Bottom 4-Step Process Strip */}
        <div className="mt-6 trust-pill-bar rounded-2xl px-5 sm:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex items-center justify-start lg:justify-center gap-2.5 text-sm"
              >
                <span className="font-display text-base sm:text-lg font-semibold text-blue-400/90">
                  {step.num}
                </span>
                <span className="text-slate-200 font-medium text-xs sm:text-sm">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
