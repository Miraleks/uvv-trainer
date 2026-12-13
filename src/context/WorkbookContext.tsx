import { createContext, useContext } from 'react';
import type { MistakeRecord } from '../types/trainer';

export interface WorkbookContextValue {
  solvedTasks: Record<string, boolean>;
  onRecordCorrectAttempt: () => void;
  onTaskSolved: (taskId: string, options?: { skipAttemptCount?: boolean }) => void;
  onRecordMistake: (mistake: MistakeRecord) => void;
  onClearMistake: (id: string) => void;
  onShowToast: (de: string, ru?: string, icon?: string) => void;
}

export const WorkbookContext = createContext<WorkbookContextValue | null>(null);

export function useWorkbookContext(): WorkbookContextValue {
  const ctx = useContext(WorkbookContext);
  if (!ctx) {
    throw new Error('useWorkbookContext must be used within a WorkbookContext.Provider');
  }
  return ctx;
}
