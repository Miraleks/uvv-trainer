import type {
  AnswerAttemptStats,
  BlitzTestAttempt,
  LanguageMode,
  MistakeFrequencyEntry,
  MistakeRecord,
  ModuleProgressState,
  PersistedPortalState,
} from '../types/trainer';

export const MAX_BLITZ_HISTORY = 50;

export const DEFAULT_ANSWER_STATS: AnswerAttemptStats = {
  totalChecks: 0,
  correctChecks: 0,
  incorrectChecks: 0,
};

export function createDefaultModuleProgress(): ModuleProgressState {
  return {
    selectedPage: 1,
    solvedTasks: {},
    mistakes: {},
    stats: { ...DEFAULT_ANSWER_STATS },
    blitzHistory: [],
    mistakeCounts: {},
  };
}

export function createDefaultPortalState(): PersistedPortalState {
  return {
    langMode: 'de',
    modules: {},
    updatedAt: 0,
  };
}

function normalizePage(page: unknown): number {
  if (typeof page !== 'number' || Number.isNaN(page) || page < 1) return 1;
  return Math.trunc(page);
}

function normalizeNonNegInt(val: unknown): number {
  if (typeof val !== 'number' || !Number.isFinite(val) || val < 0) return 0;
  return Math.trunc(val);
}

function normalizeAnswerStats(raw: unknown): AnswerAttemptStats {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_ANSWER_STATS };
  }
  const data = raw as Partial<AnswerAttemptStats>;
  const correctChecks = normalizeNonNegInt(data.correctChecks);
  const incorrectChecks = normalizeNonNegInt(data.incorrectChecks);
  const totalChecks = Math.max(normalizeNonNegInt(data.totalChecks), correctChecks + incorrectChecks);
  return { totalChecks, correctChecks, incorrectChecks };
}

function normalizeBlitzHistory(raw: unknown): BlitzTestAttempt[] {
  if (!Array.isArray(raw)) return [];
  const normalized: BlitzTestAttempt[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const entry = item as Partial<BlitzTestAttempt>;
    if (typeof entry.id !== 'string' || !entry.id) continue;
    const total = Math.max(1, normalizeNonNegInt(entry.total));
    const score = Math.min(total, normalizeNonNegInt(entry.score));
    const pct =
      typeof entry.pct === 'number' && Number.isFinite(entry.pct)
        ? Math.min(100, Math.max(0, Math.round(entry.pct)))
        : Math.round((score / total) * 100);
    const criticalErrors = normalizeNonNegInt(entry.criticalErrors);
    const timestamp = normalizeNonNegInt(entry.timestamp);
    normalized.push({
      id: entry.id,
      timestamp,
      score,
      total,
      pct,
      criticalErrors,
      passed: typeof entry.passed === 'boolean' ? entry.passed : pct >= 80 && criticalErrors === 0,
    });
  }
  return normalized
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, MAX_BLITZ_HISTORY);
}

function normalizeMistakeRecord(raw: unknown): MistakeRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<MistakeRecord>;
  if (typeof r.id !== 'string' || !r.id) return null;
  const record: MistakeRecord = {
    id: r.id,
    page: normalizePage(r.page),
    titleDe: typeof r.titleDe === 'string' ? r.titleDe : '',
    promptDe: typeof r.promptDe === 'string' ? r.promptDe : '',
    correctTextDe: typeof r.correctTextDe === 'string' ? r.correctTextDe : '',
    isBetriebsgefahr: Boolean(r.isBetriebsgefahr),
  };
  if (typeof r.titleRu === 'string') record.titleRu = r.titleRu;
  if (typeof r.promptRu === 'string') record.promptRu = r.promptRu;
  if (typeof r.correctTextRu === 'string') record.correctTextRu = r.correctTextRu;
  if (typeof r.explanationDe === 'string') record.explanationDe = r.explanationDe;
  if (typeof r.explanationRu === 'string') record.explanationRu = r.explanationRu;
  return record;
}

function normalizeMistakeCounts(
  raw: unknown,
  fallbackMistakes: Record<string, MistakeRecord>
): Record<string, MistakeFrequencyEntry> {
  const result: Record<string, MistakeFrequencyEntry> = {};

  if (raw && typeof raw === 'object') {
    for (const [id, entryRaw] of Object.entries(raw as Record<string, unknown>)) {
      if (!entryRaw || typeof entryRaw !== 'object') continue;
      const entry = entryRaw as Partial<MistakeFrequencyEntry>;
      const normalized: MistakeFrequencyEntry = {
        id: typeof entry.id === 'string' && entry.id ? entry.id : id,
        page: normalizePage(entry.page),
        titleDe: typeof entry.titleDe === 'string' ? entry.titleDe : '',
        promptDe: typeof entry.promptDe === 'string' ? entry.promptDe : '',
        isBetriebsgefahr: Boolean(entry.isBetriebsgefahr),
        count: Math.max(1, normalizeNonNegInt(entry.count)),
        lastOccurredAt: normalizeNonNegInt(entry.lastOccurredAt),
      };
      if (typeof entry.promptRu === 'string') normalized.promptRu = entry.promptRu;
      result[normalized.id] = normalized;
    }
  }

  // Backfill from active mistakes if migrating from an older state without mistakeCounts
  for (const mistake of Object.values(fallbackMistakes)) {
    if (!result[mistake.id]) {
      const entry: MistakeFrequencyEntry = {
        id: mistake.id,
        page: mistake.page,
        titleDe: mistake.titleDe,
        promptDe: mistake.promptDe,
        isBetriebsgefahr: mistake.isBetriebsgefahr,
        count: 1,
        lastOccurredAt: 0,
      };
      if (mistake.promptRu) entry.promptRu = mistake.promptRu;
      result[mistake.id] = entry;
    }
  }

  return result;
}

