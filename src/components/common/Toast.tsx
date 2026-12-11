import type { ToastMessage } from '../../types/trainer';
import { BilingualText } from './BilingualText';

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 max-w-sm bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-sm font-medium flex items-center gap-2.5"
    >
      <span>{toast.icon}</span>
      <BilingualText de={toast.messageDe} ru={toast.messageRu} />
    </div>
  );
}
