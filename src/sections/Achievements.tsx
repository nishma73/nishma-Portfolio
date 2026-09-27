import React from 'react';
import { Award, Trophy, BookmarkCheck, Star } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

export const Achievements: React.FC = () => {
  const { achievements } = portfolioData;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Hackathons':
        return <Trophy className="h-5 w-5 text-emerald-400" />;
      case 'Certifications':
        return <BookmarkCheck className="h-5 w-5 text-emerald-400" />;
      case 'Competitions':
        return <Award className="h-5 w-5 text-emerald-400" />;
      default:
        return <Star className="h-5 w-5 text-emerald-400" />;
    }
  };

  return (
    <section id="achievements" className="py-10 sm:py-14 relative border-t border-white/[0.06]">
      {/* Anchor for Certificates navigation */}
      <div id="certificates" className="absolute -top-12 left-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="BEYOND THE CLASSROOM"
          title="Achievements & Honors"
          description="Academic milestones, technical participation, hackathons, and certifications."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {achievements.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              direction="up"
              delay={0.06 + idx * 0.08}
            >
              <div className="group rounded-2xl border border-white/[0.08] bg-[#0E1118]/80 p-4 xs:p-5 sm:p-6 hover:border-emerald-500/30 hover:bg-[#121622] transition-all duration-300 h-full flex flex-col justify-between">
                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors">
                        {getCategoryIcon(item.category)}
                      </div>
                      <span className="font-sans text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                        {item.category}
                      </span>
                    </div>

                    {item.badge && (
                      <span className="rounded-full bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 text-[10px] font-sans text-zinc-400">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed font-light mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs font-sans text-zinc-400">
                  <span className="truncate mr-2">{item.issuer}</span>
                  <span className="text-zinc-500 shrink-0">{item.date}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
