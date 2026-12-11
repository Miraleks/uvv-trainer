import { useLanguage } from '../../context/LanguageContext';
import type { TrainerViewMode } from '../../types/trainer';
import { BilingualText, RuOnly } from '../common/BilingualText';
import { ModeTabs } from './ModeTabs';

interface HeaderProps {
  progress: {
    done: number;
    total: number;
    pct: number;
  };
  currentMode: TrainerViewMode;
  mistakesCount: number;
  onSelectMode: (mode: TrainerViewMode) => void;
  onOpenResetModal: () => void;
}

export function Header({
  progress,
  currentMode,
  mistakesCount,
  onSelectMode,
  onOpenResetModal,
}: HeaderProps) {
  const { langMode, setLangMode } = useLanguage();

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Branding & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-slate-950 font-extrabold text-base shadow-md shrink-0">
            DEA
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-bold text-base sm:text-lg tracking-tight leading-tight">
                UVV Arbeitsheft TN
              </h1>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-amber-400 border border-slate-700">
                DGUV 214-089
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Die Eisenbahn. Unser Herzschlag.
              <RuOnly> — Тренажёр подготовки к LZK</RuOnly>
            </p>
          </div>
        </div>

        {/* Controls: Language Toggle, Global Progress, Reset */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <div
            className="bg-slate-800 p-1 rounded-xl border border-slate-700 flex items-center"
            role="group"
            aria-label="Language mode"
          >
            <button
              type="button"
              onClick={() => setLangMode('de')}
              aria-pressed={langMode === 'de'}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                langMode === 'de'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              DE
            </button>
            <button
              type="button"
              onClick={() => setLangMode('bilingual')}
              aria-pressed={langMode === 'bilingual'}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                langMode === 'bilingual'
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              DE + RU
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-slate-700">
            <span className="text-xs text-slate-400">
              <BilingualText de="Fortschritt" ru="Прогресс" />:
            </span>
            <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${progress.pct}%` }}
              />
            </div>
            <span className="text-xs font-bold text-emerald-400">
              {progress.pct}% ({progress.done}/{progress.total})
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenResetModal}
            title="Fortschritt zurücksetzen"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition text-xs font-medium flex items-center gap-1 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span className="hidden sm:inline">
              <BilingualText de="Reset" ru="Сброс" />
            </span>
          </button>
        </div>
      </div>

      <ModeTabs
        currentMode={currentMode}
        mistakesCount={mistakesCount}
        onSelectMode={onSelectMode}
      />
    </header>
  );
}
