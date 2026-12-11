import type { MistakeRecord } from '../../types/trainer';
import { BilingualText, RuOnly } from '../common/BilingualText';

interface MistakesViewProps {
  mistakes: MistakeRecord[];
  onMarkLearned: (id: string) => void;
  onClearAll: () => void;
  onGoToPage: (pageNum: number) => void;
  onStartBlitz: () => void;
}

export function MistakesView({
  mistakes,
  onMarkLearned,
  onClearAll,
  onGoToPage,
  onStartBlitz,
}: MistakesViewProps) {
  if (mistakes.length === 0) {
    return (
      <section className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto">
            🎉
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">
            <BilingualText
              de="Keine Fehler gespeichert!"
              ru="Ошибок пока нет!"
              separator=" "
            />
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Fehler aus den Arbeitsheft-Seiten oder dem LZK-Blitztest werden hier automatisch
            gesammelt.
            <RuOnly className="block mt-1.5">
              Все вопросы, в которых вы ошибётесь при прохождении страниц рабочей тетради или
              блиц-теста LZK, будут автоматически сохраняться здесь.
            </RuOnly>
          </p>
          <button
            type="button"
            onClick={onStartBlitz}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-sm transition cursor-pointer"
          >
            <BilingualText de="Blitz-Test starten" ru="Проверить себя в блиц-тесте" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto space-y-4">
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">
            <BilingualText
              de={`Fehlertraining (${mistakes.length})`}
              ru={`Работа над ошибками (${mistakes.length})`}
              separator=" — "
            />
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Schwierige Fragen wiederholen oder zur passenden Seite wechseln.
            <RuOnly className="block mt-0.5">
              Разберите сложные места и отметьте их усвоенными или перейдите к соответствующей
              странице тетради
            </RuOnly>
          </p>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition cursor-pointer"
        >
          <BilingualText de="Liste leeren" ru="Очистить список" />
        </button>
      </div>

      {mistakes.map((mistake) => (
        <div
          key={mistake.id}
          className={`bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 border-l-4 ${
            mistake.isBetriebsgefahr ? 'border-l-rose-600' : 'border-l-amber-400'
          } space-y-3`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-bold">
                <BilingualText de={`S. ${mistake.page}`} ru={`Стр. ${mistake.page}`} />
              </span>
              <span className="text-xs font-bold text-slate-500">{mistake.titleDe}</span>
            </div>
            {mistake.isBetriebsgefahr && (
              <span className="px-2 py-0.5 rounded bg-rose-600 text-white text-[11px] font-extrabold uppercase betriebsgefahr-badge">
                Betriebsgefahr
              </span>
            )}
          </div>

          <div className="space-y-1">
            <p className="text-sm sm:text-base font-bold text-slate-900">{mistake.promptDe}</p>
            {mistake.promptRu && (
              <RuOnly as="p" className="text-xs sm:text-sm text-slate-500">
                {mistake.promptRu}
              </RuOnly>
            )}
          </div>

          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
            <p className="text-xs sm:text-sm font-bold text-emerald-900">
              ✓ {mistake.correctTextDe}
            </p>
            {mistake.explanationDe && (
              <p className="text-xs text-emerald-800">{mistake.explanationDe}</p>
            )}
            {mistake.explanationRu && (
              <RuOnly as="p" className="text-xs text-emerald-800">
                {mistake.explanationRu}
              </RuOnly>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => onGoToPage(mistake.page)}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition cursor-pointer"
            >
              <BilingualText
                de={`Zu S. ${mistake.page} →`}
                ru={`Открыть стр. ${mistake.page}`}
              />
            </button>
            <button
              type="button"
              onClick={() => onMarkLearned(mistake.id)}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer"
            >
              <BilingualText de="Gelernt ✓" ru="Усвоено ✓" />
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
