import React from 'react';
import { MapPin, Code2, Sparkles, Cpu, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

export const About: React.FC = () => {
  const { personal } = portfolioData;

  const getCardIcon = (label: string) => {
    switch (label) {
      case 'Based in':
        return <MapPin className="h-5 w-5 text-emerald-400" />;
      case 'Focus':
        return <Code2 className="h-5 w-5 text-emerald-400" />;
      case 'Interests':
        return <Sparkles className="h-5 w-5 text-emerald-400" />;
      case 'Currently':
        return <Cpu className="h-5 w-5 text-emerald-400" />;
      default:
        return <CheckCircle2 className="h-5 w-5 text-emerald-400" />;
    }
  };

  return (
    <section id="about" className="py-10 sm:py-14 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="GET TO KNOW ME"
          title="About Me"
          description="A concise look at my engineering direction, technical interests, and focus areas."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left: Concise Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <ScrollReveal direction="up" delay={0.06} className="h-full">
              <div className="p-5 sm:p-7 rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-sm relative overflow-hidden group hover:border-white/[0.15] transition-colors h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />

                <div>
                  <h3 className="font-sans text-[11px] uppercase tracking-widest text-emerald-400 mb-3.5 flex items-center gap-2 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Personal Introduction
                  </h3>

                  <div className="space-y-3.5 max-w-prose">
                    {personal.aboutDescription.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed font-light"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-2 text-xs font-sans">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.05] text-zinc-300">
                    <span className="text-emerald-400">#</span> CSE · AI & Data Science
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.05] text-zinc-300">
                    <span className="text-emerald-400">#</span> Modern Web Stacks
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.05] text-zinc-300">
                    <span className="text-emerald-400">#</span> Machine Learning
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Interactive 4 Information Cards Bento */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 h-full">
              {personal.quickInfo.map((card, idx) => (
                <ScrollReveal
                  key={card.label}
                  direction="up"
                  delay={0.08 + idx * 0.08}
                >
                  <div className="group relative p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-[#0E1118]/70 hover:bg-[#121622] hover:border-emerald-500/30 transition-all duration-300 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="font-sans text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                          {card.label}
                        </span>
                        <div className="p-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors">
                          {getCardIcon(card.label)}
                        </div>
                      </div>

                      <div className="text-sm sm:text-base font-semibold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                        {card.value}
                      </div>
                    </div>

                    {card.detail && (
                      <div className="mt-3 pt-2 border-t border-white/[0.05] font-sans text-[11px] text-zinc-400">
                        {card.detail}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
