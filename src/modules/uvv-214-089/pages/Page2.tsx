import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P2_ACCIDENT_DOC_OPTIONS,
  P2_ACCIDENT_TYPE_OPTIONS,
  P2_HIGH_SPEED_TASK,
  P2_PSA_ITEMS,
  P2_PSA_PROVIDER_OPTIONS,
} from '../workbookQuestions';
import {
  BilingualText,
  formatOptionLabel,
  formatPlaceholder,
  RuOnly,
} from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { MultiSelectTask } from '../../../components/common/MultiSelectTask';
import { TaskCard } from '../../../components/common/TaskCard';
import { PageBanner } from '../../../components/common/PageBanner';

export function Page2() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();

  // Task 2.2: PSA state
  const [psaProvider, setPsaProvider] = useState('');
  const [psaChecked, setPsaChecked] = useState<Record<string, boolean>>({});
  const [psaFeedback, setPsaFeedback] = useState<FeedbackState | null>(null);

  // Task 2.3: Accident state
  const [accType, setAccType] = useState('');
  const [accDoc, setAccDoc] = useState('');
  const [accFeedback, setAccFeedback] = useState<FeedbackState | null>(null);

  const handleCheckPsa = () => {
    const whoOk = psaProvider === 'ag';
    const itemsOk = P2_PSA_ITEMS.every((item) => Boolean(psaChecked[item.id]) === item.ok);

    if (whoOk && itemsOk) {
      setPsaFeedback({
        status: 'success',
        de: 'Richtig! PSA stellt der Arbeitgeber kostenlos bereit. Mindestausrüstung: Warnweste, Arbeitsschutzschuhe, Arbeitsschutzhandschuhe, Kopfschutz (Anstoßkappe/Helm).',
        ru: 'Верно! СИЗ предоставляет работодатель бесплатно (Arbeitgeber). Минимальный набор: Warnweste (застёгнутый), Arbeitsschutzschuhe, Arbeitsschutzhandschuhe, Kopfschutz (Anstoßkappe / Helm). Чехол на рюкзак жилет НЕ заменяет!',
      });
      onTaskSolved('p2_t2');
      onClearMistake('p2_t2');
      onShowToast('PSA geprüft!', 'PSA проверены верно!');
    } else {
      setPsaFeedback({
        status: 'error',
        de: 'Bitte prüfen: Arbeitgeber stellt PSA kostenlos bereit; mindestens Warnweste, Arbeitsschutzschuhe, Handschuhe und Kopfschutz.',
        ru: 'Ошибка! Помните: СИЗ выдаёт работодатель бесплатно (Arbeitgeber). Базовый комплект: Warnweste, Arbeitsschutzschuhe, Arbeitsschutzhandschuhe и Anstoßkappe/Helm. Rucksacküberzieher не заменяет жилет!',
      });
      onRecordMistake({
        id: 'p2_t2',
        page: 2,
        titleDe: 'Persönliche Schutzausrüstung (PSA)',
        promptDe: 'Wer stellt PSA bereit und was gehört mindestens dazu?',
        promptRu: 'Кто предоставляет СИЗ и что входит в минимум?',
        correctTextDe:
          'Arbeitgeber (kostenlos): Warnweste, Arbeitsschutzschuhe, Handschuhe, Anstoßkappe/Helm',
        explanationDe:
          'Der Arbeitgeber stellt PSA zur Verfügung; mindestens Warnweste, Arbeitsschutzschuhe, Arbeitsschutzhandschuhe und Kopfschutz.',
        explanationRu:
          'Работодатель предоставляет СИЗ бесплатно. Минимальный комплект: сигнальный жилет, спецобувь, перчатки, каскетка/каска.',
        isBetriebsgefahr: false,
      });
    }
  };

  const handleCheckAccident = () => {
    const typeOk = accType === 'correct';
    const docOk = accDoc === 'correct';

    if (typeOk && docOk) {
      setAccFeedback({
        status: 'success',
        de: 'Richtig! Raucherpause ist grundsätzlich nicht gesetzlich unfallversichert, aber Vorfall melden, ins Verbandbuch eintragen und D-Arzt aufsuchen.',
        ru: 'Верно! Перекур (Raucherpause) сам по себе обычно не относится к застрахованной производственной деятельности, но любой инцидент на территории фиксируется в Verbandbuch, сообщается руководителю и проверяется у Durchgangsarzt (D-Arzt).',
      });
      onTaskSolved('p2_t3');
      onClearMistake('p2_t3');
      onShowToast('Aufgabe gelöst!', 'Задание выполнено!');
    } else {
      setAccFeedback({
        status: 'error',
        de: 'Bitte beide Punkte prüfen: Raucherpause ist meist eigenwirtschaftlich, aber Meldung, Verbandbuch und D-Arzt sind wichtig.',
        ru: 'Уточните оба пункта: перекур не является производственной деятельностью, но для фиксации травмы нужно обратиться к Durchgangsarzt (D-Arzt), сообщить руководителю и сделать запись в Verbandbuch.',
      });
      onRecordMistake({
        id: 'p2_t3',
        page: 2,
        titleDe: 'Raucherpause & Durchgangsarzt (D-Arzt)',
        promptDe: 'Sturz nach Raucherpause — Arbeitsunfall und wen aufsuchen?',
        promptRu: 'Падение после перекура и фиксация у врача',
        correctTextDe: 'Durchgangsarzt (D-Arzt) aufsuchen + Eintrag ins Verbandbuch',
        explanationDe:
          'Raucherpause ist grundsätzlich nicht versichert, aber Vorfall dokumentieren und D-Arzt aufsuchen.',
        explanationRu:
          'Перерыв на курение обычно не подпадает под страховку BG, но случай обязательно фиксируют и направляют пострадавшего к D-Arzt.',
        isBetriebsgefahr: false,
      });
    }
  };

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[1]} />

      <MultiSelectTask
        config={P2_HIGH_SPEED_TASK}
        isSolved={Boolean(solvedTasks.p2_t1)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

      <TaskCard
        titleDe="2.2 Persönliche Schutzausrüstung (PSA)"
        subtitleRu="Ответьте на вопросы a) кто предоставляет СИЗ и b) что входит в обязательный минимальный комплект"
        isSolved={Boolean(solvedTasks.p2_t2)}
      >
        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-800">
            a) Von wem wird die PSA zur Verfügung gestellt?
            <RuOnly className="font-normal text-slate-500"> (Кто предоставляет СИЗ?)</RuOnly>
          </label>
          <select
            value={psaProvider}
            onChange={(e) => setPsaProvider(e.target.value)}
            className="w-full sm:w-auto px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold text-slate-900"
          >
            <option value="">
              {formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите правильный ответ')}
            </option>
            {P2_PSA_PROVIDER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {formatOptionLabel(isBilingual, opt)}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold text-slate-800">
            b) Was beinhaltet die PSA mindestens im Gleisbereich?
            <RuOnly className="font-normal text-slate-500">
              {' '}
              (Выберите 4 обязательных элемента базового комплекта)
            </RuOnly>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {P2_PSA_ITEMS.map((item) => (
              <label
                key={item.id}
                className="flex items-start gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 cursor-pointer transition"
              >
                <input
                  type="checkbox"
                  checked={Boolean(psaChecked[item.id])}
                  onChange={() =>
                    setPsaChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="mt-1 w-4 h-4 rounded accent-slate-900 shrink-0"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.de}</p>
                  <RuOnly as="p" className="text-xs text-slate-500 mt-0.5">
                    {item.ru}
                  </RuOnly>
                </div>
              </label>
            ))}
          </div>
        </div>

        <FeedbackBanner feedback={psaFeedback} />

        <button
          type="button"
          onClick={handleCheckPsa}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить СИЗ" />
        </button>
      </TaskCard>

      <TaskCard
        titleDe="2.3 Raucherpause & Arbeitsunfall"
        subtitleRu="Вы столкнулись на лестнице при возвращении с перекура и подвернули ногу. Является ли это производственной травмой и к кому нужно обратиться?"
        isSolved={Boolean(solvedTasks.p2_t3)}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              <BilingualText de="1) Arbeitsunfall?" ru="Правовая оценка" separator=" " />
            </label>
            <select
              value={accType}
              onChange={(e) => setAccType(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
            >
              <option value="">{formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите')}</option>
              {P2_ACCIDENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.de}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
              <BilingualText de="2) Dokumentation & Arzt" ru="К кому обратиться" />
            </label>
            <select
              value={accDoc}
              onChange={(e) => setAccDoc(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
            >
              <option value="">{formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите')}</option>
              {P2_ACCIDENT_DOC_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.de}
                </option>
              ))}
            </select>
          </div>
        </div>

        <FeedbackBanner feedback={accFeedback} />

        <button
          type="button"
          onClick={handleCheckAccident}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить" />
        </button>
      </TaskCard>
    </div>
  );
}
