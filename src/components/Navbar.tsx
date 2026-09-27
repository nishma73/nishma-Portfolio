import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useCursor } from '../context/cursorContextDef';

export const Navbar: React.FC = () => {
  const { setNavTarget, activeNavLabel } = useCursor();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  // Live Mangaluru (IST) Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setIstTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll detection for navbar background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Certificates', href: '#certificates' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#090A0F]/85 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="w-full max-w-[1536px] mx-auto px-4 sm:px-6 md:px-14 lg:pl-[9vw] lg:pr-8 xl:pl-[10vw] xl:pr-12">
        <div className="flex items-center justify-between">
          {/* Top-Left Personal Wordmark */}
          <a
            href="#"
            className="group focus:outline-none py-1"
            aria-label="Nishma Portfolio Home"
          >
            <span className="text-base sm:text-lg font-bold tracking-tight text-zinc-100 group-hover:text-emerald-400 transition-colors">
              Nishma
            </span>
          </a>

          {/* Desktop Minimal Navigation: Sequential logical order matching page layout */}
          <nav
            data-nav-container
            onMouseLeave={() => setNavTarget(null)}
            className="relative hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1 backdrop-blur-md"
          >
            {navLinks.map((item) => (
              <a
                key={item.label}
                data-nav-item={item.label}
                href={item.href}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setNavTarget({
                    left: rect.left,
                    top: rect.top,
                    width: rect.width,
                    height: rect.height,
                    label: item.label,
                  });
                }}
                className={`relative z-10 px-2.5 lg:px-3 py-1 text-[11px] lg:text-xs font-semibold rounded-full transition-colors duration-200 whitespace-nowrap ${
                  activeNavLabel === item.label
                    ? 'text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: IST Time */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.02] px-3 py-1 font-sans text-[11px] font-medium text-zinc-400">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span>{istTime || '14:30'} IST</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg border border-white/10 bg-white/[0.05] p-2.5 text-zinc-300 hover:text-white active:bg-white/10 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden border-b border-white/[0.08] bg-[#090A0F]/95 backdrop-blur-xl px-4 py-4 overflow-hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-emerald-400 active:bg-emerald-500/10 transition-colors flex items-center justify-between"
                >
                  <span className="font-sans">{item.label}</span>
                  <span className="text-zinc-600 font-sans text-xs">→</span>
                </a>
              ))}

              <div className="pt-3 mt-1.5 border-t border-white/[0.08] flex items-center justify-between text-xs font-sans text-zinc-400 px-3.5">
                <span className="flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                  <span>Mangaluru, IN</span>
                </span>
                <span className="text-emerald-400 font-semibold">{istTime || '14:30'} IST</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
