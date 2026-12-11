import { createElement, type ReactNode } from 'react';
import type { TrainingModule } from '../../types/trainer';
import { BLITZ_QUESTIONS } from './blitzQuestions';
import { FLASHCARDS_DATA } from './flashcards';
import { Page1 } from './pages/Page1';
import { Page2 } from './pages/Page2';
import { Page3 } from './pages/Page3';
import { Page4 } from './pages/Page4';
import { Page5 } from './pages/Page5';
import { Page6 } from './pages/Page6';
import { Page7 } from './pages/Page7';
import { Page8 } from './pages/Page8';
import { Page9 } from './pages/Page9';
import { PAGES_META } from './pagesMeta';

const UVV_PAGE_COMPONENTS: Record<number, React.ComponentType> = {
  1: Page1,
  2: Page2,
  3: Page3,
  4: Page4,
  5: Page5,
  6: Page6,
  7: Page7,
  8: Page8,
  9: Page9,
};

export const UVV_MODULE_ID = 'uvv-214-089';

export const uvvModule: TrainingModule = {
  id: UVV_MODULE_ID,
  code: 'Modul 00 • DGUV 214-089',
  titleDe: 'UVV Arbeitsheft TN — Arbeitsschutz im Bahnbetrieb',
  titleRu: 'Охрана труда и техника безопасности на ЖД (UVV)',
  descriptionDe:
    'Dienstfähigkeit (0,0 ‰), Dienstwege, PSA, Erste Hilfe, Gefahrgut, Piktogramme, Gleisbereich, Schraubenkupplung, Oberleitung & ArbZG.',
  descriptionRu:
    'Годность к службе (0,0 ‰), служебные пути, СИЗ, первая помощь, опасные грузы, пиктограммы, зона путей, винтовая сцепка, контактная сеть и ArbZG.',
  icon: '🦺',
  status: 'active',
  pagesMeta: PAGES_META,
  blitzQuestions: BLITZ_QUESTIONS,
  flashcards: FLASHCARDS_DATA,
  renderWorkbookPage: (pageNum: number): ReactNode => {
    const PageComponent = UVV_PAGE_COMPONENTS[pageNum] ?? Page1;
    return createElement(PageComponent);
  },
};
