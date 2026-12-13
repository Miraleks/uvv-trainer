import type {
  CouplingPartItem,
  CouplingStepItem,
  GapFillItem,
  JaNeinQuestion,
  MultiSelectOption,
  MultiSelectTaskConfig,
  OverheadDistanceItem,
  PictoQuestionItem,
  SafetyColorItem,
  SelectOption,
  TrackStripeItem,
} from '../../types/trainer';

// =============================================================================
// Page 1: Allgemeine Anforderungen (DGUV 4.1–4.4)
// =============================================================================
export const P1_JA_NEIN: JaNeinQuestion[] = [
  {
    id: 'p1_jn_1',
    de: 'Ich muss darauf achten, dass mein Blutalkohol maximal 0,08% beträgt.',
    ru: 'Я должен следить за тем, чтобы уровень алкоголя в крови составлял не более 0,08%.',
    ans: 'nein',
    isBetriebsgefahr: true,
    expDe:
      'Falsch (NEIN)! Für Mitarbeiter im Bahnbetrieb gilt die 0,0-‰-Grenze (einschließlich Restalkohol).',
    expRu:
      'Неверно (NEIN)! Для работников эксплуатационной службы на ЖД действует строгая граница 0,0 ‰ (включая остаточный алкоголь / Restalkohol).',
  },
  {
    id: 'p1_jn_2',
    de: 'Um sicher im Gleisbereich unterwegs zu sein, sollte ich nicht zu müde sein.',
    ru: 'Чтобы безопасно находиться в зоне путей, я не должен быть слишком уставшим.',
    ans: 'ja',
    isBetriebsgefahr: false,
    expDe:
      'Richtig (JA)! Dienstbeginn sollte ausgeruht erfolgen, da Müdigkeit die Konzentration stark beeinträchtigt.',
    expRu:
      'Верно (JA)! Заступать на смену нужно отдохнувшим (ausgeruht), так как переутомление резко снижает концентрацию.',
  },
  {
    id: 'p1_jn_3',
    de: 'Rauschmittel sind für Mitarbeiter im Bahnbetrieb nicht erlaubt.',
    ru: 'Опьяняющие вещества / наркотики запрещены для работников железнодорожного транспорта.',
    ans: 'ja',
    isBetriebsgefahr: true,
    expDe: 'Richtig (JA)! Rauschmittel sind im Bahnbetrieb streng verboten (DGUV 4.1).',
    expRu:
      'Верно (JA)! Употребление наркотиков и любых психоактивных веществ категорически запрещено (DGUV 4.1).',
  },
  {
    id: 'p1_jn_4',
    de: 'Die Einnahme von Arzneimitteln darf meine Dienstfähigkeit nicht einschränken.',
    ru: 'Приём лекарственных препаратов не должен ограничивать мою годность к службе.',
    ans: 'ja',
    isBetriebsgefahr: false,
    expDe:
      'Richtig (JA)! Bei Medikamenten vorher Arzt/Apotheker fragen; bei Beeinträchtigung der Reaktionsfähigkeit nicht arbeiten.',
    expRu:
      'Верно (JA)! Перед приёмом лекарств нужно проконсультироваться с врачом или аптекарем; при снижении реакции работать запрещено.',
  },
  {
    id: 'p1_jn_5',
    de: 'Um dienstfähig zu sein, gilt für Eisenbahner im Betriebsdienst die 0,0‰ - Grenze.',
    ru: 'Для годности к службе у железнодорожников эксплуатационной службы действует граница 0,0 ‰.',
    ans: 'ja',
    isBetriebsgefahr: true,
    expDe: 'Richtig (JA)! Für Eisenbahner im Betriebsdienst gilt die 0,0-‰-Grenze.',
    expRu: 'Верно (JA)! Абсолютный запрет алкоголя (0,0 ‰) перед и во время смены.',
  },
  {
    id: 'p1_jn_6',
    de: 'Wenn Sie merken, dass ein sicherer Bahnbetrieb nicht mehr möglich ist, beenden Sie Ihren Dienst planmäßig und melden sich für den folgenden Dienst ab.',
    ru: 'Если вы заметили, что безопасная работа больше невозможна, вы планово заканчиваете смену и отписываетесь на следующую.',
    ans: 'nein',
    isBetriebsgefahr: true,
    expDe:
      'Falsch (NEIN) — Betriebsgefahr! Sofort die auftraggebende Stelle / Dispo informieren; als Tf Zug sofort anhalten.',
    expRu:
      'Неверно (NEIN) — это критическая Betriebsgefahr! Необходимо НЕМЕДЛЕННО сообщить диспетчеру (auftraggebende Stelle / Dispo), а машинист обязан немедленно остановить поезд.',
  },
];

export const P1_LOCAL_INSTRUCTION_TASK: MultiSelectTaskConfig = {
  taskId: 'p1_t2',
  page: 1,
  badgeDe: '„Keine neue Tätigkeit ohne vorherige Einweisung“',
  titleDe: '1.2 Welche Informationen gehören zu einer örtlichen Unterweisung?',
  subtitleRu:
    'Выберите все пункты, которые обязательно входят в местный инструктаж при первом выходе на объект (4 верных пункта)',
  mistakeTitleDe: 'Örtliche Unterweisung (DGUV 4.2/4.3)',
  expDe:
    'Bei der ersten Einweisung vor Ort gehören örtliche Vorschriften (SbV, Anschlussbahnen), Dienstwege, Engstellen, Rettungswege und Verbote dazu.',
  expRu:
    'При первом выходе на объект обязателен инструктаж по местным регламентам (SbV, Anschlussbahnen), служебным путям, узким местам, путям эвакуации и запретам.',
  isBetriebsgefahr: false,
  columns: 2,
  options: [
    {
      id: 'o1',
      ok: true,
      de: 'Örtliche Besonderheiten, Gefahrenstellen & Engstellen (< 0,5 m)',
      ru: 'Местные особенности, опасные места и узкие проходы (< 0,5 м)',
    },
    {
      id: 'o2',
      ok: true,
      de: 'Zugelassene Dienstwege, Gleisübergänge & Sicherheitsräume',
      ru: 'Разрешённые служебные проходы, переходы путей и пространства безопасности',
    },
    {
      id: 'o3',
      ok: false,
      de: 'Private Handynummern aller Triebfahrzeugführer der Region',
      ru: 'Личные мобильные номера всех машинистов региона',
    },
    {
      id: 'o4',
      ok: true,
      de: 'Örtliche Vorschriften (SbV, Bedienungsanweisungen für Anschlussbahnen)',
      ru: 'Местные инструкции (SbV, инструкции для подъездных путей)',
    },
    {
      id: 'o5',
      ok: true,
      de: 'Rettungswege, Sammelplätze & örtliche Verbote (z. B. Ex-Schutz / Rauchverbot)',
      ru: 'Пути эвакуации, места сбора и местные запреты (взрывозащита, курение)',
    },
    {
      id: 'o6',
      ok: false,
      de: 'Urlaubsplanung der Disposition für das nächste Quartal',
      ru: 'График отпусков диспозиции на следующий квартал',
    },
  ],
};

