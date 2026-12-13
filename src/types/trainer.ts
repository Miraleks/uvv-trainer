import type { ReactNode } from 'react';

export type LanguageMode = 'de' | 'bilingual';

export type TrainerViewMode = 'workbook' | 'blitz' | 'cards' | 'mistakes';

export type ModuleStatus = 'active' | 'coming_soon';

export type JaNeinAnswer = 'ja' | 'nein';

export type PictoIconType = 'forbid' | 'aed' | 'toxic' | 'wash' | 'train_warn';

export type TrackStripeType =
  | 'yellow_black'
  | 'orange_white'
  | 'red_white'
  | 'white_ne8'
  | 'orange_so13';

export interface PageMeta {
  num: number;
  shortDe: string;
  shortRu: string;
  badgeDe: string;
  titleDe: string;
  subtitleRu: string;
  taskIds: string[];
}

export interface JaNeinQuestion {
  id: string;
  de: string;
  ru: string;
  ans: JaNeinAnswer;
  isBetriebsgefahr: boolean;
  expDe: string;
  expRu: string;
}

export interface MultiSelectOption {
  id: string;
  ok: boolean;
  de: string;
  ru: string;
}

export interface MultiSelectTaskConfig {
  taskId: string;
  page: number;
  badgeDe?: string;
  titleDe: string;
  subtitleRu: string;
  mistakeTitleDe: string;
  expDe: string;
  expRu: string;
  isBetriebsgefahr?: boolean;
  columns?: 1 | 2;
  options: MultiSelectOption[];
}

export interface SelectOption {
  value: string;
  de: string;
  ru?: string;
  ruSeparator?: 'paren' | 'dash';
}

export interface GapFillOption {
  value: string;
  label: string;
}

export interface GapFillItem {
  id: string;
  correctValue: string;
  options: GapFillOption[];
}

export interface PictoQuestionItem {
  id: string;
  svg: PictoIconType;
  ans: string;
  labelDe: string;
}

export interface SafetyColorItem {
  id: string;
  colorClass: string;
  nameDe: string;
  nameRu: string;
  ans: string;
}

export interface TrackStripeItem {
  id: string;
  svg: TrackStripeType;
  ans: string;
  labelDe: string;
}

export interface CouplingPartItem {
  id: string;
  num: number;
  ans: string;
  hintRu: string;
}

export interface CouplingStepItem {
  id: string;
  de: string;
  ru: string;
}

export interface OverheadDistanceItem {
  id: string;
  labelDe: string;
  labelRu: string;
  ans: string;
  options: { value: string; label: string }[];
}

export interface BlitzOption {
  de: string;
  ru: string;
  correct: boolean;
}

export interface BlitzQuestion {
  id: string;
  page: number;
  qDe: string;
  qRu: string;
  options: BlitzOption[];
  isBetriebsgefahr: boolean;
  expDe: string;
  expRu: string;
}

export interface Flashcard {
  id: string;
  cat: string;
  badgeDe: string;
  badgeRu: string;
  frontDe: string;
  frontRu: string;
  backDe: string;
  backRu: string;
}

export type FlashcardItem = Flashcard;

export interface MistakeRecord {
  id: string;
  page: number;
  titleDe: string;
  titleRu?: string;
  promptDe: string;
  promptRu?: string;
  correctTextDe: string;
  correctTextRu?: string;
  explanationDe?: string;
  explanationRu?: string;
  isBetriebsgefahr: boolean;
}

export interface TrainingModule {
  id: string;
  code: string;
  titleDe: string;
  titleRu: string;
  descriptionDe: string;
  descriptionRu: string;
  icon: string;
  status?: ModuleStatus;
  pagesMeta: PageMeta[];
  blitzQuestions: BlitzQuestion[];
  flashcards: Flashcard[];
  renderWorkbookPage: (pageNum: number) => ReactNode;
}

export interface BlitzTestAttempt {
  id: string;
  timestamp: number;
  score: number;
  total: number;
  pct: number;
  criticalErrors: number;
  passed: boolean;
}

export interface AnswerAttemptStats {
  totalChecks: number;
  correctChecks: number;
  incorrectChecks: number;
}

export interface MistakeFrequencyEntry {
  id: string;
  page: number;
  titleDe: string;
  promptDe: string;
  promptRu?: string;
  isBetriebsgefahr: boolean;
  count: number;
  lastOccurredAt: number;
}

export interface ModuleProgressState {
  selectedPage: number;
  solvedTasks: Record<string, boolean>;
  mistakes: Record<string, MistakeRecord>;
  stats: AnswerAttemptStats;
  blitzHistory: BlitzTestAttempt[];
  mistakeCounts: Record<string, MistakeFrequencyEntry>;
}

export interface PersistedPortalState {
  langMode: LanguageMode;
  modules: Record<string, ModuleProgressState>;
  updatedAt: number;
}

export type CloudSyncStatus = 'local' | 'syncing' | 'synced' | 'offline' | 'error';

export interface ModuleProgressSummary {
  done: number;
  total: number;
  pct: number;
  mistakesCount: number;
}

export interface ToastMessage {
  id: number;
  messageDe: string;
  messageRu?: string;
  icon: string;
}
