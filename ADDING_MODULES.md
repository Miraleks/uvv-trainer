# Adding a New Training Module

The DEA LZK Platform is designed around a modular architecture so new railway training modules (e.g., Signals / Ril 301, Brakes / Ril 915, Operating Rules / Ril 408) can be added **without modifying core UI views** (`ModuleHubView`, `WorkbookView`, `BlitzTestView`, `FlashcardsView`, `MistakesView`, or `Header`).

Per-module progress (`selectedPage`, `solvedTasks`, and `mistakes`) is automatically isolated in `localStorage` under `dea_trainer_portal_v1` using each module's `id`, while the `DE` / `DE + RU` language setting remains global across the portal.

---

## 1. Directory Layout

Create a self-contained folder under `src/modules/<module-id>/` using a lowercase kebab-case identifier (for example, `ril-301-signals`):

```text
src/modules/<module-id>/
├── index.ts                # Exports the module object implementing TrainingModule
├── pagesMeta.ts            # Metadata & taskIds for every workbook page in this module
├── workbookQuestions.ts    # Question banks, options, gap-fills, and task configs
├── blitzQuestions.ts       # LZK Blitz-Test multiple-choice questions
├── flashcards.ts           # Flashcards with categories and DE/RU content
├── svg/                    # (Optional) Module-specific inline SVG diagrams or icons
│   └── ExampleDiagram.tsx
└── pages/                  # Workbook page components (Page1.tsx .. PageN.tsx)
    ├── Page1.tsx
    └── Page2.tsx
```

Reference implementation: `src/modules/uvv-214-089/`.

---

## 2. The `TrainingModule` Interface

Every module must export an object matching `TrainingModule` (defined in `src/types/trainer.ts`):

```ts
export interface TrainingModule {
  id: string;                  // Unique stable ID (also used as localStorage key)
  code: string;                // Short badge label, e.g. 'Modul 01 • Ril 301'
  titleDe: string;             // German title (always displayed)
  titleRu: string;             // Russian title (shown in DE + RU mode)
  descriptionDe: string;       // Brief German summary for the Module Hub card
  descriptionRu: string;       // Brief Russian summary for the Module Hub card
  icon: string;                // Emoji or icon string shown on the hub card
  status?: 'active' | 'coming_soon'; // Defaults to 'active'; 'coming_soon' renders a non-clickable preview card
  pagesMeta: PageMeta[];       // Ordered list of workbook pages (num: 1..N)
  blitzQuestions: BlitzQuestion[]; // Question bank for the LZK Blitz-Test (up to 10 picked randomly)
  flashcards: Flashcard[];     // Flashcard deck (category filters are auto-derived)
  renderWorkbookPage: (pageNum: number) => ReactNode; // Returns the active page component
}
```

---

## 3. Creating the Data Files

### `pagesMeta.ts`

Define metadata and task IDs for each workbook page. Every task ID listed in `taskIds` contributes to the module's progress bar and the portal's overall completion percentage.

```ts
import type { PageMeta } from '../../types/trainer';

export const PAGES_META: PageMeta[] = [
  {
    num: 1,
    shortDe: 'Hauptsignale',
    shortRu: 'Основные сигналы',
    badgeDe: 'Seite 1 • Hauptsignale (Ril 301)',
    titleDe: 'Hp- und Ks-Signale sicher erkennen',
    subtitleRu: 'Распознавание основных сигналов Hp и Ks',
    taskIds: ['sig_p1_t1', 'sig_p1_t2'],
  },
];
```

> **Tip:** Prefix task IDs and question IDs with a short module prefix (e.g., `sig_p1_t1`, `sig_bz_1`) to keep IDs unambiguous.

### `workbookQuestions.ts`

Store all module-specific question arrays and configurations (such as `JaNeinQuestion[]`, `MultiSelectTaskConfig`, `SelectOption[]`, etc.) separated from React components.

- Set `isBetriebsgefahr: true` on safety-critical items so wrong answers display the pulsing **Betriebsgefahr!** badge and are highlighted in `MistakesView`.
- Provide both German (`de` / `expDe`) and Russian (`ru` / `expRu`) strings so `DE + RU` bilingual mode works seamlessly.

### `blitzQuestions.ts`

Define an array of `BlitzQuestion` objects. `BlitzTestView` automatically:
- Picks up to 10 random questions (`Math.min(10, questions.length)`).
- Shuffles answer options per run.
- Evaluates pass/fail (`>= 80%` score **and** `0` `Betriebsgefahr` errors).
- Records wrong answers into the active module's `Fehlertraining` list.

```ts
import type { BlitzQuestion } from '../../types/trainer';

export const BLITZ_QUESTIONS: BlitzQuestion[] = [
  {
    id: 'sig_bz_1',
    page: 1,
    qDe: 'Welche Bedeutung hat das Signal Hp 0?',
    qRu: 'Что означает сигнал Hp 0?',
    options: [
      { de: 'Halt', ru: 'Стой', correct: true },
      { de: 'Fahrt', ru: 'Движение разрешено', correct: false },
      { de: 'Langsamfahrt', ru: 'Движение с уменьшенной скоростью', correct: false },
    ],
    isBetriebsgefahr: true,
    expDe: 'Hp 0 bedeutet „Halt“ — die Fahrt darf am Signal nicht vorbeifahren.',
    expRu: 'Hp 0 означает «Стой» — проезд сигнала запрещён.',
  },
];
```

### `flashcards.ts`