export const P1_GAP_FILLS: Record<string, GapFillItem> = {
  gap1: {
    id: 'p1_gap1',
    correctValue: 'verpflichtet',
    options: [
      { value: 'verpflichtet', label: 'verpflichtet' },
      { value: 'berechtigt', label: 'nur freiwillig berechtigt' },
    ],
  },
  gap2: {
    id: 'p1_gap2',
    correctValue: 'Arbeitsunfaellen',
    options: [
      { value: 'Arbeitsunfaellen', label: 'Arbeitsunfällen und Gesundheitsgefahren' },
      { value: 'Verspaetungen', label: 'Fahrplanverspätungen' },
    ],
  },
  gap3: {
    id: 'p1_gap3',
    correctValue: 'ErsteHilfe',
    options: [
      { value: 'ErsteHilfe', label: 'Erste Hilfe' },
      { value: 'Ueberstunden', label: 'Überstunden' },
    ],
  },
  gap4: {
    id: 'p1_gap4',
    correctValue: 'verhueten',
    options: [
      { value: 'verhueten', label: 'verhüten / melden' },
      { value: 'ignorieren', label: 'ignorieren' },
    ],
  },
};

// =============================================================================
// Page 2: Dienstweg, PSA & Arbeitsunfall (DGUV 4.4–4.8)
// =============================================================================
export const P2_HIGH_SPEED_TASK: MultiSelectTaskConfig = {
  taskId: 'p2_t1',
  page: 2,
  titleDe: '2.1 Fallbeispiel: Schnellfahrstrecke nach Bleidorf',
  subtitleRu:
    'Диспозиция разрешила из-за нехватки времени пройти напрямую через загруженную скоростную линию (SFS) от платформы 1 до пути 193. Выберите ВСЕ правильные выводы и действия (3 пункта):',
  mistakeTitleDe: 'Fallbeispiel Schnellfahrstrecke (DGUV 4.4 / 5.2)',
  expDe:
    'Sicherheitswidrige Weisungen sind unzulässig. Auf Schnellfahrstrecken besteht Lebensgefahr durch hohe Geschwindigkeiten und Druck-/Sogwirkung; nur Dienstweg oder Uv-Sperrung nutzen.',
  expRu:
    'Даже по просьбе диспозиции запрещено нарушать технику безопасности! На скоростных линиях действует мощнейшая Druck- und Sogwirkung, поэтому использовать можно только Dienstweg или Uv-Sperrung.',
  isBetriebsgefahr: true,
  columns: 1,
  options: [
    {
      id: 's1',
      ok: true,
      de: 'Eigenschutz geht vor: Weisungen, die gegen Sicherheit und Gesundheit verstoßen, dürfen NICHT ausgeführt werden (Meldepflicht).',
      ru: 'Собственная безопасность важнее: указания, угрожающие жизни и здоровью, выполнять ЗАПРЕЩЕНО (сообщить руководству).',
    },
    {
      id: 's2',
      ok: true,
      de: 'Nur den vorgeschriebenen Dienstweg benutzen (oder vorherige Uv-Sperrung durch Fdl einholen).',
      ru: 'Идти только по установленному служебному маршруту (Dienstweg) либо запросить закрытие пути (Uv-Sperrung) у Fdl.',
    },
    {
      id: 's3',
      ok: false,
      de: 'Da die Disposition es erlaubt hat, darf ich die Schnellfahrstrecke zügig überqueren.',
      ru: 'Раз диспозиция разрешила, можно быстро перейти скоростную линию.',
    },
    {
      id: 's4',
      ok: true,
      de: 'Extreme Gefahr durch hohe Geschwindigkeiten, kurzen Bremsweg und starke Druck- und Sogwirkung beachten.',
      ru: 'Учитывать смертельную опасность высокой скорости, длинного тормозного пути поезда и аэродинамического удара / затягивания (Druck- und Sogwirkung).',
    },
  ],
};

export const P2_PSA_PROVIDER_OPTIONS: SelectOption[] = [
  {
    value: 'ag',
    de: 'Vom Arbeitgeber / Unternehmen (kostenlos)',
    ru: 'Работодателем бесплатно',
    ruSeparator: 'dash',
  },
  {
    value: 'an',
    de: 'Vom Mitarbeiter auf eigene Kosten',
    ru: 'Покупается работником за свой счёт',
    ruSeparator: 'dash',
  },
  {
    value: 'bg',
    de: 'Direkt vom Fahrdienstleiter am Stellwerk',
    ru: 'Выдаётся дежурным по станции на посту',
    ruSeparator: 'dash',
  },
];

export const P2_PSA_ITEMS: MultiSelectOption[] = [
  {
    id: 'psa1',
    ok: true,
    de: 'Warnweste / Warnkleidung (geschlossen & eng anliegend)',
    ru: 'Сигнальный жилет (застёгнутый и плотно прилегающий)',
  },
  {
    id: 'psa2',
    ok: true,
    de: 'Arbeitsschutzschuhe (z. B. S3)',
    ru: 'Защитная спецобувь (например, класса S3)',
  },
  {
    id: 'psa3',
    ok: true,
    de: 'Arbeitsschutzhandschuhe',
    ru: 'Защитные рабочие перчатки',
  },
  {
    id: 'psa4',
    ok: true,
    de: 'Kopfschutz: Anstoßkappe oder Schutzhelm (je nach Tätigkeit)',
    ru: 'Защита головы: каскетка (Anstoßkappe) или каска (по задаче)',
  },
  {
    id: 'psa5',
    ok: false,
    de: 'Signal-Rucksacküberzieher (ersetzt die Warnweste)',
    ru: 'Сигнальный чехол на рюкзак (заменяет сигнальный жилет)',
  },
  {
    id: 'psa6',
    ok: false,
    de: 'Sonnenbrille und Gehörschutz als einzige Pflichtausrüstung',
    ru: 'Солнцезащитные очки и беруши как единственный обязательный набор',
  },
];

