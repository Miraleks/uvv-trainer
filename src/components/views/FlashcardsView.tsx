import { useState } from 'react';
import { FLASHCARDS_DATA } from '../../data/flashcards';
import type { FlashcardCategory, FlashcardItem } from '../../types/trainer';
import { BilingualText, RuOnly } from '../common/BilingualText';

interface FlashcardsViewProps {
  onShowToast: (de: string, ru?: string, icon?: string) => void;
}

interface CategoryFilterOption {
  cat: FlashcardCategory;
  de: string;
  ru: string;
}

const CATEGORY_FILTERS: CategoryFilterOption[] = [
  { cat: 'all', de: `Alle (${FLASHCARDS_DATA.length})`, ru: `Все (${FLASHCARDS_DATA.length})` },
  { cat: 'distances', de: 'Abstände & Zahlen', ru: 'Дистанции и цифры' },
  { cat: 'coupling', de: 'Kuppeln', ru: 'Сцепка и расцепка' },
  { cat: 'rules', de: 'Begriffe & ArbZG', ru: 'Термины и ArbZG' },
];

export function FlashcardsView({ onShowToast }: FlashcardsViewProps) {
  const [category, setCategory] = useState<FlashcardCategory>('all');
  const [cards, setCards] = useState<FlashcardItem[]>(() => [...FLASHCARDS_DATA]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const activeCard = cards[index] ?? FLASHCARDS_DATA[0];

  const handleFilterCategory = (cat: FlashcardCategory) => {
    const nextCards =
      cat === 'all' ? [...FLASHCARDS_DATA] : FLASHCARDS_DATA.filter((card) => card.cat === cat);
    setCategory(cat);
    setCards(nextCards);
    setIndex(0);
    setFlipped(false);
  };

  const handleNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleShuffle = () => {
    setFlipped(false);
    setCards((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
    setIndex(0);
    onShowToast('Karten gemischt', 'Карточки перемешаны', '🔀');
  };

  return (
    <section className="max-w-3xl mx-auto space-y-4">
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Zahlen, Abstände & Fachbegriffe</h2>
          <RuOnly as="p" className="text-xs sm:text-sm text-slate-500">
            Нажмите на карточку, чтобы перевернуть и проверить себя
          </RuOnly>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_FILTERS.map((item) => {
            const isActive = category === item.cat;
            return (
              <button
                key={item.cat}
                type="button"
                onClick={() => handleFilterCategory(item.cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <BilingualText de={item.de} ru={item.ru} />
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Flip Card */}
      <div className="perspective-1000">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setFlipped((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((prev) => !prev);
            }
          }}
          aria-label="Flip flashcard"
          className={`relative w-full min-h-[290px] sm:min-h-[320px] cursor-pointer transform-style-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front Face */}
          <div className="backface-hidden absolute inset-0 bg-white rounded-2xl p-6 sm:p-8 shadow-md border-2 border-slate-200 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-900">
                <BilingualText de={activeCard.badgeDe} ru={activeCard.badgeRu} />
              </span>
              <span className="text-xs font-bold text-slate-400">
                {index + 1} / {cards.length}
              </span>
            </div>

            <div className="my-auto text-center space-y-3 py-4">
              <p className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                {activeCard.frontDe}
              </p>
              <RuOnly as="p" className="text-sm sm:text-base text-slate-500">
                {activeCard.frontRu}
              </RuOnly>
            </div>

            <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
              <BilingualText
                de="🔄 Karte antippen, um die Antwort anzuzeigen"
                ru="Нажмите на карточку, чтобы увидеть ответ"
                separator=" — "
              />
            </div>
          </div>

          {/* Back Face */}
          <div className="backface-hidden rotate-y-180 absolute inset-0 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md border-2 border-amber-400 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-400 text-slate-950">
                <BilingualText de="Antwort / DGUV 214-089" ru="Ответ" separator=" — " />
              </span>
              <span className="text-xs font-bold text-slate-400">
                {index + 1} / {cards.length}
              </span>
            </div>

            <div className="my-auto text-center space-y-3 py-4">
              <p className="text-xl sm:text-2xl font-extrabold text-amber-400 leading-snug">
                {activeCard.backDe}
              </p>
              <RuOnly as="p" className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {activeCard.backRu}
              </RuOnly>
            </div>

            <div className="text-center text-xs text-slate-400">
              <BilingualText
                de="Erneut antippen für die Frage"
                ru="Нажмите ещё раз, чтобы вернуть вопрос"
                separator=" — "
              />
            </div>
          </div>
        </div>
      </div>

      {/* Flashcard Controls */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={handlePrev}
          className="px-4 py-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 font-semibold text-sm text-slate-700 shadow-sm transition cursor-pointer"
        >
          ← <BilingualText de="Zurück" ru="Назад" />
        </button>
        <button
          type="button"
          onClick={handleShuffle}
          className="px-4 py-3 rounded-xl bg-slate-200 hover:bg-slate-300 font-semibold text-sm text-slate-800 transition cursor-pointer"
        >
          🔀 <BilingualText de="Mischen" ru="Перемешать" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          className="px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 font-semibold text-sm text-white shadow-sm transition cursor-pointer"
        >
          <BilingualText de="Weiter" ru="Дальше" /> →
        </button>
      </div>
    </section>
  );
}
