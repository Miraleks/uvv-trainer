import { useCallback, useEffect, useRef, useState } from 'react';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import { getFirebaseErrorMessage, type LocalizedMessage } from '../lib/firebaseErrors';
import {
  createDefaultModuleProgress,
  createDefaultPortalState,
  hasMeaningfulProgress,
  mergePortalStates,
  normalizeModuleProgress,
  normalizePortalState,
  stripUndefinedDeep,
} from '../lib/portalStateUtils';
import { UVV_MODULE_ID } from '../modules/uvv-214-089';
import type {
  CloudSyncStatus,
  LanguageMode,
  ModuleProgressState,
  PersistedPortalState,
} from '../types/trainer';

export const PORTAL_STORAGE_KEY = 'dea_trainer_portal_v1';
export const LEGACY_UVV_STORAGE_KEY = 'dea_uvv_trainer_v1';
const LAST_UID_STORAGE_KEY = 'dea_trainer_last_uid_v1';
const CLIENT_ID = `client_${Math.random().toString(36).slice(2, 10)}_${Date.now()}`;

export const DEFAULT_MODULE_PROGRESS: ModuleProgressState = createDefaultModuleProgress();

interface LegacyV1State {
  langMode?: unknown;
  selectedPage?: unknown;
  solvedTasks?: unknown;
  mistakes?: unknown;
}

interface CloudUserDocument {
  schemaVersion: number;
  updatedAt: number;
  clientId?: string;
  email?: string | null;
  portalState: PersistedPortalState;
}

