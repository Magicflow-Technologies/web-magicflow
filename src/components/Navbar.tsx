import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { MagicFlowLogo } from './BrandIcons';

const NAV_ITEMS = [
  { label: 'Inicio', to: '/', end: true },
  { label: 'Soluciones', to: '/soluciones', end: false },
  { label: 'Arquitectura', to: '/arquitectura', end: false },
  { label: 'Casos', to: '/casos', end: false },
  { label: 'Contacto', to: '/contacto', end: false },
] as const;

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06080d]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'bg-gradient-to-b from-[#06080d]/88 via-[#06080d]/45 to-transparent border-b border-white/[0.06]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
          aria-label="MAGICFLOW Inicio"
        >
          <MagicFlowLogo />
        </Link>

        <nav className="hidden md:flex items-center gap-7 lg:gap-8" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative text-sm font-medium tracking-wide transition-colors py-1 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-slate-200 via-blue-400 to-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.75)]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            to="/diagnostico"
            className="btn-glass-pill px-5 py-2.5 rounded-full text-sm font-medium text-slate-100"
          >
            Solicitar diagnóstico
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400/50 transition-colors"
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#080b12]/96 backdrop-blur-2xl border-b border-white/10 px-6 pb-6 pt-3">
          <nav className="flex flex-col gap-2" aria-label="Navegación móvil">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-500/15 text-white border border-blue-400/30'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/diagnostico"
              className="mt-3 btn-glow-cyan text-center px-5 py-3 rounded-full text-sm"
            >
              Solicitar diagnóstico
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
