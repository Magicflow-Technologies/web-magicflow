import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { COMPANY_INFO, FAQ_ITEMS, getWhatsAppUrl } from '../data/magicflowData';

interface ContactFormState {
  nameAndCompany: string;
  email: string;
  systemOrProcess: string;
}

const INITIAL_FORM: ContactFormState = {
  nameAndCompany: '',
  email: '',
  systemOrProcess: '',
};

export const ContactoPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappHref = getWhatsAppUrl(
    form.nameAndCompany || form.systemOrProcess
      ? `Hola Magicflow Technologies, soy ${form.nameAndCompany || 'un cliente interesado'}${
          form.email ? ` (${form.email})` : ''
        }. Quisiera solicitar un diagnóstico sobre: ${
          form.systemOrProcess || 'potenciar nuestros sistemas actuales'
        }.`
      : undefined,
  );

  return (
    <div className="pb-24">
      {/* Main Hero Contact Split — Faithful to Mockup 5 */}
      <section className="relative pt-12 sm:pt-16 lg:pt-20 pb-16 px-5 sm:px-8 overflow-hidden">
        {/* Subtle ambient cobalt glow behind right form */}
        <div
          className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-blue-600/12 blur-[130px]"
          aria-hidden="true"
        />

        <div className="max-w-6xl mx-auto relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Headline + Corporate Info Card */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-white tracking-tight leading-[1.08]">
                Hablemos de tu
                <br />
                operación
              </h1>
              <p className="mt-5 text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-lg">
                Solicita un diagnóstico técnico y descubre cómo potenciar tus sistemas actuales sin empezar de cero.
              </p>
            </div>

            {/* Official Corporate Glass Card */}
            <div className="rounded-2xl bg-[#0d111a]/86 border border-white/14 p-6 sm:p-7 backdrop-blur-xl shadow-[0_14px_40px_rgba(0,0,0,0.45)] space-y-5 max-w-lg">
              {/* Brand header with new silver+cobalt MF mark + RUC */}
              <div className="flex items-center gap-3">
                <img
                  src="/images/magicflow-mark.png?v=silver"
                  alt="Logo Magicflow Technologies"
                  className="h-9 w-auto object-contain drop-shadow-[0_0_10px_rgba(37,99,235,0.35)]"
                />
                <div className="font-display text-base sm:text-[17px] font-semibold text-white">
                  {COMPANY_INFO.brandName}{' '}
                  <span className="text-slate-400 font-normal">•</span>{' '}
                  <span className="text-slate-100">RUC {COMPANY_INFO.ruc}</span>
                </div>
              </div>

              {/* Contact lines */}
              <ul className="space-y-3.5 text-sm sm:text-[15px] text-slate-200">
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{COMPANY_INFO.location}</span>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="flex items-center gap-3 hover:text-blue-300 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-3 hover:text-blue-300 transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 hover:text-blue-300 transition-colors break-all"
                  >
                    <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>{COMPANY_INFO.websiteDisplay}</span>
                  </a>
                </li>
              </ul>

              <div className="pt-2 border-t border-white/[0.08]">
                <p className="font-display text-base font-medium text-slate-200">
                  {COMPANY_INFO.motto}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Silver-to-Cobalt Gradient-Bordered Form Card */}
          <div className="lg:col-span-6">
            <div className="capa-magicflow-frame max-w-xl mx-auto lg:ml-auto lg:mr-0">
              <div className="capa-magicflow-inner p-6 sm:p-8 lg:p-9">
                {submitted ? (
                  <div className="py-10 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-blue-500/15 border border-blue-400/45 flex items-center justify-center mx-auto text-blue-300">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-white">
                      Solicitud de diagnóstico recibida
                    </h2>
                    <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Gracias, <strong className="text-white">{form.nameAndCompany}</strong>.
                      Revisaremos tu solicitud y te responderemos a{' '}
                      <span className="font-mono text-xs text-blue-300">{form.email}</span>. Si
                      deseas atención inmediata, puedes escribirnos directo por WhatsApp.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-glow-cyan px-6 py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Continuar por WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(INITIAL_FORM);
                          setSubmitted(false);
                        }}
                        className="btn-glass-pill px-6 py-3 rounded-xl text-sm cursor-pointer"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name-company"
                        className="block text-sm font-medium text-slate-200 mb-2"
                      >
                        Nombre y Empresa
                      </label>
                      <input
                        id="contact-name-company"
                        type="text"
                        required
                        value={form.nameAndCompany}
                        onChange={(e) => setForm({ ...form, nameAndCompany: e.target.value })}
                        placeholder="Ej. Miguel Quicano — Empresa SAC"
                        className="w-full rounded-xl bg-[#0d111a]/90 border border-white/14 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/80 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-200 mb-2"
                      >
                        Correo Corporativo
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="nombre@tuempresa.com"
                        className="w-full rounded-xl bg-[#0d111a]/90 border border-white/14 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/80 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-system"
                        className="block text-sm font-medium text-slate-200 mb-2"
                      >
                        Sistema actual o proceso a potenciar
                      </label>
                      <textarea
                        id="contact-system"
                        rows={4}
                        required
                        value={form.systemOrProcess}
                        onChange={(e) => setForm({ ...form, systemOrProcess: e.target.value })}
                        placeholder="Cuéntanos sobre tu ERP actual, automatización IA por WhatsApp, pagos Yape/Mercado Pago o seguridad Microsoft 365..."
                        className="w-full rounded-xl bg-[#0d111a]/90 border border-white/14 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/80 transition-colors resize-none"
                      />
                    </div>

                    <div className="space-y-3 pt-2">
                      <button
                        type="submit"
                        className="w-full py-3.5 px-6 rounded-xl text-sm sm:text-[15px] font-semibold text-white bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#3b82f6] shadow-[0_8px_26px_rgba(37,99,235,0.4)] hover:brightness-108 hover:shadow-[0_10px_32px_rgba(37,99,235,0.55)] transition-all cursor-pointer"
                      >
                        Solicitar diagnóstico
                      </button>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-3.5 px-6 rounded-xl text-sm sm:text-[15px] font-medium text-slate-100 bg-[#141824]/88 border border-white/18 hover:border-blue-400/60 hover:bg-[#191f2e] transition-all inline-flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4 text-blue-400" />
                        <span>Escribir por WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="px-5 sm:px-8 pt-14 border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-400 mb-2">
              Preguntas Frecuentes
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Resolvemos tus dudas antes de iniciar
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl bg-[#0d111a]/88 border border-white/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-blue-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-white/[0.06] pt-4">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
