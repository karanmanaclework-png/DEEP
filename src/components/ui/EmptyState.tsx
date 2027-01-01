import { getIcon } from '../../config/icons';

interface EmptyStateProps {
  title: string;
  description?: string;
  iconName?: string;
}

/** Friendly placeholder for empty lists (e.g. no meetings in a tab). */
export function EmptyState({ title, description, iconName = 'AlertCircle' }: EmptyStateProps) {
  const Icon = getIcon(iconName);
  return (
    <div className="col-span-full flex flex-col items-center justify-center text-center py-10 text-slate-400">
      <Icon className="w-8 h-8 mb-2" />
      <div className="text-sm font-semibold text-slate-600">{title}</div>
      {description && <div className="text-xs mt-1 max-w-sm">{description}</div>}
    </div>
  );
}
