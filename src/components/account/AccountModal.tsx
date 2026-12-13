import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import type { LocalizedMessage } from '../../lib/firebaseErrors';
import type {
  BlitzTestAttempt,
  CloudSyncStatus,
  MistakeFrequencyEntry,
  ModuleProgressSummary,
  PersistedPortalState,
  TrainerViewMode,
  TrainingModule,
} from '../../types/trainer';
import { BilingualText, formatPlaceholder, RuOnly } from '../common/BilingualText';

export type AccountModalTab = 'stats' | 'account';
type AuthFormMode = 'login' | 'register' | 'reset';

interface AccountModalProps {
  isOpen: boolean;
  initialTab?: AccountModalTab;
  modules: TrainingModule[];
  portalState: PersistedPortalState;
  moduleSummaries: Record<string, ModuleProgressSummary>;
  overallProgress: ModuleProgressSummary;
  syncStatus: CloudSyncStatus;
  lastSyncedAt: number | null;
  syncError: LocalizedMessage | null;
  onSyncNow: () => Promise<void>;
  onOpenModule: (moduleId: string, initialMode?: TrainerViewMode) => void;
  onOpenModulePage: (moduleId: string, pageNum: number) => void;
  onShowToast: (de: string, ru?: string, icon?: string) => void;
  onClose: () => void;
}

interface AggregatedBlitzEntry extends BlitzTestAttempt {
  moduleId: string;
  moduleCode: string;
}

interface AggregatedMistakeEntry extends MistakeFrequencyEntry {
  moduleId: string;
  moduleCode: string;
  isActive: boolean;
}

