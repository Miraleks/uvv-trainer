import type {
  ModuleProgressSummary,
  TrainerViewMode,
  TrainingModule,
} from '../../types/trainer';
import { BilingualText, RuOnly } from '../common/BilingualText';

interface ModuleHubViewProps {
  modules: TrainingModule[];
  moduleSummaries: Record<string, ModuleProgressSummary>;
  overallProgress: ModuleProgressSummary;
  onOpenModule: (moduleId: string, initialMode?: TrainerViewMode) => void;
  onOpenStats: () => void;
}

export function ModuleHubView({
  modules,
  moduleSummaries,
  overallProgress,
  onOpenModule,
  onOpenStats,
}: ModuleHubViewProps) {
  const activeCount = modules.filter((m) => m.status !== 'coming_soon').length;

  return (
    <section className="space-y-6">
      {/* Portal Overview Hero Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 shadow-md space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                DEA LZK Plattform
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                <BilingualText
                  de={`${activeCount} von ${modules.length} Modulen aktiv`}
                  ru={`${activeCount} из ${modules.length} модулей активно`}
                />
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              <BilingualText
                de="Ausbildungsmodule & LZK-Trainer"
                ru="Модули обучения и тренажёр LZK"
                separator=" — "
              />
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Wählen Sie ein Modul aus, um Arbeitsheft-Aufgaben, LZK-Blitztests, Lernkarten und Ihr
              Fehlertraining gezielt zu bearbeiten.
              <RuOnly className="block mt-1 text-slate-400">
                Выберите учебный модуль для прохождения рабочей тетради, блиц-теста LZK, карточек
                терминов и работы над ошибками.
              </RuOnly>
            </p>
          </div>

          {/* Overall Course Progress Card */}
          <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-4 min-w-[230px] shrink-0 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold">
                <BilingualText de="Gesamtfortschritt" ru="Общий прогресс" />
              </span>
              <span className="font-extrabold text-emerald-400">{overallProgress.pct}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${overallProgress.pct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-300">
              <span>
                <BilingualText
                  de={`${overallProgress.done} / ${overallProgress.total} Aufgaben`}
                  ru={`${overallProgress.done} / ${overallProgress.total} заданий`}
                />
              </span>
              <span
                className={`font-bold px-2 py-0.5 rounded-full ${
                  overallProgress.mistakesCount > 0
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'bg-slate-700 text-slate-300'
                }`}
              >
                <BilingualText
                  de={`${overallProgress.mistakesCount} Fehler`}
                  ru={`Ошибок: ${overallProgress.mistakesCount}`}
                />
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenStats}
              className="w-full mt-1 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>📊</span>
              <BilingualText de="Statistik & Konto" ru="Статистика и аккаунт" />
            </button>
          </div>
        </div>
      </div>

      {/* Module Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {modules.map((mod) => {
          const isComingSoon = mod.status === 'coming_soon';
          const summary = moduleSummaries[mod.id] ?? {
            done: 0,
            total: 0,
            pct: 0,
            mistakesCount: 0,
          };
          const isComplete = !isComingSoon && summary.total > 0 && summary.done === summary.total;

          return (
            <div
              key={mod.id}
              onClick={() => {
                if (!isComingSoon) onOpenModule(mod.id, 'workbook');
              }}
              role={isComingSoon ? undefined : 'button'}
              tabIndex={isComingSoon ? undefined : 0}
              onKeyDown={(e) => {
                if (!isComingSoon && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onOpenModule(mod.id, 'workbook');
                }
              }}
              className={`rounded-2xl p-5 border flex flex-col justify-between gap-4 transition-all ${
                isComingSoon
                  ? 'bg-slate-50/90 border-dashed border-slate-300 opacity-75'
                  : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-amber-400 cursor-pointer group'
              }`}
            >
              <div className="space-y-3">
                {/* Top Row: Icon + Code + Status */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
                        isComingSoon
                          ? 'bg-slate-200 text-slate-500'
                          : 'bg-slate-900 text-amber-400 shadow-xs'
                      }`}
                    >
                      {mod.icon}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200">
                      {mod.code}
                    </span>
                  </div>

                  {isComingSoon ? (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-200 text-slate-600 shrink-0">
                      <BilingualText de="Bald verfügbar" ru="Скоро" />
                    </span>
                  ) : isComplete ? (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 shrink-0">
                      <BilingualText de="Abgeschlossen ✓" ru="Пройдено ✓" />
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 shrink-0">
                      <BilingualText de="Aktiv" ru="Активен" />
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug group-hover:text-slate-950">
                    {mod.titleDe}
                  </h3>
                  <RuOnly as="p" className="text-xs font-semibold text-slate-500">
                    {mod.titleRu}
                  </RuOnly>
                </div>

                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {mod.descriptionDe}
                  </p>
                  <RuOnly as="p" className="text-xs text-slate-500 leading-relaxed">
                    {mod.descriptionRu}
                  </RuOnly>
                </div>

                {/* Content Stats */}
                {!isComingSoon && (
                  <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-semibold text-slate-600">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100">
                      📘 <BilingualText de={`${mod.pagesMeta.length} Seiten`} ru={`${mod.pagesMeta.length} стр.`} />
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100">
                      ⚡ <BilingualText de={`${mod.blitzQuestions.length} LZK-Fragen`} ru={`${mod.blitzQuestions.length} LZK`} />
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100">
                      🗂️ <BilingualText de={`${mod.flashcards.length} Karten`} ru={`${mod.flashcards.length} карт.`} />
                    </span>
                  </div>
                )}
              </div>

              {/* Progress Bar & Action Footer */}
              {!isComingSoon ? (
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">
                        <BilingualText
                          de={`${summary.done} / ${summary.total} Aufgaben gelöst`}
                          ru={`Решено ${summary.done} из ${summary.total}`}
                        />
                      </span>
                      <span className="font-extrabold text-emerald-600">{summary.pct}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${summary.pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    {summary.mistakesCount > 0 ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenModule(mod.id, 'mistakes');
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition cursor-pointer"
                      >
                        🎯{' '}
                        <BilingualText
                          de={`${summary.mistakesCount} Fehler`}
                          ru={`Ошибки (${summary.mistakesCount})`}
                        />
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-slate-400">
                        <BilingualText de="0 Fehler" ru="Нет ошибок" />
                      </span>
                    )}

                    <span className="px-3.5 py-2 rounded-xl bg-slate-900 group-hover:bg-amber-400 text-white group-hover:text-slate-950 font-bold text-xs transition inline-flex items-center gap-1.5">
                      <BilingualText de="Modul öffnen" ru="Открыть" /> →
                    </span>
                  </div>
                </div>
              ) : (
                <div className="pt-3 border-t border-slate-200/80 text-xs text-slate-400 font-medium">
                  <BilingualText
                    de="Inhalte werden in Kürze ergänzt"
                    ru="Материалы модуля будут добавлены позже"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
