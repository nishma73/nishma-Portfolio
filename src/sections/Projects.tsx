import React from 'react';
import { ExternalLink, CheckCircle2, ChevronRight, Layers, Sparkles } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { portfolioData } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProjectTiltCard } from '../components/ProjectTiltCard';

export const Projects: React.FC = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-12 sm:py-16 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          category="SELECTED WORK"
          title="Featured Projects"
          description="Curated implementation highlighting architectural discipline, real-world utility, and clean front-end execution."
        />

        <div className="max-w-4xl mx-auto">
          {projects.map((project) => (
            <ScrollReveal key={project.id} direction="up" delay={0.08}>
              <ProjectTiltCard className="rounded-2xl">
                <div className="group relative rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#111522] to-[#0A0D15] p-4 xs:p-5 sm:p-6 overflow-hidden hover:border-emerald-500/40 transition-colors duration-300">
                  {/* Subtle corner ambient glow */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/[0.05] rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/[0.09] transition-all duration-300" />

                  {/* Header: Badges & Links */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-sans text-[11px] text-emerald-400 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        Featured Project
                      </span>
                      {project.categories.slice(0, 2).map((cat) => (
                        <span
                          key={cat}
                          className="font-sans text-[11px] text-zinc-400 bg-white/[0.03] border border-white/[0.06] px-2 py-0.5 rounded-md hidden sm:inline-block"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>

                    {/* GitHub & Live Links */}
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-sans text-zinc-200 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300 transition-all"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>Source</span>
                        <ChevronRight className="h-3 w-3 text-zinc-500" />
                      </a>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-sans font-semibold text-zinc-950 hover:bg-emerald-400 transition-all"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live</span>
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 text-[11px] font-sans text-zinc-400"
                          title="Deployment in progress"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-600"></span>
                          <span>In Staging</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Core Description */}
                  <div className="mb-4">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1.5 group-hover:text-emerald-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed max-w-3xl">
                      A web-based platform that helps citizens discover and verify eligible government welfare schemes (such as healthcare and housing) through dynamic, criteria-matched filtering.
                    </p>
                  </div>

                  {/* Key Highlights Mini Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                    <div className="flex items-center gap-2 rounded-lg bg-black/25 border border-white/[0.04] px-3 py-1.5 text-xs text-zinc-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>Category discovery: Healthcare, Housing & Welfare</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-black/25 border border-white/[0.04] px-3 py-1.5 text-xs text-zinc-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>Instant client-side dynamic eligibility screening</span>
                    </div>
                  </div>

                  {/* Footer: Tech Stack & Architecture */}
                  <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-sans text-xs text-zinc-400 mr-1">Stack:</span>
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 text-xs font-sans text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 font-sans text-[11px] text-zinc-400">
                      <Layers className="h-3 w-3 text-emerald-400" />
                      <span>Single-Page App</span>
                    </div>
                  </div>
                </div>
              </ProjectTiltCard>
            </ScrollReveal>
          ))}

          {/* Reserved slot subtle note */}
          <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-sans text-zinc-500">
            <Sparkles className="h-3 w-3 text-zinc-600" />
            <span>Additional confirmed projects will be showcased upon release.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
