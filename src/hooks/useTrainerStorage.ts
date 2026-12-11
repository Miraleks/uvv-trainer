import { useCallback, useEffect, useState } from 'react';
import { UVV_MODULE_ID } from '../modules/uvv-214-089';
import type {
  LanguageMode,
  MistakeRecord,
  ModuleProgressState,
  PersistedPortalState,
} from '../types/trainer';

export const PORTAL_STORAGE_KEY = 'dea_trainer_portal_v1';
export const LEGACY_UVV_STORAGE_KEY = 'dea_uvv_trainer_v1';

export const DEFAULT_MODULE_PROGRESS: ModuleProgressState = {
  selectedPage: 1,
  solvedTasks: {},
  mistakes: {},
};

const DEFAULT_PORTAL_STATE: PersistedPortalState = {
  langMode: 'de',
  modules: {},
};

interface LegacyV1State {
  langMode?: unknown;
  selectedPage?: unknown;
  solvedTasks?: unknown;
  mistakes?: unknown;
}

function normalizePage(page: unknown): number {
  if (typeof page !== 'number' || Number.isNaN(page) || page < 1) return 1;
  return Math.trunc(page);
}

function normalizeModuleProgress(raw: unknown): ModuleProgressState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_MODULE_PROGRESS };
  }
  const data = raw as Partial<ModuleProgressState>;
  return {
    selectedPage: normalizePage(data.selectedPage),
    solvedTasks:
      data.solvedTasks && typeof data.solvedTasks === 'object' ? data.solvedTasks : {},
    mistakes:
      data.mistakes && typeof data.mistakes === 'object'
        ? (data.mistakes as Record<string, MistakeRecord>)
        : {},
  };
}

/**
 * Loads portal state from localStorage under `dea_trainer_portal_v1`.
 * Automatically migrates legacy single-module data from `dea_uvv_trainer_v1`
 * into `modules['uvv-214-089']` if no portal state exists yet.
 */
function parseStoredPortalState(): PersistedPortalState {
  try {
    const portalRaw = window.localStorage.getItem(PORTAL_STORAGE_KEY);
    if (portalRaw) {
      const parsed = JSON.parse(portalRaw) as Partial<PersistedPortalState>;
      const langMode: LanguageMode = parsed.langMode === 'bilingual' ? 'bilingual' : 'de';
      const normalizedModules: Record<string, ModuleProgressState> = {};

      if (parsed.modules && typeof parsed.modules === 'object') {
        for (const [moduleId, modState] of Object.entries(parsed.modules)) {
          normalizedModules[moduleId] = normalizeModuleProgress(modState);
        }
      }

      return { langMode, modules: normalizedModules };
    }

    // Automatic migration from legacy single-module UVV v1 storage
    const legacyRaw = window.localStorage.getItem(LEGACY_UVV_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as LegacyV1State;
      const langMode: LanguageMode = legacy.langMode === 'bilingual' ? 'bilingual' : 'de';
      const migratedUvvState = normalizeModuleProgress(legacy);

      const migratedPortal: PersistedPortalState = {
        langMode,
        modules: {
          [UVV_MODULE_ID]: migratedUvvState,
        },
      };

      window.localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(migratedPortal));
      return migratedPortal;
    }

    return DEFAULT_PORTAL_STATE;
  } catch (error) {
    console.warn('Failed to read portal state from localStorage:', error);
    return DEFAULT_PORTAL_STATE;
  }
}

export function useTrainerStorage() {
  const [portalState, setPortalState] = useState<PersistedPortalState>(parseStoredPortalState);

  useEffect(() => {
    try {
      window.localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(portalState));
    } catch (error) {
      console.warn('Failed to persist portal state to localStorage:', error);
    }
  }, [portalState]);

  const updatePortalState = useCallback(
    (updater: (prev: PersistedPortalState) => PersistedPortalState) => {
      setPortalState(updater);
    },
    []
  );

  return {
    portalState,
    updatePortalState,
  };
}
