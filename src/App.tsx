import { useMemo } from 'react';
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

  const languageContextValue = useMemo(
    () => ({
      langMode: trainer.langMode,
      isBilingual: trainer.langMode === 'bilingual',
      setLangMode: trainer.setLangMode,
    }),
    [trainer.langMode, trainer.setLangMode]
  );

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
        onGoToHub={trainer.goToModuleHub}
        onSelectMode={trainer.setCurrentMode}
        onOpenResetModal={trainer.openResetModal}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6">
        {!activeModule ? (
          <ModuleHubView
            modules={TRAINING_MODULES}
            moduleSummaries={trainer.moduleSummaries}
            overallProgress={trainer.overallProgress}
            onOpenModule={trainer.openModule}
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
                onRecordMistake={trainer.recordMistake}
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
