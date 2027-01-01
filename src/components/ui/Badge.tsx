import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className = 'bg-slate-100 text-slate-700' }: BadgeProps) {
  return (
    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${className}`}>
      {children}
    </span>
  );
}