export const P2_ACCIDENT_TYPE_OPTIONS: SelectOption[] = [
  {
    value: 'correct',
    de: 'Raucherpause ist grundsätzlich nicht gesetzlich unfallversichert (Privatangelegenheit), aber der Vorfall muss trotzdem gemeldet und vom D-Arzt / BG geprüft werden.',
  },
  {
    value: 'wrong1',
    de: 'Ja, Rauchen gehört immer direkt zur bezahlten Rangiertätigkeit.',
  },
  {
    value: 'wrong2',
    de: 'Nein, und man darf den Unfall nirgendwo melden.',
  },
];

export const P2_ACCIDENT_DOC_OPTIONS: SelectOption[] = [
  {
    value: 'correct',
    de: 'Durchgangsarzt (D-Arzt) aufsuchen + Vorgesetzten informieren + Eintrag ins Verbandbuch',
  },
  {
    value: 'wrong1',
    de: 'Nur beim Lokrangierführer mündlich Bescheid sagen',
  },
  {
    value: 'wrong2',
    de: 'Nur beim Fahrdienstleiter im Stellwerk',
  },
];

// =============================================================================
// Page 3: Erste Hilfe, Brandschutz & Gefahrgut (DGUV 4.8–4.10)
// =============================================================================
export const P3_JA_NEIN: JaNeinQuestion[] = [
  {
    id: 'p3_jn_1',
    de: 'Den Notruf zu wählen gilt bereits als Erste Hilfe leisten.',
    ru: 'Набрать номер экстренной службы уже входит в понятие оказания первой помощи.',
    ans: 'ja',
    isBetriebsgefahr: false,
    expDe:
      'Richtig (JA)! Das Absetzen des Notrufs und Absichern gehören bereits zur Ersten Hilfe (und werden bei Bedarf durch weitere zumutbare Maßnahmen ergänzt).',
    expRu:
      'Верно (JA)! Своевременный вызов экстренных служб (Notruf) и ограждение места уже входят в состав оказания первой помощи (при необходимости и возможности дополняются дальнейшими посильными мерами).',
  },
  {
    id: 'p3_jn_2',
    de: 'Nur der Ersthelfer muss wissen, wo sich das Erste-Hilfe-Material befindet.',
    ru: 'Только санинструктор (Ersthelfer) должен знать, где находится аптечка.',
    ans: 'nein',
    isBetriebsgefahr: false,
    expDe:
      'Falsch (NEIN)! Alle Beschäftigten müssen Erste-Hilfe-Material, Rettungswege sowie Ersthelfer und D-Arzt kennen.',
    expRu:
      'Неверно (NEIN)! Все сотрудники обязаны знать места хранения аптечек, пути эвакуации и контакты Ersthelfer и D-Arzt.',
  },
  {
    id: 'p3_jn_3',
    de: 'Wenn ein Informationsblatt mit D-Arzt, Telefonnummer des D-Arztes, Ersthelfer etc. ordentlich abgeheftet ist, kann auf einen Aushang verzichtet werden.',
    ru: 'Если листок с контактами D-Arzt и Ersthelfer аккуратно подшит в папку, вывешивать объявление необязательно.',
    ans: 'nein',
    isBetriebsgefahr: false,
    expDe: 'Falsch (NEIN)! Die Angaben müssen gut sichtbar ausgehängt sein, nicht nur abgeheftet.',
    expRu:
      'Неверно (NEIN)! Информация должна быть наглядно вывешена (Aushang) на видном месте, а не спрятана в папке.',
  },
  {
    id: 'p3_jn_4',
    de: 'Alle Verletzungen müssen dokumentiert werden, auch der kleine Schnitt am Arbeitspapier.',
    ru: 'Все травмы должны документироваться, даже небольшой порез о рабочую бумагу.',
    ans: 'ja',
    isBetriebsgefahr: false,
    expDe:
      'Richtig (JA)! Jede Verletzung gehört ins Verbandbuch, um Ansprüche bei der BG abzusichern.',
    expRu:
      'Верно (JA)! Любая микротравма фиксируется в журнале (Verbandbuch), чтобы при осложнениях страховая (BG) признала случай.',
  },
  {
    id: 'p3_jn_5',
    de: 'Rettungswege sollten Ihnen bekannt sein.',
    ru: 'Пути эвакуации должны быть вам известны.',
    ans: 'ja',
    isBetriebsgefahr: false,
    expDe: 'Richtig (JA)! Rettungswege und Sammelplätze müssen bekannt sein.',
    expRu: 'Верно (JA)! Знание путей эвакуации и мест сбора — обязательное требование DGUV 214-089.',
  },
  {
    id: 'p3_jn_6',
    de: 'Im Brandfall müssen Sie sich zügig vom Ort des Geschehens entfernen.',
    ru: 'При пожаре вы должны быстро удалиться с места происшествия.',
    ans: 'ja',
    isBetriebsgefahr: false,
    expDe:
      'Richtig (JA)! Eigenschutz geht vor: Personen warnen, Gefahrenbereich verlassen und Hilfe rufen.',
    expRu:
      'Верно (JA)! Собственная безопасность превыше всего (Eigenschutz): оповестить людей, покинуть опасную зону и вызвать помощь.',
  },
  {
    id: 'p3_jn_7',
    de: 'Bei stromführenden Teilen ist darauf zu achten, dass der korrekte Feuerlöscher genutzt wird.',
    ru: 'Возле токоведущих частей необходимо следить за тем, чтобы использовался подходящий огнетушитель.',
    ans: 'ja',
    isBetriebsgefahr: true,
    expDe:
      'Richtig (JA)! An elektrischen Anlagen nur geeignete Feuerlöscher und Mindestabstände beachten.',
    expRu:
      'Верно (JA)! При тушении электроустановок применяются только допущенные огнетушители (например, CO₂ / порошковые с соблюдением безопасного расстояния по маркировке) либо после снятия напряжения и заземления.',
  },
];

export const P3_GEFAHRGUT_A_OPTIONS: SelectOption[] = [
  {
    value: 'ok',
    de: 'Ein großes rautenförmiges Gefahrzeichen an Kesselwagen/Containern (RID), das die Gefahrklasse anzeigt',
  },
  {
    value: 'w1',
    de: 'Ein großer Frachtbrief aus Papier an der Lokomotivtür',
  },
  {
    value: 'w2',
    de: 'Ein Warnschild für Bauarbeiten am Bahnsteig',
  },
];

export const P3_GEFAHRGUT_B_OPTIONS: SelectOption[] = [
  {
    value: 'ok',
    de: 'Gegen den Wind oder quer zum Wind (aus der Gas-/Dampfwolke heraus)',
  },
  {
    value: 'w1',
    de: 'Immer in Windrichtung, damit der Wind einen schneller wegträgt',
  },
  {
    value: 'w2',
    de: 'Direkt unter den Kesselwagen, um sich vor Regen zu schützen',
  },
];

