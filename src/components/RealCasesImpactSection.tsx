import React from 'react';
import { Link } from 'react-router-dom';

const BIOVOLT_HIGHLIGHTS = [
  'Asistente IA 24/7 por WhatsApp',
  'Filtro de seguridad y Ficha Viva',
  'Pagos automáticos Yape / Mercado Pago',
] as const;

const SIDE_CASES = [
  {
    id: 'seguridad-m365',
    title: 'SEGURIDAD M365 & ENTRA ID',
    description:
      'Arquitectura Zero Trust (Sites.Selected) y aislamiento vía Graph API para cliente institucional',
  },
  {
    id: 'gestion-patrimonial',
    title: 'GESTIÓN PATRIMONIAL',
    description:
      'Módulos de trazabilidad y control financiero integrados sobre su sistema existente',
  },
  {
    id: 'distribucion-textil',
    title: 'DISTRIBUCIÓN TEXTIL',
    description:
      'Automatización de flujo comercial e inventarios sin frenar la operación diaria',
  },
] as const;

interface RealCasesImpactSectionProps {
  onSelectCase?: (caseId: string) => void;
  showBottomCta?: boolean;
}

/** Silver & Royal Cobalt constellation node graph inside the BIOVOLT featured card */
const BioVoltConstellationSvg: React.FC = () => (
  <svg
    viewBox="0 0 210 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-40 sm:w-48 h-auto opacity-95 select-none pointer-events-none"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="bv-blue-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#60a5fa" stopOpacity="1" />
        <stop offset="50%" stopColor="#2563eb" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="bv-silver-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
      </radialGradient>
    </defs>

    <g stroke="rgba(148,163,184,0.34)" strokeWidth="1">
      <line x1="60" y1="30" x2="178" y2="48" />
      <line x1="60" y1="30" x2="152" y2="96" />
      <line x1="60" y1="30" x2="112" y2="122" />
      <line x1="36" y1="88" x2="112" y2="122" />
      <line x1="36" y1="88" x2="152" y2="96" />
      <line x1="60" y1="150" x2="112" y2="122" />
      <line x1="60" y1="150" x2="152" y2="96" />
      <line x1="60" y1="150" x2="160" y2="150" />
      <line x1="112" y1="122" x2="152" y2="96" />
      <line x1="112" y1="122" x2="160" y2="150" />
      <line x1="152" y1="96" x2="178" y2="48" />
      <line x1="152" y1="96" x2="160" y2="150" />
      <line x1="112" y1="122" x2="178" y2="48" />
    </g>

    <circle cx="60" cy="30" r="18" fill="url(#bv-blue-glow)" />
    <circle cx="112" cy="122" r="16" fill="url(#bv-blue-glow)" />
    <circle cx="152" cy="96" r="18" fill="url(#bv-silver-glow)" />
    <circle cx="60" cy="150" r="17" fill="url(#bv-blue-glow)" />
    <circle cx="160" cy="150" r="10" fill="url(#bv-silver-glow)" />

    <circle cx="60" cy="30" r="5" fill="#60a5fa" />
    <circle cx="36" cy="88" r="3" fill="#cbd5e1" />
    <circle cx="112" cy="122" r="4.8" fill="#3b82f6" />
    <circle cx="152" cy="96" r="5" fill="#f1f5f9" />
    <circle cx="60" cy="150" r="5.2" fill="#2563eb" />
    <circle cx="178" cy="48" r="2.2" fill="#94a3b8" />
    <circle cx="160" cy="150" r="3.2" fill="#cbd5e1" />
  </svg>
);

