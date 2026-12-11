import type { ReactNode } from 'react';
import { BilingualText, RuOnly } from './BilingualText';

interface TaskCardProps {
  titleDe: string;
  subtitleRu?: string;
  badgeDe?: string;
  isSolved: boolean;
  children: ReactNode;
}

export function TaskCard({
  titleDe,
  subtitleRu,
  badgeDe,
  isSolved,
  children,
}: TaskCardProps) {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          {badgeDe && (
            <span className="inline-block px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-extrabold mb-1">
              {badgeDe}
            </span>
          )}
          <h3 className="text-base sm:text-lg font-bold text-slate-900">{titleDe}</h3>
          {subtitleRu && (
            <RuOnly as="p" className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {subtitleRu}
            </RuOnly>
          )}
        </div>
        {isSolved && (
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 shrink-0">
            <BilingualText de="Gelöst ✓" ru="Выполнено ✓" />
          </span>
        )}
      </div>
      {children}
    </div>
  );
}