export const P3_GEFAHRGUT_C_OPTIONS: SelectOption[] = [
  {
    value: 'ok',
    de: 'Unfallmeldestelle des EIU / zuständiger Fahrdienstleiter (Fdl) und auftraggebende Stelle (Dispo / EVU)',
  },
  {
    value: 'w1',
    de: 'Erst nach Schichtende per E-Mail an das Kundenmanagement',
  },
  {
    value: 'w2',
    de: 'Nur dem nächsten Reisenden auf dem Bahnsteig',
  },
];

// =============================================================================
// Page 4: Sicherheitskennzeichnung & Piktogramme
// =============================================================================
export const P4_PICTO_ITEMS: PictoQuestionItem[] = [
  { id: 'pic1', svg: 'forbid', ans: 'zutritt', labelDe: '1. Verbotszeichen' },
  { id: 'pic2', svg: 'aed', ans: 'aed', labelDe: '2. Rettungszeichen' },
  { id: 'pic3', svg: 'toxic', ans: 'giftig', labelDe: '3. Gefahrensymbol' },
  { id: 'pic4', svg: 'wash', ans: 'haende', labelDe: '4. Gebotszeichen' },
  { id: 'pic5', svg: 'train_warn', ans: 'gleis', labelDe: '5. Warnzeichen' },
];

export const P4_PICTO_OPTIONS: SelectOption[] = [
  {
    value: 'zutritt',
    de: 'Zutritt für Unbefugte verboten',
    ru: 'Запрет доступа посторонним',
    ruSeparator: 'paren',
  },
  {
    value: 'aed',
    de: 'Erste Hilfe / Automatisierter Externer Defibrillator – AED',
    ru: 'Первая помощь / дефибриллятор',
    ruSeparator: 'paren',
  },
  {
    value: 'giftig',
    de: 'Giftige / toxische Stoffe',
    ru: 'Токсичные / ядовитые вещества',
    ruSeparator: 'paren',
  },
  {
    value: 'haende',
    de: 'Hände waschen',
    ru: 'Предписание мыть руки',
    ruSeparator: 'paren',
  },
  {
    value: 'gleis',
    de: 'Warnung vor Gefahren im Gleisbereich / bewegten Schienenfahrzeugen',
    ru: 'Опасность падения на пути / движущиеся поезда',
    ruSeparator: 'paren',
  },
];

export const P4_SAFETY_COLORS: SafetyColorItem[] = [
  { id: 'col_green', colorClass: 'bg-emerald-600 text-white', nameDe: 'Grün', nameRu: 'Зелёный', ans: 'rescue' },
  { id: 'col_blue', colorClass: 'bg-blue-600 text-white', nameDe: 'Blau', nameRu: 'Синий', ans: 'mandatory' },
  { id: 'col_yellow', colorClass: 'bg-amber-400 text-slate-950', nameDe: 'Gelb', nameRu: 'Жёлтый', ans: 'warning' },
  { id: 'col_orange', colorClass: 'bg-orange-500 text-white', nameDe: 'Orange', nameRu: 'Оранжевый', ans: 'hazard' },
  { id: 'col_red', colorClass: 'bg-rose-600 text-white', nameDe: 'Rot', nameRu: 'Красный', ans: 'prohibit' },
];

export const P4_COLOR_OPTIONS: SelectOption[] = [
  {
    value: 'rescue',
    de: 'Rettung, Fluchtweg, Erste Hilfe',
    ru: 'Спасение, эвакуация, 1-я помощь',
    ruSeparator: 'paren',
  },
  {
    value: 'mandatory',
    de: 'Gebotszeichen / Hinweis',
    ru: 'Предписание / обязательное действие',
    ruSeparator: 'paren',
  },
  {
    value: 'warning',
    de: 'Warnung vor Gefahr / Vorsicht',
    ru: 'Предупреждение об опасности',
    ruSeparator: 'paren',
  },
  {
    value: 'hazard',
    de: 'Gefahrstoff / Umweltgefahr',
    ru: 'Опасные вещества / угроза среде',
    ruSeparator: 'paren',
  },
  {
    value: 'prohibit',
    de: 'Verbot, Halt, Brandschutz',
    ru: 'Запрет, остановка, пожарная охрана',
    ruSeparator: 'paren',
  },
];

// =============================================================================
// Page 5: Sicheres Verhalten im Gleisbereich (DGUV 5.1–5.3)
// =============================================================================
export const P5_BACKPACK_TASK: MultiSelectTaskConfig = {
  taskId: 'p5_t1',
  page: 5,
  titleDe: '5.1 300 m Weg zum Triebfahrzeug mit schwerem Rucksack',
  subtitleRu: 'Выберите ВСЕ правила, которые необходимо соблюдать на этом пути (3 верных пункта):',
  mistakeTitleDe: 'Weg im Gleisbereich mit Rucksack (DGUV 5.1–5.3)',
  expDe:
    'Warnweste geschlossen tragen und nicht verdecken (Rucksack in der Hand oder mit Signalüberzieher; Überzieher ersetzt die Weste nicht). Nur Dienstwege nutzen.',
  expRu:
    'Рюкзак не должен закрывать сигнальный жилет (нести в руке или с сигнальным чехлом, который сам по себе жилет не заменяет). Идти строго по Dienstweg, не наступая на рельсы и стрелки.',
  isBetriebsgefahr: false,
  columns: 1,
  options: [
    {
      id: 'r1',
      ok: true,
      de: 'Warnweste geschlossen tragen und NICHT durch den Rucksack verdecken (Rucksack in der Hand tragen oder Signal-Rucksacküberzieher nutzen).',
      ru: 'Сигнальный жилет должен быть застёгнут и НЕ закрыт рюкзаком (нести рюкзак в руке либо надеть сигнальный чехол).',
    },
    {
      id: 'r2',
      ok: true,
      de: 'Nur vorgeschriebene Dienstwege benutzen, nicht auf Schienenköpfe oder Weichenzungen treten.',
      ru: 'Идти только по разрешённым служебным дорожкам (Dienstwege), не наступать на головки рельсов и остряки стрелок.',
    },
    {
      id: 'r3',
      ok: false,
      de: 'Ein neon-orangener Rucksack ersetzt die Warnweste vollständig.',
      ru: 'Ярко-оранжевый рюкзак сам по себе полностью заменяет сигнальный жилет.',
    },
    {
      id: 'r4',
      ok: true,
      de: 'Aufmerksam bleiben, in beide Richtungen schauen und keine ablenkenden Gespräche/Handynutzung führen.',
      ru: 'Сохранять максимальное внимание, смотреть в обе стороны, не отвлекаться на разговоры и телефон.',
    },
  ],
};

