import { useMemo } from 'react';
import { ResetModal } from './components/common/ResetModal';
import { Toast } from './components/common/Toast';
import { Header } from './components/layout/Header';
import { BlitzTestView } from './components/views/BlitzTestView';
import { FlashcardsView } from './components/views/FlashcardsView';
import { MistakesView } from './components/views/MistakesView';
import { WorkbookView } from './components/views/WorkbookView';
import { LanguageContext } from './context/LanguageContext';
import { useTrainerState } from './hooks/useTrainerState';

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

  return (
    <LanguageContext.Provider value={languageContextValue}>
      <Header
        progress={trainer.progress}
        currentMode={trainer.currentMode}
        mistakesCount={trainer.mistakesCount}
        onSelectMode={trainer.setCurrentMode}
        onOpenResetModal={trainer.openResetModal}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-6">
        {trainer.currentMode === 'workbook' && (
          <WorkbookView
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
            key={trainer.resetVersion}
            onRecordMistake={trainer.recordMistake}
            onClearMistake={trainer.clearMistake}
            onGoToMistakes={() => trainer.setCurrentMode('mistakes')}
          />
        )}

        {trainer.currentMode === 'cards' && (
          <FlashcardsView onShowToast={trainer.showToast} />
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
      </main>

      <ResetModal
        isOpen={trainer.isResetModalOpen}
        onClose={trainer.closeResetModal}
        onConfirm={trainer.confirmResetProgress}
      />

      <Toast toast={trainer.toast} />
    </LanguageContext.Provider>
  );
}

export default App;
