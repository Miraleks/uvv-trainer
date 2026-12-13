import { useCallback, useMemo, useState } from 'react';
import { AccountModal, type AccountModalTab } from './components/account/AccountModal';
import { ResetModal } from './components/common/ResetModal';
import { Toast } from './components/common/Toast';
import { Header } from './components/layout/Header';
import { BlitzTestView } from './components/views/BlitzTestView';
import { FlashcardsView } from './components/views/FlashcardsView';
import { MistakesView } from './components/views/MistakesView';
import { ModuleHubView } from './components/views/ModuleHubView';
import { WorkbookView } from './components/views/WorkbookView';
import { LanguageContext } from './context/LanguageContext';
import { useTrainerState } from './hooks/useTrainerState';
import { TRAINING_MODULES } from './modules/registry';

export function App() {
  const trainer = useTrainerState();
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [accountModalTab, setAccountModalTab] = useState<AccountModalTab>('stats');

  const languageContextValue = useMemo(
    () => ({
      langMode: trainer.langMode,
      isBilingual: trainer.langMode === 'bilingual',
      setLangMode: trainer.setLangMode,
    }),
    [trainer.langMode, trainer.setLangMode]
  );

  const handleOpenAccountModal = useCallback((tab: AccountModalTab) => {
    setAccountModalTab(tab);
    setIsAccountModalOpen(true);
  }, []);

  const handleCloseAccountModal = useCallback(() => {
    setIsAccountModalOpen(false);
  }, []);

  const handleMarkMistakeLearned = (id: string) => {
    trainer.clearMistake(id);
    trainer.showToast('Entfernt', 'Вопрос убран из списка ошибок');
  };

  const activeModule = trainer.activeModule;

  return (
    <LanguageContext.Provider value={languageContextValue}>
      <Header
        activeModule={activeModule}
        progress={activeModule ? trainer.activeProgress : trainer.overallProgress}
        currentMode={trainer.currentMode}
        mistakesCount={trainer.mistakesCount}
        syncStatus={trainer.syncStatus}
        onGoToHub={trainer.goToModuleHub}
        onSelectMode={trainer.setCurrentMode}
        onOpenAccountModal={handleOpenAccountModal}
        onOpenResetModal={trainer.openResetModal}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6">
        {!activeModule ? (
          <ModuleHubView
            modules={TRAINING_MODULES}
            moduleSummaries={trainer.moduleSummaries}
            overallProgress={trainer.overallProgress}
            onOpenModule={trainer.openModule}
            onOpenStats={() => handleOpenAccountModal('stats')}
          />
        ) : (
          <>
            {trainer.currentMode === 'workbook' && (
              <WorkbookView
                activeModule={activeModule}
                selectedPage={trainer.selectedPage}
                solvedTasks={trainer.solvedTasks}
                resetVersion={trainer.resetVersion}
                onSelectPage={trainer.selectPage}
                onRecordCorrectAttempt={trainer.recordCorrectAttempt}
                onTaskSolved={trainer.recordTaskSolved}
                onRecordMistake={trainer.recordMistake}
                onClearMistake={trainer.clearMistake}
                onShowToast={trainer.showToast}
              />
            )}

            {trainer.currentMode === 'blitz' && (
              <BlitzTestView
                key={`${activeModule.id}-${trainer.resetVersion}`}
                questions={activeModule.blitzQuestions}
                pagesCount={activeModule.pagesMeta.length}
                onRecordCorrectAttempt={trainer.recordCorrectAttempt}
                onRecordMistake={trainer.recordMistake}
                onRecordBlitzAttempt={trainer.recordBlitzAttempt}
                onClearMistake={trainer.clearMistake}
                onGoToMistakes={() => trainer.setCurrentMode('mistakes')}
              />
            )}

            {trainer.currentMode === 'cards' && (
              <FlashcardsView
                key={activeModule.id}
                moduleCode={activeModule.code}
                flashcards={activeModule.flashcards}
                onShowToast={trainer.showToast}
              />
            )}

            {trainer.currentMode === 'mistakes' && (
              <MistakesView
                mistakes={trainer.mistakesList}
                onMarkLearned={handleMarkMistakeLearned}
                onClearAll={trainer.clearAllMistakes}
                onGoToPage={trainer.goToPageFromMistake}
                onStartBlitz={() => trainer.setCurrentMode('blitz')}
              />
            )}
          </>
        )}
      </main>

      <AccountModal
        isOpen={isAccountModalOpen}
        initialTab={accountModalTab}
        modules={TRAINING_MODULES}
        portalState={trainer.portalState}
        moduleSummaries={trainer.moduleSummaries}
        overallProgress={trainer.overallProgress}
        syncStatus={trainer.syncStatus}
        lastSyncedAt={trainer.lastSyncedAt}
        syncError={trainer.syncError}
        onSyncNow={trainer.syncNow}
        onOpenModule={trainer.openModule}
        onOpenModulePage={trainer.openModulePage}
        onShowToast={trainer.showToast}
        onClose={handleCloseAccountModal}
      />

      <ResetModal
        isOpen={trainer.isResetModalOpen}
        moduleCode={activeModule?.code}
        moduleTitleDe={activeModule?.titleDe}
        onClose={trainer.closeResetModal}
        onConfirm={trainer.confirmResetProgress}
      />

      <Toast toast={trainer.toast} />
    </LanguageContext.Provider>
  );
}

export default App;
