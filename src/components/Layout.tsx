import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const Layout: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#06080d] relative overflow-x-clip">
      {/* Unified Obsidian, Silver & Royal Cobalt Cosmic Background */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        {/* Subtle desaturated starlight backdrop */}
        <img
          src="/images/cosmic-bg.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-50 saturate-[0.35] brightness-[0.72]"
        />
        <div className="absolute inset-0 cosmic-canvas opacity-80" />
        <div className="absolute inset-0 starfield opacity-35" />
        {/* Calm obsidian vignette for luxury readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 72% at 72% 30%, rgba(37, 99, 235, 0.06) 0%, rgba(6, 8, 13, 0.52) 68%, rgba(6, 8, 13, 0.85) 100%)',
          }}
        />
      </div>

      <Navbar />
      <main className="flex-1 relative z-10 pt-20">
        <Outlet />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};
