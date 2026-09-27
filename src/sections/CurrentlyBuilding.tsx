import React from 'react';
import { Terminal, Activity } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

export const CurrentlyBuilding: React.FC = () => {
  const { currentlyBuilding } = portfolioData;

  return (
    <section id="building" className="py-10 sm:py-14 relative border-t border-white/[0.06]">
      {/* Anchor for Currently Learning navigation */}
      <div id="learning" className="absolute -top-12 left-0 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="CURRENTLY BUILDING"
          title="Currently Learning & Building"
          description="A real-time window into active prototypes, architectural experiments, and concepts under development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {currentlyBuilding.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              direction="up"
              delay={0.06 + idx * 0.08}
            >
              <div className="group relative rounded-2xl border border-white/[0.08] bg-[#0E1118]/80 p-4 xs:p-5 sm:p-6 hover:border-emerald-500/30 hover:bg-[#121622] transition-all duration-300 h-full flex flex-col justify-between overflow-hidden">
                {/* Subtle top indicator bar */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Status header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-sans text-emerald-300">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      <span>{item.status}</span>
                    </div>

                    <div className="flex items-center gap-1.5 font-sans text-xs text-zinc-400">
                      <Activity className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{item.focusArea}</span>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors mb-3">
                    {item.title}
                  </h3>

                  <p className="text-zinc-300 text-sm leading-relaxed font-light mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="pt-4 border-t border-white/[0.05] flex flex-wrap items-center gap-2">
                  <span className="font-sans text-xs text-zinc-400 mr-2 flex items-center gap-1">
                    <Terminal className="h-3 w-3 text-emerald-400" />
                    Stack:
                  </span>
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-sans text-xs text-zinc-300 bg-white/[0.04] border border-white/[0.07] px-2.5 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
