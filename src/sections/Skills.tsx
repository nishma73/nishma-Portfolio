import React, { useState } from 'react';
import { Terminal, Code, Cpu, Wrench, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';

export const Skills: React.FC = () => {
  const { skills } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Languages':
        return <Code className="h-5 w-5 text-emerald-400" />;
      case 'Frontend':
        return <Layers className="h-5 w-5 text-emerald-400" />;
      case 'Data & AI':
        return <Cpu className="h-5 w-5 text-emerald-400" />;
      case 'Tools':
        return <Wrench className="h-5 w-5 text-emerald-400" />;
      default:
        return <Terminal className="h-5 w-5 text-emerald-400" />;
    }
  };

  const filteredCategories =
    selectedCategory === 'All'
      ? skills
      : skills.filter((cat) => cat.title === selectedCategory);

  return (
    <section id="skills" className="py-14 sm:py-20 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="TECHNICAL TOOLKIT"
          title="Skills & Technologies"
          description="Grouped technical competencies spanning programming languages, modern client interfaces, data modeling, and developer tooling."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all ${
              selectedCategory === 'All'
                ? 'bg-emerald-500 text-zinc-950 font-semibold shadow-sm shadow-emerald-500/20'
                : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
            }`}
          >
            All Areas ({skills.reduce((acc, cat) => acc + cat.skills.length, 0)})
          </button>
          {skills.map((category) => (
            <button
              key={category.title}
              onClick={() => setSelectedCategory(category.title)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-medium transition-all ${
                selectedCategory === category.title
                  ? 'bg-emerald-500 text-zinc-950 font-semibold shadow-sm shadow-emerald-500/20'
                  : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.06]'
              }`}
            >
              {category.title} ({category.skills.length})
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCategories.map((group, groupIdx) => (
            <ScrollReveal
              key={group.title}
              direction="up"
              delay={0.06 + groupIdx * 0.08}
            >
              <div className="group rounded-2xl border border-white/[0.08] bg-[#0E1118]/80 p-4 xs:p-5 sm:p-6 hover:border-emerald-500/30 hover:bg-[#121622] transition-all duration-300 h-full flex flex-col justify-between">
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors">
                        {getCategoryIcon(group.title)}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-300 transition-colors">
                          {group.title}
                        </h3>
                        <p className="text-[11px] text-zinc-400 font-sans">
                          {group.skills.length} confirmed technologies
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400 mb-4 leading-relaxed">
                    {group.description}
                  </p>

                  {/* Individual Skills Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex flex-col justify-between p-2.5 rounded-lg border border-white/[0.05] bg-black/20 group-hover:border-white/[0.08] transition-all"
                      >
                        <span className="text-xs font-semibold text-zinc-200 group-hover:text-white font-sans">
                          {skill.name}
                        </span>
                        {skill.focus && (
                          <span className="text-[10px] text-zinc-400 mt-0.5">
                            {skill.focus}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between font-sans text-[10px] text-zinc-400">
                  <span>Stack Tier</span>
                  <span className="text-emerald-400">Production & Core</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