Define an array of `Flashcard` items. `FlashcardsView` automatically builds the category filter bar from the unique `cat` keys (using each category's `badgeDe` and `badgeRu` labels), so no view changes are needed when introducing new categories.

```ts
import type { Flashcard } from '../../types/trainer';

export const FLASHCARDS_DATA: Flashcard[] = [
  {
    id: 'sig_fc_1',
    cat: 'main_signals',
    badgeDe: 'Hauptsignale',
    badgeRu: 'Основные сигналы',
    frontDe: 'Signal Hp 0',
    frontRu: 'Сигнал Hp 0',
    backDe: 'Halt',
    backRu: 'Стой (запрещающее показание).',
  },
];
```

---

## 4. Building Workbook Pages (`pages/Page1.tsx`, ...)

Workbook pages do **not** receive callback props manually. Instead, `WorkbookView` wraps `renderWorkbookPage(pageNum)` in `WorkbookContext`, so any page can access shared state and actions via `useWorkbookContext()`.

### Reusable Common Components

Import shared building blocks from `src/components/common/`:

- `PageBanner` — Dark header banner rendered from `PAGES_META[index]`.
- `TaskCard` — Standard white task container with automatic `Gelöst ✓` badge.
- `JaNeinSection` — Ready-to-use Ja/Nein quiz block with per-row validation and mistake logging.
- `MultiSelectTask` — Ready-to-use multi-checkbox task block.
- `FeedbackBanner` — Success / error / warning feedback banner with optional pulsing `Betriebsgefahr!` tag.
- `BilingualText`, `RuOnly`, `formatOptionLabel`, `formatPlaceholder` — Conditional DE / DE+RU text helpers powered by `LanguageContext` (avoid CSS hiding hacks).

### Minimal Page Example

```tsx
import { JaNeinSection } from '../../../components/common/JaNeinSection';
import { MultiSelectTask } from '../../../components/common/MultiSelectTask';
import { PageBanner } from '../../../components/common/PageBanner';
import { useWorkbookContext } from '../../../context/WorkbookContext';
import { PAGES_META } from '../pagesMeta';
import { P1_JA_NEIN, P1_MULTI_TASK } from '../workbookQuestions';

export function Page1() {
  const { solvedTasks, onTaskSolved, onRecordMistake, onClearMistake, onShowToast } =
    useWorkbookContext();

  return (
    <div className="space-y-5">
      <PageBanner meta={PAGES_META[0]} />

      <JaNeinSection
        taskId="sig_p1_t1"
        page={1}
        titleDe="1.1 Hauptsignale (Ja / Nein)"
        titleRu="Отметьте верные и неверные утверждения об основных сигналах"
        items={P1_JA_NEIN}
        isSolved={Boolean(solvedTasks.sig_p1_t1)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />

      <MultiSelectTask
        config={P1_MULTI_TASK}
        isSolved={Boolean(solvedTasks.sig_p1_t2)}
        onTaskSolved={onTaskSolved}
        onRecordMistake={onRecordMistake}
        onClearMistake={onClearMistake}
        onShowToast={onShowToast}
      />
    </div>
  );
}
```

---

## 5. Exporting the Module (`src/modules/<module-id>/index.ts`)

Map page numbers (`1..N`) to their page components and export the `TrainingModule` object:

```ts
import { createElement, type ReactNode } from 'react';
import type { TrainingModule } from '../../types/trainer';
import { BLITZ_QUESTIONS } from './blitzQuestions';
import { FLASHCARDS_DATA } from './flashcards';
import { Page1 } from './pages/Page1';
import { PAGES_META } from './pagesMeta';

const PAGE_COMPONENTS: Record<number, React.ComponentType> = {
  1: Page1,
};

export const SIGNALS_MODULE_ID = 'ril-301-signals';

export const signalsModule: TrainingModule = {
  id: SIGNALS_MODULE_ID,
  code: 'Modul 01 • Ril 301',
  titleDe: 'Signalbuch (DS 301 / DV 301)',
  titleRu: 'Сигнализация и инструкция по сигналам (Ril 301)',
  descriptionDe: 'Haupt-, Vor-, Zusatz-, Rangier- und Langsamfahrsignale.',
  descriptionRu: 'Основные, предупредительные, дополнительные и маневровые сигналы.',
  icon: '🚦',
  status: 'active',
  pagesMeta: PAGES_META,
  blitzQuestions: BLITZ_QUESTIONS,
  flashcards: FLASHCARDS_DATA,
  renderWorkbookPage: (pageNum: number): ReactNode => {
    const PageComponent = PAGE_COMPONENTS[pageNum] ?? Page1;
    return createElement(PageComponent);
  },
};
```

---

## 6. Registering the Module (`src/modules/registry.ts`)

Import your module in `src/modules/registry.ts` and add it to `TRAINING_MODULES` (replacing any matching `coming_soon` placeholder if one exists):

```ts
import type { TrainingModule } from '../types/trainer';
import { signalsModule } from './ril-301-signals';
import { uvvModule } from './uvv-214-089';

export const TRAINING_MODULES: TrainingModule[] = [
  uvvModule,
  signalsModule,
  // ...remaining upcoming modules
];
```

Once registered, the module automatically appears on the **Module Hub**, tracks its own progress bar and mistake count in `localStorage`, and supports per-module reset without affecting other modules.

---

## 7. Verification Checklist

Before committing a new module:

1. Run `npm run lint` (`tsc --noEmit`) to verify strict TypeScript types.
2. Run `npm run build` (`tsc -b && vite build`) to confirm a clean production bundle.
3. Verify in the browser (`npm run dev`):
   - Module card appears in the Module Hub with accurate page/LZK/flashcard counts.
   - Switching between `DE` and `DE + RU` updates all headings, task text, `<select>` options, flashcards, and feedback banners cleanly.
   - Solving tasks updates only the active module's progress and overall portal progress.
   - Recording mistakes populates `Fehlertraining`, highlights `Betriebsgefahr` items, and jumps back to the correct page.
   - Using **Reset** clears only the active module while preserving `langMode` and other modules' progress.