export function normalizeModuleProgress(raw: unknown): ModuleProgressState {
  if (!raw || typeof raw !== 'object') {
    return createDefaultModuleProgress();
  }
  const data = raw as Partial<ModuleProgressState>;

  const solvedTasks: Record<string, boolean> = {};
  if (data.solvedTasks && typeof data.solvedTasks === 'object') {
    for (const [taskId, solved] of Object.entries(data.solvedTasks)) {
      if (solved === true) {
        solvedTasks[taskId] = true;
      }
    }
  }

  const mistakes: Record<string, MistakeRecord> = {};
  if (data.mistakes && typeof data.mistakes === 'object') {
    for (const [id, rec] of Object.entries(data.mistakes)) {
      const normalized = normalizeMistakeRecord(rec);
      if (normalized) {
        mistakes[id] = normalized;
      }
    }
  }

  return {
    selectedPage: normalizePage(data.selectedPage),
    solvedTasks,
    mistakes,
    stats: normalizeAnswerStats(data.stats),
    blitzHistory: normalizeBlitzHistory(data.blitzHistory),
    mistakeCounts: normalizeMistakeCounts(data.mistakeCounts, mistakes),
  };
}

export function normalizePortalState(raw: unknown): PersistedPortalState {
  if (!raw || typeof raw !== 'object') {
    return createDefaultPortalState();
  }
  const parsed = raw as Partial<PersistedPortalState>;
  const langMode: LanguageMode = parsed.langMode === 'bilingual' ? 'bilingual' : 'de';
  const normalizedModules: Record<string, ModuleProgressState> = {};

  if (parsed.modules && typeof parsed.modules === 'object') {
    for (const [moduleId, modState] of Object.entries(parsed.modules)) {
      normalizedModules[moduleId] = normalizeModuleProgress(modState);
    }
  }

  const updatedAt = normalizeNonNegInt(parsed.updatedAt);

  return {
    langMode,
    modules: normalizedModules,
    updatedAt,
  };
}

/**
 * Checks whether a portal state contains any meaningful user progress or statistics.
 */
export function hasMeaningfulProgress(state: PersistedPortalState): boolean {
  for (const mod of Object.values(state.modules)) {
    if (Object.keys(mod.solvedTasks).length > 0) return true;
    if (Object.keys(mod.mistakes).length > 0) return true;
    if (mod.blitzHistory.length > 0) return true;
    if (mod.stats.totalChecks > 0) return true;
    if (Object.keys(mod.mistakeCounts).length > 0) return true;
  }
  return false;
}

/**
 * Idempotently merges two module progress states (e.g., local guest progress + cloud account progress)
 * so that no solved tasks, test history, or mistake records are lost during initial migration/sync.
 */
function mergeModuleProgress(
  local: ModuleProgressState | undefined,
  remote: ModuleProgressState | undefined,
  preferLocalMeta: boolean
): ModuleProgressState {
  if (!local) return remote ? normalizeModuleProgress(remote) : createDefaultModuleProgress();
  if (!remote) return normalizeModuleProgress(local);

  const solvedTasks: Record<string, boolean> = {
    ...remote.solvedTasks,
    ...local.solvedTasks,
  };

  const mistakes: Record<string, MistakeRecord> = {
    ...remote.mistakes,
    ...local.mistakes,
  };

  const mistakeCounts: Record<string, MistakeFrequencyEntry> = { ...remote.mistakeCounts };
  for (const [id, localEntry] of Object.entries(local.mistakeCounts)) {
    const existing = mistakeCounts[id];
    if (!existing) {
      mistakeCounts[id] = localEntry;
    } else {
      mistakeCounts[id] = {
        ...existing,
        ...localEntry,
        count: Math.max(existing.count, localEntry.count),
        lastOccurredAt: Math.max(existing.lastOccurredAt, localEntry.lastOccurredAt),
      };
    }
  }

  const blitzMap = new Map<string, BlitzTestAttempt>();
  for (const attempt of [...remote.blitzHistory, ...local.blitzHistory]) {
    if (!blitzMap.has(attempt.id)) {
      blitzMap.set(attempt.id, attempt);
    }
  }
  const blitzHistory = Array.from(blitzMap.values())
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, MAX_BLITZ_HISTORY);

  const correctChecks = Math.max(local.stats.correctChecks, remote.stats.correctChecks);
  const incorrectChecks = Math.max(local.stats.incorrectChecks, remote.stats.incorrectChecks);
  const totalChecks = Math.max(
    local.stats.totalChecks,
    remote.stats.totalChecks,
    correctChecks + incorrectChecks
  );

  return {
    selectedPage: preferLocalMeta ? local.selectedPage : remote.selectedPage,
    solvedTasks,
    mistakes,
    stats: { totalChecks, correctChecks, incorrectChecks },
    blitzHistory,
    mistakeCounts,
  };
}

export function mergePortalStates(
  local: PersistedPortalState,
  remote: PersistedPortalState
): PersistedPortalState {
  const preferLocalMeta = local.updatedAt > remote.updatedAt;
  const moduleIds = new Set([...Object.keys(remote.modules), ...Object.keys(local.modules)]);
  const mergedModules: Record<string, ModuleProgressState> = {};

  for (const moduleId of moduleIds) {
    mergedModules[moduleId] = mergeModuleProgress(
      local.modules[moduleId],
      remote.modules[moduleId],
      preferLocalMeta
    );
  }

  return {
    langMode: local.langMode,
    modules: mergedModules,
    updatedAt: Math.max(local.updatedAt, remote.updatedAt, Date.now()),
  };
}

/**
 * Removes any `undefined` properties recursively so Firestore `setDoc` never rejects payloads.
 */
export function stripUndefinedDeep<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
