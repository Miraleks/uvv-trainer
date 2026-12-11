import { useRef, useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P7_CORRECT_ORDER,
  P7_COUPLING_PARTS,
  P7_ELECTRIC_COUPLING_TASK,
  P7_PART_OPTIONS,
} from '../workbookQuestions';
import type { CouplingStepItem } from '../../../types/trainer';
import {
  BilingualText,
  formatOptionLabel,
  formatPlaceholder,
  RuOnly,
} from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { MultiSelectTask } from '../../../components/common/MultiSelectTask';
import { TaskCard } from '../../../components/common/TaskCard';
import { ScrewCouplingDiagram } from '../svg/ScrewCouplingDiagram';
import { PageBanner } from '../../../components/common/PageBanner';

function shuffleSteps(items: CouplingStepItem[]): CouplingStepItem[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  // Ensure the shuffled list does not accidentally start already solved
  if (copy.every((item, idx) => item.id === items[idx].id) && copy.length > 1) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export function Page7() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();

  // Task 7.1: Screw coupling parts
  const [partAnswers, setPartAnswers] = useState<Record<string, string>>({});
  const [partsChecked, setPartsChecked] = useState(false);
  const [partsFeedback, setPartsFeedback] = useState<FeedbackState | null>(null);
  const [activePartNum, setActivePartNum] = useState<number | null>(null);
  const selectRefs = useRef<Record<number, HTMLSelectElement | null>>({});

  // Task 7.2: Coupling step order
  const [steps, setSteps] = useState<CouplingStepItem[]>(() => shuffleSteps(P7_CORRECT_ORDER));
  const [orderFeedback, setOrderFeedback] = useState<FeedbackState | null>(null);

  const handleSelectDiagramPart = (num: number) => {
    setActivePartNum(num);
    selectRefs.current[num]?.focus();
  };

  const handleCheckParts = () => {
    setPartsChecked(true);
    const allOk = P7_COUPLING_PARTS.every((pt) => partAnswers[pt.id] === pt.ans);

    if (allOk) {
      setPartsFeedback({
        status: 'success',
        de: 'Alle 7 Bauteile der Schraubenkupplung sind richtig benannt!',
        ru: 'Все 7 деталей винтовой сцепки (Schraubenkupplung) подписаны правильно!',
      });
      onTaskSolved('p7_t1');
      onClearMistake('p7_t1');
      onShowToast('Bauteile gelöst!', 'Детали винтовой сцепки освоены!');
    } else {
      setPartsFeedback({
        status: 'error',
        de: 'Bitte prüfen: 1. Kupplungsbolzen, 2. Kupplungslaschen, 3. Spindelkopf, 4. Kupplungsschwengel, 5. Kupplungsspindel, 6. Kupplungsmutter, 7. Kupplungsbügel.',
        ru: 'Проверьте выделенные детали: 1. Kupplungsbolzen, 2. Kupplungslaschen, 3. Spindelkopf, 4. Kupplungsschwengel, 5. Kupplungsspindel, 6. Kupplungsmutter, 7. Kupplungsbügel.',
      });
      onRecordMistake({
        id: 'p7_t1',
        page: 7,
        titleDe: 'Bauteile der Schraubenkupplung',
        promptDe: '7 Bauteile der Schraubenkupplung benennen',
        promptRu: 'Детали винтовой упряжи (стр. 7)',
        correctTextDe:
          '1. Kupplungsbolzen, 2. Kupplungslaschen, 3. Spindelkopf, 4. Kupplungsschwengel, 5. Kupplungsspindel, 6. Kupplungsmutter, 7. Kupplungsbügel',
        explanationDe:
          'Von links nach rechts: Kupplungsbolzen, Kupplungslaschen, Spindelkopf, Kupplungsschwengel, Kupplungsspindel, Kupplungsmutter, Kupplungsbügel.',
        explanationRu:
          'Запомните 7 элементов слева направо: Bolzen -> Laschen -> Spindelkopf -> Schwengel -> Spindel -> Mutter -> Bügel.',
        isBetriebsgefahr: false,
      });
    }
  };

  const moveStep = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= steps.length) return;
    setSteps((prev) => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleResetSteps = () => {
    setSteps(shuffleSteps(P7_CORRECT_ORDER));
    setOrderFeedback(null);
  };

  const handleCheckOrder = () => {
    const isCorrect = steps.every((step, idx) => step.id === P7_CORRECT_ORDER[idx].id);

    if (isCorrect) {
      setOrderFeedback({
        status: 'success',
        de: 'Richtig! Alle 6 Kupplungsschritte stehen in der richtigen Reihenfolge.',
        ru: 'Безупречно! Все 6 этапов сцепки выстроены в правильной технологической последовательности.',
      });
      onTaskSolved('p7_t2');
      onClearMistake('p7_t2');
      onShowToast('Reihenfolge korrekt!', 'Порядок сцепки выстроен верно!');
    } else {
      setOrderFeedback({
        status: 'error',
        de: 'Reihenfolge prüfen: erst Kupplung einhängen & kurzdrehen, dann HLL & Luftabsperrhähne, danach elektrische Leitungen & Übergänge.',
        ru: 'Порядок пока не совпадает. Подсказка: сначала механика (набросить скобу -> подтянуть винт), затем пневматика (соединить HLL -> открыть краны), затем электрика и переходные мостики.',
        isBetriebsgefahr: true,
      });
      onRecordMistake({
        id: 'p7_t2',
        page: 7,
        titleDe: 'Reihenfolge der Kuppelarbeiten',
        promptDe: '6 Schritte beim Kuppeln sortieren',
        promptRu: 'Правильный порядок сцепки (стр. 7)',
        correctTextDe:
          '1. Schraubenkupplung einhängen → 2. Spindel kurzdrehen → 3. HLL verbinden → 4. Luftabsperrhähne öffnen → 5. elektr. Leitungen verbinden → 6. Übergänge herstellen',
        explanationDe:
          'Zuerst mechanisch kuppeln, dann Luftleitung verbinden/öffnen, danach elektrische Leitungen und Übergänge.',
        explanationRu:
          'Сначала механическая сцепка, затем тормозная магистраль, потом кабели и переходные мостики.',
        isBetriebsgefahr: true,
      });
    }
  };

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[6]} />

      <TaskCard
        titleDe="7.1 Bauteile der Schraubenkupplung beschriften (1–7)"
        subtitleRu="Сопоставьте номера выносок на схеме винтовой сцепки с правильными немецкими терминами"
        isSolved={Boolean(solvedTasks.p7_t1)}
      >
        <ScrewCouplingDiagram
          activePartNum={activePartNum}
          onSelectPart={handleSelectDiagramPart}
          onHoverPart={setActivePartNum}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {P7_COUPLING_PARTS.map((pt) => {
            const val = partAnswers[pt.id] ?? '';
            const isRight = val === pt.ans;
            const isHighlighted = activePartNum === pt.num;
            const selectBorder = !partsChecked
              ? 'border border-slate-300 bg-white'
              : isRight
                ? 'border-2 border-emerald-500 bg-emerald-50'
                : 'border-2 border-rose-500 bg-rose-50';

            return (
              <div
                key={pt.id}
                onMouseEnter={() => setActivePartNum(pt.num)}
                onMouseLeave={() => setActivePartNum(null)}
                className={`p-3 rounded-xl border space-y-1.5 transition ${
                  isHighlighted
                    ? 'border-amber-400 bg-amber-50/60 ring-2 ring-amber-300/60'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-rose-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {pt.num}
                  </span>
                  <span className="text-xs font-semibold text-slate-600">
                    Bauteil {pt.num}
                    <RuOnly className="text-slate-500 font-normal"> — {pt.hintRu}</RuOnly>
                  </span>
                </div>
                <select
                  ref={(el) => {
                    selectRefs.current[pt.num] = el;
                  }}
                  value={val}
                  onFocus={() => setActivePartNum(pt.num)}
                  onBlur={() => setActivePartNum(null)}
                  onChange={(e) =>
                    setPartAnswers((prev) => ({ ...prev, [pt.id]: e.target.value }))
                  }
                  className={`w-full px-2.5 py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-900 ${selectBorder}`}
                >
                  <option value="">
                    {formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите деталь')}
                  </option>
                  {P7_PART_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {formatOptionLabel(isBilingual, opt)}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        <FeedbackBanner feedback={partsFeedback} />

        <button
          type="button"
          onClick={handleCheckParts}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить детали сцепки" />
        </button>
      </TaskCard>

      <TaskCard
        titleDe="7.2 Kuppelarbeiten in die richtige Reihenfolge bringen (1–6)"
        subtitleRu="Расставьте 6 шагов сцепки по порядку с помощью кнопок ↑ / ↓"
        isSolved={Boolean(solvedTasks.p7_t2)}
      >
        <div className="space-y-2">
          {steps.map((step, idx) => (
            <div
              key={step.id}
              className="flex items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-slate-900 text-amber-400 font-extrabold text-xs flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{step.de}</p>
                  <RuOnly as="p" className="text-xs text-slate-500">
                    {step.ru}
                  </RuOnly>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => moveStep(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move step up"
                  className="w-9 h-9 rounded-lg bg-white hover:bg-slate-200 border border-slate-300 font-bold text-slate-700 disabled:opacity-30 transition cursor-pointer disabled:cursor-not-allowed"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveStep(idx, 1)}
                  disabled={idx === steps.length - 1}
                  aria-label="Move step down"
                  className="w-9 h-9 rounded-lg bg-white hover:bg-slate-200 border border-slate-300 font-bold text-slate-700 disabled:opacity-30 transition cursor-pointer disabled:cursor-not-allowed"
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>

        <FeedbackBanner feedback={orderFeedback} />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCheckOrder}
            className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
          >
            <BilingualText de="Prüfen" ru="Проверить порядок" />
          </button>
          <button
            type="button"
            onClick={handleResetSteps}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition cursor-pointer"
          >
            <BilingualText de="Neu mischen" ru="Перемешать заново" />
          </button>
        </div>
      </TaskCard>

      <MultiSelectTask
        config={P7_ELECTRIC_COUPLING_TASK}
        isSolved={Boolean(solvedTasks.p7_t3)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />
    </div>
  );
}
