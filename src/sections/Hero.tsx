import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { StatusBadge } from '../components/StatusBadge';

interface HeroProps {
  onOpenConnect: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConnect }) => {
  const { personal, socials } = portfolioData;

  // Gentle fade on scroll for the scroll indicator
  const { scrollY } = useScroll();
  const indicatorOpacity = useTransform(scrollY, [0, 80], [1, 0]);
  const indicatorY = useTransform(scrollY, [0, 80], [0, 8]);

  const handleScrollToNext = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const nextSection = document.getElementById('about');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-[100svh] min-h-screen flex flex-col justify-between pt-20 pb-6 sm:pt-28 sm:pb-10 overflow-hidden">
      {/* Top Spacer to balance viewport centering */}
      <div className="hidden sm:block h-2" />

      {/* Main Hero Container - Spacious 8-10vw desktop padding and 850-950px content width */}
      <div className="w-full max-w-[1536px] mx-auto px-5 sm:px-10 md:px-14 lg:pl-[9vw] lg:pr-8 xl:pl-[10vw] xl:pr-12 my-auto py-3 sm:py-6">
        <div className="max-w-[880px] lg:max-w-[940px]">
          {/* Open for Opportunities Badge - closer to top portion */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-2.5 sm:mb-3"
          >
            <StatusBadge status={personal.availability.status} size="sm" />
          </motion.div>

          {/* HELLO, I'M - small, uppercase, letter-spaced, subtle accent color */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs sm:text-sm font-bold tracking-[0.22em] uppercase text-emerald-400 font-sans mb-2.5 sm:mb-3"
          >
            HELLO, I&apos;M
          </motion.p>

          {/* M. A. Nishma - dominant visual anchor */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3.5 sm:mb-4.5"
          >
            <h1 className="flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-5 tracking-tight font-sans">
              <span className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-zinc-400/90 font-sans">
                M. A.
              </span>
              <span className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.5rem] font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-emerald-300 drop-shadow-sm font-sans leading-none pb-1">
                Nishma
              </span>
            </h1>
          </motion.div>

          {/* Subtitle - AI & Data Science Engineering Student */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-xl md:text-2xl lg:text-[1.65rem] font-bold text-zinc-200 font-sans tracking-tight mb-3.5 sm:mb-5.5"
          >
            AI &amp; Data Science Engineering Student
          </motion.p>

          {/* Interested-in Line - highlighted technologies with generous horizontal spacing */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-y-1 text-xs xs:text-sm sm:text-base font-sans mb-4 sm:mb-6"
          >
            <span className="text-zinc-400 mr-2 sm:mr-3.5 font-normal">Interested in</span>
            <span className="text-emerald-400 font-bold tracking-wide">Python</span>
            <span className="mx-2 sm:mx-3.5 text-zinc-600 font-normal select-none">·</span>
            <span className="text-emerald-400 font-bold tracking-wide">AI/ML</span>
            <span className="mx-2 sm:mx-3.5 text-zinc-600 font-normal select-none">·</span>
            <span className="text-emerald-400 font-bold tracking-wide">React</span>
            <span className="mx-2 sm:mx-3.5 text-zinc-600 font-normal select-none">·</span>
            <span className="text-emerald-400 font-bold tracking-wide">Node.js</span>
          </motion.div>

          {/* Spacious Description - naturally forms ~3 comfortable lines on desktop */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm sm:text-base lg:text-[17px] font-sans text-zinc-300/90 font-normal leading-relaxed sm:leading-[1.85] max-w-[850px] mb-6 sm:mb-9"
          >
            Passionate about building practical solutions using Artificial Intelligence, Machine Learning, Python, and modern web technologies. Currently gaining industry experience through internships and developing projects that solve real-world problems.
          </motion.p>

          {/* Action Buttons & Understated Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-zinc-950 shadow-sm transition-all duration-200 hover:bg-emerald-400 hover:shadow-emerald-500/20 hover:shadow-lg active:scale-[0.98]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <button
                onClick={onOpenConnect}
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-zinc-200 transition-all duration-200 hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-300 focus:outline-none"
              >
                <span>Let&rsquo;s Connect</span>
                <ArrowUpRight className="h-4 w-4 text-emerald-400" />
              </button>
            </div>

            {/* Subtle Social & Email Links */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-sans font-semibold text-zinc-400 pt-1">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-300 transition-colors"
              >
                GitHub
              </a>
              <span className="text-zinc-600 select-none">·</span>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-300 transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-zinc-600 select-none">·</span>
              <a
                href={`mailto:${socials.email}`}
                className="hover:text-emerald-300 transition-colors"
              >
                Email
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom First-Viewport Bar: Minimal Animated Vertical-Line Scroll Indicator */}
      <div className="w-full max-w-[1536px] mx-auto px-5 sm:px-10 md:px-14 lg:pl-[9vw] lg:pr-8 xl:pl-[10vw] xl:pr-12 flex justify-center sm:justify-between items-end pt-2 pb-2">
        <div className="text-[11px] font-sans text-zinc-500 hidden sm:block pb-1">
          Mangaluru, India · IST
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          style={{ opacity: indicatorOpacity, y: indicatorY }}
        >
          <a
            href="#about"
            onClick={handleScrollToNext}
            className="group inline-flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
            aria-label="Scroll to explore"
          >
            {/* Very thin, short vertical line centered above the text */}
            <div className="relative h-5 w-[1px] bg-white/[0.12] overflow-hidden rounded-full">
              <motion.div
                animate={{ y: [-10, 20] }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-x-0 h-2.5 w-full bg-gradient-to-b from-transparent via-emerald-400/80 to-transparent"
              />
            </div>

            {/* Subtle, low-contrast uppercase text */}
            <span className="font-sans text-[9px] tracking-[0.22em] uppercase text-zinc-500 group-hover:text-zinc-300 transition-colors">
              SCROLL TO EXPLORE
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

