import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

export const Experience: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-10 sm:py-14 relative border-t border-white/[0.06]">
      {/* Anchor for Education navigation */}
      <div id="education" className="absolute -top-12 left-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="MY JOURNEY"
          title="Education & Engineering"
          description="Academic foundations, technical training, and ongoing software development practice."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Guide Line */}
          <div className="absolute left-3 sm:left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b from-emerald-500/60 via-emerald-500/20 to-transparent pointer-events-none" />

          <div className="space-y-6">
            {experience.map((item, idx) => (
              <ScrollReveal
                key={item.id}
                direction="up"
                delay={0.06 + idx * 0.1}
                className="relative pl-7 sm:pl-16"
              >
                {/* Timeline Node Marker */}
                <div className="absolute left-3 sm:left-6 top-1.5 -translate-x-1/2 flex items-center justify-center">
                  <div className="relative flex h-4 w-4 items-center justify-center">
                    {item.isCurrent && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                    )}
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-[#090A0F]"></span>
                  </div>
                </div>

                {/* Timeline Card */}
                <div className="group rounded-2xl border border-white/[0.08] bg-[#0E1118]/80 p-4 xs:p-5 sm:p-6 hover:border-emerald-500/30 hover:bg-[#121622] transition-all duration-300">
                  {/* Top Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-sans text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                          {item.organization}
                        </span>
                        {item.isCurrent && (
                          <span className="rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-sans text-emerald-300">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors mt-0.5">
                        {item.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-zinc-400">
                      <div className="flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.06] px-2.5 py-1 rounded-lg">
                        <Calendar className="h-3 w-3 text-emerald-400" />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-white/[0.03] border border-white/[0.06] px-2.5 py-1 rounded-lg">
                        <MapPin className="h-3 w-3 text-zinc-400" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light mb-4">
                    {item.description}
                  </p>

                  {/* Responsibilities / Focus Points */}
                  {item.responsibilities && item.responsibilities.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {item.responsibilities.map((resp, rIdx) => (
                        <div key={rIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 mt-0.5 shrink-0" />
                          <span className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                            {resp}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Associated Tech */}
                  {item.technologies && item.technologies.length > 0 && (
                    <div className="pt-3 border-t border-white/[0.05] flex flex-wrap items-center gap-1.5">
                      <span className="font-sans text-xs text-zinc-400 mr-1.5">Focus:</span>
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="font-sans text-[11px] text-zinc-300 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Clean note for recruiter/internship additions */}
          <div className="relative pl-7 sm:pl-16 mt-4">
            <div className="p-3 rounded-xl border border-dashed border-white/10 bg-white/[0.01] text-xs font-sans text-zinc-400 flex items-center justify-between">
              <span>Experience record is updated continuously upon role confirmations.</span>
              <Briefcase className="h-3.5 w-3.5 text-emerald-400/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