export const P5_DIST_SIDE_OPTIONS: SelectOption[] = [
  { value: '2m', de: 'Mindestens 2,0 m', ru: 'с грузом — больше', ruSeparator: 'paren' },
  { value: '1m', de: 'Mindestens 1,0 m' },
  { value: '0.5m', de: 'Mindestens 0,5 m' },
];

export const P5_DIST_BETWEEN_OPTIONS: SelectOption[] = [
  {
    value: '5m',
    de: 'Mindestens 5,0 m',
    ru: 'не менее 5,0 м между буферами',
    ruSeparator: 'paren',
  },
  { value: '2m', de: 'Mindestens 2,0 m' },
  { value: '3m', de: 'Mindestens 3,0 m' },
];

export const P5_JA_NEIN: JaNeinQuestion[] = [
  {
    id: 'p5_jn_1',
    de: 'Zwischen zwei Triebwagen darf ich unter der Mittelpufferkupplung durchgehen, wenn ich mich ordentlich festhalte.',
    ru: 'Между двумя моторвагонными секциями я могу пройти под автосцепкой (Mittelpufferkupplung), если крепко держусь.',
    ans: 'nein',
    isBetriebsgefahr: true,
    expDe:
      'Falsch (NEIN) — Betriebsgefahr! Nach DGUV Information 214-089 (5.3) ist das Hindurchgehen unter Mittelpufferkupplungen und Fahrzeugen sowie das Übersteigen von Kupplungen strikt verboten.',
    expRu:
      'Неверно (NEIN) — Betriebsgefahr! По DGUV Information 214-089 (5.3) проход под автосцепками (Mittelpufferkupplungen) и вагонами, а также перелезание через сцепки категорически запрещены.',
  },
  {
    id: 'p5_jn_2',
    de: 'Ich umlaufe die Fahrzeuge und halte dabei meinen Sicherheitsabstand von 1 m zu stehenden Fahrzeugen ein.',
    ru: 'Я обхожу подвижной состав и соблюдаю при этом безопасную дистанцию 1 м до стоящих вагонов.',
    ans: 'nein',
    isBetriebsgefahr: true,
    expDe:
      'Falsch (NEIN) — Betriebsgefahr! Nach DGUV Information 214-089 (5.3) beträgt der Mindestabstand beim Überqueren neben stehenden Fahrzeugen mindestens 2,0 m (nicht 1,0 m).',
    expRu:
      'Ловушка (NEIN) — Betriebsgefahr! По DGUV Information 214-089 (5.3) минимальный безопасный зазор при переходе пути рядом со стоящим подвижным составом составляет не менее 2,0 м (не 1,0 м!).',
  },
  {
    id: 'p5_jn_3',
    de: 'Ich nutze die Übergangsbühnen, um auf die andere Seite zu kommen.',
    ru: 'Я использую переходные площадки (Übergangsbühnen), чтобы перейти на другую сторону.',
    ans: 'ja',
    isBetriebsgefahr: false,
    expDe: 'Richtig (JA)! Übergangsbühnen stehender Fahrzeuge dürfen genutzt werden.',
    expRu:
      'Верно (JA)! Переходные площадки (Endbühnen / Übergangsbühnen) стоящих грузовых вагонов разрешены для перехода на другую сторону.',
  },
  {
    id: 'p5_jn_4',
    de: 'Ich nutze die Leiter des Kesselwagens, da sich keine Oberleitung über dem Gleis befindet.',
    ru: 'Я использую лестницу вагона-цистерны, так как над путём нет контактной сети.',
    ans: 'nein',
    isBetriebsgefahr: true,
    expDe:
      'Falsch (NEIN) — Betriebsgefahr! Das Besteigen von Kesselwagen sowie das Übersteigen von Fahrzeugen, Puffern oder Kupplungen ist nach DGUV Information 214-089 (5.3) verboten.',
    expRu:
      'Неверно (NEIN) — Betriebsgefahr! По DGUV Information 214-089 (5.3) подниматься на цистерны и перелезать через вагоны, буфера или сцепки запрещено.',
  },
  {
    id: 'p5_jn_5',
    de: 'Ich nutze offene Türen der unbesetzten Reisezugwagen und schließe die Türen wieder, wenn ich durchgegangen bin.',
    ru: 'Я прохожу через открытые двери пустых стоящих пассажирских вагонов и закрываю двери за собой.',
    ans: 'ja',
    isBetriebsgefahr: false,
    expDe:
      'Richtig (JA)! Durchgehen durch stehende unbesetzte Reisezugwagen ist zulässig; Türen schließen und Nachbargleis prüfen.',
    expRu:
      'Верно (JA)! Проход через тамбуры стоящих пассажирских вагонов разрешён с обязательным закрытием дверей и контролем соседнего пути при выходе.',
  },
  {
    id: 'p5_jn_6',
    de: 'Ich schwinge mich unter den Puffern durch und halte mich ordentlich am Kupplergriff fest.',
    ru: 'Я проскакиваю/перемахиваю под буферами, крепко держась за поручень сцепщика (Kupplergriff).',
    ans: 'nein',
    isBetriebsgefahr: true,
    expDe:
      'Falsch (NEIN) — Betriebsgefahr! Nach DGUV Information 214-089 (5.3) sind das Durchschwingen unter Puffern, das Hindurchkriechen unter Fahrzeugen und das Übersteigen von Puffern/Kupplungen verboten. Zwischen stehenden Fahrzeugen darf nur aufrecht ab mindestens 5,0 m Abstand hindurchgegangen werden; beim Umlaufen gilt ein Sicherheitsabstand von mindestens 2,0 m.',
    expRu:
      'Неверно (NEIN) — Betriebsgefahr! По правилам DGUV Information 214-089 (5.3) проскакивать под буферами, пролезать под подвижным составом и перелезать через буфера/сцепки запрещено. Проходить в полный рост между буферами допускается только при расстоянии не менее 5,0 м, а при обходе стоящего состава нужно соблюдать дистанцию не менее 2,0 м.',
  },
  {
    id: 'p5_jn_7',
    de: 'Ich suche nach einem Fahrzeug mit möglichst viel Abstand zum Gleisbett und gehe geduckt unter dem Fahrzeug hindurch. Dabei ist zwingend auf den Helm zu achten.',
    ru: 'Я ищу вагон с наибольшим просветом над путём и пролезаю пригнувшись под вагоном, обязательно надев каску.',
    ans: 'nein',
    isBetriebsgefahr: true,
    expDe:
      'Falsch (NEIN) — Lebensgefahr / Betriebsgefahr! Das Hindurchkriechen unter Fahrzeugen ist nach DGUV Information 214-089 (5.3) strikt verboten.',
    expRu:
      'Неверно (NEIN) — смертельно опасно (Betriebsgefahr)! По DGUV Information 214-089 (5.3) пролезать под подвижным составом строго запрещено при любых условиях.',
  },
];

