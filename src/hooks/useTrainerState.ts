import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_TASK_IDS } from '../data/pagesMeta';
import type {
  LanguageMode,
  MistakeRecord,
  ToastMessage,
  TrainerViewMode,
} from '../types/trainer';
import { useTrainerStorage } from './useTrainerStorage';

export function useTrainerState() {
  const { persistedState, updatePersistedState } = useTrainerStorage();
  const [currentMode, setCurrentMode] = useState<TrainerViewMode>('workbook');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((messageDe: string, messageRu?: string, icon = '✅') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), messageDe, messageRu, icon });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const setLangMode = useCallback(
    (mode: LanguageMode) => {
      updatePersistedState((prev) => ({ ...prev, langMode: mode }));
    },
    [updatePersistedState]
  );

  const selectPage = useCallback(
    (pageNum: number) => {
      const clamped = Math.min(9, Math.max(1, pageNum));
      updatePersistedState((prev) => ({ ...prev, selectedPage: clamped }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updatePersistedState]
  );

  const recordTaskSolved = useCallback(
    (taskId: string) => {
      updatePersistedState((prev) => ({
        ...prev,
        solvedTasks: { ...prev.solvedTasks, [taskId]: true },
      }));
    },
    [updatePersistedState]
  );

  const recordMistake = useCallback(
    (item: MistakeRecord) => {
      updatePersistedState((prev) => ({
        ...prev,
        mistakes: { ...prev.mistakes, [item.id]: item },
      }));
    },
    [updatePersistedState]
  );

  const clearMistake = useCallback(
    (id: string) => {
      updatePersistedState((prev) => {
        if (!prev.mistakes[id]) return prev;
        const nextMistakes = { ...prev.mistakes };
        delete nextMistakes[id];
        return { ...prev, mistakes: nextMistakes };
      });
    },
    [updatePersistedState]
  );

  const clearAllMistakes = useCallback(() => {
    updatePersistedState((prev) => ({ ...prev, mistakes: {} }));
    showToast('Liste geleert', 'Список ошибок очищен');
  }, [showToast, updatePersistedState]);

  const confirmResetProgress = useCallback(() => {
    // Preserve selected langMode when resetting quiz/workbook progress
    updatePersistedState((prev) => ({
      ...prev,
      solvedTasks: {},
      mistakes: {},
    }));
    setResetVersion((v) => v + 1);
    setIsResetModalOpen(false);
    showToast('Fortschritt zurückgesetzt', 'Весь прогресс сброшен', '🔄');
  }, [showToast, updatePersistedState]);

  const goToPageFromMistake = useCallback(
    (pageNum: number) => {
      selectPage(pageNum);
      setCurrentMode('workbook');
    },
    [selectPage]
  );

  const progress = useMemo(() => {
    const total = ALL_TASK_IDS.length;
    const done = ALL_TASK_IDS.filter((id) => Boolean(persistedState.solvedTasks[id])).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }, [persistedState.solvedTasks]);

  const mistakesList = useMemo(
    () => Object.values(persistedState.mistakes),
    [persistedState.mistakes]
  );

  return {
    langMode: persistedState.langMode,
    selectedPage: persistedState.selectedPage,
    solvedTasks: persistedState.solvedTasks,
    mistakes: persistedState.mistakes,
    mistakesList,
    mistakesCount: mistakesList.length,
    currentMode,
    progress,
    toast,
    isResetModalOpen,
    resetVersion,
    setCurrentMode,
    setLangMode,
    selectPage,
    recordTaskSolved,
    recordMistake,
    clearMistake,
    clearAllMistakes,
    showToast,
    openResetModal: () => setIsResetModalOpen(true),
    closeResetModal: () => setIsResetModalOpen(false),
    confirmResetProgress,
    goToPageFromMistake,
  };
}

export type TrainerStateController = ReturnType<typeof useTrainerState>;
