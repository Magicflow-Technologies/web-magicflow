import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { MagicFlowLogo } from './BrandIcons';
import { COMPANY_INFO, getWhatsAppUrl } from '../data/magicflowData';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#05070c]/94 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <Link to="/">
              <MagicFlowLogo showTagline />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Conectamos sistemas, automatizamos procesos y sumamos IA sin reemplazar el software que ya tienes.
              Arquitectura modular, asistentes IA 24/7 y seguridad Zero Trust para empresas que no pueden detener su operación.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/25 text-xs text-blue-200">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>RUC {COMPANY_INFO.ruc} · {COMPANY_INFO.location}</span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Plataforma
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-blue-300 transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/soluciones" className="text-slate-300 hover:text-blue-300 transition-colors">
                  Soluciones
                </Link>
              </li>
              <li>
                <Link to="/arquitectura" className="text-slate-300 hover:text-blue-300 transition-colors">
                  Arquitectura
                </Link>
              </li>
              <li>
                <Link to="/casos" className="text-slate-300 hover:text-blue-300 transition-colors">
                  Casos
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-slate-300 hover:text-blue-300 transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Módulos
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/soluciones?pilar=operacion" className="text-slate-300 hover:text-blue-300 transition-colors">
                  Consultoría e Integraciones
                </Link>
              </li>
              <li>
                <Link to="/soluciones?pilar=ia-whatsapp" className="text-slate-300 hover:text-blue-300 transition-colors">
                  IA y Automatización
                </Link>
              </li>
              <li>
                <Link to="/soluciones?pilar=desarrollo-web" className="text-slate-300 hover:text-blue-300 transition-colors">
                  Desarrollo Web y Sistemas
                </Link>
              </li>
              <li>
                <Link to="/casos?caso=ecosistema-biovolt" className="text-slate-300 hover:text-blue-300 transition-colors">
                  Ecosistema BioVolt
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Contacto Directo
            </h3>
            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{COMPANY_INFO.location}</span>
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-blue-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-blue-300 transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-blue-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-slate-300 shrink-0" />
                <span>Escribir por WhatsApp</span>
              </a>
              <a
                href={COMPANY_INFO.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 hover:text-blue-300 transition-colors"
              >
                <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{COMPANY_INFO.websiteDisplay}</span>
              </a>
            </div>
            <Link
              to="/diagnostico"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors pt-1"
            >
              <span>Solicitar diagnóstico técnico</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{COMPANY_INFO.footerTagline}</p>
          <p className="text-slate-500">
            © {new Date().getFullYear()} {COMPANY_INFO.brandName} · RUC {COMPANY_INFO.ruc}
          </p>
        </div>
      </div>
    </footer>
  );
};
