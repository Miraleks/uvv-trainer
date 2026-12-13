import { useState } from 'react';
import type {
  BlitzOption,
  BlitzQuestion,
  BlitzTestAttempt,
  MistakeRecord,
} from '../../types/trainer';
import { fisherYatesShuffle } from '../../utils/shuffle';
import { BilingualText, RuOnly } from '../common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../common/FeedbackBanner';

interface ShuffledBlitzQuestion extends BlitzQuestion {
  shuffledOptions: BlitzOption[];
}

interface BlitzSessionState {
  active: boolean;
  questions: ShuffledBlitzQuestion[];
  index: number;
  score: number;
  criticalErrors: number;
  selectedOptionIndex: number | null;
  feedback: FeedbackState | null;
}

interface BlitzTestViewProps {
  questions: BlitzQuestion[];
  pagesCount: number;
  onRecordCorrectAttempt: () => void;
  onRecordMistake: (mistake: MistakeRecord) => void;
  onRecordBlitzAttempt: (attempt: Omit<BlitzTestAttempt, 'id' | 'timestamp'>) => void;
  onClearMistake: (id: string) => void;
  onGoToMistakes: () => void;
}

const INITIAL_SESSION: BlitzSessionState = {
  active: false,
  questions: [],
  index: 0,
  score: 0,
  criticalErrors: 0,
  selectedOptionIndex: null,
  feedback: null,
};

