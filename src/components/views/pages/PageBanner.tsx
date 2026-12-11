import type { MistakeRecord, PageMeta } from '../../../types/trainer';
import { RuOnly } from '../../common/BilingualText';

export interface WorkbookPageProps {
  solvedTasks: Record<string, boolean>;
  onTaskSolved: (taskId: string) => void;
  onRecordMistake: (mistake: MistakeRecord) => void;
  onClearMistake: (id: string) => void;
  onShowToast: (de: string, ru?: string, icon?: string) => void;
}

interface PageBannerProps {
  meta: PageMeta;
}

export function PageBanner({ meta }: PageBannerProps) {
  return (
    <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 shadow-md">
      <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
        {meta.badgeDe}
      </span>
      <h2 className="text-xl sm:text-2xl font-extrabold mt-1">{meta.titleDe}</h2>
      <RuOnly as="p" className="text-xs sm:text-sm text-slate-300 mt-1">
        {meta.subtitleRu}
      </RuOnly>
    </div>
  );
}
