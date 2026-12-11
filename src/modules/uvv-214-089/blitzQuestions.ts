import type { BlitzQuestion } from '../../types/trainer';

export const BLITZ_QUESTIONS: BlitzQuestion[] = [
  {
    id: 'bz_1',
    page: 1,
    qDe: 'Welche Alkoholgrenze gilt für Triebfahrzeugführer und Mitarbeiter im Bahnbetrieb?',
    qRu: 'Какая граница алкоголя действует для машинистов и работников эксплуатационной службы?',
    options: [
      { de: '0,0 ‰ (inklusive Restalkohol)', ru: '0,0 ‰ (включая остаточный алкоголь)', correct: true },
      { de: '0,05 ‰ (Toleranzgrenze)', ru: '0,05 ‰ (допустимый порог)', correct: false },
      { de: '0,08 % Blutalkohol', ru: '0,08 % алкоголя в крови', correct: false },
    ],
    isBetriebsgefahr: true,
    expDe: 'Im Bahnbetrieb gilt die 0,0-‰-Grenze (einschließlich Restalkohol, DGUV 4.1).',
    expRu: 'В эксплуатационной службе ЖД Германии действует абсолютный запрет алкоголя — 0,0 ‰ (DGUV 4.1).',
  },
  {
    id: 'bz_2',
    page: 1,
    qDe: 'Was tun Sie, wenn Sie während der Fahrt merken, dass Sie aus gesundheitlichen Gründen nicht mehr sicher fahren können?',
    qRu: 'Что вы делаете, если во время поездки поняли, что по состоянию здоровья не можете безопасно вести поезд?',
    options: [
      {
        de: 'Zug sofort anhalten und auftraggebende Stelle (Dispo) unverzüglich informieren',
        ru: 'Немедленно остановить поезд и сразу сообщить диспетчеру (Dispo)',
        correct: true,
      },
      {
        de: 'Bis zum nächsten großen Bahnhof oder Schichtende weiterfahren',
        ru: 'Доехать до следующей крупной станции или конца смены',
        correct: false,
      },
      {
        de: 'Nur den nächsten Dienst absagen',
        ru: 'Только отписаться от следующей смены',
        correct: false,
      },
    ],
    isBetriebsgefahr: true,
    expDe: 'Bei Verlust der Dienstfähigkeit Zug sofort anhalten und auftraggebende Stelle unverzüglich melden.',
    expRu: 'При потере годности к службе машинист обязан немедленно остановить поезд и доложить в auftraggebende Stelle.',
  },
  {
    id: 'bz_3',
    page: 2,
    qDe: 'Die Disposition erlaubt Ihnen aus Zeitgründen, eine Schnellfahrstrecke abzukürzen. Wie handeln Sie?',
    qRu: 'Диспозиция разрешает вам ради экономии времени срезать путь через скоростную линию. Ваши действия?',
    options: [
      {
        de: 'Weisung nicht ausführen (Eigenschutz geht vor!), sicheren Dienstweg nutzen',
        ru: 'Не выполнять опасное указание (Eigenschutz!), идти по установленному служебному маршруту',
        correct: true,
      },
      {
        de: 'Schnell hinüberrennen, da eine Erlaubnis der Dispo vorliegt',
        ru: 'Быстро перебежать, раз есть разрешение диспозиции',
        correct: false,
      },
      {
        de: 'Nur mit eingeschalteter Taschenlampe über die Gleise gehen',
        ru: 'Идти через пути только с включённым фонариком',
        correct: false,
      },
    ],
    isBetriebsgefahr: true,
    expDe: 'Sicherheitswidrige Weisungen dürfen nicht ausgeführt werden (DGUV 4.4). Eigenschutz geht vor.',
    expRu: 'Распоряжения, угрожающие жизни и здоровью, выполнять запрещено (DGUV 4.4). Собственная безопасность важнее.',
  },
  {
    id: 'bz_4',
    page: 2,
    qDe: 'Welchen Arzt müssen Sie nach einem Arbeitsunfall (oder Stromschlag) aufsuchen?',
    qRu: 'К какому врачу необходимо обратиться после производственного несчастного случая (или удара током)?',
    options: [
      {
        de: 'Durchgangsarzt (D-Arzt)',
        ru: 'Врач по производственным травмам (Durchgangsarzt / D-Arzt)',
        correct: true,
      },
      {
        de: 'Nur den Hausarzt am nächsten Tag, falls Schmerzen auftreten',
        ru: 'Только к домашнему врачу на следующий день, если заболит',
        correct: false,
      },
      {
        de: 'Gar keinen Arzt, Eintrag ins Verbandbuch reicht immer aus',
        ru: 'Ни к какому, записи в журнале всегда достаточно',
        correct: false,
      },
    ],
    isBetriebsgefahr: false,
    expDe: 'Nach einem Arbeitsunfall oder Stromschlag ist der Durchgangsarzt (D-Arzt) aufzusuchen.',
    expRu: 'Для фиксации страхового случая Berufsgenossenschaft (и после любого удара током!) обязателен визит к D-Arzt.',
  },
  {
    id: 'bz_5',
    page: 3,
    qDe: 'Aus einem Kesselwagen tritt an einem windigen Tag Flüssigkeit aus. In welche Richtung verlassen Sie den Gefahrenbereich?',
    qRu: 'В ветреный день из вагона-цистерны вытекает жидкость. В каком направлении вы покидаете опасную зону?',
    options: [
      { de: 'Gegen den Wind oder quer zum Wind', ru: 'Против ветра или поперёк ветра', correct: true },
      { de: 'Mit dem Wind, um schneller wegzukommen', ru: 'По ветру, чтобы быстрее уйти', correct: false },
      { de: 'Direkt zum Kesselwagen, um das Leck abzudichten', ru: 'Прямо к цистерне, чтобы заткнуть течь', correct: false },
    ],
    isBetriebsgefahr: true,
    expDe: 'Den Gefahrenbereich gegen den Wind oder quer zum Wind verlassen (DGUV 4.9).',
    expRu: 'Уходить от облака газов и паров нужно строго против ветра или поперёк ветра (DGUV 4.9).',
  },
  {
    id: 'bz_6',
    page: 5,
    qDe: 'Welchen Mindestabstand müssen Sie beim Überqueren eines Gleises zu stehenden Fahrzeugen einhalten?',
    qRu: 'Какую минимальную дистанцию до стоящего подвижного состава нужно соблюдать при переходе пути?',
    options: [
      { de: 'Mindestens 2,0 m', ru: 'Минимум 2,0 м', correct: true },
      { de: 'Mindestens 1,0 m', ru: 'Минимум 1,0 м', correct: false },
      { de: 'Mindestens 0,5 m', ru: 'Минимум 0,5 м', correct: false },
    ],
    isBetriebsgefahr: true,
    expDe:
      'Beim Überqueren neben stehenden Fahrzeugen gilt nach DGUV Information 214-089 (5.3) ein Mindestabstand von 2,0 m.',
    expRu:
      'По DGUV Information 214-089 (5.3) при переходе пути рядом со стоящими вагонами дистанция составляет не менее 2,0 м.',
  },
  {
    id: 'bz_7',
    page: 5,
    qDe: 'Ab welchem Abstand zwischen zwei stehenden Fahrzeugen auf demselben Gleis dürfen Sie aufrecht hindurchgehen?',
    qRu: 'Начиная с какого расстояния между двумя стоящими единицами на одном пути можно пройти в полный рост?',
    options: [
      { de: 'Mindestens 5,0 m', ru: 'Не менее 5,0 м', correct: true },
      { de: 'Mindestens 2,0 m', ru: 'Не менее 2,0 м', correct: false },
      { de: 'Mindestens 3,0 m', ru: 'Не менее 3,0 м', correct: false },
    ],
    isBetriebsgefahr: true,
    expDe:
      'Nach DGUV Information 214-089 (5.3) ist das aufrechte Hindurchgehen zwischen zwei stehenden Fahrzeugen erst ab mindestens 5,0 m Abstand erlaubt. Durchschwingen unter Puffern, Hindurchkriechen unter Fahrzeugen und Übersteigen von Kupplungen sind verboten (Betriebsgefahr!).',
    expRu:
      'По DGUV Information 214-089 (5.3) проходить в полный рост между двумя стоящими вагонами допускается только при расстоянии не менее 5,0 м. Проскакивать под буферами, пролезать под вагонами и перелезать через сцепки запрещено (Betriebsgefahr!).',
  },
  {
    id: 'bz_13',
    page: 5,
    qDe: 'Wie dürfen Sie nach DGUV Information 214-089 sicher auf die andere Seite eines stehenden Zuges gelangen?',
    qRu: 'Как по правилам DGUV Information 214-089 можно безопасно перейти на другую сторону стоящего состава?',
    options: [
      {
        de: 'Zug mit mindestens 2,0 m Sicherheitsabstand umlaufen, Übergangsbühnen/unbesetzte Reisezugwagen nutzen oder nur bei ≥ 5,0 m Abstand zwischen Fahrzeugen aufrecht hindurchgehen',
        ru: 'Обойти состав с дистанцией ≥ 2,0 м, воспользоваться переходной площадкой/пустым пассажирским вагоном или пройти в полный рост при зазоре ≥ 5,0 м между вагонами',
        correct: true,
      },
      {
        de: 'Sich unter den Puffern hindurchschwingen, solange man sich am Kupplergriff festhält',
        ru: 'Проскочить под буферами, крепко держась за поручень сцепщика (Kupplergriff)',
        correct: false,
      },
      {
        de: 'Über Puffer und Kupplungen klettern oder geduckt unter einem Wagen hindurchkriechen',
        ru: 'Перелезть через буфера и сцепку или пригнувшись пролезть под вагоном',
        correct: false,
      },
    ],
    isBetriebsgefahr: true,
    expDe:
      'Nach DGUV Information 214-089 (5.3) sind Durchschwingen unter Puffern, Übersteigen von Puffern/Kupplungen und Hindurchkriechen unter Fahrzeugen verboten (Betriebsgefahr!). Sicher: ≥ 2,0 m Abstand beim Umlaufen oder ≥ 5,0 m Abstand beim aufrechten Hindurchgehen.',
    expRu:
      'По DGUV Information 214-089 (5.3) проскакивать под буферами, перелезать через сцепки/буфера и пролезать под подвижным составом запрещено (Betriebsgefahr!). Безопасно: обход с дистанцией ≥ 2,0 м или проход в полный рост между буферами при зазоре ≥ 5,0 м.',
  },
  {
    id: 'bz_8',
    page: 6,
    qDe: 'Was bedeutet ein gelb-schwarz schraffierter Gefahrenanstrich an Bauwerken im Gleisbereich?',
    qRu: 'Что означает жёлто-чёрная штриховка на сооружениях в зоне путей?',
    options: [
      {
        de: 'Seitenabstand zum Fahrzeug < 0,5 m — Aufenthalt bei Vorbeifahrt verboten (Lebensgefahr!)',
        ru: 'Боковой зазор до ПС < 0,5 м — нахождение при проходе поезда запрещено (смертельно опасно!)',
        correct: true,
      },
      {
        de: 'Hier befindet sich der Sicherheitsraum für Personal',
        ru: 'Здесь находится безопасное укрытие для персонала',
        correct: false,
      },
      {
        de: 'Vorsicht, frisch gestrichene Bahnsteigkante',
        ru: 'Осторожно, свежеокрашенный край платформы',
        correct: false,
      },
    ],
    isBetriebsgefahr: true,
    expDe: 'Gelb-schwarze Schraffur kennzeichnet Engstellen mit Seitenabstand kleiner als 0,5 m.',
    expRu: 'Жёлто-чёрная штриховка обозначает опасное сужение (Engstelle) с боковым зазором менее 0,5 м.',
  },
  {
    id: 'bz_9',
    page: 7,
    qDe: 'Worauf müssen Sie achten, bevor Sie beim Kuppeln elektrische Leitungen (UIC/ep) verbinden?',
    qRu: 'На что необходимо обратить внимание перед соединением электрических кабелей при сцепке?',
    options: [
      {
        de: 'Stromabnehmer gesenkt, Antrieb abgeschaltet und Spannungsfreiheit bestätigt',
        ru: 'Токоприёмник опущен, силовая установка отключена и подтверждено отсутствие напряжения',
        correct: true,
      },
      {
        de: 'Nur darauf, dass die Luftabsperrhähne bereits geöffnet sind',
        ru: 'Только на то, что воздушные краны уже открыты',
        correct: false,
      },
      {
        de: 'Dass die Übergangsbrücke bereits heruntergeklappt ist',
        ru: 'Что переходной мостик уже опущен',
        correct: false,
      },
    ],
    isBetriebsgefahr: true,
    expDe: 'Vor dem Verbinden elektrischer Leitungen: Stromabnehmer senken, Antrieb aus, Spannungsfreiheit bestätigen.',
    expRu: 'Электрические кабели соединяются только после опускания пантографа, отключения тяги и подтверждения снятия напряжения.',
  },
  {
    id: 'bz_10',
    page: 8,
    qDe: 'Welcher Schutzabstand zur intakten Oberleitung (15 kV) gilt für eine bahntechnisch unterwiesene Person?',
    qRu: 'Какое защитное расстояние до исправной контактной сети (15 кВ) действует для обученного ЖД-персонала?',
    options: [
      { de: '1,5 m (für Nicht-Unterwiesene: 3,0 m)', ru: '1,5 м (для необученных: 3,0 м)', correct: true },
      { de: '0,5 m (für Nicht-Unterwiesene: 1,5 m)', ru: '0,5 м (для необученных: 1,5 м)', correct: false },
      { de: '10,0 m (für Nicht-Unterwiesene: 20,0 m)', ru: '10,0 м (для необученных: 20,0 м)', correct: false },
    ],
    isBetriebsgefahr: true,
    expDe: 'Zur intakten Oberleitung gelten 1,5 m für Unterwiesene und 3,0 m für Nicht-Unterwiesene.',
    expRu: 'До исправной КС: 1,5 м для bahntechnisch unterwiesene Person и 3,0 м для необученных (10 м / 20 м — при обрыве провода!).',
  },
  {
    id: 'bz_11',
    page: 8,
    qDe: 'Nach einem Oberleitungsriss liegt der Fahrdraht auf dem Dach Ihres Führerhauses. Dürfen Sie das Fahrzeug verlassen?',
    qRu: 'После обрыва контактной сети провод лежит на крыше вашей кабины. Можно ли покинуть локомотив?',
    options: [
      {
        de: 'Nein, erst nach Ausschalten und Bahnerdung (Ausnahme: akute Lebensgefahr/Brand -> herausspringen ohne gleichzeitiges Berühren von Fahrzeug und Boden)',
        ru: 'Нет, только после отключения и заземления (исключение: пожар -> выпрыгнуть, не касаясь одновременно кузова и земли)',
        correct: true,
      },
      {
        de: 'Ja, sofort über die Griffstangen und Trittstufen aussteigen',
        ru: 'Да, немедленно спуститься по поручням и подножкам',
        correct: false,
      },
      {
        de: 'Ja, wenn man Gummihandschuhe trägt',
        ru: 'Да, если надеть резиновые перчатки',
        correct: false,
      },
    ],
    isBetriebsgefahr: true,
    expDe: 'Fahrzeug erst nach Ausschalten und Bahnerdung verlassen; bei akuter Lebensgefahr ohne Berührungskontakt herausspringen.',
    expRu: 'Кузов находится под высоким напряжением! Выходить нельзя до отключения и Bahnerdung; при пожаре — только прыжок без моста между кузовом и землёй.',
  },
  {
    id: 'bz_12',
    page: 9,
    qDe: 'Wie viel Ruhepause steht Ihnen nach ArbZG bei einer Arbeitszeit von mehr als 9 Stunden (z. B. 10,5 Std.) mindestens zu?',
    qRu: 'Какой минимальный перерыв положен по ArbZG при рабочем времени более 9 часов (например, 10,5 ч)?',
    options: [
      {
        de: 'Mindestens 45 Minuten (aufteilbar in Abschnitte von je mind. 15 Min.)',
        ru: 'Минимум 45 минут (можно делить на части не менее чем по 15 мин.)',
        correct: true,
      },
      { de: 'Mindestens 30 Minuten', ru: 'Минимум 30 минут', correct: false },
      { de: 'Mindestens 60 Minuten am Stück', ru: 'Минимум 60 минут одним куском', correct: false },
    ],
    isBetriebsgefahr: false,
    expDe: 'Nach § 4 ArbZG sind bei mehr als 9 Stunden Arbeitszeit mindestens 45 Minuten Ruhepause vorgeschrieben.',
    expRu: 'По § 4 ArbZG: от 6 до 9 часов — 30 мин, свыше 9 часов — 45 мин (частями не менее 15 мин).',
  },
];
