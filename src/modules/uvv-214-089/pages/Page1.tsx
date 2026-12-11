import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P1_GAP_FILLS,
  P1_JA_NEIN,
  P1_LOCAL_INSTRUCTION_TASK,
} from '../workbookQuestions';
import { BilingualText, formatPlaceholder, RuOnly } from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { JaNeinSection } from '../../../components/common/JaNeinSection';
import { MultiSelectTask } from '../../../components/common/MultiSelectTask';
import { TaskCard } from '../../../components/common/TaskCard';
import { PageBanner } from '../../../components/common/PageBanner';

export function Page1() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();
  const [gaps, setGaps] = useState({ gap1: '', gap2: '', gap3: '', gap4: '' });
  const [gapFeedback, setGapFeedback] = useState<FeedbackState | null>(null);

  const handleCheckGaps = () => {
    const isAllCorrect =
      gaps.gap1 === P1_GAP_FILLS.gap1.correctValue &&
      gaps.gap2 === P1_GAP_FILLS.gap2.correctValue &&
      gaps.gap3 === P1_GAP_FILLS.gap3.correctValue &&
      gaps.gap4 === P1_GAP_FILLS.gap4.correctValue;

    if (isAllCorrect) {
      setGapFeedback({
        status: 'success',
        de: 'Richtig! verpflichtet → Arbeitsunfällen und Gesundheitsgefahren → Erste Hilfe → verhüten / melden.',
        ru: 'Отлично! Текст восстановлен полностью: verpflichtet -> Arbeitsunfällen und Gesundheitsgefahren -> Erste Hilfe -> verhüten / melden.',
      });
      onTaskSolved('p1_t3');
      onClearMistake('p1_t3');
      onShowToast('Lückentext gelöst!', 'Текст восстановлен верно!');
    } else {
      setGapFeedback({
        status: 'error',
        de: 'Bitte Auswahl prüfen: verpflichtet, Arbeitsunfällen und Gesundheitsgefahren, Erste Hilfe, verhüten / melden.',
        ru: 'Проверьте выбранные слова: сотрудник ОБЯЗАН (verpflichtet) предотвращать несчастные случаи (Arbeitsunfällen), оказывать первую помощь (Erste Hilfe) и предотвращать/сообщать об опасностях (verhüten).',
      });
      onRecordMistake({
        id: 'p1_t3',
        page: 1,
        titleDe: 'Mitwirkungs- & Unterstützungspflicht (Lückentext)',
        promptDe:
          'Als Mitarbeiter sind Sie ___ an der Verhütung von ___ mitzuwirken und müssen ___ leisten.',
        promptRu: 'Обязанность содействия и поддержки (стр. 1)',
        correctTextDe:
          'verpflichtet / Arbeitsunfällen und Gesundheitsgefahren / Erste Hilfe / verhüten',
        explanationDe:
          'Beschäftigte sind verpflichtet, zur Verhütung von Arbeitsunfällen mitzuwirken, Erste Hilfe zu leisten und Gefahren zu verhüten/melden.',
        explanationRu:
          'Работники обязаны содействовать предотвращению производственных травм, оказывать первую помощь и предупреждать об опасностях.',
        isBetriebsgefahr: false,
      });
    }
  };

  const gapPlaceholder = formatPlaceholder(isBilingual, '[wählen...]', '[выберите...]');

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[0]} />

      <JaNeinSection
        taskId="p1_t1"
        page={1}
        titleDe="1.1 Dienstfähigkeit (Ja / Nein)"
        titleRu="Отметьте верные и неверные утверждения о годности к службе"
        items={P1_JA_NEIN}
        isSolved={Boolean(solvedTasks.p1_t1)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

      <MultiSelectTask
        config={P1_LOCAL_INSTRUCTION_TASK}
        isSolved={Boolean(solvedTasks.p1_t2)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

      <TaskCard
        titleDe="1.3 Mitwirkungs- & Unterstützungspflicht (Lückentext)"
        subtitleRu="Восстановите стёртый текст из рабочей тетради об обязанности содействия безопасности (DGUV 4.4)"
        isSolved={Boolean(solvedTasks.p1_t3)}
      >
        <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 text-sm sm:text-base leading-loose text-slate-900 font-medium">
          „Als Mitarbeiter im Bahnbetrieb sind Sie
          <select
            value={gaps.gap1}
            onChange={(e) => setGaps((prev) => ({ ...prev, gap1: e.target.value }))}
            className="mx-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-bold text-slate-900"
          >
            <option value="">{gapPlaceholder}</option>
            {P1_GAP_FILLS.gap1.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          , an der Verhütung von
          <select
            value={gaps.gap2}
            onChange={(e) => setGaps((prev) => ({ ...prev, gap2: e.target.value }))}
            className="mx-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-bold text-slate-900"
          >
            <option value="">{gapPlaceholder}</option>
            {P1_GAP_FILLS.gap2.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>{' '}
          mitzuwirken und müssen, wenn nötig,
          <select
            value={gaps.gap3}
            onChange={(e) => setGaps((prev) => ({ ...prev, gap3: e.target.value }))}
            className="mx-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-bold text-slate-900"
          >
            <option value="">{gapPlaceholder}</option>
            {P1_GAP_FILLS.gap3.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>{' '}
          leisten sowie Gefahren
          <select
            value={gaps.gap4}
            onChange={(e) => setGaps((prev) => ({ ...prev, gap4: e.target.value }))}
            className="mx-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white font-bold text-slate-900"
          >
            <option value="">{gapPlaceholder}</option>
            {P1_GAP_FILLS.gap4.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          .“
        </div>

        <RuOnly as="p" className="text-xs text-slate-500">
          Перевод: «Как работник железнодорожного транспорта вы обязаны (verpflichtet) содействовать
          предотвращению производственных несчастных случаев и угроз здоровью, при необходимости
          оказывать первую помощь (Erste Hilfe) и предотвращать/сообщать об опасностях».
        </RuOnly>

        <FeedbackBanner feedback={gapFeedback} />

        <button
          type="button"
          onClick={handleCheckGaps}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить текст" />
        </button>
      </TaskCard>
    </div>
  );
}
