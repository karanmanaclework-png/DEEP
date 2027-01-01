import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  padded?: boolean;
  hover?: boolean;
  delay?: number;
}

/** Reusable rounded white panel used across every dashboard/screen, with a subtle entrance animation. */
export function Card({ children, className = '', padded = true, hover = false, delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -3, boxShadow: '0 12px 28px -10px rgba(15,23,42,0.16)' } : undefined}
      className={`bg-white rounded-2xl border border-slate-200 shadow-sm ${padded ? 'p-5' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({
  title,
  action,
  subtitle,
}: {
  title: string;
  action?: ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="flex items-center justify-between mb-4 gap-3">
      <div>
        <h2 className="font-bold text-slate-900">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
