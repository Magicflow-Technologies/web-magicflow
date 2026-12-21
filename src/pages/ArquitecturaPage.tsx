import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Lock,
  Server,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../data/magicflowData';
import { EmpowermentArchitectureSection } from '../components/EmpowermentArchitecture';

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: 'Zero Trust & Microsoft Entra ID',
    desc: 'Autenticación multifactor condicional, control por rol (RBAC) y eliminación de contraseñas compartidas o accesos legacy.',
  },
  {
    icon: Server,
    title: 'Túneles Privados sin Puertos Expuestos',
    desc: 'Tus servidores ERP y bases de datos on-premise nunca se abren a internet; se comunican vía túnel cifrado de salida.',
  },
  {
    icon: Database,
    title: 'Backups Inmutables Multi-Región',
    desc: 'Instantáneas cifradas en AES-256 con retención inmutable anti-ransomware y simulacros periódicos de recuperación.',
  },
  {
    icon: Activity,
    title: 'Observabilidad & Alertas 24/7',
    desc: 'Métricas de latencia, colas, salud de VPS y registros de auditoría correlacionados con alerta temprana automática.',
  },
] as const;

const COMPARISON_ROWS = [
  {
    aspect: 'Impacto en operación diaria',
    traditional: 'Meses de paros, migración traumática y retrabajo del equipo.',
    magicflow: 'Cero paro: los nuevos módulos operan sobre tu sistema vivo.',
  },
  {
    aspect: 'Tiempo hasta primer valor',
    traditional: '6 a 14 meses antes de ver un entorno productivo.',
    magicflow: '1 a 4 semanas por módulo con entregas verificables.',
  },
  {
    aspect: 'Inversión y riesgo técnico',
    traditional: 'Alto desembolso inicial y riesgo de perder lógica del negocio.',
    magicflow: 'Inversión incremental basada en ROI y preservando lo que funciona.',
  },
  {
    aspect: 'Seguridad & Gobernanza',
    traditional: 'Se parchea al final del proyecto.',
    magicflow: 'Zero Trust nativo en Microsoft 365, Entra ID y VPS desde el día 1.',
  },
] as const;

export const ArquitecturaPage: React.FC = () => {
  const [selectedLayerId, setSelectedLayerId] = useState<string>(ARCHITECTURE_LAYERS[1].id);

  const selectedLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedLayerId) ?? ARCHITECTURE_LAYERS[0];

  return (
    <div className="pb-24">
      {/* Official Empowerment Architecture Diagram (Mockup 3) */}
      <EmpowermentArchitectureSection />

      {/* Interactive Layered Blueprint */}
      <section className="px-5 sm:px-8 pt-14 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300/90 mb-3">
            Inspector Técnico por Capas
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Protocolos, seguridad y latencia en detalle
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Haz clic en cada capa de nuestro plano técnico interactivo para inspeccionar protocolos, controles de seguridad y garantías de rendimiento.
          </p>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Stack of Interactive Layers */}
          <div className="lg:col-span-7 space-y-3">
            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const isSelected = layer.id === selectedLayer.id;
              return (
                <React.Fragment key={layer.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedLayerId(layer.id)}
                    className={`w-full text-left rounded-2xl p-5 sm:p-6 border transition-all cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? 'bg-[#131824]/95 border-blue-500/65 shadow-[0_0_32px_rgba(37,99,235,0.18)]'
                        : 'bg-[#0d1018]/80 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                            layer.accent === 'violet' ? 'text-slate-300' : 'text-blue-300'
                          }`}
                        >
                          {layer.step}
                        </span>
                        <h2 className="font-display text-lg sm:text-xl font-semibold text-white mt-1">
                          {layer.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-400 mt-1">{layer.subtitle}</p>
                      </div>
                      <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-blue-200 shrink-0">
                        {layer.latencyTarget}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {layer.components.map((comp) => (
                        <span
                          key={comp}
                          className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                            isSelected
                              ? 'bg-blue-500/15 text-blue-100 border border-blue-500/25'
                              : 'bg-white/[0.04] text-slate-300 border border-white/[0.06]'
                          }`}
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </button>

                  {index < ARCHITECTURE_LAYERS.length - 1 && (
                    <div className="flex justify-center py-0.5" aria-hidden="true">
                      <div className="flex flex-col items-center text-blue-400/50">
                        <div className="w-[1px] h-3 bg-gradient-to-b from-blue-400/60 to-blue-600/40" />
                        <ArrowDown className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Right: Sticky Technical Inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="modular-card rounded-3xl p-7 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-300">
                  Inspector · {selectedLayer.step}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Activo
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-white leading-snug">
                  {selectedLayer.name}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {selectedLayer.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 mb-2">
                    Protocolos & Estándares
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedLayer.protocols.map((proto) => (
                      <span
                        key={proto}
                        className="font-mono text-xs px-3 py-1 rounded-lg bg-slate-200/10 border border-slate-300/25 text-slate-200"
                      >
                        {proto}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-[#090c13]/85 border border-white/10 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-300 mb-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Control de Seguridad</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {selectedLayer.securityControl}
                  </p>
                </div>

                <div className="rounded-xl bg-[#090c13]/85 border border-white/10 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Cpu className="w-4 h-4 text-blue-400" />
                    <span>Objetivo de desempeño</span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-white">
                    {selectedLayer.latencyTarget}
                  </span>
                </div>
              </div>

              <Link
                to="/diagnostico"
                className="w-full btn-glow-cyan py-3.5 px-6 rounded-full text-sm inline-flex items-center justify-center gap-2"
              >
                <span>Evaluar mi arquitectura actual</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Matrix: Traditional vs Modular */}
      <section className="px-5 sm:px-8 pt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300 mb-3">
              Por qué no empezar de cero
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              Reescritura tradicional vs. Arquitectura Modular MagicFlow
            </h2>
          </div>

          <div className="rounded-3xl bg-[#0c0f17]/85 border border-white/10 overflow-hidden backdrop-blur-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 bg-white/[0.03] border-b border-white/10 px-6 py-4 text-xs font-semibold uppercase tracking-wider">
              <div className="md:col-span-3 text-slate-400">Dimensión</div>
              <div className="md:col-span-4 text-rose-300/90 flex items-center gap-1.5 mt-2 md:mt-0">
                <ShieldAlert className="w-4 h-4" />
                <span>Reemplazo desde cero</span>
              </div>
              <div className="md:col-span-5 text-blue-300 flex items-center gap-1.5 mt-2 md:mt-0">
                <ShieldCheck className="w-4 h-4" />
                <span>Enfoque Modular MagicFlow</span>
              </div>
            </div>
            <div className="divide-y divide-white/[0.07]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.aspect}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 px-6 py-5 text-sm items-center"
                >
                  <div className="md:col-span-3 font-semibold text-white">{row.aspect}</div>
                  <div className="md:col-span-4 text-slate-400 flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-rose-400/70 shrink-0 mt-0.5" />
                    <span>{row.traditional}</span>
                  </div>
                  <div className="md:col-span-5 text-slate-200 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{row.magicflow}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security Pillars */}
      <section className="px-5 sm:px-8 pt-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8">
            Garantías técnicas de seguridad y continuidad
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECURITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#0e121c]/80 border border-white/10 p-6 hover:border-blue-500/35 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-300 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
