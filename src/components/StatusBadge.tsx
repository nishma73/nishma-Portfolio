import React from 'react';

interface StatusBadgeProps {
  status?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status = "Open for Opportunities",
  size = 'md',
  className = ''
}) => {
  const isSm = size === 'sm';

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-emerald-400 font-sans font-semibold ${
        isSm ? 'text-xs' : 'text-xs sm:text-sm'
      } backdrop-blur-md ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </span>
      <span className="font-medium tracking-wide">{status}</span>
    </div>
  );
};
