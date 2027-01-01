import { getIcon } from '../../config/icons';

interface ToastProps {
  message: string | null;
}

/** Bottom-right transient toast, driven by WorkspaceContext.showToast(). */
export function Toast({ message }: ToastProps) {
  if (!message) return null;
  const CheckIcon = getIcon('CheckCircle2');
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-slate-900 text-white text-sm px-4 py-3 rounded-xl shadow-lg">
      <CheckIcon className="w-4 h-4 text-emerald-400" />
      <span>{message}</span>
    </div>
  );
}
