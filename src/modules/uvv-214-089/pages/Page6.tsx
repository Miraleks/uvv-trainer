import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P6_PASSING_TRAIN_TASK,
  P6_STRIPE_OPTIONS,
  P6_TRACK_STRIPES,
} from '../workbookQuestions';
import {
  BilingualText,
  formatOptionLabel,
  formatPlaceholder,
} from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { MultiSelectTask } from '../../../components/common/MultiSelectTask';
import { TaskCard } from '../../../components/common/TaskCard';
import { TrackStripe } from '../svg/TrackStripes';
import { PageBanner } from '../../../components/common/PageBanner';

export function Page6() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();
  const [stripeAnswers, setStripeAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const handleCheckStripes = () => {
    setChecked(true);
    const allOk = P6_TRACK_STRIPES.every((st) => stripeAnswers[st.id] === st.ans);

    if (allOk) {
      setFeedback({
        status: 'success',
        de: 'Richtig! Alle 5 Gefahrenanstriche und Signale (Gelb-schwarz, Orange-weiß, Rot-weiß, Ne 8, So 13) sind korrekt.',
        ru: 'Отлично! Жёлто-чёрная штриховка (< 0,5 м), оранжево-белая, красно-белая, Ne 8 (белая) и бывший So 13 (оранжевая) определены верно.',
      });
      onTaskSolved('p6_t2');
      onClearMistake('p6_t2');
      onShowToast('Warnfarben gelöst!', 'Предупреждающая окраска выполнена!');
    } else {
      setFeedback({
        status: 'error',
        de: 'Bitte prüfen: 1. Gelb-schwarz (< 0,5 m Engstelle), 2. Orange-weiß, 3. Rot-weiß, 4. Ne 8 (weiß), 5. So 13 (orange).',
        ru: 'Проверьте выделенные пункты: 1. Жёлто-чёрная (< 0,5 м Engstelle), 2. Оранжево-белая (препятствие/опасная зона), 3. Красно-белая (ограждение/запретная зона), 4. Белая полоса (Ne 8), 5. Оранжевая полоса (бывш. So 13).',
        isBetriebsgefahr: true,
      });
      onRecordMistake({
        id: 'p6_t2',
        page: 6,
        titleDe: 'Warnfarben im Gleisbereich',
        promptDe: '5 Gefahrenanstriche am Gleis zuordnen',
        promptRu: 'Предупреждающая окраска у путей (стр. 6)',
        correctTextDe:
          'Gelb-schwarz (< 0,5 m) | Orange-weiß | Rot-weiß | Weiß (Ne 8) | Orange (So 13)',
        explanationDe:
          'Gelb-schwarz kennzeichnet Engstellen unter 0,5 m; Ne 8 weiß und So 13 orange kennzeichnen feste Gegenstände mit geringem Gleisabstand.',
        explanationRu:
          'Жёлто-чёрная штриховка — зазор < 0,5 м (смертельно опасно); Ne 8 — белая окраска; So 13 — оранжевая окраска.',
        isBetriebsgefahr: true,
      });
    }
  };

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[5]} />

      <MultiSelectTask
        config={P6_PASSING_TRAIN_TASK}
        isSolved={Boolean(solvedTasks.p6_t1)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

      <TaskCard
        titleDe="6.2 Warnfarben im Gleisbereich zuordnen"
        subtitleRu="Определите значение каждой из 5 цветовых маркировок рядом с габаритом локомотива (стр. 6 тетради)"
        isSolved={Boolean(solvedTasks.p6_t2)}
      >
        <div className="space-y-3">
          {P6_TRACK_STRIPES.map((st) => {
            const val = stripeAnswers[st.id] ?? '';
            const isRight = val === st.ans;
            const borderClass = !checked
              ? 'border border-slate-300 bg-white'
              : isRight
                ? 'border-2 border-emerald-500 bg-emerald-50'
                : 'border-2 border-rose-500 bg-rose-50';

            return (
              <div
                key={st.id}
                className="flex flex-col sm:flex-row items-center gap-3.5 p-3 rounded-xl border border-slate-200 bg-slate-50"
              >
                <TrackStripe type={st.svg} />
                <div className="flex-1 w-full space-y-1">
                  <span className="text-xs font-bold text-slate-700">{st.labelDe}</span>
                  <select
                    value={val}
                    onChange={(e) =>
                      setStripeAnswers((prev) => ({ ...prev, [st.id]: e.target.value }))
                    }
                    className={`w-full px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 ${borderClass}`}
                  >
                    <option value="">
                      {formatPlaceholder(
                        isBilingual,
                        '-- Wählen --',
                        'Выберите значение маркировки'
                      )}
                    </option>
                    {P6_STRIPE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {formatOptionLabel(isBilingual, opt)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>

        <FeedbackBanner feedback={feedback} />

        <button
          type="button"
          onClick={handleCheckStripes}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить маркировку" />
        </button>
      </TaskCard>
    </div>
  );
}