// =============================================================================
// Page 6: Vorbeifahrt von Zügen & Warnfarben (DGUV 5.4)
// =============================================================================
export const P6_PASSING_TRAIN_TASK: MultiSelectTaskConfig = {
  taskId: 'p6_t1',
  page: 6,
  titleDe: '6.1 Worauf achten Sie, wenn eine Zug- oder Rangierfahrt an Ihnen vorbeifährt?',
  subtitleRu: 'Выберите ВСЕ верные действия и параметры пространства безопасности (3 пункта):',
  mistakeTitleDe: 'Vorbeifahrt von Zug- und Rangierfahrten (DGUV 5.4)',
  expDe:
    'Sicherheitsraum aufsuchen (Höhe ≥ 2,0 m, Breite 0,5/0,7 m), Druck-/Sogwirkung beachten und Zug beobachten. Im Tunnel ohne Ausweichmöglichkeit flach mit dem Kopf zum Zug hinlegen.',
  expRu:
    'При проезде состава нужно уйти в Sicherheitsraum (высота ≥ 2,0 м, ширина 0,5/0,7 м), учитывать Druck- und Sogwirkung и осматривать состав. В тоннеле при невозможности уйти в укрытие — лечь на землю головой навстречу поезду.',
  isBetriebsgefahr: false,
  columns: 1,
  options: [
    {
      id: 'v1',
      ok: true,
      de: 'Sicherheitsraum aufsuchen (Höhe ≥ 2,0 m; Breite ≥ 0,5 m bis 30 km/h bzw. ≥ 0,7 m bei 30–100 km/h) und nicht in Engstellen (< 0,5 m) stehen.',
      ru: 'Занять пространство безопасности (высота ≥ 2,0 м; ширина ≥ 0,5 м до 30 км/ч и ≥ 0,7 м при 30–100 км/ч), не стоять в узких местах (< 0,5 м).',
    },
    {
      id: 'v2',
      ok: true,
      de: 'Auf Druck- und Sogwirkung achten, sicheren Stand einnehmen und ggf. festhalten.',
      ru: 'Учитывать аэродинамический удар и затягивание (Druck- und Sogwirkung), занять устойчивое положение.',
    },
    {
      id: 'v3',
      ok: true,
      de: 'Vorbeifahrenden Zug beobachten (verschobene Ladung, offene Türen, lose Planen, Eis-/Schneeabwurf) und Blickkontakt zum Tf/Rb suchen.',
      ru: 'Осматривать проходящий состав (сдвиг груза, открытые двери, болтающиеся тенты, сход льда) и искать зрительный контакт.',
    },
    {
      id: 'v4',
      ok: false,
      de: 'Im Tunnel bei Überraschung aufrecht an die Tunnelwand pressen, statt sich flach hinzulegen.',
      ru: 'В тоннеле при внезапном появлении поезда прижаться стоя к стене вместо того, чтобы лечь на землю головой навстречу поезду.',
    },
  ],
};

export const P6_TRACK_STRIPES: TrackStripeItem[] = [
  { id: 'st1', svg: 'yellow_black', ans: 'yb', labelDe: '1. Gelb-schwarz schraffiert' },
  { id: 'st2', svg: 'orange_white', ans: 'ow', labelDe: '2. Orange-weiß schraffiert' },
  { id: 'st3', svg: 'red_white', ans: 'rw', labelDe: '3. Rot-weiß schraffiert' },
  { id: 'st4', svg: 'white_ne8', ans: 'ne8', labelDe: '4. Weißer Anstrich (Ne 8)' },
  { id: 'st5', svg: 'orange_so13', ans: 'so13', labelDe: '5. Orangefarbener Anstrich (So 13)' },
];

export const P6_STRIPE_OPTIONS: SelectOption[] = [
  {
    value: 'yb',
    de: 'Engstelle: Seitenabstand < 0,5 m — Aufenthalt bei Vorbeifahrt verboten',
    ru: 'Смертельно опасное сужение < 0,5 м',
    ruSeparator: 'paren',
  },
  {
    value: 'ow',
    de: 'Warnmarkierung für Hindernisse / Gefahrstellen',
    ru: 'Предупреждающая маркировка препятствия / опасной зоны',
    ruSeparator: 'paren',
  },
  {
    value: 'rw',
    de: 'Absperrung / Verbots- oder Gefahrenbereich',
    ru: 'Ограждение / запретная или опасная зона',
    ruSeparator: 'paren',
  },
  {
    value: 'ne8',
    de: 'Signal Ne 8: Feste Gegenstände am Gleis mit geringem Seitenabstand bei EdB & NE',
    ru: 'Белая окраска объектов с малым габаритом',
    ruSeparator: 'paren',
  },
  {
    value: 'so13',
    de: 'Ehem. Signal So 13: Orangefarbener Gefahrenanstrich für feste Gegenstände mit geringem Abstand',
    ru: 'Оранжевая окраска объектов с малым габаритом',
    ruSeparator: 'paren',
  },
];

// =============================================================================
// Page 7: Schraubenkupplung & Kuppelarbeiten (DGUV 6.4)
// =============================================================================
export const P7_COUPLING_PARTS: CouplingPartItem[] = [
  { id: 'part_bolzen', num: 1, ans: 'Kupplungsbolzen', hintRu: 'Левый шкворень крепления в тяговом крюке' },
  { id: 'part_laschen', num: 2, ans: 'Kupplungslaschen', hintRu: 'Боковые щеки / тяги винтовой сцепки' },
  { id: 'part_spindelkopf', num: 3, ans: 'Spindelkopf', hintRu: 'Левый упор / головка винта' },
  { id: 'part_schwengel', num: 4, ans: 'Kupplungsschwengel', hintRu: 'Нижний рычаг / рукоятка для вращения винта' },
  { id: 'part_spindel', num: 5, ans: 'Kupplungsspindel', hintRu: 'Резьбовой стержень (винт)' },
  { id: 'part_mutter', num: 6, ans: 'Kupplungsmutter', hintRu: 'Правая гайка / шарнирная муфта' },
  { id: 'part_buegel', num: 7, ans: 'Kupplungsbügel', hintRu: 'Правая скоба / дуга, набрасываемая на крюк' },
];

