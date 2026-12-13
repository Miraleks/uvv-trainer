import { useEffect } from 'react';
import { BilingualText, RuOnly } from './BilingualText';

interface ResetModalProps {
  isOpen: boolean;
  moduleCode?: string;
  moduleTitleDe?: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function ResetModal({
  isOpen,
  moduleCode,
  moduleTitleDe,
  onClose,
  onConfirm,
}: ResetModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-rose-600">
          <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center font-bold text-lg shrink-0">
            !
          </div>
          <div>
            <h3 id="reset-modal-title" className="font-bold text-lg text-slate-900">
              <BilingualText
                de="Modul-Fortschritt zurücksetzen?"
                ru="Сбросить прогресс модуля?"
                separator=" "
              />
            </h3>
            {moduleCode && (
              <p className="text-xs font-semibold text-slate-500">
                {moduleCode}
                {moduleTitleDe ? ` — ${moduleTitleDe}` : ''}
              </p>
            )}
          </div>
        </div>

        <p className="text-sm text-slate-600">
          Alle gelösten Aufgaben, Statistiken und gespeicherten Fehler in diesem Modul werden
          gelöscht. Andere Module und Ihre Spracheinstellung bleiben unverändert.
          <RuOnly className="block mt-1">
            Все выполненные задания, статистика и список ошибок только в этом модуле будут очищены.
            Прогресс в других модулях и выбранный язык сохранятся.
          </RuOnly>
        </p>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition cursor-pointer"
          >
            <BilingualText de="Abbrechen" ru="Отмена" />
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm transition cursor-pointer"
          >
            <BilingualText de="Zurücksetzen" ru="Да, сбросить" />
          </button>
        </div>
      </div>
    </div>
  );
}
