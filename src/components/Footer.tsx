import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#07080C] py-7 sm:py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          {/* Identity & Copyright */}
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="font-sans text-xs font-bold text-emerald-400">
                M A NISHMA
              </span>
              <span className="text-zinc-600 font-sans text-xs">•</span>
              <span className="font-sans text-xs text-zinc-400">
                Mangaluru, India
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-sans">
              Designed & engineered with React, TypeScript, Tailwind CSS & Lenis.
            </p>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-sans text-zinc-400 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300 transition-all focus:outline-none"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 text-zinc-400 group-hover:text-emerald-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