export const P7_PART_OPTIONS: SelectOption[] = [
  { value: 'Kupplungsbolzen', de: 'Kupplungsbolzen', ru: 'Сцепной болт / шкворень', ruSeparator: 'paren' },
  { value: 'Kupplungslaschen', de: 'Kupplungslaschen', ru: 'Щеки / тяги сцепки', ruSeparator: 'paren' },
  { value: 'Spindelkopf', de: 'Spindelkopf', ru: 'Головка / упор винта', ruSeparator: 'paren' },
  { value: 'Kupplungsschwengel', de: 'Kupplungsschwengel', ru: 'Рукоятка / рычаг сцепки', ruSeparator: 'paren' },
  { value: 'Kupplungsspindel', de: 'Kupplungsspindel', ru: 'Винтовой шпиндель', ruSeparator: 'paren' },
  { value: 'Kupplungsmutter', de: 'Kupplungsmutter', ru: 'Сцепная гайка / муфта', ruSeparator: 'paren' },
  { value: 'Kupplungsbügel', de: 'Kupplungsbügel', ru: 'Сцепная скоба / дуга', ruSeparator: 'paren' },
];

export const P7_CORRECT_ORDER: CouplingStepItem[] = [
  { id: 'st_1', de: 'Schraubenkupplung einhängen', ru: 'Набросить скобу винтовой сцепки на тяговый крюк' },
  { id: 'st_2', de: 'Kupplungsspindel kurzdrehen', ru: 'Подтянуть / скрутить винт сцепки' },
  { id: 'st_3', de: 'HLL verbinden', ru: 'Соединить тормозные рукава главной тормозной магистрали (HLL)' },
  { id: 'st_4', de: 'Luftabsperrhähne öffnen', ru: 'Открыть концевые воздушные краны' },
  {
    id: 'st_5',
    de: 'elektrische Leitungen verbinden',
    ru: 'Соединить электрические кабели (после снятия напряжения!)',
  },
  { id: 'st_6', de: 'Übergänge herstellen', ru: 'Навести / установить переходные мостики' },
];

export const P7_ELECTRIC_COUPLING_TASK: MultiSelectTaskConfig = {
  taskId: 'p7_t3',
  page: 7,
  titleDe: '7.3 Worauf müssen Sie achten, bevor Sie elektrische Leitungen kuppeln?',
  subtitleRu:
    'Выберите ВСЕ обязательные условия перед соединением электрических кабелей (UIC / ep) (3 пункта):',
  mistakeTitleDe: 'Elektrische Leitungen kuppeln (DGUV 6.4.1)',
  expDe:
    'Stromabnehmer senken, Antrieb abschalten, Spannungsfreiheit bestätigen lassen und Stecker/Dosen trocken und unbeschädigt halten.',
  expRu:
    'Перед соединением электрокабелей пантограф должен быть опущен, тяга отключена, отсутствие напряжения подтверждено машинистом, а разъёмы должны быть сухими и исправными.',
  isBetriebsgefahr: true,
  columns: 1,
  options: [
    {
      id: 'e1',
      ok: true,
      de: 'Stromabnehmer ist gesenkt und Hauptschalter / Antriebsanlage ist abgeschaltet.',
      ru: 'Токоприёмник (пантограф) опущен, главный выключатель / силовая установка отключены.',
    },
    {
      id: 'e2',
      ok: true,
      de: 'Spannungsfreiheit wurde vom Triebfahrzeugführer bestätigt (Zugsammelschiene / Heizleitung aus).',
      ru: 'Отсутствие напряжения подтверждено машинистом (поездная магистраль / отопление выключены).',
    },
    {
      id: 'e3',
      ok: true,
      de: 'Stecker, Dosen und Hände/Handschuhe sind sauber, trocken und unbeschädigt.',
      ru: 'Разъёмы, розетки и перчатки сухие, чистые и без повреждений.',
    },
    {
      id: 'e4',
      ok: false,
      de: 'Bei eingeschalteter Zugsammelschiene (1000 V) besonders schnell einstecken, damit kein Lichtbogen entsteht.',
      ru: 'При включённой магистрали 1000 В вставлять кабель как можно быстрее, чтобы не возникла дуга.',
    },
  ],
};

// =============================================================================
// Page 8: Elektrische Anlagen & Oberleitung (DGUV 7.1–7.2)
// =============================================================================
export const P8_SHOCK_OPTIONS: SelectOption[] = [
  {
    value: 'ok',
    de: 'Nein! Unbedingt sofort einen Durchgangsarzt (D-Arzt) aufsuchen (Gefahr verzögerter Herzrhythmusstörungen) + Steckdose sichern/melden + Verbandbuch.',
  },
  {
    value: 'w1',
    de: 'Ja, wenn es einem gut geht, reicht ein kurzer Eintrag ins Verbandbuch völlig aus.',
  },
  {
    value: 'w2',
    de: 'Man wartet 24 Stunden ab und geht nur bei Fieber zum Hausarzt.',
  },
];

export const P8_OVERHEAD_DISTANCES: OverheadDistanceItem[] = [
  {
    id: 'p8_d1',
    labelDe: 'Intakte Oberleitung — bahntechnisch unterwiesen',
    labelRu: '(обученный)',
    ans: '1.5',
    options: [
      { value: '1.5', label: '1,5 m' },
      { value: '3.0', label: '3,0 m' },
      { value: '10', label: '10,0 m' },
    ],
  },
  {
    id: 'p8_d2',
    labelDe: 'Intakte Oberleitung — nicht unterwiesen',
    labelRu: '(необученный)',
    ans: '3.0',
    options: [
      { value: '1.5', label: '1,5 m' },
      { value: '3.0', label: '3,0 m' },
      { value: '20', label: '20,0 m' },
    ],
  },
  {
    id: 'p8_d3',
    labelDe: 'Herabhängende / gerissene Oberleitung — unterwiesen',
    labelRu: '(обученный)',
    ans: '10',
    options: [
      { value: '3.0', label: '3,0 m' },
      { value: '10', label: '10,0 m' },
      { value: '20', label: '20,0 m' },
    ],
  },
  {
    id: 'p8_d4',
    labelDe: 'Herabhängende / gerissene Oberleitung — nicht unterwiesen',
    labelRu: '(необученный)',
    ans: '20',
    options: [
      { value: '10', label: '10,0 m' },
      { value: '20', label: '20,0 m' },
      { value: '50', label: '50,0 m' },
    ],
  },
];

