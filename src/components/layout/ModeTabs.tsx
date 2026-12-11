import type { TrainerViewMode } from '../../types/trainer';
import { BilingualText } from '../common/BilingualText';

interface ModeTabsProps {
  pagesCount: number;
  currentMode: TrainerViewMode;
  mistakesCount: number;
  onSelectMode: (mode: TrainerViewMode) => void;
}

interface TabConfig {
  mode: TrainerViewMode;
  icon: string;
  labelDe: string;
  labelRu: string;
  showBadge?: boolean;
}

export function ModeTabs({
  pagesCount,
  currentMode,
  mistakesCount,
  onSelectMode,
}: ModeTabsProps) {
  const modeTabs: TabConfig[] = [
    {
      mode: 'workbook',
      icon: '📘',
      labelDe: `Arbeitsheft (S. 1–${pagesCount})`,
      labelRu: `Рабочая тетрадь (Стр. 1–${pagesCount})`,
    },
    {
      mode: 'blitz',
      icon: '⚡',
      labelDe: 'Blitz-Test (LZK)',
      labelRu: 'Блиц-тест (LZK)',
    },
    {
      mode: 'cards',
      icon: '🗂️',
      labelDe: 'Zahlen & Begriffe',
      labelRu: 'Карточки цифр и терминов',
    },
    {
      mode: 'mistakes',
      icon: '🎯',
      labelDe: 'Fehlertraining',
      labelRu: 'Работа над ошибками',
      showBadge: true,
    },
  ];

  return (
    <nav className="bg-slate-800/80 border-t border-slate-700/80" aria-label="Trainer modes">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto">
        {modeTabs.map((tab) => {
          const isActive = currentMode === tab.mode;
          return (
            <button
              key={tab.mode}
              type="button"
              onClick={() => onSelectMode(tab.mode)}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-200 hover:bg-slate-700/70'
              }`}
            >
              <span>{tab.icon}</span>
              <BilingualText de={tab.labelDe} ru={tab.labelRu} separator=" — " />
              {tab.showBadge && (
                <span
                  className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${
                    mistakesCount > 0
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-600 text-slate-200'
                  }`}
                >
                  {mistakesCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
