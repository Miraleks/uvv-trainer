import type { PageMeta } from '../../types/trainer';

export const PAGES_META: PageMeta[] = [
  {
    num: 1,
    shortDe: 'Allgemeine Anf.',
    shortRu: 'Общие требования',
    badgeDe: 'Seite 1 • Allgemeine Anforderungen (DGUV 4.1–4.4)',
    titleDe: 'Eignung, Befähigung, Dienstfähigkeit & Unterweisung',
    subtitleRu:
      'Пригодность, квалификация, годность к службе, местный инструктаж и обязанность содействия безопасности',
    taskIds: ['p1_t1', 'p1_t2', 'p1_t3'],
  },
  {
    num: 2,
    shortDe: 'Dienstweg & PSA',
    shortRu: 'Путь, СИЗ, травма',
    badgeDe: 'Seite 2 • Dienstweg, PSA & Arbeitsunfall (DGUV 4.4–4.8)',
    titleDe: 'Schnellfahrstrecke, Persönliche Schutzausrüstung & D-Arzt',
    subtitleRu:
      'Проход через скоростную линию по указанию диспозиции, СИЗ и порядок действий при травме',
    taskIds: ['p2_t1', 'p2_t2', 'p2_t3'],
  },
  {
    num: 3,
    shortDe: 'Erste Hilfe & Gefahrgut',
    shortRu: '1-я помощь и грузы',
    badgeDe: 'Seite 3 • Erste Hilfe, Brandschutz & Gefahrgut (DGUV 4.8–4.10)',
    titleDe: 'Erste Hilfe, Brandschutz & Freiwerden gefährlicher Güter',
    subtitleRu:
      'Первая помощь, пожарная безопасность и действия при утечке опасного груза из цистерны',
    taskIds: ['p3_t1', 'p3_t2'],
  },
  {
    num: 4,
    shortDe: 'Piktogramme',
    shortRu: 'Пиктограммы',
    badgeDe: 'Seite 4 • Sicherheitskennzeichnung & Piktogramme',
    titleDe: 'Piktogramme & Sicherheitsfarben erkennen',
    subtitleRu:
      'Определите значение 5 пиктограмм из рабочей тетради и значение 5 сигнальных цветов',
    taskIds: ['p4_t1', 'p4_t2'],
  },
  {
    num: 5,
    shortDe: 'Gleisbereich',
    shortRu: 'Зона путей',
    badgeDe: 'Seite 5 • Sicheres Verhalten im Gleisbereich (DGUV 5.1–5.3)',
    titleDe: 'Weg zum Triebfahrzeug, Sicherheitsabstände & Zug umgehen',
    subtitleRu:
      'Правила прохода 300 м с рюкзаком, дистанции 2 м и 5 м, а также способы перехода на другую сторону поезда',
    taskIds: ['p5_t1', 'p5_t2', 'p5_t3'],
  },
  {
    num: 6,
    shortDe: 'Vorbeifahrt & Farben',
    shortRu: 'Проезд и цвета',
    badgeDe: 'Seite 6 • Vorbeifahrt von Zügen & Warnfarben (DGUV 5.4)',
    titleDe: 'Vorbeifahrt von Zug-/Rangierfahrten & Warnfarben im Gleisbereich',
    subtitleRu:
      'Действия при пропуске поезда, габариты Sicherheitsraum и цветовая маркировка у пути',
    taskIds: ['p6_t1', 'p6_t2'],
  },
  {
    num: 7,
    shortDe: 'Schraubenkupplung',
    shortRu: 'Винтовая сцепка',
    badgeDe: 'Seite 7 • Schraubenkupplung & Kuppelarbeiten (DGUV 6.4)',
    titleDe: 'Bauteile der Schraubenkupplung & Reihenfolge beim Kuppeln',
    subtitleRu:
      'Устройство винтовой упряжи (7 деталей), правильный порядок сцепки (6 шагов) и проверка перед подключением кабелей',
    taskIds: ['p7_t1', 'p7_t2', 'p7_t3'],
  },
  {
    num: 8,
    shortDe: 'Elektro & Oberleitung',
    shortRu: 'Электро и КС',
    badgeDe: 'Seite 8 • Elektrische Anlagen & Oberleitung (DGUV 7.1–7.2)',
    titleDe: 'Stromschlag, Schutzabstände & Oberleitungsriss',
    subtitleRu:
      'Действия после удара током, защитные расстояния до контактной сети и обрыв провода на крышу кабины',
    taskIds: ['p8_t1', 'p8_t2', 'p8_t3'],
  },
  {
    num: 9,
    shortDe: 'Unfälle & ArbZG',
    shortRu: 'Аварии и ArbZG',
    badgeDe: 'Seite 9 • Unfälle, Brände, Störungen & Arbeitsschutz (DGUV 8, ArbZG)',
    titleDe: 'Verhalten bei Störungen & Arbeitszeitgesetz (ArbZG)',
    subtitleRu:
      'Алгоритм действий при авариях и сбоях, а также расчёт перерывов и отдыха по Закону о рабочем времени',
    taskIds: ['p9_t1', 'p9_t2'],
  },
];

export const ALL_TASK_IDS: string[] = PAGES_META.flatMap((page) => page.taskIds);
