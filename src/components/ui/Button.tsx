import React from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { getIcon } from '../../config/icons';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  iconName?: string;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  title?: string;
  'aria-label'?: string;
}

const VARIANT_CLASSES: Record<string, string> = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-white border border-slate-200 hover:bg-slate-50 text-slate-700',
  ghost: 'text-slate-600 hover:bg-slate-100',
  dark: 'bg-slate-900 hover:bg-slate-800 text-white',
};

/**
 * Shared button primitive with a subtle press/hover animation.
 * Deliberately takes an explicit, narrow prop list (rather than spreading
 * all of ButtonHTMLAttributes) to avoid the known type clash between
 * React's DOM event handlers and Framer Motion's gesture-aware overrides
 * (e.g. onDrag) when spreading `...rest` onto `motion.button`.
 */
export function Button({
  children,
  variant = 'primary',
  iconName,
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  onClick,
  title,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const Icon = iconName ? getIcon(iconName) : null;
  const LoaderIcon = getIcon('Loader2');
  return (
    <motion.button
      type={type}
      whileHover={!disabled && !loading ? { scale: 1.02 } : undefined}
      whileTap={!disabled && !loading ? { scale: 0.97 } : undefined}
      transition={{ duration: 0.15 }}
      disabled={disabled || loading}
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
      className={`px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {loading ? <LoaderIcon className="w-4 h-4 animate-spin" /> : Icon && <Icon className="w-4 h-4" />}
      {children}
    </motion.button>
  );
}
