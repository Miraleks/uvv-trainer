import { useCallback, useEffect, useState } from 'react';
import type { LanguageMode, MistakeRecord, PersistedTrainerState } from '../types/trainer';

export const STORAGE_KEY = 'dea_uvv_trainer_v1';

const DEFAULT_PERSISTED_STATE: PersistedTrainerState = {
  langMode: 'de',
  selectedPage: 1,
  solvedTasks: {},
  mistakes: {},
};

function clampPage(page: unknown): number {
  if (typeof page !== 'number' || Number.isNaN(page)) return 1;
  return Math.min(9, Math.max(1, Math.trunc(page)));
}

function parseStoredState(): PersistedTrainerState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;

    const parsed = JSON.parse(raw) as Partial<PersistedTrainerState>;
    const langMode: LanguageMode = parsed.langMode === 'bilingual' ? 'bilingual' : 'de';
    const selectedPage = clampPage(parsed.selectedPage);
    const solvedTasks =
      parsed.solvedTasks && typeof parsed.solvedTasks === 'object' ? parsed.solvedTasks : {};
    const mistakes =
      parsed.mistakes && typeof parsed.mistakes === 'object'
        ? (parsed.mistakes as Record<string, MistakeRecord>)
        : {};

    return {
      langMode,
      selectedPage,
      solvedTasks,
      mistakes,
    };
  } catch (error) {
    console.warn('Failed to read trainer state from localStorage:', error);
    return DEFAULT_PERSISTED_STATE;
  }
}

export function useTrainerStorage() {
  const [persistedState, setPersistedState] = useState<PersistedTrainerState>(parseStoredState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persistedState));
    } catch (error) {
      console.warn('Failed to persist trainer state to localStorage:', error);
    }
  }, [persistedState]);

  const updatePersistedState = useCallback(
    (updater: (prev: PersistedTrainerState) => PersistedTrainerState) => {
      setPersistedState(updater);
    },
    []
  );

  return {
    persistedState,
    updatePersistedState,
  };
}
