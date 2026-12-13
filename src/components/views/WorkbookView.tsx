import { useMemo } from 'react';
import { WorkbookContext } from '../../context/WorkbookContext';
import type { MistakeRecord, TrainingModule } from '../../types/trainer';
import { BilingualText } from '../common/BilingualText';

interface WorkbookViewProps {
  activeModule: TrainingModule;
  selectedPage: number;
  solvedTasks: Record<string, boolean>;
  resetVersion: number;
  onSelectPage: (pageNum: number) => void;
  onRecordCorrectAttempt: () => void;
  onTaskSolved: (taskId: string, options?: { skipAttemptCount?: boolean }) => void;
  onRecordMistake: (mistake: MistakeRecord) => void;
  onClearMistake: (id: string) => void;
  onShowToast: (de: string, ru?: string, icon?: string) => void;
}

export function WorkbookView({
  activeModule,
  selectedPage,
  solvedTasks,
  resetVersion,
  onSelectPage,
  onRecordCorrectAttempt,
  onTaskSolved,
  onRecordMistake,
  onClearMistake,
  onShowToast,
}: WorkbookViewProps) {
  const pagesMeta = activeModule.pagesMeta;
  const totalPages = pagesMeta.length;

  const workbookContextValue = useMemo(
    () => ({
      solvedTasks,
      onRecordCorrectAttempt,
      onTaskSolved,
      onRecordMistake,
      onClearMistake,
      onShowToast,
    }),
    [solvedTasks, onRecordCorrectAttempt, onTaskSolved, onRecordMistake, onClearMistake, onShowToast]
  );

  if (totalPages === 0) {
    return (
      <section className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center space-y-3">
          <div className="text-3xl">{activeModule.icon}</div>
          <h2 className="text-lg font-extrabold text-slate-900">
            <BilingualText
              de="Noch keine Arbeitsheft-Seiten hinterlegt"
              ru="Страницы рабочей тетради ещё не добавлены"
            />
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      {/* Generic Page Selector Grid driven by activeModule.pagesMeta */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
            <BilingualText de="Seiten im Arbeitsheft" ru="Страницы рабочей тетради" />
          </h2>
          <span className="text-xs font-semibold text-slate-600">
            <BilingualText
              de={`Seite ${selectedPage} von ${totalPages}`}
              ru={`(Страница ${selectedPage} из ${totalPages})`}
              separator=" "
            />
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
          {pagesMeta.map((page) => {
            const isSelected = selectedPage === page.num;
            const doneCount = page.taskIds.filter((id) => Boolean(solvedTasks[id])).length;
            const isComplete = page.taskIds.length > 0 && doneCount === page.taskIds.length;

            let cardClasses =
              'p-2 rounded-xl border text-left transition-all flex flex-col justify-between min-h-[62px] cursor-pointer ';
            if (isSelected) {
              cardClasses += 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-amber-400';
            } else if (isComplete) {
              cardClasses += 'bg-emerald-50 text-emerald-950 border-emerald-300 hover:bg-emerald-100';
            } else {
              cardClasses += 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100';
            }

            return (
              <button
                key={page.num}
                type="button"
                onClick={() => onSelectPage(page.num)}
                className={cardClasses}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-xs font-extrabold ${
                      isSelected ? 'text-amber-400' : 'text-slate-900'
                    }`}
                  >
                    S. {page.num}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                      isComplete
                        ? 'bg-emerald-500 text-white'
                        : isSelected
                          ? 'bg-slate-700 text-slate-200'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isComplete ? '✓' : `${doneCount}/${page.taskIds.length}`}
                  </span>
                </div>
                <span
                  className={`text-[11px] font-medium leading-tight line-clamp-1 mt-1 ${
                    isSelected ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  <BilingualText de={page.shortDe} ru={page.shortRu} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Workbook Page rendered via activeModule.renderWorkbookPage */}
      <WorkbookContext.Provider value={workbookContextValue}>
        <div key={`${activeModule.id}-${selectedPage}-${resetVersion}`}>
          {activeModule.renderWorkbookPage(selectedPage)}
        </div>
      </WorkbookContext.Provider>

      {/* Previous / Next Page Footer Navigation */}
      <div className="flex items-center justify-between pt-2 pb-6">
        <button
          type="button"
          onClick={() => onSelectPage(selectedPage - 1)}
          disabled={selectedPage <= 1}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-semibold text-sm border border-slate-300 shadow-sm disabled:opacity-40 transition flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>←</span>
          <BilingualText de="Vorherige Seite" ru="Предыдущая стр." />
        </button>
        <button
          type="button"
          onClick={() => onSelectPage(selectedPage + 1)}
          disabled={selectedPage >= totalPages}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-sm disabled:opacity-40 transition flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          <BilingualText de="Nächste Seite" ru="Следующая стр." />
          <span>→</span>
        </button>
      </div>
    </section>
  );
}