export const P8_CATENARY_ROOF_TASK: MultiSelectTaskConfig = {
  taskId: 'p8_t3',
  page: 8,
  titleDe: '8.3 Fahrdraht liegt nach Riss auf dem Dach Ihres Führerhauses',
  subtitleRu: 'Выберите ВСЕ верные действия в этой аварийной ситуации (3 пункта):',
  mistakeTitleDe: 'Fahrdraht auf Führerhausdach (DGUV 7.2)',
  expDe:
    'Fahrzeug erst nach Ausschalten und Bahnerdung verlassen; bei unmittelbarer Lebensgefahr herausspringen ohne gleichzeitigen Kontakt zu Fahrzeug und Boden und in kleinen Schritten entfernen.',
  expRu:
    'Выходить из локомотива запрещено до отключения и Bahnerdung! Только при пожаре/непосредственной угрозе жизни можно выпрыгнуть, исключив одновременное касание кузова и земли, и уходить мелкими шагами.',
  isBetriebsgefahr: true,
  columns: 1,
  options: [
    {
      id: 'ol1',
      ok: true,
      de: 'NEIN, Fahrzeug NICHT verlassen! Im Führerhaus bleiben, bis die Oberleitung ausgeschaltet und bahngeerdet ist.',
      ru: 'НЕТ, покидать локомотив НЕЛЬЗЯ! Оставаться внутри кабины до отключения и заземления контактной сети (Bahnerdung).',
    },
    {
      id: 'ol2',
      ok: true,
      de: 'Unverzüglich Fdl / ZES (Zentralschaltstelle) verständigen und Außenstehende vor Annäherung (Spannungstrichter / Schrittspannung) warnen.',
      ru: 'Немедленно сообщить Fdl / ZES и предупредить людей снаружи об опасности приближения (шаговое напряжение / Spannungstrichter).',
    },
    {
      id: 'ol3',
      ok: true,
      de: 'Ausnahme nur bei unmittelbarer Lebensgefahr (z. B. Brand): Mit geschlossenen Füßen weit herausspringen, ohne gleichzeitig Fahrzeug und Boden zu berühren, und in kleinen Schritten (Schrittspannung!) entfernen.',
      ru: 'Исключение только при прямой угрозе жизни (пожар): выпрыгнуть, не касаясь одновременно кузова и земли, и уходить мелкими шагами (шаговое напряжение!).',
    },
    {
      id: 'ol4',
      ok: false,
      de: 'Über die Griffstangen auf das Dach klettern und den Fahrdraht mit einem Holzbesen herunterschieben.',
      ru: 'Залезть по поручням на крышу и столкнуть провод деревянной метлой.',
    },
  ],
};

// =============================================================================
// Page 9: Unfälle, Brände, Störungen & Arbeitsschutz (DGUV 8, ArbZG)
// =============================================================================
export const P9_INCIDENTS_TASK: MultiSelectTaskConfig = {
  taskId: 'p9_t1',
  page: 9,
  titleDe: '9.1 Worauf ist zu achten, wenn Sie auf Unfälle, Brände oder Störungen treffen?',
  subtitleRu: 'Выберите ВСЕ правильные правила поведения (3 пункта):',
  mistakeTitleDe: 'Unfälle, Brände & Störungen (DGUV 8)',
  expDe:
    'Ruhe bewahren, Eigenschutz beachten, Personen warnen/absichern und unverzüglich über die Meldekette melden.',
  expRu:
    'При аварии, пожаре или сбое: спокойствие и Eigenschutz -> предупреждение людей и ограждение -> доклад по Meldekette (Fdl / Unfallmeldestelle / Dispo / Notruf).',
  isBetriebsgefahr: false,
  columns: 1,
  options: [
    {
      id: 'u1',
      ok: true,
      de: 'Ruhe bewahren, Eigenschutz beachten und sich nicht selbst in Gefahr bringen.',
      ru: 'Сохранять спокойствие, соблюдать собственную безопасность (Eigenschutz) и не подвергать себя риску.',
    },
    {
      id: 'u2',
      ok: true,
      de: 'Gefährdete Personen warnen, Gefahrenstelle absichern und zulässige Erstmaßnahmen (z. B. Nothalt / Löschversuch in der Entstehungsphase) einleiten.',
      ru: 'Предупредить людей в опасной зоне, оградить место и принять допустимые первичные меры (экстренная остановка / тушение в начальной стадии).',
    },
    {
      id: 'u3',
      ok: true,
      de: 'Unverzüglich Meldung über die vorgeschriebene Meldekette absetzen (Fdl / Unfallmeldestelle / Dispo / Notruf).',
      ru: 'Незамедлительно передать доклад по установленной цепочке оповещения (Meldekette: Fdl / пункт оповещения / Dispo / 112).',
    },
    {
      id: 'u4',
      ok: false,
      de: 'Zuerst Fotos für soziale Medien machen und auf das Eintreffen der Ablösung warten.',
      ru: 'Сначала сделать фото для соцсетей и спокойно ждать сменщика.',
    },
  ],
};

export const P9_ARBZG_A_OPTIONS: SelectOption[] = [
  { value: '45', de: 'Mindestens 45 Minuten (da Arbeitszeit > 9 Stunden: 10,5 Std.)' },
  { value: '30', de: 'Mindestens 30 Minuten' },
  { value: '15', de: 'Mindestens 15 Minuten' },
];

export const P9_ARBZG_B_OPTIONS: SelectOption[] = [
  {
    value: 'split15',
    de: 'Am Stück ODER aufgeteilt in Zeitabschnitte von jeweils mindestens 15 Minuten',
  },
  { value: 'split5', de: 'Beliebig in 5-Minuten-Raucherpausen aufteilbar' },
  { value: 'end', de: 'Darf komplett an das Schichtende (nach 20:30 Uhr) gelegt werden' },
];

export const P9_ARBZG_C_OPTIONS: SelectOption[] = [
  {
    value: 'no11',
    de: 'Grundsätzlich NEIN (nur 10,5 Std. statt der gesetzlichen 11 Std. Ruhezeit nach § 5 Abs. 1 ArbZG; Verkürzung auf 10 Std. nur mit gesetzl./tarifvertragl. Ausgleich)',
  },
  { value: 'yes8', de: 'Ja, 8 Stunden Schlaf reichen laut Arbeitszeitgesetz immer aus' },
  { value: 'yes6', de: 'Ja, bei Störungen entfällt die Ruhezeit komplett' },
];