function formatDateTime(timestamp: number): string {
  if (!timestamp) return '—';
  try {
    return new Intl.DateTimeFormat('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(timestamp));
  } catch {
    return '—';
  }
}

export function AccountModal({
  isOpen,
  initialTab = 'stats',
  modules,
  portalState,
  moduleSummaries,
  overallProgress,
  syncStatus,
  lastSyncedAt,
  syncError,
  onSyncNow,
  onOpenModule,
  onOpenModulePage,
  onShowToast,
  onClose,
}: AccountModalProps) {
  const { user, authLoading, isConfigured, signIn, signUp, signOut, resetPassword } = useAuth();
  const { isBilingual } = useLanguage();

  const [activeTab, setActiveTab] = useState<AccountModalTab>(initialTab);
  const [authMode, setAuthMode] = useState<AuthFormMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<LocalizedMessage | null>(null);
  const [formNotice, setFormNotice] = useState<LocalizedMessage | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setFormError(null);
      setFormNotice(null);
    }
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const activeModules = useMemo(
    () => modules.filter((mod) => mod.status !== 'coming_soon'),
    [modules]
  );

  const aggregatedStats = useMemo(() => {
    let totalChecks = 0;
    let correctChecks = 0;
    let incorrectChecks = 0;
    const blitzEntries: AggregatedBlitzEntry[] = [];
    const frequentMistakes: AggregatedMistakeEntry[] = [];

    for (const mod of activeModules) {
      const progress = portalState.modules[mod.id];
      if (!progress) continue;

      totalChecks += progress.stats.totalChecks;
      correctChecks += progress.stats.correctChecks;
      incorrectChecks += progress.stats.incorrectChecks;

      for (const attempt of progress.blitzHistory) {
        blitzEntries.push({
          ...attempt,
          moduleId: mod.id,
          moduleCode: mod.code,
        });
      }

      for (const freq of Object.values(progress.mistakeCounts)) {
        frequentMistakes.push({
          ...freq,
          moduleId: mod.id,
          moduleCode: mod.code,
          isActive: Boolean(progress.mistakes[freq.id]),
        });
      }
    }

    blitzEntries.sort((a, b) => b.timestamp - a.timestamp);
    frequentMistakes.sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      if (b.isBetriebsgefahr !== a.isBetriebsgefahr) return b.isBetriebsgefahr ? 1 : -1;
      return b.lastOccurredAt - a.lastOccurredAt;
    });

    const accuracyPct = totalChecks > 0 ? Math.round((correctChecks / totalChecks) * 100) : null;
    const passedTests = blitzEntries.filter((e) => e.passed).length;
    const avgBlitzPct =
      blitzEntries.length > 0
        ? Math.round(blitzEntries.reduce((sum, e) => sum + e.pct, 0) / blitzEntries.length)
        : null;

    return {
      totalChecks,
      correctChecks,
      incorrectChecks,
      accuracyPct,
      blitzEntries,
      passedTests,
      avgBlitzPct,
      frequentMistakes,
    };
  }, [activeModules, portalState.modules]);

  if (!isOpen) return null;

  const switchAuthMode = (nextMode: AuthFormMode) => {
    setAuthMode(nextMode);
    setFormError(null);
    setFormNotice(null);
  };

  const handleAuthSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFormNotice(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setFormError({
        de: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        ru: 'Введите корректный адрес электронной почты.',
      });
      return;
    }

    if (authMode === 'reset') {
      setSubmitting(true);
      const result = await resetPassword(trimmedEmail);
      setSubmitting(false);
      if (result.ok) {
        setFormNotice({
          de: 'E-Mail zum Zurücksetzen des Passworts wurde gesendet. Bitte prüfen Sie Ihr Postfach.',
          ru: 'Письмо для сброса пароля отправлено. Проверьте почту (включая папку «Спам»).',
        });
      } else if (result.error) {
        setFormError(result.error);
      }
      return;
    }

    if (password.length < 6) {
      setFormError({
        de: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
        ru: 'Пароль должен содержать не менее 6 символов.',
      });
      return;
    }

    if (authMode === 'register' && password !== confirmPassword) {
      setFormError({
        de: 'Die Passwörter stimmen nicht überein.',
        ru: 'Пароли не совпадают.',
      });
      return;
    }

    setSubmitting(true);
    const result =
      authMode === 'register'
        ? await signUp(trimmedEmail, password)
        : await signIn(trimmedEmail, password);
    setSubmitting(false);

    if (result.ok) {
      setPassword('');
      setConfirmPassword('');
      onShowToast(
        authMode === 'register' ? 'Konto erstellt & synchronisiert' : 'Erfolgreich angemeldet',
        authMode === 'register' ? 'Аккаунт создан и синхронизирован' : 'Вход выполнен успешно',
        '☁️'
      );
    } else if (result.error) {
      setFormError(result.error);
    }
  };

  const handleSignOut = async () => {
    setSubmitting(true);
    setFormError(null);
    await onSyncNow();
    const result = await signOut();
    setSubmitting(false);
    if (result.ok) {
      onShowToast('Abgemeldet', 'Вы вышли из аккаунта', '👋');
    } else if (result.error) {
      setFormError(result.error);
    }
  };

  const handleManualSync = async () => {
    await onSyncNow();
    onShowToast('Synchronisation abgeschlossen', 'Синхронизация завершена', '☁️');
  };

  const handleJumpToPage = (moduleId: string, pageNum: number) => {
    onOpenModulePage(moduleId, pageNum);
    onClose();
  };

  const handleStartBlitz = (moduleId: string) => {
    onOpenModule(moduleId, 'blitz');
    onClose();
  };

  const syncStatusBadge = (() => {
    switch (syncStatus) {
      case 'synced':
        return {
          cls: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          dot: 'bg-emerald-500',
          de: 'Cloud synchronisiert',
          ru: 'Синхронизировано с облаком',
        };
      case 'syncing':
        return {
          cls: 'bg-amber-100 text-amber-900 border-amber-200',
          dot: 'bg-amber-500 animate-pulse',
          de: 'Wird synchronisiert...',
          ru: 'Синхронизация...',
        };
      case 'offline':
        return {
          cls: 'bg-slate-100 text-slate-700 border-slate-300',
          dot: 'bg-slate-400',
          de: 'Offline (lokaler Cache)',
          ru: 'Офлайн (локальный кэш)',
        };
      case 'error':
        return {
          cls: 'bg-rose-100 text-rose-800 border-rose-200',
          dot: 'bg-rose-500',
          de: 'Sync-Fehler',
          ru: 'Ошибка синхронизации',
        };
      default:
        return {
          cls: 'bg-slate-100 text-slate-600 border-slate-200',
          dot: 'bg-slate-400',
          de: 'Nur lokal gespeichert',
          ru: 'Только локальное хранение',
        };
    }
  })();

  const userInitial = (user?.email?.[0] ?? 'U').toUpperCase();
  const firstActiveModuleId = activeModules[0]?.id;

  return (
    <div
      className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-slate-200 bg-slate-50/70 space-y-4 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-base flex items-center justify-center shadow-xs shrink-0">
                {user ? userInitial : '👤'}
              </div>
              <div className="min-w-0">
                <h2
                  id="account-modal-title"
                  className="font-extrabold text-lg sm:text-xl text-slate-900 leading-tight"
                >
                  <BilingualText
                    de="Konto & Lernstatistik"
                    ru="Аккаунт и статистика"
                    separator=" — "
                  />
                </h2>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {user?.email ? (
                    user.email
                  ) : (
                    <BilingualText
                      de="Lokaler Fortschritt & geräteübergreifende Synchronisation"
                      ru="Локальный прогресс и синхронизация между устройствами"
                    />
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Schließen"
              className="w-9 h-9 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center font-bold transition cursor-pointer shrink-0"
            >
              ✕
            </button>
          </div>

          {/* Modal Tabs */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="inline-flex bg-slate-200/80 p-1 rounded-xl gap-1">
              <button
                type="button"
                onClick={() => setActiveTab('stats')}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeTab === 'stats'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                📊 <BilingualText de="Statistik" ru="Статистика" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('account')}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeTab === 'account'
                    ? 'bg-amber-400 text-slate-950 shadow-xs'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                ☁️ <BilingualText de="Konto & Sync" ru="Аккаунт и синхронизация" />
              </button>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${syncStatusBadge.cls}`}
            >
              <span className={`w-2 h-2 rounded-full ${syncStatusBadge.dot}`} />
              <BilingualText de={syncStatusBadge.de} ru={syncStatusBadge.ru} />
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === 'stats' ? (
            <>
              {/* Cloud Sync Prompt Banner (when signed out) */}
              {!user && isConfigured && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-amber-950">
                    <p className="font-bold">
                      <BilingualText
                        de="Fortschritt auf mehreren Geräten sichern?"
                        ru="Сохранить прогресс на всех устройствах?"
                      />
                    </p>
                    <p className="text-xs text-amber-800 mt-0.5">
                      <BilingualText
                        de="Melden Sie sich per E-Mail an, um Ihren aktuellen Stand in der Cloud zu synchronisieren."
                        ru="Войдите по электронной почте, чтобы синхронизировать текущий прогресс через облако."
                      />
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('account')}
                    className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs transition cursor-pointer shrink-0"
                  >
                    <BilingualText de="Anmelden" ru="Войти" /> →
                  </button>
                </div>
              )}

              {/* KPI Summary Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    <BilingualText de="Fortschritt" ru="Прогресс" />
                  </span>
                  <div className="text-2xl font-extrabold text-emerald-600">
                    {overallProgress.pct}%
                  </div>
                  <span className="text-xs text-slate-600 font-medium block">
                    <BilingualText
                      de={`${overallProgress.done} / ${overallProgress.total} Aufgaben`}
                      ru={`${overallProgress.done} / ${overallProgress.total} заданий`}
                    />
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    <BilingualText de="Genauigkeit" ru="Точность" />
                  </span>
                  <div className="text-2xl font-extrabold text-slate-900">
                    {aggregatedStats.accuracyPct !== null ? `${aggregatedStats.accuracyPct}%` : '—'}
                  </div>
                  <span className="text-xs text-slate-600 font-medium block">
                    <BilingualText
                      de={`${aggregatedStats.correctChecks} / ${aggregatedStats.totalChecks} richtig`}
                      ru={`${aggregatedStats.correctChecks} / ${aggregatedStats.totalChecks} верно`}
                    />
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    <BilingualText de="LZK-Tests" ru="Тесты LZK" />
                  </span>
                  <div className="text-2xl font-extrabold text-amber-600">
                    {aggregatedStats.passedTests} / {aggregatedStats.blitzEntries.length}
                  </div>
                  <span className="text-xs text-slate-600 font-medium block">
                    {aggregatedStats.avgBlitzPct !== null ? (
                      <BilingualText
                        de={`Ø ${aggregatedStats.avgBlitzPct}% bestanden`}
                        ru={`Средн. ${aggregatedStats.avgBlitzPct}%`}
                      />
                    ) : (
                      <BilingualText de="Noch kein Test" ru="Тестов пока нет" />
                    )}
                  </span>
                </div>

                <div
                  className={`p-3.5 rounded-xl border space-y-1 ${
                    overallProgress.mistakesCount > 0
                      ? 'bg-rose-50/70 border-rose-200'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    <BilingualText de="Offene Fehler" ru="Ошибки" />
                  </span>
                  <div
                    className={`text-2xl font-extrabold ${
                      overallProgress.mistakesCount > 0 ? 'text-rose-600' : 'text-emerald-600'
                    }`}
                  >
                    {overallProgress.mistakesCount}
                  </div>
                  <span className="text-xs text-slate-600 font-medium block">
                    <BilingualText de="im Fehlertraining" ru="в работе над ошибками" />
                  </span>
                </div>
              </div>

              {/* Section / Page Progress */}
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                  <BilingualText de="Fortschritt nach Abschnitten" ru="Прогресс по разделам" />
                </h3>

                {activeModules.map((mod) => {
                  const summary = moduleSummaries[mod.id] ?? {
                    done: 0,
                    total: 0,
                    pct: 0,
                    mistakesCount: 0,
                  };
                  const modProgress = portalState.modules[mod.id];
                  const solvedTasks = modProgress?.solvedTasks ?? {};

                  return (
                    <div
                      key={mod.id}
                      className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-lg">{mod.icon}</span>
                          <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                            {mod.code}
                          </span>
                          <span className="text-sm font-bold text-slate-900 truncate">
                            {mod.titleDe}
                          </span>
                        </div>
                        <span className="text-xs font-extrabold text-emerald-600">
                          {summary.pct}% ({summary.done}/{summary.total})
                        </span>
                      </div>

                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 transition-all duration-300"
                          style={{ width: `${summary.pct}%` }}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {mod.pagesMeta.map((page) => {
                          const doneCount = page.taskIds.filter((id) =>
                            Boolean(solvedTasks[id])
                          ).length;
                          const isComplete =
                            page.taskIds.length > 0 && doneCount === page.taskIds.length;
                          const isStarted = doneCount > 0;

                          return (
                            <button
                              key={page.num}
                              type="button"
                              onClick={() => handleJumpToPage(mod.id, page.num)}
                              className={`p-2.5 rounded-xl border text-left transition flex items-center justify-between gap-2 cursor-pointer ${
                                isComplete
                                  ? 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
                                  : isStarted
                                    ? 'bg-amber-50/70 border-amber-200 hover:bg-amber-100/80'
                                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="text-xs font-extrabold text-slate-900 block">
                                  S. {page.num}
                                </span>
                                <span className="text-[11px] text-slate-600 line-clamp-1 block">
                                  <BilingualText de={page.shortDe} ru={page.shortRu} />
                                </span>
                              </div>
                              <span
                                className={`px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 ${
                                  isComplete
                                    ? 'bg-emerald-600 text-white'
                                    : isStarted
                                      ? 'bg-amber-400 text-slate-950'
                                      : 'bg-slate-200 text-slate-600'
                                }`}
                              >
                                {isComplete ? '✓' : `${doneCount}/${page.taskIds.length}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* LZK Blitz-Test History */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                    <BilingualText
                      de="LZK-Testergebnisse"
                      ru="История результатов тестов LZK"
                    />
                  </h3>
                  {firstActiveModuleId && (
                    <button
                      type="button"
                      onClick={() => handleStartBlitz(firstActiveModuleId)}
                      className="text-xs font-bold text-slate-700 hover:text-slate-950 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-amber-100 transition cursor-pointer"
                    >
                      ⚡ <BilingualText de="Blitz-Test starten" ru="Запустить LZK" />
                    </button>
                  )}
                </div>

                {aggregatedStats.blitzEntries.length === 0 ? (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-500 text-center">
                    <BilingualText
                      de="Noch keine abgeschlossenen LZK-Blitztests."
                      ru="Завершённых блиц-тестов LZK пока нет."
                    />
                  </div>
                ) : (
                  <div className="space-y-2">
                    {aggregatedStats.blitzEntries.slice(0, 10).map((entry) => (
                      <div
                        key={entry.id}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                              entry.passed
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            <BilingualText
                              de={entry.passed ? 'Bestanden' : 'Nicht bestanden'}
                              ru={entry.passed ? 'Сдано' : 'Не сдано'}
                            />
                          </span>
                          <span className="text-xs font-bold text-slate-800">
                            {entry.score}/{entry.total} ({entry.pct}%)
                          </span>
                          {entry.criticalErrors > 0 && (
                            <span className="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">
                              {entry.criticalErrors}× Betriebsgefahr
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium flex items-center gap-2">
                          <span>{entry.moduleCode}</span>
                          <span>•</span>
                          <span>{formatDateTime(entry.timestamp)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Frequent Mistakes / Weak Spots */}
              <div className="space-y-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
                  <BilingualText
                    de="Häufige Fehler & Schwachstellen"
                    ru="Частые ошибки и слабые места"
                  />
                </h3>

                {aggregatedStats.frequentMistakes.length === 0 ? (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-500 text-center">
                    <BilingualText
                      de="Keine Fehler erfasst — weiter so!"
                      ru="Ошибок не зафиксировано — так держать!"
                    />
                  </div>
                ) : (
                  <div className="space-y-2">
                    {aggregatedStats.frequentMistakes.slice(0, 8).map((item) => (
                      <div
                        key={`${item.moduleId}-${item.id}`}
                        className={`p-3 rounded-xl bg-white border border-slate-200 border-l-4 ${
                          item.isBetriebsgefahr ? 'border-l-rose-600' : 'border-l-amber-400'
                        } flex flex-col sm:flex-row sm:items-center justify-between gap-2.5`}
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[11px] font-extrabold">
                              {item.count}×
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white text-[11px] font-bold">
                              S. {item.page}
                            </span>
                            {item.isBetriebsgefahr && (
                              <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold uppercase">
                                Betriebsgefahr
                              </span>
                            )}
                            {!item.isActive && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                                <BilingualText de="Gelernt" ru="Усвоено" />
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                            {item.promptDe}
                          </p>
                          {item.promptRu && (
                            <RuOnly as="p" className="text-xs text-slate-500">
                              {item.promptRu}
                            </RuOnly>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleJumpToPage(item.moduleId, item.page)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-400 text-slate-800 hover:text-slate-950 text-xs font-bold transition cursor-pointer shrink-0 self-start sm:self-center"
                        >
                          <BilingualText de={`Zu S. ${item.page} →`} ru={`К стр. ${item.page}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Account & Cloud Sync Tab */
            <div className="space-y-5">
              {!isConfigured ? (
                <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-2.5">
                  <h3 className="text-sm sm:text-base font-extrabold text-amber-950">
                    <BilingualText
                      de="Firebase Cloud-Sync ist noch nicht konfiguriert"
                      ru="Облачная синхронизация Firebase ещё не настроена"
                    />
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                    Ihr Fortschritt wird weiterhin sicher lokal im Browser gespeichert. Um die
                    E-Mail-Anmeldung und geräteübergreifende Synchronisation zu aktivieren, legen
                    Sie eine <code className="px-1.5 py-0.5 rounded bg-amber-100 font-mono text-xs">.env</code>
                    -Datei anhand von{' '}
                    <code className="px-1.5 py-0.5 rounded bg-amber-100 font-mono text-xs">.env.example</code>{' '}
                    mit Ihren Firebase-Projektdaten an.
                    <RuOnly className="block mt-1.5 text-amber-800">
                      Ваш прогресс продолжает надёжно сохраняться локально в браузере. Чтобы
                      включить вход по почте и синхронизацию между устройствами, создайте файл{' '}
                      <code className="px-1 py-0.5 rounded bg-amber-100 font-mono text-xs">.env</code>{' '}
                      на основе{' '}
                      <code className="px-1 py-0.5 rounded bg-amber-100 font-mono text-xs">.env.example</code>{' '}
                      и укажите параметры вашего проекта Firebase.
                    </RuOnly>
                  </p>
                </div>
              ) : authLoading ? (
                <div className="p-8 text-center text-sm font-semibold text-slate-500">
                  <BilingualText de="Kontostatus wird geladen..." ru="Загрузка статуса аккаунта..." />
                </div>
              ) : user ? (
                /* Signed-In Profile & Sync Panel */
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-2xl bg-slate-900 text-amber-400 font-extrabold text-lg flex items-center justify-center shrink-0">
                          {userInitial}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                            {user.email}
                          </p>
                          <p className="text-xs text-slate-500 font-mono truncate">
                            UID: {user.uid}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${syncStatusBadge.cls}`}
                      >
                        <span className={`w-2 h-2 rounded-full ${syncStatusBadge.dot}`} />
                        <BilingualText de={syncStatusBadge.de} ru={syncStatusBadge.ru} />
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-white border border-slate-200">
                        <span className="text-slate-500 font-semibold block">
                          <BilingualText de="Letzte Synchronisation" ru="Последняя синхронизация" />
                        </span>
                        <strong className="text-slate-900 text-sm mt-0.5 block">
                          {lastSyncedAt ? formatDateTime(lastSyncedAt) : '—'}
                        </strong>
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-slate-200">
                        <span className="text-slate-500 font-semibold block">
                          <BilingualText de="Speicherort" ru="Хранилище" />
                        </span>
                        <strong className="text-slate-900 text-sm mt-0.5 block">
                          Cloud Firestore + Local Cache
                        </strong>
                      </div>
                    </div>

                    {syncError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 font-medium">
                        {syncError.de}
                        <RuOnly as="p" className="text-xs text-rose-700 mt-1">
                          {syncError.ru}
                        </RuOnly>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleManualSync}
                        disabled={syncStatus === 'syncing' || submitting}
                        className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm shadow-xs transition disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                      >
                        🔄 <BilingualText de="Jetzt synchronisieren" ru="Синхронизировать сейчас" />
                      </button>

                      <button
                        type="button"
                        onClick={handleSignOut}
                        disabled={submitting}
                        className="px-4 py-2.5 rounded-xl bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs sm:text-sm transition disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <BilingualText de="Abmelden" ru="Выйти из аккаунта" />
                      </button>
                    </div>
                  </div>

                  {formError && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 font-semibold">
                      {formError.de}
                      <RuOnly as="p" className="text-xs text-rose-700 font-normal mt-1">
                        {formError.ru}
                      </RuOnly>
                    </div>
                  )}
                </div>
              ) : (
                /* Signed-Out Email Auth Form */
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => switchAuthMode('login')}
                      className={`flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                        authMode === 'login'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <BilingualText de="Anmelden" ru="Вход" />
                    </button>
                    <button
                      type="button"
                      onClick={() => switchAuthMode('register')}
                      className={`flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                        authMode === 'register'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <BilingualText de="Registrieren" ru="Регистрация" />
                    </button>
                    <button
                      type="button"
                      onClick={() => switchAuthMode('reset')}
                      className={`flex-1 px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                        authMode === 'reset'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <BilingualText de="Passwort zurücksetzen" ru="Сброс пароля" />
                    </button>
                  </div>

                  <form
                    onSubmit={handleAuthSubmit}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
                  >
                    <div className="space-y-1.5">
                      <label
                        htmlFor="auth-email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                      >
                        <BilingualText de="E-Mail-Adresse" ru="Электронная почта" />
                      </label>
                      <input
                        id="auth-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={formatPlaceholder(
                          isBilingual,
                          'name@beispiel.de',
                          'name@example.com'
                        )}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                      />
                    </div>

                    {authMode !== 'reset' && (
                      <div className="space-y-1.5">
                        <label
                          htmlFor="auth-password"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          <BilingualText de="Passwort" ru="Пароль" />
                        </label>
                        <input
                          id="auth-password"
                          type="password"
                          required
                          minLength={6}
                          autoComplete={
                            authMode === 'register' ? 'new-password' : 'current-password'
                          }
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder={formatPlaceholder(
                            isBilingual,
                            'Mindestens 6 Zeichen',
                            'Минимум 6 символов'
                          )}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                        />
                      </div>
                    )}

                    {authMode === 'register' && (
                      <div className="space-y-1.5">
                        <label
                          htmlFor="auth-password-confirm"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          <BilingualText de="Passwort bestätigen" ru="Повторите пароль" />
                        </label>
                        <input
                          id="auth-password-confirm"
                          type="password"
                          required
                          minLength={6}
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder={formatPlaceholder(
                            isBilingual,
                            'Passwort wiederholen',
                            'Повторите пароль'
                          )}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                        />
                      </div>
                    )}

                    {formError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 font-semibold">
                        {formError.de}
                        <RuOnly as="p" className="text-xs text-rose-700 font-normal mt-1">
                          {formError.ru}
                        </RuOnly>
                      </div>
                    )}

                    {formNotice && (
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 font-semibold">
                        {formNotice.de}
                        <RuOnly as="p" className="text-xs text-emerald-700 font-normal mt-1">
                          {formNotice.ru}
                        </RuOnly>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-sm shadow-sm transition disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <BilingualText de="Bitte warten..." ru="Подождите..." />
                      ) : authMode === 'login' ? (
                        <BilingualText de="Mit E-Mail anmelden" ru="Войти по почте" />
                      ) : authMode === 'register' ? (
                        <BilingualText de="Konto erstellen" ru="Создать аккаунт" />
                      ) : (
                        <BilingualText
                          de="Link zum Zurücksetzen senden"
                          ru="Отправить ссылку для сброса"
                        />
                      )}
                    </button>
                  </form>

                  <p className="text-xs text-slate-500 leading-relaxed px-1">
                    Ihr bereits lokal gespeicherter Lernfortschritt bleibt erhalten und wird nach
                    der Anmeldung automatisch mit Ihrem Konto synchronisiert.
                    <RuOnly className="block mt-1">
                      Уже сохранённый локальный прогресс не пропадёт и автоматически объединится с
                      вашим облачным аккаунтом после входа.
                    </RuOnly>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
