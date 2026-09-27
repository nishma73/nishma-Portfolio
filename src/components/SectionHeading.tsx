import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface SectionHeadingProps {
  number?: string;
  category: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  number,
  category,
  title,
  description,
  align = 'left',
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`mb-6 sm:mb-8 ${isCenter ? 'text-center mx-auto' : ''}`}>
      <ScrollReveal direction="up" delay={0}>
        <div
          className={`flex items-center gap-2 font-sans text-[11px] sm:text-xs tracking-widest uppercase text-emerald-400 font-bold mb-2 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          {number && (
            <>
              <span className="text-zinc-500 font-normal">{number}</span>
              <span className="text-zinc-700">//</span>
            </>
          )}
          <span>{category}</span>
        </div>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={0.08}>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-2.5">
          {title}
        </h2>
      </ScrollReveal>

      {description && (
        <ScrollReveal direction="up" delay={0.14}>
          <p
            className={`text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl font-light ${
              isCenter ? 'mx-auto' : ''
            }`}
          >
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
};
