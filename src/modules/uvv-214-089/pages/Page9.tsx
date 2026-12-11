import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P9_ARBZG_A_OPTIONS,
  P9_ARBZG_B_OPTIONS,
  P9_ARBZG_C_OPTIONS,
  P9_INCIDENTS_TASK,
} from '../workbookQuestions';
import { BilingualText, formatPlaceholder, RuOnly } from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { MultiSelectTask } from '../../../components/common/MultiSelectTask';
import { TaskCard } from '../../../components/common/TaskCard';
import { PageBanner } from '../../../components/common/PageBanner';

export function Page9() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();
  const [arbA, setArbA] = useState('');
  const [arbB, setArbB] = useState('');
  const [arbC, setArbC] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const handleCheckArbzg = () => {
    if (arbA === '45' && arbB === 'split15' && arbC === 'no11') {
      setFeedback({
        status: 'success',
        de: 'Richtig! Bei mehr als 9 Std. Arbeitszeit mind. 45 Min. Pause (am Stück oder in Abschnitten von mind. 15 Min.); 10,5 Std. Ruhezeit sind grundsätzlich kürzer als die gesetzlichen 11 Std. nach § 5 Abs. 1 ArbZG.',
        ru: 'Верно! При смене 10,5 ч (> 9 ч) положен перерыв минимум 45 минут (целиком или частями по ≥ 15 мин). Отдых с 20:30 до 07:00 составляет 10 ч 30 мин, что меньше обязательных 11 часов по § 5 Abs. 1 ArbZG (без специального тарифного/законного исключения с компенсацией заступать в 07:00 нельзя).',
      });
      onTaskSolved('p9_t2');
      onClearMistake('p9_t2');
      onShowToast('ArbZG gelöst!', 'Задача по ArbZG решена верно!');
    } else {
      setFeedback({
        status: 'error',
        de: 'ArbZG prüfen: > 9 Std. = mind. 45 Min. Pause (mind. 15 Min. Abschnitte); Ruhezeit nach § 5 Abs. 1 ArbZG grundsätzlich mind. 11 Std.',
        ru: 'Проверьте расчёт по ArbZG: a) > 9 часов работы = 45 мин перерыва; b) целиком или частями не менее 15 мин; c) 10,5 ч отдыха < 11 ч нормы (§ 5 ArbZG) — по общему правилу недостаточно.',
      });
      onRecordMistake({
        id: 'p9_t2',
        page: 9,
        titleDe: 'Fallaufgabe Arbeitszeitgesetz (ArbZG)',
        promptDe: 'Montag 10:00–20:30 (10,5 Std.), Dienstag Beginn 07:00 Uhr',
        promptRu: 'Расчёт перерыва и междусменного отдыха по ArbZG (стр. 9)',
        correctTextDe:
          'a) 45 Min. Pause | b) Abschnitte von mind. 15 Min. | c) 10,5 Std. < 11 Std. Ruhezeit (nicht ausreichend)',
        explanationDe:
          'Über 9 Std. Arbeitszeit erfordern mind. 45 Min. Pause (Abschnitte ab 15 Min.); die Ruhezeit beträgt nach § 5 ArbZG grundsätzlich mind. 11 Std.',
        explanationRu:
          'Свыше 9 ч работы — минимум 45 мин перерыва (от 15 мин частями); отдых между сменами должен быть не менее 11 часов.',
        isBetriebsgefahr: false,
      });
    }
  };

  const placeholder = formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите ответ');

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[8]} />

      <MultiSelectTask
        config={P9_INCIDENTS_TASK}
        isSolved={Boolean(solvedTasks.p9_t1)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

      <TaskCard
        titleDe="9.2 Fallaufgabe Arbeitszeitgesetz (ArbZG §§ 4, 5)"
        subtitleRu="Понедельник: 10:00–20:00 + 30 мин из-за сбоя (итого до 20:30 = 10,5 ч). Вторник: начало смены в 07:00."
        isSolved={Boolean(solvedTasks.p9_t2)}
      >
        {/* Visual timeline summary */}
        <div className="p-3.5 rounded-xl bg-slate-900 text-white grid grid-cols-1 sm:grid-cols-3 gap-2 text-center text-xs">
          <div className="p-2 rounded-lg bg-slate-800">
            <span className="text-slate-400 block">
              <BilingualText de="Montag (Schicht)" ru="Понедельник" />
            </span>
            <strong className="text-amber-400 text-sm">10:00 – 20:30 (10,5 Std.)</strong>
          </div>
          <div className="p-2 rounded-lg bg-slate-800">
            <span className="text-slate-400 block">
              <BilingualText de="Ruhezeit" ru="Междусменный отдых" />
            </span>
            <strong className="text-sky-400 text-sm">20:30 → 07:00 (10 Std. 30 Min.)</strong>
          </div>
          <div className="p-2 rounded-lg bg-slate-800">
            <span className="text-slate-400 block">
              <BilingualText de="ArbZG § 5" ru="Норма отдыха" />
            </span>
            <strong className="text-emerald-400 text-sm">Mind. 11 Std. (ohne Ausn.)</strong>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">
              a) Wie viel Pause steht Ihnen am Montag mindestens zu?
              <RuOnly className="font-normal text-slate-500"> (Сколько перерыва положено?)</RuOnly>
            </label>
            <select
              value={arbA}
              onChange={(e) => setArbA(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
            >
              <option value="">{placeholder}</option>
              {P9_ARBZG_A_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.de}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">
              b) Welche Form sollte/n die Pause/n haben?
              <RuOnly className="font-normal text-slate-500"> (Форма перерыва)</RuOnly>
            </label>
            <select
              value={arbB}
              onChange={(e) => setArbB(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
            >
              <option value="">{placeholder}</option>
              {P9_ARBZG_B_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.de}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">
              c) Ist der Übergang (10,5 Std.) ausreichend, um am Dienstag um 07:00 Uhr den Dienst anzutreten?
              <RuOnly className="font-normal text-slate-500"> (Достаточен ли отдых?)</RuOnly>
            </label>
            <select
              value={arbC}
              onChange={(e) => setArbC(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
            >
              <option value="">{placeholder}</option>
              {P9_ARBZG_C_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.de}
                </option>
              ))}
            </select>
          </div>
        </div>

        <FeedbackBanner feedback={feedback} />

        <button
          type="button"
          onClick={handleCheckArbzg}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить задачу ArbZG" />
        </button>
      </TaskCard>
    </div>
  );
}
