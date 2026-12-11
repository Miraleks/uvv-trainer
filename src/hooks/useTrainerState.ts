import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  getModuleById,
  getModuleTaskIds,
  TRAINING_MODULES,
} from '../modules/registry';
import type {
  LanguageMode,
  MistakeRecord,
  ModuleProgressState,
  ModuleProgressSummary,
  ToastMessage,
  TrainerViewMode,
  TrainingModule,
} from '../types/trainer';
import { DEFAULT_MODULE_PROGRESS, useTrainerStorage } from './useTrainerStorage';

function computeModuleSummary(
  module: TrainingModule,
  progress?: ModuleProgressState
): ModuleProgressSummary {
  const taskIds = getModuleTaskIds(module);
  const total = taskIds.length;
  const solvedTasks = progress?.solvedTasks ?? {};
  const done = taskIds.filter((id) => Boolean(solvedTasks[id])).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  const mistakesCount = Object.keys(progress?.mistakes ?? {}).length;

  return { done, total, pct, mistakesCount };
}

export function useTrainerState() {
  const { portalState, updatePortalState } = useTrainerStorage();

  // `null` renders the Module Hub overview screen
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [currentMode, setCurrentMode] = useState<TrainerViewMode>('workbook');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);
  const toastTimerRef = useRef<number | null>(null);

  const activeModule = useMemo(() => getModuleById(activeModuleId), [activeModuleId]);

  const activeModuleProgress: ModuleProgressState = useMemo(() => {
    if (!activeModuleId) return DEFAULT_MODULE_PROGRESS;
    return portalState.modules[activeModuleId] ?? DEFAULT_MODULE_PROGRESS;
  }, [activeModuleId, portalState.modules]);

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
      updatePortalState((prev) => ({ ...prev, langMode: mode }));
    },
    [updatePortalState]
  );

  const openModule = useCallback((moduleId: string, initialMode: TrainerViewMode = 'workbook') => {
    const target = getModuleById(moduleId);
    if (!target || target.status === 'coming_soon') return;
    setActiveModuleId(moduleId);
    setCurrentMode(initialMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goToModuleHub = useCallback(() => {
    setActiveModuleId(null);
    setIsResetModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateActiveModuleProgress = useCallback(
    (updater: (current: ModuleProgressState) => ModuleProgressState) => {
      if (!activeModuleId) return;
      updatePortalState((prev) => {
        const current = prev.modules[activeModuleId] ?? DEFAULT_MODULE_PROGRESS;
        return {
          ...prev,
          modules: {
            ...prev.modules,
            [activeModuleId]: updater(current),
          },
        };
      });
    },
    [activeModuleId, updatePortalState]
  );

  const selectPage = useCallback(
    (pageNum: number) => {
      const maxPage = activeModule ? Math.max(1, activeModule.pagesMeta.length) : 1;
      const clamped = Math.min(maxPage, Math.max(1, pageNum));
      updateActiveModuleProgress((current) => ({ ...current, selectedPage: clamped }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeModule, updateActiveModuleProgress]
  );

  const recordTaskSolved = useCallback(
    (taskId: string) => {
      updateActiveModuleProgress((current) => ({
        ...current,
        solvedTasks: { ...current.solvedTasks, [taskId]: true },
      }));
    },
    [updateActiveModuleProgress]
  );

  const recordMistake = useCallback(
    (item: MistakeRecord) => {
      updateActiveModuleProgress((current) => ({
        ...current,
        mistakes: { ...current.mistakes, [item.id]: item },
      }));
    },
    [updateActiveModuleProgress]
  );

  const clearMistake = useCallback(
    (id: string) => {
      updateActiveModuleProgress((current) => {
        if (!current.mistakes[id]) return current;
        const nextMistakes = { ...current.mistakes };
        delete nextMistakes[id];
        return { ...current, mistakes: nextMistakes };
      });
    },
    [updateActiveModuleProgress]
  );

  const clearAllMistakes = useCallback(() => {
    updateActiveModuleProgress((current) => ({ ...current, mistakes: {} }));
    showToast('Liste geleert', 'Список ошибок очищен');
  }, [showToast, updateActiveModuleProgress]);

  const confirmResetProgress = useCallback(() => {
    // Reset only the currently active module; preserve global langMode and other modules
    if (!activeModuleId) return;
    updateActiveModuleProgress((current) => ({
      ...current,
      solvedTasks: {},
      mistakes: {},
    }));
    setResetVersion((v) => v + 1);
    setIsResetModalOpen(false);
    showToast('Modul-Fortschritt zurückgesetzt', 'Прогресс модуля сброшен', '🔄');
  }, [activeModuleId, showToast, updateActiveModuleProgress]);

  const goToPageFromMistake = useCallback(
    (pageNum: number) => {
      selectPage(pageNum);
      setCurrentMode('workbook');
    },
    [selectPage]
  );

  const moduleSummaries = useMemo<Record<string, ModuleProgressSummary>>(() => {
    const summaries: Record<string, ModuleProgressSummary> = {};
    for (const mod of TRAINING_MODULES) {
      summaries[mod.id] = computeModuleSummary(mod, portalState.modules[mod.id]);
    }
    return summaries;
  }, [portalState.modules]);

  const overallProgress = useMemo<ModuleProgressSummary>(() => {
    let done = 0;
    let total = 0;
    let mistakesCount = 0;

    for (const mod of TRAINING_MODULES) {
      if (mod.status === 'coming_soon') continue;
      const summary = moduleSummaries[mod.id];
      if (!summary) continue;
      done += summary.done;
      total += summary.total;
      mistakesCount += summary.mistakesCount;
    }

    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct, mistakesCount };
  }, [moduleSummaries]);

  const activeProgress = useMemo<ModuleProgressSummary>(() => {
    if (!activeModule) return { done: 0, total: 0, pct: 0, mistakesCount: 0 };
    return moduleSummaries[activeModule.id] ?? { done: 0, total: 0, pct: 0, mistakesCount: 0 };
  }, [activeModule, moduleSummaries]);

  const mistakesList = useMemo(
    () => Object.values(activeModuleProgress.mistakes),
    [activeModuleProgress.mistakes]
  );

  const selectedPage = useMemo(() => {
    const maxPage = activeModule ? Math.max(1, activeModule.pagesMeta.length) : 1;
    return Math.min(maxPage, Math.max(1, activeModuleProgress.selectedPage));
  }, [activeModule, activeModuleProgress.selectedPage]);

  return {
    langMode: portalState.langMode,
    activeModuleId,
    activeModule,
    selectedPage,
    solvedTasks: activeModuleProgress.solvedTasks,
    mistakes: activeModuleProgress.mistakes,
    mistakesList,
    mistakesCount: mistakesList.length,
    currentMode,
    activeProgress,
    overallProgress,
    moduleSummaries,
    toast,
    isResetModalOpen,
    resetVersion,
    setCurrentMode,
    setLangMode,
    openModule,
    goToModuleHub,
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