function readLastSyncedUid(): string | null {
  try {
    return window.localStorage.getItem(LAST_UID_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeLastSyncedUid(uid: string | null): void {
  try {
    if (uid) {
      window.localStorage.setItem(LAST_UID_STORAGE_KEY, uid);
    } else {
      window.localStorage.removeItem(LAST_UID_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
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
      const parsed = JSON.parse(portalRaw);
      return normalizePortalState(parsed);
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
        updatedAt: Date.now(),
      };

      window.localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(migratedPortal));
      return migratedPortal;
    }

    return createDefaultPortalState();
  } catch (error) {
    console.warn('Failed to read portal state from localStorage:', error);
    return createDefaultPortalState();
  }
}

export function useTrainerStorage() {
  const { user, isConfigured } = useAuth();
  const [portalState, setPortalState] = useState<PersistedPortalState>(parseStoredPortalState);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('local');
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [syncError, setSyncError] = useState<LocalizedMessage | null>(null);

  const portalStateRef = useRef<PersistedPortalState>(portalState);
  portalStateRef.current = portalState;

  const isHydratedForUidRef = useRef<string | null>(null);
  const dirtyVersionRef = useRef<number>(0);
  const syncedVersionRef = useRef<number>(0);
  const syncTimerRef = useRef<number | null>(null);

  // Persist every state change to localStorage as local cache
  useEffect(() => {
    try {
      window.localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(portalState));
    } catch (error) {
      console.warn('Failed to persist portal state to localStorage:', error);
    }
  }, [portalState]);

  const pushStateToCloud = useCallback(
    async (uid: string, email: string | null, stateToPush: PersistedPortalState) => {
      if (!db) return;
      const versionAtStart = dirtyVersionRef.current;
      setSyncStatus('syncing');
      setSyncError(null);

      try {
        const now = Math.max(stateToPush.updatedAt || 0, Date.now());
        const normalizedState: PersistedPortalState = {
          ...stateToPush,
          updatedAt: now,
        };
        const payload: CloudUserDocument = stripUndefinedDeep({
          schemaVersion: 2,
          updatedAt: now,
          clientId: CLIENT_ID,
          email,
          portalState: normalizedState,
        });

        await setDoc(doc(db, 'users', uid), payload);
        writeLastSyncedUid(uid);
        syncedVersionRef.current = Math.max(syncedVersionRef.current, versionAtStart);
        setLastSyncedAt(now);
        setSyncStatus('synced');
      } catch (error) {
        console.warn('Failed to sync portal state to Firestore:', error);
        setSyncError(getFirebaseErrorMessage(error));
        setSyncStatus(navigator.onLine ? 'error' : 'offline');
      }
    },
    []
  );

  // Schedule debounced Firestore writes whenever local state is mutated by the user
  const scheduleCloudPush = useCallback(
    (immediate = false) => {
      if (!user || !db || isHydratedForUidRef.current !== user.uid) return;

      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }

      if (immediate) {
        void pushStateToCloud(user.uid, user.email, portalStateRef.current);
      } else {
        setSyncStatus('syncing');
        syncTimerRef.current = window.setTimeout(() => {
          syncTimerRef.current = null;
          void pushStateToCloud(user.uid, user.email, portalStateRef.current);
        }, 600);
      }
    },
    [pushStateToCloud, user]
  );

  useEffect(() => {
    return () => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, []);

  // Hydrate and subscribe to real-time updates in `users/{uid}` when user authenticates
  useEffect(() => {
    if (!user || !db || !isConfigured) {
      isHydratedForUidRef.current = null;
      setSyncStatus('local');
      setSyncError(null);
      return;
    }

    const firestore = db;
    let cancelled = false;
    let unsubscribeSnapshot: (() => void) | null = null;
    const uid = user.uid;
    const userDocRef = doc(firestore, 'users', uid);

    const bootstrapCloudSync = async () => {
      setSyncStatus('syncing');
      setSyncError(null);

      try {
        const snap = await getDoc(userDocRef);
        if (cancelled) return;

        const localState = portalStateRef.current;
        const lastUid = readLastSyncedUid();
        const isSwitchingAccounts = lastUid !== null && lastUid !== uid;

        if (!snap.exists()) {
          // First login for this account: migrate guest/local progress unless switching from another user
          const initialCloudState = isSwitchingAccounts
            ? { ...createDefaultPortalState(), langMode: localState.langMode, updatedAt: Date.now() }
            : { ...localState, updatedAt: Math.max(localState.updatedAt, Date.now()) };

          setPortalState(initialCloudState);
          portalStateRef.current = initialCloudState;
          isHydratedForUidRef.current = uid;
          await pushStateToCloud(uid, user.email, initialCloudState);
        } else {
          const data = snap.data() as Partial<CloudUserDocument>;
          const remoteState = normalizePortalState(data.portalState ?? data);
          const remoteUpdatedAt = Math.max(remoteState.updatedAt, Number(data.updatedAt) || 0);
          remoteState.updatedAt = remoteUpdatedAt;

          if (isSwitchingAccounts) {
            // Different user logged in on the same browser: do not merge previous account's data
            const nextState: PersistedPortalState = {
              ...remoteState,
              langMode: remoteState.langMode,
            };
            setPortalState(nextState);
            portalStateRef.current = nextState;
            writeLastSyncedUid(uid);
            isHydratedForUidRef.current = uid;
            setLastSyncedAt(remoteUpdatedAt || Date.now());
            setSyncStatus('synced');
          } else if (lastUid === null && hasMeaningfulProgress(localState)) {
            // Guest had local progress before signing in: merge so nothing is lost
            const merged = mergePortalStates(localState, remoteState);
            setPortalState(merged);
            portalStateRef.current = merged;
            isHydratedForUidRef.current = uid;
            await pushStateToCloud(uid, user.email, merged);
          } else if (localState.updatedAt > remoteUpdatedAt && hasMeaningfulProgress(localState)) {
            // Same user had newer offline changes locally: merge and push
            const merged = mergePortalStates(localState, remoteState);
            setPortalState(merged);
            portalStateRef.current = merged;
            isHydratedForUidRef.current = uid;
            await pushStateToCloud(uid, user.email, merged);
          } else {
            // Cloud state is authoritative / up to date
            setPortalState(remoteState);
            portalStateRef.current = remoteState;
            writeLastSyncedUid(uid);
            isHydratedForUidRef.current = uid;
            setLastSyncedAt(remoteUpdatedAt || Date.now());
            setSyncStatus('synced');
          }
        }

        if (cancelled) return;

        // Subscribe to real-time updates from other devices
        unsubscribeSnapshot = onSnapshot(
          userDocRef,
          (liveSnap) => {
            if (cancelled || !liveSnap.exists() || liveSnap.metadata.hasPendingWrites) return;
            const liveData = liveSnap.data() as Partial<CloudUserDocument>;
            if (liveData.clientId === CLIENT_ID) return;

            const incoming = normalizePortalState(liveData.portalState ?? liveData);
            const incomingUpdatedAt = Math.max(incoming.updatedAt, Number(liveData.updatedAt) || 0);
            incoming.updatedAt = incomingUpdatedAt;

            // Only apply remote snapshot if it is newer than our current local state
            if (incomingUpdatedAt > portalStateRef.current.updatedAt) {
              setPortalState(incoming);
              portalStateRef.current = incoming;
              setLastSyncedAt(incomingUpdatedAt);
              setSyncStatus('synced');
            }
          },
          (error) => {
            if (cancelled) return;
            console.warn('Firestore snapshot listener error:', error);
            setSyncError(getFirebaseErrorMessage(error));
            setSyncStatus(navigator.onLine ? 'error' : 'offline');
          }
        );
      } catch (error) {
        if (cancelled) return;
        console.warn('Failed to bootstrap Firestore sync:', error);
        setSyncError(getFirebaseErrorMessage(error));
        setSyncStatus(navigator.onLine ? 'error' : 'offline');
      }
    };

    void bootstrapCloudSync();

    return () => {
      cancelled = true;
      if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
      }
    };
  }, [isConfigured, pushStateToCloud, user]);

  const updatePortalState = useCallback(
    (
      updater: (prev: PersistedPortalState) => PersistedPortalState,
      options?: { immediateSync?: boolean }
    ) => {
      dirtyVersionRef.current += 1;
      setPortalState((prev) => {
        const next = updater(prev);
        const stamped: PersistedPortalState = {
          ...next,
          updatedAt: Date.now(),
        };
        portalStateRef.current = stamped;
        return stamped;
      });
      scheduleCloudPush(Boolean(options?.immediateSync));
    },
    [scheduleCloudPush]
  );

  const syncNow = useCallback(async () => {
    if (!user || !db) return;
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    await pushStateToCloud(user.uid, user.email, portalStateRef.current);
  }, [pushStateToCloud, user]);

  return {
    portalState,
    updatePortalState,
    syncStatus,
    lastSyncedAt,
    syncError,
    syncNow,
  };
}
