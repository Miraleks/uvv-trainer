import { useState } from 'react';
import type { MistakeRecord, MultiSelectTaskConfig } from '../../types/trainer';
import { BilingualText, RuOnly } from './BilingualText';
import { FeedbackBanner, type FeedbackState } from './FeedbackBanner';
import { TaskCard } from './TaskCard';

interface MultiSelectTaskProps {
  config: MultiSelectTaskConfig;
  isSolved: boolean;
  onTaskSolved: (taskId: string) => void;
  onRecordMistake: (mistake: MistakeRecord) => void;
  onClearMistake: (id: string) => void;
  onShowToast: (de: string, ru?: string, icon?: string) => void;
}

export function MultiSelectTask({
  config,
  isSolved,
  onTaskSolved,
  onRecordMistake,
  onClearMistake,
  onShowToast,
}: MultiSelectTaskProps) {
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [checked, setChecked] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const toggleOption = (id: string) => {
    setSelectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCheck = () => {
    setChecked(true);
    const allMatch = config.options.every((opt) => Boolean(selectedIds[opt.id]) === opt.ok);

    if (allMatch) {
      setFeedback({
        status: 'success',
        de: `Richtig! ${config.expDe}`,
        ru: `Верно! ${config.expRu}`,
      });
      onTaskSolved(config.taskId);
      onClearMistake(config.taskId);
      onShowToast('Aufgabe gelöst!', 'Задание выполнено!');
    } else {
      setFeedback({
        status: 'error',
        de: `Nicht ganz richtig. ${config.expDe}`,
        ru: `Есть неточности. ${config.expRu}`,
        isBetriebsgefahr: config.isBetriebsgefahr,
      });
      onRecordMistake({
        id: config.taskId,
        page: config.page,
        titleDe: config.mistakeTitleDe,
        promptDe: config.mistakeTitleDe,
        promptRu: 'Множественный выбор в рабочей тетради',
        correctTextDe: 'Alle zutreffenden Sicherheitsregeln beachten',
        explanationDe: config.expDe,
        explanationRu: config.expRu,
        isBetriebsgefahr: Boolean(config.isBetriebsgefahr),
      });
    }
  };

  const getOptionClasses = (isChecked: boolean, shouldBeChecked: boolean): string => {
    const base = 'flex items-start gap-3 p-3.5 rounded-xl cursor-pointer transition';
    if (!checked) {
      return `${base} border border-slate-200 bg-slate-50 hover:bg-slate-100`;
    }
    if (isChecked === shouldBeChecked) {
      return shouldBeChecked
        ? `${base} border-2 border-emerald-400 bg-emerald-50/50`
        : `${base} border border-slate-200 bg-slate-50 opacity-75`;
    }
    return `${base} border-2 border-rose-400 bg-rose-50/50`;
  };

  const gridClass =
    config.columns === 2 ? 'grid grid-cols-1 md:grid-cols-2 gap-2.5' : 'space-y-2.5';

  return (
    <TaskCard
      titleDe={config.titleDe}
      subtitleRu={config.subtitleRu}
      badgeDe={config.badgeDe}
      isSolved={isSolved}
    >
      <div className={gridClass}>
        {config.options.map((opt) => {
          const isChecked = Boolean(selectedIds[opt.id]);
          return (
            <label key={opt.id} className={getOptionClasses(isChecked, opt.ok)}>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggleOption(opt.id)}
                className="mt-1 w-4 h-4 rounded accent-slate-900 shrink-0"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">{opt.de}</p>
                <RuOnly as="p" className="text-xs text-slate-500 mt-0.5">
                  {opt.ru}
                </RuOnly>
              </div>
            </label>
          );
        })}
      </div>

      <FeedbackBanner feedback={feedback} />

      <button
        type="button"
        onClick={handleCheck}
        className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
      >
        <BilingualText de="Prüfen" ru="Проверить" />
      </button>
    </TaskCard>
  );
}
