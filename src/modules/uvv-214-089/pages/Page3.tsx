import { useState } from 'react';
import { useLanguage } from '../../../context/LanguageContext';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import {
  P3_GEFAHRGUT_A_OPTIONS,
  P3_GEFAHRGUT_B_OPTIONS,
  P3_GEFAHRGUT_C_OPTIONS,
  P3_JA_NEIN,
} from '../workbookQuestions';
import { BilingualText, formatPlaceholder, RuOnly } from '../../../components/common/BilingualText';
import { FeedbackBanner, type FeedbackState } from '../../../components/common/FeedbackBanner';
import { JaNeinSection } from '../../../components/common/JaNeinSection';
import { TaskCard } from '../../../components/common/TaskCard';
import { PageBanner } from '../../../components/common/PageBanner';

export function Page3() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();
  const { isBilingual } = useLanguage();
  const [ansA, setAnsA] = useState('');
  const [ansB, setAnsB] = useState('');
  const [ansC, setAnsC] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const handleCheckGefahrgut = () => {
    if (ansA === 'ok' && ansB === 'ok' && ansC === 'ok') {
      setFeedback({
        status: 'success',
        de: 'Richtig! Großzettel (Placard), gegen/quer zum Wind entfernen und Unfallmeldestelle EIU / Fdl sowie Dispo melden.',
        ru: 'Верно! Großzettel (Placard) — крупный знак опасности (ромб) на вагоне; уходить против или поперёк ветра; немедленно доложить в Unfallmeldestelle EIU / Fahrdienstleiter и Dispo/EVU.',
      });
      onTaskSolved('p3_t2');
      onClearMistake('p3_t2');
      onShowToast('Gefahrgut gelöst!', 'Опасные грузы: всё верно!');
    } else {
      setFeedback({
        status: 'error',
        de: 'Bitte prüfen: Großzettel = Placard; gegen oder quer zum Wind verlassen; Meldung an Unfallmeldestelle EIU / Fdl und Dispo.',
        ru: 'Проверьте ответы: Großzettel — ромбовидный знак опасности (RID); уходить нужно против ветра или поперёк ветра; сообщать в Unfallmeldestelle EIU / Fdl и Dispo.',
        isBetriebsgefahr: true,
      });
      onRecordMistake({
        id: 'p3_t2',
        page: 3,
        titleDe: 'Freiwerden gefährlicher Güter (Kesselwagen)',
        promptDe: 'Großzettel, Fluchtrichtung bei Wind und Meldekette',
        promptRu: 'Утечка из вагона-цистерны (стр. 3)',
        correctTextDe:
          'Großzettel = Placard | Gegen oder quer zum Wind | Meldung an Unfallmeldestelle EIU / Fdl & Dispo',
        explanationDe:
          'Gegen oder quer zum Wind entfernen und Unfallmeldestelle EIU / Fdl sowie Dispo melden.',
        explanationRu:
          'Уходить против/поперёк ветра и немедленно докладывать дежурному по станции (Fdl / Unfallmeldestelle) и в свою компанию.',
        isBetriebsgefahr: true,
      });
    }
  };

  const placeholder = formatPlaceholder(isBilingual, '-- Wählen --', 'Выберите ответ');

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[2]} />

      <JaNeinSection
        taskId="p3_t1"
        page={3}
        titleDe="3.1 Erste Hilfe & Brandschutz (Ja / Nein)"
        titleRu="Отметьте верные и неверные утверждения по первой помощи и пожарной безопасности"
        items={P3_JA_NEIN}
        isSolved={Boolean(solvedTasks.p3_t1)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

      <TaskCard
        titleDe="3.2 Freiwerden gefährlicher Güter (Kesselwagen)"
        subtitleRu="В ветреный день из вагона-цистерны с знаком Großzettel вытекает жидкость. Ответьте на 3 вопроса:"
        isSolved={Boolean(solvedTasks.p3_t2)}
      >
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">
              a) Was ist ein Großzettel (Placard)?
              <RuOnly className="font-normal text-slate-500"> (Что такое Großzettel?)</RuOnly>
            </label>
            <select
              value={ansA}
              onChange={(e) => setAnsA(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
            >
              <option value="">{placeholder}</option>
              {P3_GEFAHRGUT_A_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.de}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">
              b) In welche Richtung verlassen Sie den Gefahrenbereich?
              <RuOnly className="font-normal text-slate-500"> (В каком направлении уходить?)</RuOnly>
            </label>
            <select
              value={ansB}
              onChange={(e) => setAnsB(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
            >
              <option value="">{placeholder}</option>
              {P3_GEFAHRGUT_B_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.de}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-800 mb-1">
              c) Wem melden Sie Unregelmäßigkeiten an Gefahrguttransporten unverzüglich?
              <RuOnly className="font-normal text-slate-500"> (Кому немедленно доложить?)</RuOnly>
            </label>
            <select
              value={ansC}
              onChange={(e) => setAnsC(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-semibold"
            >
              <option value="">{placeholder}</option>
              {P3_GEFAHRGUT_C_OPTIONS.map((opt) => (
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
          onClick={handleCheckGefahrgut}
          className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Prüfen" ru="Проверить" />
        </button>
      </TaskCard>
    </div>
  );
}
