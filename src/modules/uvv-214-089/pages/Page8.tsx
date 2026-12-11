import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P8_CATENARY_ROOF_TASK,
  P8_OVERHEAD_DISTANCES,
  P8_SHOCK_OPTIONS,
} from '../workbookQuestions';
import { BilingualText, formatPlaceholder, RuOnly } from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { MultiSelectTask } from '../../../components/common/MultiSelectTask';
import { TaskCard } from '../../../components/common/TaskCard';
import { PageBanner } from '../../../components/common/PageBanner';

export function Page8() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();

  // Task 8.1: Electric shock
  const [shockVal, setShockVal] = useState('');
  const [shockFeedback, setShockFeedback] = useState<FeedbackState | null>(null);

  // Task 8.2: Overhead line distances
  const [distAnswers, setDistAnswers] = useState<Record<string, string>>({});
  const [distChecked, setDistChecked] = useState(false);
  const [distFeedback, setDistFeedback] = useState<FeedbackState | null>(null);

  const handleCheckShock = () => {
    if (shockVal === 'ok') {
      setShockFeedback({
        status: 'success',
        de: 'Richtig! Nach einem Stromschlag immer sofort den Durchgangsarzt (D-Arzt) aufsuchen (Gefahr verzögerter Herzrhythmusstörungen) sowie Steckdose sichern und Verbandbuch führen.',
        ru: 'Верно! После любого удара электрическим током обязателен немедленный осмотр у Durchgangsarzt (D-Arzt) (даже при хорошем самочувствии возможны скрытые нарушения ритма сердца), а также обесточивание/блокировка неисправной розетки.',
      });
      onTaskSolved('p8_t1');
      onClearMistake('p8_t1');
      onShowToast('Elektrosicherheit korrekt!', 'Электробезопасность: верно!');
    } else {
      setShockFeedback({
        status: 'error',
        de: 'Nach einem Stromschlag reicht ein Eintrag ins Verbandbuch nicht aus — unbedingt zum Durchgangsarzt (D-Arzt)!',
        ru: 'Опасно! После удара током одной записи в журнале недостаточно — обязательно нужно обратиться к врачу Durchgangsarzt (D-Arzt).',
        isBetriebsgefahr: true,
      });
      onRecordMistake({
        id: 'p8_t1',
        page: 8,
        titleDe: 'Stromschlag an defekter Steckdose',
        promptDe: 'Arztbesuch nach Stromschlag bei Wohlbefinden?',
        promptRu: 'Визит к врачу после удара током (стр. 8)',
        correctTextDe: 'Unbedingt Durchgangsarzt (D-Arzt) aufsuchen!',
        explanationDe:
          'Nach jedem Stromschlag ist ein Durchgangsarzt (D-Arzt) wegen möglicher Herzrhythmusstörungen aufzusuchen.',
        explanationRu:
          'После любого электроинцидента обязателен визит к D-Arzt из-за риска отсроченных нарушений работы сердца.',
        isBetriebsgefahr: true,
      });
    }
  };

  const handleCheckDistances = () => {
    setDistChecked(true);
    const allOk = P8_OVERHEAD_DISTANCES.every((item) => distAnswers[item.id] === item.ans);

    if (allOk) {
      setDistFeedback({
        status: 'success',
        de: 'Richtig! Intakte Oberleitung: 1,5 m / 3,0 m; herabhängende/gerissene Oberleitung: 10 m / 20 m.',
        ru: 'Точно! Исправная КС: 1,5 м (обученные) / 3,0 м (необученные). Оборванный провод: 10 м (обученные) / 20 м (необученные).',
      });
      onTaskSolved('p8_t2');
      onClearMistake('p8_t2');
      onShowToast('Schutzabstände gelöst!', 'Дистанции до КС выполнены!');
    } else {
      setDistFeedback({
        status: 'error',
        de: 'Abstände prüfen: intakt 1,5 m / 3,0 m; gerissen/herabhängend 10 m / 20 m.',
        ru: 'Проверьте выделенные цифры: исправная КС — 1,5 м / 3,0 м; упавший/оборванный провод — 10 м / 20 м.',
        isBetriebsgefahr: true,
      });
      onRecordMistake({
        id: 'p8_t2',
        page: 8,
        titleDe: 'Mindestabstände zur Oberleitung',
        promptDe: 'Schutzabstände zu intakter und gerissener Oberleitung',
        promptRu: 'Дистанции до контактной сети (стр. 8)',
        correctTextDe: 'Intakt: 1,5 m / 3,0 m | Gerissen: 10 m / 20 m',
        explanationDe:
          'Intakte Oberleitung: 1,5 m (unterwiesen) / 3,0 m (nicht unterwiesen); herabhängend/gerissen: 10 m / 20 m.',
        explanationRu:
          'До исправной контактной сети: 1,5 м (обученный персонал) и 3,0 м (необученный). До оборванного провода: 10 м и 20 м.',
        isBetriebsgefahr: true,
      });
    }
  };

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[7]} />

      <TaskCard
        titleDe="8.1 Stromschlag an einer defekten Steckdose (trotz Wohlbefinden)"
        subtitleRu="Вы получили удар током от неисправной розетки, но после короткого испуга чувствуете себя отлично. Достаточно ли записи в журнале?"
        isSolved={Boolean(solvedTasks.p8_t1)}
      >
        <select
          value={shockVal}
          onChange={(e) => setShockVal(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
        >
          <option value="">
            {formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите правильный ответ')}
          </option>
          {P8_SHOCK_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.de}
            </option>
          ))}
        </select>

        <FeedbackBanner feedback={shockFeedback} />

        <button
          type="button"
          onClick={handleCheckShock}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить" />
        </button>
      </TaskCard>

      <TaskCard
        titleDe="8.2 Mindestabstände zur Oberleitung (15 kV AC)"
        subtitleRu="Заполните все 4 значения защитных расстояний до контактной сети (DGUV 7.2)"
        isSolved={Boolean(solvedTasks.p8_t2)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {P8_OVERHEAD_DISTANCES.map((item) => {
            const val = distAnswers[item.id] ?? '';
            const isRight = val === item.ans;
            const borderClass = !distChecked
              ? 'border border-slate-300 bg-white'
              : isRight
                ? 'border-2 border-emerald-500 bg-emerald-50'
                : 'border-2 border-rose-500 bg-rose-50';

            return (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
              >
                <label className="text-xs font-bold text-slate-700 block">
                  {item.labelDe}
                  <RuOnly> {item.labelRu}</RuOnly>:
                </label>
                <select
                  value={val}
                  onChange={(e) =>
                    setDistAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  className={`w-full px-3 py-2 rounded-lg text-sm font-bold ${borderClass}`}
                >
                  <option value="">
                    {formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите')}
                  </option>
                  {item.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        <FeedbackBanner feedback={distFeedback} />

        <button
          type="button"
          onClick={handleCheckDistances}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить расстояния" />
        </button>
      </TaskCard>

      <MultiSelectTask
        config={P8_CATENARY_ROOF_TASK}
        isSolved={Boolean(solvedTasks.p8_t3)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />
    </div>
  );
}
