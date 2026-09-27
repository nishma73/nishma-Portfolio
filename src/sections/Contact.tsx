import React from 'react';
import { Mail, ArrowUpRight, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';
import { CopyButton } from '../components/CopyButton';
import { ScrollReveal } from '../components/ScrollReveal';

export const Contact: React.FC = () => {
  const { socials } = portfolioData;

  return (
    <section id="contact" className="py-16 sm:py-20 relative border-t border-white/[0.06] overflow-hidden">
      {/* Background Subtle Radial Flare */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-t from-emerald-500/[0.08] to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Heading */}
          <ScrollReveal direction="up" delay={0}>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-2.5">
              Let&rsquo;s Connect
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.14}>
            <p className="text-sm sm:text-base text-zinc-400 font-light max-w-2xl mx-auto mb-8 leading-relaxed">
              I&rsquo;d love to connect, collaborate, and talk about interesting ideas and opportunities.
            </p>
          </ScrollReveal>

          {/* Interactive Direct Communication Hub */}
          <ScrollReveal direction="up" delay={0.2}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0E1118]/90 p-4 xs:p-5 sm:p-7 backdrop-blur-md max-w-2xl mx-auto shadow-2xl shadow-black/40 text-left">
              <div className="text-[11px] font-sans uppercase tracking-widest text-zinc-400 mb-2.5">
                Direct Communication
              </div>

              {/* Email Display & Interactive Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-white/[0.08] bg-black/40 mb-4">
                <div className="flex items-center gap-2.5 overflow-hidden text-left w-full sm:w-auto">
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="font-sans text-sm text-zinc-200 font-medium truncate">
                    {socials.email}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 w-full sm:w-auto justify-start sm:justify-end">
                  <CopyButton textToCopy={socials.email} label="Copy Email" />
                  <a
                    href={`mailto:${socials.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-sans font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors"
                  >
                    <span>Email Me</span>
                    <Send className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Social Channels: GitHub & LinkedIn */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* GitHub Card */}
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.06] hover:border-emerald-500/30 transition-all text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-white/[0.04] text-zinc-300 group-hover:text-emerald-400 transition-colors">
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
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                {/* LinkedIn Card */}
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.06] hover:border-emerald-500/30 transition-all text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-white/[0.04] text-zinc-300 group-hover:text-emerald-400 transition-colors">
                      <LinkedinIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-200 group-hover:text-white">
                        LinkedIn
                      </div>
                      <div className="text-[11px] font-sans text-zinc-400">
                        Connect on LinkedIn
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