export const RealCasesImpactSection: React.FC<RealCasesImpactSectionProps> = ({
  onSelectCase,
  showBottomCta = true,
}) => {
  return (
    <section className="relative py-20 sm:py-24 px-5 sm:px-8 border-t border-white/[0.06] overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/2 left-[22%] -translate-y-1/2 w-[420px] h-[300px] rounded-full bg-blue-600/10 blur-[125px]"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-400 mb-3">
            Casos Reales & Impacto
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-tight leading-[1.14]">
            Resultados reales sin detener tu operación
          </h2>
          <p className="mt-3.5 text-slate-400 text-sm sm:text-base lg:text-[17px] max-w-3xl leading-relaxed">
            Implementaciones en producción que potencian sistemas actuales, automatizan con IA y blindan la nube.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* LEFT: Featured Royal Cobalt Card — BIOVOLT */}
          <div className="lg:col-span-7 flex">
            {onSelectCase ? (
              <button
                type="button"
                onClick={() => onSelectCase('ecosistema-biovolt')}
                className="group w-full text-left rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#121826]/92 via-[#0c101a]/94 to-[#0a0d15]/95 border-[1.5px] border-blue-500/70 shadow-[0_14px_40px_rgba(37,99,235,0.18),inset_0_0_24px_rgba(37,99,235,0.08)] hover:border-blue-400 hover:shadow-[0_16px_46px_rgba(37,99,235,0.28)] transition-all flex flex-col justify-between cursor-pointer relative overflow-hidden"
              >
                <BioVoltCardInner />
              </button>
            ) : (
              <Link
                to="/casos?caso=ecosistema-biovolt"
                className="group w-full text-left rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#121826]/92 via-[#0c101a]/94 to-[#0a0d15]/95 border-[1.5px] border-blue-500/70 shadow-[0_14px_40px_rgba(37,99,235,0.18),inset_0_0_24px_rgba(37,99,235,0.08)] hover:border-blue-400 hover:shadow-[0_16px_46px_rgba(37,99,235,0.28)] transition-all flex flex-col justify-between relative overflow-hidden"
              >
                <BioVoltCardInner />
              </Link>
            )}
          </div>

          {/* RIGHT: 3 Stacked Glass Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {SIDE_CASES.map((item) =>
              onSelectCase ? (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCase(item.id)}
                  className="group flex-1 text-left rounded-xl px-5 sm:px-6 py-4 sm:py-5 bg-[#10141f]/84 border border-white/12 hover:border-blue-400/55 backdrop-blur-xl transition-all hover:bg-[#141a28]/92 cursor-pointer flex flex-col justify-center"
                >
                  <h3 className="font-display text-sm sm:text-[16px] font-bold tracking-wide text-white group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13.5px] text-slate-300/85 leading-relaxed">
                    {item.description}
                  </p>
                </button>
              ) : (
                <Link
                  key={item.id}
                  to={`/casos?caso=${item.id}`}
                  className="group flex-1 text-left rounded-xl px-5 sm:px-6 py-4 sm:py-5 bg-[#10141f]/84 border border-white/12 hover:border-blue-400/55 backdrop-blur-xl transition-all hover:bg-[#141a28]/92 flex flex-col justify-center"
                >
                  <h3 className="font-display text-sm sm:text-[16px] font-bold tracking-wide text-white group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13.5px] text-slate-300/85 leading-relaxed">
                    {item.description}
                  </p>
                </Link>
              ),
            )}
          </div>
        </div>

        {/* Bottom Glass Strip */}
        {showBottomCta && (
          <div className="mt-8 trust-pill-bar rounded-xl px-5 sm:px-7 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-display text-base sm:text-lg font-medium text-slate-100">
              El futuro no es mañana,{' '}
              <span className="font-bold bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                es hoy.
              </span>
            </p>
            <Link
              to="/diagnostico"
              className="px-6 py-2.5 rounded-lg text-sm font-medium text-white bg-blue-600/20 border border-blue-500/75 shadow-[0_0_20px_rgba(37,99,235,0.28)] hover:bg-blue-600/35 hover:shadow-[0_0_28px_rgba(37,99,235,0.45)] transition-all"
            >
              Solicitar diagnóstico
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

const BioVoltCardInner: React.FC = () => (
  <>
    <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
      <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-wide text-white">
        BIOVOLT
      </h3>
      <span className="px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-blue-600 text-white shadow-[0_4px_16px_rgba(37,99,235,0.4)]">
        Producto en producción
      </span>
    </div>

    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
      <ul className="space-y-4">
        {BIOVOLT_HIGHLIGHTS.map((bullet) => (
          <li
            key={bullet}
            className="flex items-center gap-3 text-sm sm:text-base text-slate-100 font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_#3b82f6] shrink-0" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      <div className="self-end sm:self-center shrink-0 transition-transform duration-500 group-hover:scale-105">
        <BioVoltConstellationSvg />
      </div>
    </div>
  </>
);
