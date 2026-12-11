import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P4_COLOR_OPTIONS,
  P4_PICTO_ITEMS,
  P4_PICTO_OPTIONS,
  P4_SAFETY_COLORS,
} from '../workbookQuestions';
import {
  BilingualText,
  formatOptionLabel,
  formatPlaceholder,
} from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { TaskCard } from '../../../components/common/TaskCard';
import { PictoIcon } from '../svg/PictoIcons';
import { PageBanner } from '../../../components/common/PageBanner';

export function Page4() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();

  // Task 4.1: Pictograms
  const [pictoAnswers, setPictoAnswers] = useState<Record<string, string>>({});
  const [pictoChecked, setPictoChecked] = useState(false);
  const [pictoFeedback, setPictoFeedback] = useState<FeedbackState | null>(null);

  // Task 4.2: Safety colors
  const [colorAnswers, setColorAnswers] = useState<Record<string, string>>({});
  const [colorChecked, setColorChecked] = useState(false);
  const [colorFeedback, setColorFeedback] = useState<FeedbackState | null>(null);

  const handleCheckPictos = () => {
    setPictoChecked(true);
    const allOk = P4_PICTO_ITEMS.every((item) => pictoAnswers[item.id] === item.ans);

    if (allOk) {
      setPictoFeedback({
        status: 'success',
        de: 'Alle 5 Piktogramme richtig zugeordnet!',
        ru: 'Все 5 пиктограмм определены точно!',
      });
      onTaskSolved('p4_t1');
      onClearMistake('p4_t1');
      onShowToast('Piktogramme gelöst!', 'Пиктограммы выполнены!');
    } else {
      setPictoFeedback({
        status: 'error',
        de: 'Bitte rot markierte Punkte prüfen: 1. Zutritt verboten, 2. Erste Hilfe / AED, 3. Giftige Stoffe, 4. Hände waschen, 5. Gefahr im Gleisbereich.',
        ru: 'Проверьте выделенные красным пункты: 1. Запрет доступа, 2. Дефибриллятор / AED, 3. Токсичные вещества, 4. Мыть руки, 5. Опасность падения на пути / движущихся поездов.',
      });
      onRecordMistake({
        id: 'p4_t1',
        page: 4,
        titleDe: 'Piktogramme zuordnen',
        promptDe: '5 Piktogramme aus Seite 4 richtig benennen',
        promptRu: 'Сопоставление 5 пиктограмм (стр. 4)',
        correctTextDe:
          '1. Zutritt verboten | 2. Erste Hilfe / AED | 3. Giftige Stoffe | 4. Hände waschen | 5. Gefahr im Gleisbereich',
        explanationDe:
          '1. Zutritt verboten, 2. Erste Hilfe / AED, 3. Giftige Stoffe, 4. Hände waschen, 5. Gefahr im Gleisbereich.',
        explanationRu:
          'Красный круг — запрет доступа; зелёный — спасение/AED; оранжевый — ядовитые вещества; синий — мыть руки; жёлтый треугольник — опасность на путях.',
        isBetriebsgefahr: false,
      });
    }
  };

  const handleCheckColors = () => {
    setColorChecked(true);
    const allOk = P4_SAFETY_COLORS.every((item) => colorAnswers[item.id] === item.ans);

    if (allOk) {
      setColorFeedback({
        status: 'success',
        de: 'Alle 5 Sicherheitsfarben richtig zugeordnet!',
        ru: 'Все 5 сигнальных цветов сопоставлены верно!',
      });
      onTaskSolved('p4_t2');
      onClearMistake('p4_t2');
      onShowToast('Sicherheitsfarben gelöst!', 'Сигнальные цвета выполнены!');
    } else {
      setColorFeedback({
        status: 'error',
        de: 'Bitte Farben prüfen: Grün = Rettung/Erste Hilfe, Blau = Gebot, Gelb = Warnung, Orange = Gefahrstoff, Rot = Verbot/Brandschutz.',
        ru: 'Проверьте цвета: Зелёный — спасение/1-я помощь; Синий — предписание; Жёлтый — предупреждение; Оранжевый — опасные вещества; Красный — запрет/остановка/пожарная охрана.',
      });
      onRecordMistake({
        id: 'p4_t2',
        page: 4,
        titleDe: 'Sicherheitsfarben im Arbeitsschutz',
        promptDe: '5 Sicherheitsfarben (Grün, Blau, Gelb, Orange, Rot) richtig zuordnen',
        promptRu: 'Сопоставление 5 сигнальных цветов (стр. 4)',
        correctTextDe:
          'Grün = Rettung/Erste Hilfe | Blau = Gebot | Gelb = Warnung | Orange = Gefahrstoff | Rot = Verbot/Brandschutz',
        explanationDe:
          'Grün = Rettung/Erste Hilfe, Blau = Gebot, Gelb = Warnung, Orange = Gefahrstoff, Rot = Verbot/Brandschutz.',
        explanationRu:
          'Зелёный — спасение/1-я помощь; Синий — предписание; Жёлтый — предупреждение; Оранжевый — опасные вещества; Красный — запрет/пожарная охрана.',
        isBetriebsgefahr: false,
      });
    }
  };

  const getSelectValidationClass = (checked: boolean, isRight: boolean, sizeClass: string) => {
    if (!checked) return `${sizeClass} border border-slate-300 bg-white`;
    return isRight
      ? `${sizeClass} border-2 border-emerald-500 bg-emerald-50`
      : `${sizeClass} border-2 border-rose-500 bg-rose-50`;
  };

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[3]} />

      <TaskCard
        titleDe="4.1 Piktogramme aus dem Arbeitsheft zuordnen"
        subtitleRu="Сопоставьте каждую из 5 пиктограмм (стр. 4 рабочей тетради) с её точным значением"
        isSolved={Boolean(solvedTasks.p4_t1)}
      >
        <div className="space-y-3">
          {P4_PICTO_ITEMS.map((item) => {
            const val = pictoAnswers[item.id] ?? '';
            const isRight = val === item.ans;
            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-4 p-3.5 rounded-xl border border-slate-200 bg-slate-50"
              >
                <div className="w-24 text-center shrink-0">
                  <PictoIcon type={item.svg} />
                  <span className="text-[11px] font-bold text-slate-500 mt-1 block">
                    {item.labelDe}
                  </span>
                </div>
                <div className="flex-1 w-full">
                  <select
                    value={val}
                    onChange={(e) =>
                      setPictoAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    className={getSelectValidationClass(
                      pictoChecked,
                      isRight,
                      'w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-900'
                    )}
                  >
                    <option value="">
                      {formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите значение знака')}
                    </option>
                    {P4_PICTO_OPTIONS.map((opt) => (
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

        <FeedbackBanner feedback={pictoFeedback} />

        <button
          type="button"
          onClick={handleCheckPictos}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить пиктограммы" />
        </button>
      </TaskCard>

      <TaskCard
        titleDe="4.2 Sicherheitsfarben im Arbeitsschutz (Grün, Blau, Gelb, Orange, Rot)"
        subtitleRu="Дополнительный тренажёр по цветам знаков из презентации UVV (Модуль 00)"
        isSolved={Boolean(solvedTasks.p4_t2)}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {P4_SAFETY_COLORS.map((item) => {
            const val = colorAnswers[item.id] ?? '';
            const isRight = val === item.ans;
            return (
              <div
                key={item.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2"
              >
                <div className={`px-3 py-1.5 rounded-lg ${item.colorClass} font-bold text-xs inline-block`}>
                  <BilingualText de={item.nameDe} ru={`(${item.nameRu})`} separator=" " />
                </div>
                <select
                  value={val}
                  onChange={(e) =>
                    setColorAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  className={getSelectValidationClass(
                    colorChecked,
                    isRight,
                    'w-full px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-900'
                  )}
                >
                  <option value="">
                    {formatPlaceholder(isBilingual, '-- Wählen --', 'Назначение цвета')}
                  </option>
                  {P4_COLOR_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {formatOptionLabel(isBilingual, opt)}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        <FeedbackBanner feedback={colorFeedback} />

        <button
          type="button"
          onClick={handleCheckColors}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить цвета" />
        </button>
      </TaskCard>
    </div>
  );
}
