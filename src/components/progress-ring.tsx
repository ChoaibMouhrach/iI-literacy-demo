'use client';

import { cn } from '@/lib/utils';

interface ProgressRingProps {
  progress: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: { width: 40, stroke: 4, fontSize: 'text-xs' },
  md: { width: 60, stroke: 5, fontSize: 'text-sm' },
  lg: { width: 80, stroke: 6, fontSize: 'text-base' },
};

export function ProgressRing({ progress, size = 'md', className }: ProgressRingProps) {
  const { width, stroke, fontSize } = sizes[size];
  const radius = (width - stroke) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={width} height={width} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-slate-200"
        />
        {/* Progress circle */}
        <circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn(
            'transition-all duration-500',
            progress === 100 ? 'text-green-500' : 'text-primary'
          )}
        />
      </svg>
      <span className={cn('absolute font-medium', fontSize)}>
        {progress}%
      </span>
    </div>
  );
}
