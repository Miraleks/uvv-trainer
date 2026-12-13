import { useState } from 'react';
import type { JaNeinAnswer, JaNeinQuestion, MistakeRecord } from '../../types/trainer';
import { BilingualText, RuOnly } from './BilingualText';
import { FeedbackBanner, type FeedbackState } from './FeedbackBanner';
import { TaskCard } from './TaskCard';

interface JaNeinSectionProps {
  taskId: string;
  page: number;
  titleDe: string;
  titleRu: string;
  items: JaNeinQuestion[];
  isSolved: boolean;
  onRecordCorrectAttempt?: () => void;
  onTaskSolved: (taskId: string, options?: { skipAttemptCount?: boolean }) => void;
  onRecordMistake: (mistake: MistakeRecord) => void;
  onClearMistake: (id: string) => void;
  onShowToast: (de: string, ru?: string, icon?: string) => void;
}

interface SummaryState {
  tone: 'warning' | 'success' | 'error';
  de: string;
  ru: string;
}

export function JaNeinSection({
  taskId,
  page,
  titleDe,
  titleRu,
  items,
  isSolved,
  onRecordCorrectAttempt,
  onTaskSolved,
  onRecordMistake,
  onClearMistake,
  onShowToast,
}: JaNeinSectionProps) {
  const [answers, setAnswers] = useState<Record<string, JaNeinAnswer>>({});
  const [rowFeedback, setRowFeedback] = useState<Record<string, FeedbackState>>({});
  const [summary, setSummary] = useState<SummaryState | null>(null);

  const handleSelect = (questionId: string, value: JaNeinAnswer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleCheck = () => {
    const nextFeedback: Record<string, FeedbackState> = {};
    let correctCount = 0;
    let answeredCount = 0;

    items.forEach((item) => {
      const chosen = answers[item.id];
      if (!chosen) {
        nextFeedback[item.id] = {
          status: 'warning',
          de: 'Bitte Ja oder Nein wählen.',
          ru: 'Выберите Ja или Nein.',
        };
        return;
      }

      answeredCount++;
      const isRight = chosen === item.ans;

      if (isRight) {
        correctCount++;
        nextFeedback[item.id] = {
          status: 'success',
          de: item.expDe,
          ru: item.expRu,
        };
        onClearMistake(item.id);
        onRecordCorrectAttempt?.();
      } else {
        nextFeedback[item.id] = {
          status: 'error',
          de: item.expDe,
          ru: item.expRu,
          isBetriebsgefahr: item.isBetriebsgefahr,
        };
        onRecordMistake({
          id: item.id,
          page,
          titleDe,
          promptDe: item.de,
          promptRu: item.ru,
          correctTextDe: `Richtige Antwort: ${item.ans.toUpperCase()}`,
          explanationDe: item.expDe,
          explanationRu: item.expRu,
          isBetriebsgefahr: item.isBetriebsgefahr,
        });
      }
    });

    setRowFeedback(nextFeedback);

    if (answeredCount < items.length) {
      setSummary({
        tone: 'warning',
        de: `Bitte alle Fragen beantworten (${answeredCount}/${items.length})`,
        ru: `Ответьте на все пункты (${answeredCount}/${items.length})`,
      });
      return;
    }

    if (correctCount === items.length) {
      setSummary({
        tone: 'success',
        de: `Sehr gut! Alle ${correctCount}/${items.length} richtig.`,
        ru: `Отлично! Все ${correctCount}/${items.length} верно.`,
      });
      onTaskSolved(taskId, { skipAttemptCount: Boolean(onRecordCorrectAttempt) });
      onShowToast('Aufgabe fehlerfrei gelöst!', 'Задание выполнено!');
    } else {
      setSummary({
        tone: 'error',
        de: `Richtig: ${correctCount} von ${items.length}.`,
        ru: `Верно: ${correctCount} из ${items.length}. Ошибки добавлены в тренажёр.`,
      });
    }
  };

  const getRowBorderClasses = (fb?: FeedbackState): string => {
    if (!fb) return 'border border-slate-200 bg-slate-50/70';
    if (fb.status === 'success') return 'border-2 border-emerald-400 bg-emerald-50/40';
    if (fb.status === 'error') return 'border-2 border-rose-400 bg-rose-50/50';
    return 'border border-amber-400 bg-amber-50/40';
  };

  const summaryToneClasses: Record<SummaryState['tone'], string> = {
    warning: 'text-amber-700',
    success: 'text-emerald-700',
    error: 'text-rose-700',
  };

  return (
    <TaskCard titleDe={titleDe} subtitleRu={titleRu} isSolved={isSolved}>
      <div className="space-y-3">
        {items.map((item, idx) => {
          const fb = rowFeedback[item.id];
          const chosen = answers[item.id];

          return (
            <div
              key={item.id}
              className={`p-3.5 sm:p-4 rounded-xl space-y-2.5 transition-all ${getRowBorderClasses(fb)}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 flex-1">
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                      {item.de}
                    </p>
                  </div>
                  <RuOnly as="p" className="text-xs sm:text-sm text-slate-500 pl-7">
                    {item.ru}
                  </RuOnly>
                </div>

                <div className="flex items-center gap-2 pl-7 sm:pl-0 shrink-0">
                  {(['ja', 'nein'] as const).map((val) => {
                    const isSelected = chosen === val;
                    return (
                      <label key={val} className="cursor-pointer">
                        <input
                          type="radio"
                          name={item.id}
                          value={val}
                          checked={isSelected}
                          onChange={() => handleSelect(item.id, val)}
                          className="sr-only"
                        />
                        <span
                          className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition inline-block ${
                            isSelected
                              ? 'bg-slate-900 text-amber-400 border-slate-900'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {val === 'ja' ? 'Ja' : 'Nein'}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {fb && <FeedbackBanner feedback={fb} className="p-3" />}
            </div>
          );
        })}
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleCheck}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить ответы" />
        </button>

        {summary && (
          <span className={`text-xs sm:text-sm font-bold ${summaryToneClasses[summary.tone]}`}>
            <BilingualText de={summary.de} ru={summary.ru} separator=" — " />
          </span>
        )}
      </div>
    </TaskCard>
  );
}
