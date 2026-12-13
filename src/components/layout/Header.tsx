import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import type {
  CloudSyncStatus,
  ModuleProgressSummary,
  TrainerViewMode,
  TrainingModule,
} from '../../types/trainer';
import type { AccountModalTab } from '../account/AccountModal';
import { BilingualText, RuOnly } from '../common/BilingualText';
import { ModeTabs } from './ModeTabs';

interface HeaderProps {
  activeModule: TrainingModule | null;
  progress: ModuleProgressSummary;
  currentMode: TrainerViewMode;
  mistakesCount: number;
  syncStatus: CloudSyncStatus;
  onGoToHub: () => void;
  onSelectMode: (mode: TrainerViewMode) => void;
  onOpenAccountModal: (tab: AccountModalTab) => void;
  onOpenResetModal: () => void;
}

export function Header({
  activeModule,
  progress,
  currentMode,
  mistakesCount,
  syncStatus,
  onGoToHub,
  onSelectMode,
  onOpenAccountModal,
  onOpenResetModal,
}: HeaderProps) {
  const { langMode, setLangMode } = useLanguage();
  const { user } = useAuth();

  const userInitial = (user?.email?.[0] ?? '').toUpperCase();
  const syncDotClass =
    syncStatus === 'synced'
      ? 'bg-emerald-400'
      : syncStatus === 'syncing'
        ? 'bg-amber-400 animate-pulse'
        : syncStatus === 'error'
          ? 'bg-rose-400'
          : 'bg-slate-400';

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-lg">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Branding, Module Indicator & Back-to-Hub Switcher */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onGoToHub}
            title="Zur Modulübersicht"
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-slate-950 font-extrabold text-base shadow-md shrink-0 cursor-pointer hover:brightness-105 transition"
          >
            DEA
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-bold text-base sm:text-lg tracking-tight leading-tight truncate">
                {activeModule ? activeModule.titleDe : 'DEA LZK Lernportal'}
              </h1>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-amber-400 border border-slate-700 shrink-0">
                {activeModule ? (
                  activeModule.code
                ) : (
                  <BilingualText de="Alle Module" ru="Все модули" />
                )}
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block truncate">
              {activeModule ? (
                <>
                  Die Eisenbahn. Unser Herzschlag.
                  <RuOnly> — {activeModule.titleRu}</RuOnly>
                </>
              ) : (
                <>
                  Die Eisenbahn. Unser Herzschlag.
                  <RuOnly> — Портал подготовки к LZK</RuOnly>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Controls: Module Hub Switcher, Language Toggle, Progress, Reset */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {activeModule && (
            <button
              type="button"
              onClick={onGoToHub}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span>←</span>
              <BilingualText de="Alle Module" ru="Все модули" />
            </button>
          )}

          {/* Global DE / DE + RU Toggle */}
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

          {/* Progress Indicator (Clickable to open Statistics) */}
          <button
            type="button"
            onClick={() => onOpenAccountModal('stats')}
            title="Statistik anzeigen"
            className="hidden md:flex items-center gap-2 bg-slate-800/90 hover:bg-slate-700/90 px-3 py-1.5 rounded-xl border border-slate-700 transition cursor-pointer"
          >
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
          </button>

          {/* Account & Statistics Button */}
          <button
            type="button"
            onClick={() => onOpenAccountModal(user ? 'stats' : 'account')}
            title="Konto & Statistik"
            className={`px-2.5 sm:px-3 py-1.5 rounded-xl border transition text-xs font-bold flex items-center gap-2 cursor-pointer ${
              user
                ? 'bg-slate-800 hover:bg-slate-700 text-white border-amber-400/50'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border-slate-700'
            }`}
          >
            {user ? (
              <>
                <span className="relative w-5 h-5 rounded-md bg-amber-400 text-slate-950 font-extrabold text-[11px] flex items-center justify-center shrink-0">
                  {userInitial}
                  <span
                    className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full ring-2 ring-slate-900 ${syncDotClass}`}
                  />
                </span>
                <span className="hidden lg:inline max-w-[140px] truncate">{user.email}</span>
                <span className="lg:hidden">
                  <BilingualText de="Konto" ru="Аккаунт" />
                </span>
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4 text-amber-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <span>
                  <BilingualText de="Konto" ru="Аккаунт" />
                </span>
              </>
            )}
          </button>

          {/* Per-Module Reset Button (shown only inside an active module) */}
          {activeModule && (
            <button
              type="button"
              onClick={onOpenResetModal}
              title="Modul-Fortschritt zurücksetzen"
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
          )}
        </div>
      </div>

      {activeModule && (
        <ModeTabs
          pagesCount={activeModule.pagesMeta.length}
          currentMode={currentMode}
          mistakesCount={mistakesCount}
          onSelectMode={onSelectMode}
        />
      )}
    </header>
  );
}
