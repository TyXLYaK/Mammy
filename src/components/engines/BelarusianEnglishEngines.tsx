import { useState } from 'react';
import { CheckCircle2, RotateCcw, ArrowLeftRight } from 'lucide-react';
import { HEROES } from '../../domain/heroes';
import type {
  ContrastivePairExercise,
  PhonicsHousesExercise,
  PhraseForgeExercise,
} from '../../domain/types';
import { HeroAvatar } from '../HeroAvatar';

interface EngineCallbacks {
  onAttempt: (isCorrect: boolean, feedbackDetail?: string) => void;
  isMastered: boolean;
}

function highlightSegment(word: string, segment: string, accentClass: string) {
  const idx = word.toLowerCase().indexOf(segment.toLowerCase());
  if (idx === -1) return <span>{word}</span>;
  const before = word.slice(0, idx);
  const match = word.slice(idx, idx + segment.length);
  const after = word.slice(idx + segment.length);
  return (
    <span>
      {before}
      <mark className={`px-1.5 py-0.5 rounded-lg font-extrabold ${accentClass}`}>{match}</mark>
      {after}
    </span>
  );
}

export function ContrastivePairEngine({
  exercise,
  onAttempt,
}: { exercise: ContrastivePairExercise } & EngineCallbacks) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const handleCheck = () => {
    if (selectedOption === null) return;
    const ok = selectedOption === exercise.correctOptionIndex;
    setChecked(ok);
    onAttempt(ok, ok ? exercise.explanation : exercise.strategyHint);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <span className="text-xs font-extrabold text-rose-800 block">
          1. Падказкі ў парах (параўнай рускае і беларускае слова):
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {exercise.pairs.map((pair) => (
            <div
              key={pair.id}
              className="p-4 rounded-2xl border-2 border-[#FECDD3] bg-[#FFF1F3] space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#1C2536]">
                  {highlightSegment(pair.ruWord, pair.ruHighlight, 'bg-slate-200 text-slate-900')}
                </div>
                <ArrowLeftRight
                  className="w-4 h-4 text-[#BE123C] shrink-0"
                  aria-hidden="true"
                />
                <div className="px-2.5 py-1.5 rounded-xl bg-white border-2 border-[#FECDD3] text-sm font-extrabold text-rose-950">
                  {highlightSegment(pair.byWord, pair.byHighlight, 'bg-rose-200 text-rose-950')}
                </div>
              </div>
              <p className="text-xs font-semibold text-rose-950 leading-relaxed">{pair.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 pt-2 border-t-2 border-[#F3EFE6]">
        <p className="text-sm font-extrabold text-[#1C2536]">{exercise.challengePrompt}</p>
        <div className="grid grid-cols-1 gap-2.5">
          {exercise.options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setSelectedOption(idx);
                setChecked(null);
              }}
              className={`tactile-btn text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm font-bold transition-colors cursor-pointer ${
                selectedOption === idx
                  ? 'bg-[#FFF1F3] border-[#BE123C] text-rose-950'
                  : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={selectedOption === null}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#BE123C] border-2 border-[#881337] border-b-4 text-white text-sm font-bold hover:bg-[#9F1239] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Праверыць адказ</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Выдатна! Адрозненне заўважана дакладна.' : 'Параўнай яшчэ раз пары вышэй'}
          </p>
          <p className="mt-1">{checked ? exercise.explanation : exercise.strategyHint}</p>
        </div>
      )}
    </div>
  );
}

export function PhraseForgeEngine({
  exercise,
  onAttempt,
}: { exercise: PhraseForgeExercise } & EngineCallbacks) {
  const [chosenIndices, setChosenIndices] = useState<number[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);

  const builtSentence = chosenIndices.map((idx) => exercise.wordBank[idx]).join(' ');

  const toggleToken = (idx: number) => {
    if (chosenIndices.includes(idx)) {
      setChosenIndices((prev) => prev.filter((i) => i !== idx));
    } else {
      setChosenIndices((prev) => [...prev, idx]);
    }
    setChecked(null);
  };

  const handleCheck = () => {
    const builtTokens = chosenIndices.map((idx) => exercise.wordBank[idx]);
    const ok =
      builtTokens.length === exercise.correctTokens.length &&
      builtTokens.every((t, i) => t === exercise.correctTokens[i]);
    setChecked(ok);
    onAttempt(ok, ok ? exercise.explanation : exercise.phoneticHint);
  };

  return (
    <div className="space-y-6">
      {/* Цель фразы на русском + ошибка Кеши (если есть) */}
      <div className="p-4 rounded-2xl bg-[#FFF8EB] border-2 border-[#FDE68A] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="text-xs font-extrabold text-amber-900 block">
              Что нужно сказать по-английски:
            </span>
            <p className="font-display text-lg font-extrabold text-[#1C2536]">
              «{exercise.targetMeaningRu}»
            </p>
          </div>
          <span className="text-xs font-semibold text-amber-900 bg-white px-3 py-1.5 rounded-xl border border-[#FDE68A]">
            Порядок: {exercise.slotGuide}
          </span>
        </div>

        {exercise.keshaBrokenSentence && (
          <div className="pt-3 border-t border-[#FDE68A] flex items-center gap-3">
            <HeroAvatar hero={HEROES.kesha} size="sm" />
            <div>
              <span className="text-xs font-bold text-rose-800 block">
                Вот так ошибся Кеша (исправь эту фразу):
              </span>
              <p className="font-mono text-sm font-bold text-rose-800 line-through decoration-rose-500">
                {exercise.keshaBrokenSentence}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="p-5 rounded-2xl bg-[#FAF8F4] border-2 border-[#E6DFD3] space-y-4">
        <span className="text-xs font-extrabold text-slate-700 block">
          Нажимай на слова по порядку (2 лишние карточки с ошибками оставь внизу!):
        </span>

        <div className="min-h-16 p-3.5 rounded-2xl bg-white border-2 border-[#FDE68A] flex flex-wrap gap-2 items-center">
          {exercise.correctTokens.map((_, slotIdx) => {
            const tokenIdx = chosenIndices[slotIdx];
            if (tokenIdx !== undefined) {
              return (
                <button
                  key={`${tokenIdx}-${slotIdx}`}
                  type="button"
                  onClick={() => toggleToken(tokenIdx)}
                  className="tactile-btn px-3.5 py-2 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] cursor-pointer"
                >
                  {exercise.wordBank[tokenIdx]}
                </button>
              );
            }
            return (
              <span
                key={`empty-${slotIdx}`}
                className="px-3.5 py-2 rounded-xl border-2 border-dashed border-[#FCD34D] bg-[#FFFBEB] text-xs font-mono font-bold text-amber-700"
              >
                {slotIdx + 1}
              </span>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {exercise.wordBank.map((token, idx) => {
            const used = chosenIndices.includes(idx);
            return (
              <button
                key={`${token}-${idx}`}
                type="button"
                disabled={used}
                onClick={() => toggleToken(idx)}
                className={`tactile-btn px-4 py-2.5 rounded-xl border-2 border-b-4 text-sm font-bold transition-colors ${
                  used
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-default'
                    : 'bg-white text-[#1C2536] border-[#E6DFD3] hover:border-[#D97706] hover:bg-[#FFF8EB] cursor-pointer'
                }`}
              >
                {token}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-[#FFF8EB] border border-[#FDE68A] text-xs font-medium text-amber-950">
        <strong className="font-extrabold">Памятка по правилу: </strong>
        {exercise.phoneticHint}
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            setChosenIndices([]);
            setChecked(null);
          }}
          className="tactile-btn px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-slate-700 text-sm font-bold hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Сбросить</span>
        </button>

        <button
          type="button"
          disabled={chosenIndices.length === 0}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить фразу</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? `Отлично! «${builtSentence}»` : 'Попробуй переставить или заменить плитки'}
          </p>
          <p className="mt-1">
            {checked
              ? exercise.explanation
              : 'Сверь свою фразу с русским заданием сверху и проверь памятку по правилу. Помни: среди плиток есть 2 лишние с ошибками!'}
          </p>
        </div>
      )}
    </div>
  );
}

export function PhonicsHousesEngine({
  exercise,
  onAttempt,
}: { exercise: PhonicsHousesExercise } & EngineCallbacks) {
  const [assignments, setAssignments] = useState<Record<string, 'A' | 'B'>>({});
  const [selectedRule, setSelectedRule] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const remainingWords = exercise.words.filter((w) => !assignments[w.id]);
  const currentCard = remainingWords[0] ?? null;
  const allAssigned = remainingWords.length === 0;

  const dropIntoHouse = (house: 'A' | 'B') => {
    if (!currentCard) return;
    setAssignments((prev) => ({ ...prev, [currentCard.id]: house }));
    setChecked(null);
  };

  const removeFromHouse = (wordId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[wordId];
      return next;
    });
    setChecked(null);
  };

  const handleCheck = () => {
    const misplaced = exercise.words.filter((w) => assignments[w.id] !== w.targetHouse);
    const ruleOk = selectedRule === exercise.correctRuleIndex;
    const ok = misplaced.length === 0 && ruleOk;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : misplaced.length > 0
        ? `Проверь слово «${misplaced[0].word}»: ${misplaced[0].clue}`
        : 'Все слова в верных домиках! Теперь выбери точный вывод о букве «e».'
    );
  };

  return (
    <div className="space-y-6">
      {/* Активная карточка слова для сортировки */}
      <div className="p-6 rounded-2xl bg-[#FFF8EB] border-2 border-[#FDE68A] text-center space-y-4">
        {currentCard ? (
          <>
            <span className="text-xs font-extrabold text-amber-900 block">
              Слово {exercise.words.length - remainingWords.length + 1} из{' '}
              {exercise.words.length} · В какой домик поселим?
            </span>
            <div className="inline-flex flex-col items-center px-8 py-4 rounded-2xl bg-white border-2 border-[#FDE68A]">
              <span className="font-display text-3xl font-extrabold text-[#1C2536] tracking-wider">
                {currentCard.word.split('').map((ch, i) => {
                  const isSilentE = ch === 'e' && i === currentCard.word.length - 1;
                  const isCenterA = ch === 'a';
                  return (
                    <span
                      key={i}
                      className={
                        isSilentE
                          ? 'text-[#D97706] underline decoration-2 underline-offset-4'
                          : isCenterA
                          ? 'text-[#0284C7]'
                          : ''
                      }
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
              <span className="text-xs font-semibold text-slate-500 mt-1">
                ({currentCard.translation})
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => dropIntoHouse('A')}
                className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] cursor-pointer"
              >
                Домик {exercise.houseA.soundTag} · без «e»
              </button>
              <button
                type="button"
                onClick={() => dropIntoHouse('B')}
                className="tactile-btn px-5 py-3 rounded-2xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] cursor-pointer"
              >
                Домик {exercise.houseB.soundTag} · с немой «e»
              </button>
            </div>
          </>
        ) : (
          <p className="text-sm font-extrabold text-amber-950">
            Все {exercise.words.length} слов расселены по домикам! Нажми на любое слово в домике,
            если хочешь переселить его.
          </p>
        )}
      </div>

      {/* Два домика чтения с иллюстрациями */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-3xl bg-[#EFF8FF] border-2 border-[#BAE6FD] space-y-3">
          <div className="flex items-start gap-3">
            <svg viewBox="0 0 56 56" className="w-12 h-12 shrink-0" aria-hidden="true">
              <polygon points="6,26 28,8 50,26" fill="#0284C7" />
              <rect x="11" y="26" width="34" height="24" rx="4" fill="#FFFFFF" stroke="#075985" strokeWidth="2.5" />
              <rect x="22" y="33" width="12" height="17" rx="2" fill="#0284C7" />
              <circle cx="31" cy="42" r="1.5" fill="#FFFFFF" />
            </svg>
            <div>
              <h4 className="text-sm font-extrabold text-sky-950">{exercise.houseA.label}</h4>
              <p className="text-xs text-sky-800 mt-0.5">{exercise.houseA.ruleHint}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-h-10 pt-1">
            {exercise.words
              .filter((w) => assignments[w.id] === 'A')
              .map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => removeFromHouse(w.id)}
                  title="Нажми, чтобы вернуть слово"
                  className="px-3.5 py-1.5 rounded-xl bg-white border-2 border-[#BAE6FD] text-sm font-bold text-[#1C2536] hover:bg-sky-50 cursor-pointer"
                >
                  {w.word}
                </button>
              ))}
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#FFF8EB] border-2 border-[#FDE68A] space-y-3">
          <div className="flex items-start gap-3">
            <svg viewBox="0 0 56 56" className="w-12 h-12 shrink-0" aria-hidden="true">
              <polygon points="6,26 28,8 50,26" fill="#D97706" />
              <rect x="11" y="26" width="34" height="24" rx="4" fill="#FFFFFF" stroke="#92400E" strokeWidth="2.5" />
              <rect x="22" y="33" width="12" height="17" rx="2" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
              <text x="28" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">
                e
              </text>
            </svg>
            <div>
              <h4 className="text-sm font-extrabold text-amber-950">{exercise.houseB.label}</h4>
              <p className="text-xs text-amber-900 mt-0.5">{exercise.houseB.ruleHint}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-h-10 pt-1">
            {exercise.words
              .filter((w) => assignments[w.id] === 'B')
              .map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => removeFromHouse(w.id)}
                  title="Нажми, чтобы вернуть слово"
                  className="px-3.5 py-1.5 rounded-xl bg-white border-2 border-[#FDE68A] text-sm font-bold text-[#1C2536] hover:bg-amber-50 cursor-pointer"
                >
                  {w.word}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Шаг 2: вывод */}
      <div className="space-y-2.5 pt-2 border-t-2 border-[#F3EFE6]">
        <p className="text-sm font-extrabold text-[#1C2536]">
          Шаг 2. {exercise.ruleQuestion}
        </p>
        <div className="space-y-2">
          {exercise.ruleOptions.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setSelectedRule(idx);
                setChecked(null);
              }}
              className={`tactile-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm transition-colors cursor-pointer ${
                selectedRule === idx
                  ? 'bg-[#FFF8EB] border-[#D97706] text-amber-950 font-bold'
                  : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={!allAssigned || selectedRule === null}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить правило чтения</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Секрет немой «e» раскрыт!' : 'Проверь последнюю букву в словах'}
          </p>
          <p className="mt-1">{checked ? exercise.explanation : exercise.strategyHint}</p>
        </div>
      )}
    </div>
  );
}