export function BlitzTestView({
  questions,
  pagesCount,
  onRecordCorrectAttempt,
  onRecordMistake,
  onRecordBlitzAttempt,
  onClearMistake,
  onGoToMistakes,
}: BlitzTestViewProps) {
  const [session, setSession] = useState<BlitzSessionState>(INITIAL_SESSION);

  const testLength = Math.min(10, questions.length);

  if (questions.length === 0) {
    return (
      <section className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center space-y-3">
          <div className="text-3xl">⚡</div>
          <h2 className="text-lg font-extrabold text-slate-900">
            <BilingualText
              de="Noch keine Blitz-Test-Fragen verfügbar"
              ru="Вопросы для блиц-теста пока не добавлены"
            />
          </h2>
        </div>
      </section>
    );
  }

  const startBlitzTest = () => {
    const picked: ShuffledBlitzQuestion[] = fisherYatesShuffle(questions)
      .slice(0, testLength)
      .map((q) => ({
        ...q,
        shuffledOptions: fisherYatesShuffle(q.options),
      }));

    setSession({
      active: true,
      questions: picked,
      index: 0,
      score: 0,
      criticalErrors: 0,
      selectedOptionIndex: null,
      feedback: null,
    });
  };

  const handleAnswer = (optIndex: number) => {
    if (session.selectedOptionIndex !== null) return;

    const currentQ = session.questions[session.index];
    const chosen = currentQ.shuffledOptions[optIndex];
    const isLastQuestion = session.index + 1 >= session.questions.length;

    if (chosen.correct) {
      const nextScore = session.score + 1;
      onClearMistake(currentQ.id);
      onRecordCorrectAttempt();

      if (isLastQuestion) {
        const total = session.questions.length;
        const pct = Math.round((nextScore / total) * 100);
        onRecordBlitzAttempt({
          score: nextScore,
          total,
          pct,
          criticalErrors: session.criticalErrors,
          passed: pct >= 80 && session.criticalErrors === 0,
        });
      }

      setSession((prev) => ({
        ...prev,
        score: prev.score + 1,
        selectedOptionIndex: optIndex,
        feedback: {
          status: 'success',
          de: `Richtig! ${currentQ.expDe}`,
          ru: `Верно! ${currentQ.expRu}`,
        },
      }));
    } else {
      const nextCriticalErrors = currentQ.isBetriebsgefahr
        ? session.criticalErrors + 1
        : session.criticalErrors;
      const rightOpt = currentQ.options.find((opt) => opt.correct);
      onRecordMistake({
        id: currentQ.id,
        page: currentQ.page,
        titleDe: `LZK (Seite ${currentQ.page})`,
        promptDe: currentQ.qDe,
        promptRu: currentQ.qRu,
        correctTextDe: rightOpt ? rightOpt.de : '',
        explanationDe: currentQ.expDe,
        explanationRu: currentQ.expRu,
        isBetriebsgefahr: currentQ.isBetriebsgefahr,
      });

      if (isLastQuestion) {
        const total = session.questions.length;
        const pct = Math.round((session.score / total) * 100);
        onRecordBlitzAttempt({
          score: session.score,
          total,
          pct,
          criticalErrors: nextCriticalErrors,
          passed: pct >= 80 && nextCriticalErrors === 0,
        });
      }

      setSession((prev) => ({
        ...prev,
        criticalErrors: nextCriticalErrors,
        selectedOptionIndex: optIndex,
        feedback: {
          status: 'error',
          de: currentQ.expDe,
          ru: currentQ.expRu,
          isBetriebsgefahr: currentQ.isBetriebsgefahr,
        },
      }));
    }
  };

  const handleNext = () => {
    setSession((prev) => ({
      ...prev,
      index: prev.index + 1,
      selectedOptionIndex: null,
      feedback: null,
    }));
  };

  // Start Screen
  if (!session.active) {
    return (
      <section className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-3xl mx-auto">
            ⚡
          </div>
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              <BilingualText
                de="Schnelltest / Lernzielkontrolle (LZK)"
                ru="Блиц-тест (LZK)"
                separator=" — "
              />
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              {testLength} Zufallsfragen aus allen {pagesCount} Seiten des Arbeitshefts. Kritische
              Fehler werden als <strong>Betriebsgefahr</strong> markiert und im Fehlertraining
              gespeichert.
              <RuOnly className="block mt-1.5">
                {testLength} случайных вопросов из всех {pagesCount} страниц рабочей тетради DEA.
                Ошибки в критически важных правилах помечаются как <strong>Betriebsgefahr</strong>{' '}
                (как на реальной проверке DEA) и автоматически попадают в раздел «Работа над
                ошибками».
              </RuOnly>
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-xs font-semibold text-slate-600">
            <span className="px-3 py-1.5 rounded-xl bg-slate-100">
              <BilingualText de={`📋 ${testLength} Fragen`} ru={`${testLength} вопросов`} />
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-slate-100">
              <BilingualText
                de="🎯 ≥ 80% ohne Betriebsgefahr"
                ru="Проходной балл: ≥ 80% без Betriebsgefahr"
              />
            </span>
          </div>
          <button
            type="button"
            onClick={startBlitzTest}
            className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-extrabold text-sm sm:text-base shadow-md transition cursor-pointer"
          >
            <BilingualText de="LZK starten" ru="Начать блиц-тест" />
          </button>
        </div>
      </section>
    );
  }

  // Results Summary Screen
  if (session.index >= session.questions.length) {
    const total = session.questions.length;
    const pct = Math.round((session.score / total) * 100);
    const passed = pct >= 80 && session.criticalErrors === 0;

    return (
      <section className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 text-center space-y-5">
          <div
            className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto ${
              passed ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
            }`}
          >
            {passed ? '🏆' : '⚠️'}
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900">
              <BilingualText
                de={passed ? 'LZK Bestanden!' : 'LZK Nicht bestanden!'}
                ru={passed ? '(Сдано)' : '(Не сдано)'}
                separator=" "
              />
            </h2>
            <p className="text-sm text-slate-500">
              <BilingualText
                de={`Ergebnis: ${session.score} von ${total} (${pct}%)`}
                ru={`Результат: ${session.score} из ${total} (${pct}%)`}
                separator=" — "
              />
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs text-slate-500 block">
                <BilingualText de="Richtige Antworten" ru="Верных ответов" />
              </span>
              <strong className="text-xl font-extrabold text-emerald-600">
                {session.score} / {total}
              </strong>
            </div>
            <div
              className={`p-3.5 rounded-xl border ${
                session.criticalErrors > 0
                  ? 'bg-rose-50 border-rose-300'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <span className="text-xs text-slate-500 block">
                <BilingualText de="Betriebsgefahr-Fehler" ru="Ошибок Betriebsgefahr" />
              </span>
              <strong
                className={`text-xl font-extrabold ${
                  session.criticalErrors > 0 ? 'text-rose-600' : 'text-slate-800'
                }`}
              >
                {session.criticalErrors}
              </strong>
            </div>
          </div>

          {session.criticalErrors > 0 && (
            <p className="text-xs sm:text-sm text-rose-700 bg-rose-50 p-3.5 rounded-xl border border-rose-200 max-w-lg mx-auto">
              ⚠️ Betriebsgefahr-Fehler führen bei der LZK zum Nichtbestehen — bitte im
              Fehlertraining wiederholen.
              <RuOnly className="block mt-1">
                Как отмечал преподаватель DEA: даже при высоком проценте баллов наличие критических
                ошибок <strong>Betriebsgefahr</strong> приводит к незачёту LZK. Повторите их в
                разделе «Работа над ошибками»!
              </RuOnly>
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={startBlitzTest}
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition cursor-pointer"
            >
              <BilingualText de="Nochmal starten" ru="Пройти ещё раз" />
            </button>
            <button
              type="button"
              onClick={onGoToMistakes}
              className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm transition cursor-pointer"
            >
              <BilingualText de="Fehlertraining" ru="Перейти к ошибкам" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Active Question Screen
  const currentQ = session.questions[session.index];
  const isAnswered = session.selectedOptionIndex !== null;
  const progressPct = (session.index / session.questions.length) * 100;

  return (
    <section className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl p-5 sm:p-7 shadow-sm border border-slate-200 space-y-5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
            <BilingualText
              de={`Frage ${session.index + 1} von ${session.questions.length} • S. ${currentQ.page}`}
              ru={`(Вопрос ${session.index + 1} из ${session.questions.length} • Стр. ${currentQ.page})`}
              separator=" "
            />
          </span>
          {currentQ.isBetriebsgefahr && (
            <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">
              <BilingualText de="⚡ Betriebsgefahr" ru="Критическая тема" separator=" — " />
            </span>
          )}
        </div>

        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-amber-400 transition-all" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
            {currentQ.qDe}
          </h3>
          <RuOnly as="p" className="text-xs sm:text-sm text-slate-500">
            {currentQ.qRu}
          </RuOnly>
        </div>

        <div className="space-y-2.5">
          {currentQ.shuffledOptions.map((opt, idx) => {
            let btnClasses = 'w-full text-left p-4 rounded-xl transition space-y-1 ';

            if (!isAnswered) {
              btnClasses += 'border border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer';
            } else if (opt.correct) {
              btnClasses += 'border-2 border-emerald-500 bg-emerald-50';
            } else if (idx === session.selectedOptionIndex) {
              btnClasses += 'border-2 border-rose-500 bg-rose-50';
            } else {
              btnClasses += 'border border-slate-200 bg-slate-50 opacity-60';
            }

            return (
              <button
                key={`${currentQ.id}-opt-${idx}`}
                type="button"
                disabled={isAnswered}
                onClick={() => handleAnswer(idx)}
                className={btnClasses}
              >
                <p className="text-sm font-bold text-slate-900">{opt.de}</p>
                <RuOnly as="p" className="text-xs text-slate-500">
                  {opt.ru}
                </RuOnly>
              </button>
            );
          })}
        </div>

        <FeedbackBanner feedback={session.feedback} className="p-4" />

        {isAnswered && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition cursor-pointer"
            >
              <BilingualText
                de={
                  session.index + 1 >= session.questions.length
                    ? 'Ergebnis anzeigen →'
                    : 'Nächste Frage →'
                }
                ru={
                  session.index + 1 >= session.questions.length
                    ? 'Показать результат'
                    : 'Следующий вопрос'
                }
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
