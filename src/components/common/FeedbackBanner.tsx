import { useLanguage } from '../../context/LanguageContext';

export interface FeedbackState {
  status: 'success' | 'error' | 'warning';
  de: string;
  ru: string;
  isBetriebsgefahr?: boolean;
}

interface FeedbackBannerProps {
  feedback: FeedbackState | null;
  className?: string;
}

export function FeedbackBanner({ feedback, className = '' }: FeedbackBannerProps) {
  const { isBilingual } = useLanguage();

  if (!feedback) return null;

  const styleMap: Record<FeedbackState['status'], string> = {
    success: 'bg-emerald-100 text-emerald-950',
    error: 'bg-rose-100 text-rose-950',
    warning: 'bg-amber-100 text-amber-900',
  };

  const iconMap: Record<FeedbackState['status'], string> = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
  };

  return (
    <div
      role="status"
      className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium ${styleMap[feedback.status]} ${className}`}
    >
      <span className="mr-1.5">{iconMap[feedback.status]}</span>
      {feedback.status === 'error' && feedback.isBetriebsgefahr && (
        <span className="inline-block mr-1.5 px-2 py-0.5 rounded bg-rose-600 text-white text-[11px] font-extrabold uppercase betriebsgefahr-badge">
          Betriebsgefahr!
        </span>
      )}
      <span>{feedback.de}</span>
      {isBilingual && feedback.ru && <span> — {feedback.ru}</span>}
    </div>
  );
}
