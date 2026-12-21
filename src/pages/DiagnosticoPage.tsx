import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SOLUTION_PILLARS, getWhatsAppUrl } from '../data/magicflowData';
import type { DiagnosticSubmission, PillarId } from '../types/magicflow';

const CURRENT_SYSTEM_OPTIONS = [
  'SAP / Odoo / Softland',
  'Software a medida / Legacy SQL',
  'Microsoft 365 / Entra ID',
  'WhatsApp Manual / Hojas Excel',
  'VPS / Servidores Propios',
  'CRM (HubSpot / Zoho / Otro)',
] as const;

const TEAM_SIZES = ['1 – 15 personas', '16 – 50 personas', '51 – 200 personas', '200+ personas'] as const;

const URGENCY_OPTIONS = [
  'Inmediata (esta semana)',
  'Corto plazo (próximo mes)',
  'Planificación trimestral',
] as const;

const VALID_PILLARS: PillarId[] = ['operacion', 'ia-whatsapp', 'blindaje-cloud'];

export const DiagnosticoPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const initialPillars = useMemo<PillarId[]>(() => {
    const raw = searchParams.get('pilares');
    if (!raw) return ['operacion'];
    const parsed = raw
      .split(',')
      .filter((item): item is PillarId => VALID_PILLARS.includes(item as PillarId));
    return parsed.length > 0 ? parsed : ['operacion'];
  }, [searchParams]);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [completed, setCompleted] = useState(false);

  const [form, setForm] = useState<DiagnosticSubmission>({
    currentStack: ['SAP / Odoo / Softland', 'WhatsApp Manual / Hojas Excel'],
    selectedPillars: initialPillars,
    teamSize: '16 – 50 personas',
    urgency: 'Inmediata (esta semana)',
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    notes: '',
  });

  const toggleStack = (item: string) => {
    setForm((prev) => ({
      ...prev,
      currentStack: prev.currentStack.includes(item)
        ? prev.currentStack.filter((s) => s !== item)
        : [...prev.currentStack, item],
    }));
  };

  const togglePillar = (id: PillarId) => {
    setForm((prev) => ({
      ...prev,
      selectedPillars: prev.selectedPillars.includes(id)
        ? prev.selectedPillars.length > 1
          ? prev.selectedPillars.filter((p) => p !== id)
          : prev.selectedPillars
        : [...prev.selectedPillars, id],
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCompleted(true);
  };

  const selectedPillarObjects = SOLUTION_PILLARS.filter((p) =>
    form.selectedPillars.includes(p.id),
  );

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="pt-14 sm:pt-20 pb-10 px-5 sm:px-8 border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-medium text-blue-300 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Diagnóstico Técnico Modular · 30 Minutos</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Solicitar diagnóstico
          </h1>
          <p className="mt-4 text-slate-400 text-base max-w-2xl mx-auto">
            Responde 3 pasos rápidos para que nuestros arquitectos preparen tu hoja de ruta modular sin empezar de cero.
          </p>
        </div>
      </section>

      <section className="px-5 sm:px-8 pt-10">
        <div className="max-w-4xl mx-auto">
          {completed ? (
            <div className="modular-card rounded-3xl p-8 sm:p-12 space-y-7">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-blue-500/15 border border-blue-500/45 flex items-center justify-center mx-auto text-blue-300">
                  <CalendarCheck className="w-8 h-8" />
                </div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-300">
                  Pre-Diagnóstico Generado
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  ¡Listo, {form.contactName}! Tu diagnóstico está en marcha
                </h2>
                <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
                  Hemos enviado una copia del resumen técnico preliminar a{' '}
                  <span className="font-mono text-blue-300">{form.email}</span> y te contactaremos en menos de 2 horas hábiles para confirmar horario.
                </p>
              </div>

              {/* Preliminary Architectural Summary */}
              <div className="rounded-2xl bg-[#090c13]/90 border border-white/10 p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <div className="text-xs text-slate-400">Organización</div>
                    <div className="font-display font-semibold text-white text-lg">
                      {form.companyName}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400">Prioridad</div>
                    <div className="text-xs font-mono text-blue-300">{form.urgency}</div>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                    Módulos recomendados para la sesión
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedPillarObjects.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-xl bg-blue-500/10 border border-blue-500/25 p-3.5"
                      >
                        <div className="font-mono text-[11px] text-blue-300">Pilar {p.number}</div>
                        <div className="font-semibold text-sm text-white mt-0.5">{p.title}</div>
                        <div className="text-[11px] text-slate-400 mt-1">{p.timeline}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>
                    Enfoque sugerido: Integración no invasiva sobre{' '}
                    {form.currentStack.length > 0
                      ? form.currentStack.join(', ')
                      : 'tu infraestructura actual'}{' '}
                    con 0 horas de paro operativo.
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={getWhatsAppUrl(
                    `Hola Magicflow Technologies, soy ${form.contactName} de ${form.companyName}. Acabo de generar mi pre-diagnóstico (${selectedPillarObjects.map((p) => p.title).join(', ')}) con prioridad ${form.urgency}.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glow-cyan px-6 py-3 rounded-full text-sm"
                >
                  Enviar resumen por WhatsApp
                </a>
                <Link to="/arquitectura" className="btn-glass-pill px-6 py-3 rounded-full text-sm">
                  Explorar plano de arquitectura
                </Link>
              </div>
            </div>
          ) : (
            <div className="modular-card rounded-3xl p-6 sm:p-10">
              {/* Stepper */}
              <div className="flex items-center justify-between gap-2 pb-8 mb-8 border-b border-white/10">
                {[
                  { num: 1 as const, label: 'Módulos & Stack' },
                  { num: 2 as const, label: 'Escala & Prioridad' },
                  { num: 3 as const, label: 'Agendar Sesión' },
                ].map((item) => {
                  const active = step === item.num;
                  const done = step > item.num;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => {
                        if (item.num <= step) setStep(item.num);
                      }}
                      className={`flex items-center gap-2.5 text-left ${
                        item.num <= step ? 'cursor-pointer' : 'cursor-default opacity-60'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all ${
                          done
                            ? 'bg-blue-500 border-blue-400 text-white'
                            : active
                              ? 'bg-blue-500/20 border-blue-500 text-blue-200 shadow-[0_0_16px_rgba(37,99,235,0.35)]'
                              : 'bg-white/5 border-white/15 text-slate-400'
                        }`}
                      >
                        {done ? <Check className="w-4 h-4" /> : item.num}
                      </span>
                      <span
                        className={`hidden sm:inline text-sm font-medium ${
                          active ? 'text-white' : 'text-slate-400'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="font-display text-xl font-bold text-white mb-1">
                      1. ¿Qué pilares quieres potenciar?
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mb-4">
                      Puedes elegir uno o combinar varios módulos en paralelo.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                      {SOLUTION_PILLARS.map((p) => {
                        const selected = form.selectedPillars.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => togglePillar(p.id)}
                            className={`rounded-2xl p-4 border text-left transition-all cursor-pointer ${
                              selected
                                ? 'bg-blue-500/12 border-blue-500/60 shadow-[0_0_20px_rgba(37,99,235,0.14)]'
                                : 'bg-[#090c13]/70 border-white/10 hover:border-white/25'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-mono text-xs text-blue-300">{p.number}</span>
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                                  selected
                                    ? 'bg-blue-500 border-blue-400 text-white'
                                    : 'border-white/20 text-transparent'
                                }`}
                              >
                                <Check className="w-3 h-3" />
                              </span>
                            </div>
                            <div className="font-display text-sm font-semibold text-white">
                              {p.title}
                            </div>
                            <div className="text-[11px] text-slate-400 mt-1">{p.timeline}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-white mb-1">
                      2. ¿Qué sistemas usas actualmente?
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mb-4">
                      Esto nos permite preparar los conectores adecuados antes de la reunión.
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {CURRENT_SYSTEM_OPTIONS.map((sys) => {
                        const active = form.currentStack.includes(sys);
                        return (
                          <button
                            key={sys}
                            type="button"
                            onClick={() => toggleStack(sys)}
                            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm border transition-all cursor-pointer inline-flex items-center gap-2 ${
                              active
                                ? 'bg-slate-200/15 border-slate-300/55 text-white'
                                : 'bg-[#090c13]/70 border-white/10 text-slate-300 hover:border-white/25'
                            }`}
                          >
                            {active && <CheckCircle2 className="w-3.5 h-3.5 text-blue-300" />}
                            <span>{sys}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="btn-glow-cyan px-7 py-3 rounded-full text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Continuar</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="font-display text-xl font-bold text-white mb-1">
                      Tamaño de tu operación
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mb-4">
                      Nos ayuda a dimensionar licencias, seguridad Entra ID y capacidad de servidor.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {TEAM_SIZES.map((size) => {
                        const active = form.teamSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setForm({ ...form, teamSize: size })}
                            className={`p-4 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                              active
                                ? 'bg-blue-500/15 border-blue-500/60 text-white'
                                : 'bg-[#090c13]/70 border-white/10 text-slate-300 hover:border-white/25'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-white mb-1">
                      Prioridad de implementación
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                      {URGENCY_OPTIONS.map((urg) => {
                        const active = form.urgency === urg;
                        return (
                          <button
                            key={urg}
                            type="button"
                            onClick={() => setForm({ ...form, urgency: urg })}
                            className={`p-4 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                              active
                                ? 'bg-blue-500/15 border-blue-500/60 text-white'
                                : 'bg-[#090c13]/70 border-white/10 text-slate-300 hover:border-white/25'
                            }`}
                          >
                            {urg}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="diag-notes" className="block text-sm font-semibold text-white mb-2">
                      Principal cuello de botella actual (opcional)
                    </label>
                    <textarea
                      id="diag-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="Ej. Perdemos pedidos en WhatsApp fuera de horario, necesitamos reportes automáticos o blindar Microsoft 365..."
                      className="w-full rounded-xl bg-[#090c13]/90 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/70 resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="btn-glass-pill px-5 py-2.5 rounded-full text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Atrás</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="btn-glow-cyan px-7 py-3 rounded-full text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Siguiente paso</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="font-display text-xl font-bold text-white mb-1">
                      Datos para enviar tu pre-diagnóstico
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400">
                      Coordinaremos una sesión ejecutiva de 30 minutos con un arquitecto senior.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="diag-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Tu nombre *
                      </label>
                      <input
                        id="diag-name"
                        type="text"
                        required
                        value={form.contactName}
                        onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                        placeholder="Ej. Laura Ramírez"
                        className="w-full rounded-xl bg-[#090c13]/90 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/70"
                      />
                    </div>
                    <div>
                      <label htmlFor="diag-company" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Empresa *
                      </label>
                      <input
                        id="diag-company"
                        type="text"
                        required
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                        placeholder="Ej. Grupo Textil Norte"
                        className="w-full rounded-xl bg-[#090c13]/90 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/70"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="diag-email" className="block text-xs font-medium text-slate-300 mb-1.5">
                        Correo corporativo *
                      </label>
                      <input
                        id="diag-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="laura@empresa.com"
                        className="w-full rounded-xl bg-[#090c13]/90 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/70"
                      />
                    </div>
                    <div>
                      <label htmlFor="diag-phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                        WhatsApp / Teléfono (opcional)
                      </label>
                      <input
                        id="diag-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+51 941 523 331"
                        className="w-full rounded-xl bg-[#090c13]/90 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/70"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
                    <span>
                      Resumen: <strong className="text-white">{form.selectedPillars.length}</strong>{' '}
                      {form.selectedPillars.length === 1 ? 'pilar' : 'pilares'} · {form.teamSize} ·{' '}
                      <span className="text-blue-300">{form.urgency}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-300">
                      <ShieldCheck className="w-3.5 h-3.5" /> Sin compromiso
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="btn-glass-pill px-5 py-2.5 rounded-full text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Atrás</span>
                    </button>
                    <button
                      type="submit"
                      className="btn-glow-cyan px-7 py-3 rounded-full text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Cpu className="w-4 h-4" />
                      <span>Generar diagnóstico</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
