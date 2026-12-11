import type { TrainingModule } from '../types/trainer';
import { uvvModule } from './uvv-214-089';

const upcomingModules: TrainingModule[] = [
  {
    id: 'ril-301-signals',
    code: 'Modul 01 • Ril 301',
    titleDe: 'Signalbuch (DS 301 / DV 301)',
    titleRu: 'Сигнализация и инструкция по сигналам (Ril 301)',
    descriptionDe:
      'Haupt-, Vor-, Zusatz-, Rangier- und Langsamfahrsignale (Hp, Ks, Hl, Zs, Sh, Lf) inklusive Nachtzeichen und Störungsfällen.',
    descriptionRu:
      'Основные, предупредительные, дополнительные, маневровые сигналы и сигналы снижения скорости (Hp, Ks, Hl, Zs, Sh, Lf).',
    icon: '🚦',
    status: 'coming_soon',
    pagesMeta: [],
    blitzQuestions: [],
    flashcards: [],
    renderWorkbookPage: () => null,
  },
  {
    id: 'ril-915-brakes',
    code: 'Modul 02 • Ril 915',
    titleDe: 'Bremsen im Betrieb bedienen und prüfen',
    titleRu: 'Тормозные системы и проба тормозов (Ril 915)',
    descriptionDe:
      'Bremsarten, Bremsproben (voll, vereinfacht, Durchgang), Bremshundertstel, Bremszettel und Störungen an der Bremsanlage.',
    descriptionRu:
      'Типы тормозов, полная и сокращённая проба тормозов, тормозное нажатие (BrH), тормозная справка и неисправности.',
    icon: '🛑',
    status: 'coming_soon',
    pagesMeta: [],
    blitzQuestions: [],
    flashcards: [],
    renderWorkbookPage: () => null,
  },
  {
    id: 'ril-408-operations',
    code: 'Modul 03 • Ril 408',
    titleDe: 'Fahrdienstvorschrift — Züge fahren & Rangieren',
    titleRu: 'Правила технической эксплуатации и ведение поездов (Ril 408)',
    descriptionDe:
      'Zugmeldungen, schriftliche Befehle, Fahren auf Sicht, Störungen an Signalen, Bahnübergängen und im Regelbetrieb.',
    descriptionRu:
      'Письменные приказы (Befehle), движение по видимости, неисправности сигналов и переездов, правила маневровой работы.',
    icon: '🚆',
    status: 'coming_soon',
    pagesMeta: [],
    blitzQuestions: [],
    flashcards: [],
    renderWorkbookPage: () => null,
  },
];

/**
 * Central registry of all training modules in the DEA LZK Platform.
 * Adding a new module requires only registering its TrainingModule definition here.
 */
export const TRAINING_MODULES: TrainingModule[] = [uvvModule, ...upcomingModules];

export const TRAINING_MODULES_BY_ID: Record<string, TrainingModule> = Object.fromEntries(
  TRAINING_MODULES.map((mod) => [mod.id, mod])
);

export function getModuleById(moduleId: string | null): TrainingModule | null {
  if (!moduleId) return null;
  return TRAINING_MODULES_BY_ID[moduleId] ?? null;
}

export function getModuleTaskIds(module: TrainingModule): string[] {
  return module.pagesMeta.flatMap((page) => page.taskIds);
}
