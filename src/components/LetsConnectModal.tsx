import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Send, ArrowUpRight, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { CopyButton } from './CopyButton';
import { portfolioData } from '../data/portfolioData';

interface LetsConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LetsConnectModal: React.FC<LetsConnectModalProps> = ({ isOpen, onClose }) => {
  const { socials } = portfolioData;

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0D1017] p-5 sm:p-8 shadow-2xl shadow-black/80 z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="connect-modal-title"
          >
            {/* Corner Ambient Glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-zinc-400 hover:border-white/20 hover:text-white transition-colors focus:outline-none"
              aria-label="Close dialog"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-sans text-xs text-emerald-400 mb-3">
                <Sparkles className="h-3 w-3" />
                <span>Get In Touch</span>
              </div>
              <h3 id="connect-modal-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                Let&rsquo;s Connect
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed font-light">
                I&rsquo;d love to connect, collaborate, and talk about interesting ideas and opportunities.
              </p>
            </div>

            {/* Email Section Card */}
            <div className="rounded-xl border border-white/[0.08] bg-black/40 p-4 mb-4">
              <div className="text-[11px] font-sans uppercase tracking-wider text-zinc-400 mb-2 flex items-center justify-between">
                <span>Email Address</span>
                <span className="text-emerald-400">Direct Contact</span>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="font-sans text-sm text-zinc-100 font-medium truncate">
                  {socials.email}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.06]">
                <a
                  href={`mailto:${socials.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-sans font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors"
                >
                  <span>Email Me</span>
                  <Send className="h-3 w-3" />
                </a>

                <CopyButton textToCopy={socials.email} label="Copy Email" />
              </div>
            </div>

            {/* Social Channels: GitHub & LinkedIn */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {/* GitHub */}
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.06] hover:border-emerald-500/30 transition-all text-left"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-white/[0.04] text-zinc-300 group-hover:text-emerald-400 transition-colors">
                    <GithubIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-zinc-200 group-hover:text-white">
                      GitHub
                    </div>
                    <div className="text-[11px] font-sans text-zinc-400">
                      @nishma73
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* LinkedIn */}
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.06] hover:border-emerald-500/30 transition-all text-left"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-white/[0.04] text-zinc-300 group-hover:text-emerald-400 transition-colors">
                    <LinkedinIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-zinc-200 group-hover:text-white">
                      LinkedIn
                    </div>
                    <div className="text-[11px] font-sans text-zinc-400">
                      Connect
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Footer Location Note */}
            <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between text-[11px] font-sans text-zinc-400">
              <span>Mangaluru, India</span>
              <span className="text-emerald-400">IST (UTC+5:30)</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
