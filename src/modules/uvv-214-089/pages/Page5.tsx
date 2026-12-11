import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P5_BACKPACK_TASK,
  P5_DIST_BETWEEN_OPTIONS,
  P5_DIST_SIDE_OPTIONS,
  P5_JA_NEIN,
} from '../workbookQuestions';
import {
  BilingualText,
  formatOptionLabel,
  formatPlaceholder,
  RuOnly,
} from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { JaNeinSection } from '../../../components/common/JaNeinSection';
import { MultiSelectTask } from '../../../components/common/MultiSelectTask';
import { TaskCard } from '../../../components/common/TaskCard';
import { PageBanner } from '../../../components/common/PageBanner';

export function Page5() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();
  const [distSide, setDistSide] = useState('');
  const [distBetween, setDistBetween] = useState('');
  const [distFeedback, setDistFeedback] = useState<FeedbackState | null>(null);

  const handleCheckDistances = () => {
    if (distSide === '2m' && distBetween === '5m') {
      setDistFeedback({
        status: 'success',
        de: 'Richtig! Nach DGUV Information 214-089 (5.3): Neben stehenden Fahrzeugen mindestens 2,0 m Abstand; zwischen zwei stehenden Fahrzeugen nur aufrecht ab mindestens 5,0 m Abstand hindurchgehen.',
        ru: 'Точно! По DGUV Information 214-089 (5.3): при переходе пути рядом со стоящим ПС — минимум 2,0 м; между двумя стоящими вагонами проходить в полный рост допускается только при зазоре не менее 5,0 м.',
      });
      onTaskSolved('p5_t2');
      onClearMistake('p5_t2');
      onShowToast('Abstände 2 m & 5 m gelöst!', 'Дистанции 2 м и 5 м освоены!');
    } else {
      setDistFeedback({
        status: 'error',
        de: 'DGUV Information 214-089 (5.3) beachten: Neben stehenden Fahrzeugen mind. 2,0 m; zwischen Fahrzeugen nur aufrecht ab mind. 5,0 m hindurchgehen (Unterkriechen/Durchschwingen unter Puffern verboten!).',
        ru: 'Запомните ключевые нормы DGUV Information 214-089 (5.3): рядом со стоящим ПС — минимум 2,0 м; между двумя стоящими вагонами в полный рост — минимум 5,0 м (пролезать под вагонами и проскакивать под буферами запрещено!).',
        isBetriebsgefahr: true,
      });
      onRecordMistake({
        id: 'p5_t2',
        page: 5,
        titleDe: 'Mindestabstände zu stehenden Fahrzeugen',
        promptDe: 'Abstand beim Überqueren und zwischen zwei Fahrzeugen',
        promptRu: 'Дистанции безопасности до стоящих вагонов (стр. 5)',
        correctTextDe: '2,0 m beim Überqueren | 5,0 m für aufrechtes Hindurchgehen',
        explanationDe:
          'Mindestens 2,0 m beim Überqueren neben stehenden Fahrzeugen und mindestens 5,0 m für aufrechtes Hindurchgehen.',
        explanationRu:
          'Минимум 2,0 м сбоку от стоящего состава и минимум 5,0 м между буферами для прохода в полный рост.',
        isBetriebsgefahr: true,
      });
    }
  };

  const placeholder = formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите');

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[4]} />

      <MultiSelectTask
        config={P5_BACKPACK_TASK}
        isSolved={Boolean(solvedTasks.p5_t1)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

      <TaskCard
        titleDe="5.2 Mindestabstände zu stehenden Fahrzeugen"
        subtitleRu="Выберите точные значения минимальных дистанций безопасности (DGUV 5.3)"
        isSolved={Boolean(solvedTasks.p5_t2)}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <label className="block text-sm font-bold text-slate-900">
              1) Abstand beim Überqueren neben stehenden Fahrzeugen:
              <RuOnly className="block text-xs font-normal text-slate-500 mt-0.5">
                (Дистанция при переходе пути рядом со стоящим составом)
              </RuOnly>
            </label>
            <select
              value={distSide}
              onChange={(e) => setDistSide(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold"
            >
              <option value="">{placeholder}</option>
              {P5_DIST_SIDE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {formatOptionLabel(isBilingual, opt)}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <label className="block text-sm font-bold text-slate-900">
              2) Aufrechtes Hindurchgehen zwischen zwei stehenden Fahrzeugen:
              <RuOnly className="block text-xs font-normal text-slate-500 mt-0.5">
                (Зазор между двумя стоящими вагонами для прохода в полный рост)
              </RuOnly>
            </label>
            <select
              value={distBetween}
              onChange={(e) => setDistBetween(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold"
            >
              <option value="">{placeholder}</option>
              {P5_DIST_BETWEEN_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {formatOptionLabel(isBilingual, opt)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <FeedbackBanner feedback={distFeedback} />

        <button
          type="button"
          onClick={handleCheckDistances}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить дистанции" />
        </button>
      </TaskCard>

      <JaNeinSection
        taskId="p5_t3"
        page={5}
        titleDe="5.3 Auf die andere Seite eines Zuges gelangen (Ja / Nein)"
        titleRu="Внимание на ловушку про 1 м и правила перехода через состав!"
        items={P5_JA_NEIN}
        isSolved={Boolean(solvedTasks.p5_t3)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />
    </div>
  );
}
