import { PAGES_META } from '../../data/pagesMeta';
import type { MistakeRecord } from '../../types/trainer';
import { BilingualText } from '../common/BilingualText';
import { Page1 } from './pages/Page1';
import { Page2 } from './pages/Page2';
import { Page3 } from './pages/Page3';
import { Page4 } from './pages/Page4';
import { Page5 } from './pages/Page5';
import { Page6 } from './pages/Page6';
import { Page7 } from './pages/Page7';
import { Page8 } from './pages/Page8';
import { Page9 } from './pages/Page9';
import type { WorkbookPageProps } from './pages/PageBanner';

interface WorkbookViewProps {
  selectedPage: number;
  solvedTasks: Record<string, boolean>;
  resetVersion: number;
  onSelectPage: (pageNum: number) => void;
  onTaskSolved: (taskId: string) => void;
  onRecordMistake: (mistake: MistakeRecord) => void;
  onClearMistake: (id: string) => void;
  onShowToast: (de: string, ru?: string, icon?: string) => void;
}

const PAGE_COMPONENTS: Record<number, React.ComponentType<WorkbookPageProps>> = {
  1: Page1,
  2: Page2,
  3: Page3,
  4: Page4,
  5: Page5,
  6: Page6,
  7: Page7,
  8: Page8,
  9: Page9,
};

export function WorkbookView({
  selectedPage,
  solvedTasks,
  resetVersion,
  onSelectPage,
  onTaskSolved,
  onRecordMistake,
  onClearMistake,
  onShowToast,
}: WorkbookViewProps) {
  const ActivePageComponent = PAGE_COMPONENTS[selectedPage] ?? Page1;

  return (
    <section className="space-y-5">
      {/* Page Selector Grid (Pages 1–9) */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
            <BilingualText de="Seiten im Arbeitsheft" ru="Страницы рабочей тетради" />
          </h2>
          <span className="text-xs font-semibold text-slate-600">
            <BilingualText
              de={`Seite ${selectedPage} von 9`}
              ru={`(Страница ${selectedPage} из 9)`}
              separator=" "
            />
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2">
          {PAGES_META.map((page) => {
            const isSelected = selectedPage === page.num;
            const doneCount = page.taskIds.filter((id) => Boolean(solvedTasks[id])).length;
            const isComplete = doneCount === page.taskIds.length;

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

      {/* Active Workbook Page */}
      <ActivePageComponent
        key={`${selectedPage}-${resetVersion}`}
        solvedTasks={solvedTasks}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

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
          disabled={selectedPage >= 9}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-sm disabled:opacity-40 transition flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          <BilingualText de="Nächste Seite" ru="Следующая стр." />
          <span>→</span>
        </button>
      </div>
    </section>
  );
}
