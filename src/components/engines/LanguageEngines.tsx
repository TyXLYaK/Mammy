import { useState } from 'react';
import { CheckCircle2, RotateCcw, Search } from 'lucide-react';
import type {
  CheckerTrapExercise,
  MorphemeBuilderExercise,
  TwoBasketsExercise,
} from '../../domain/types';

interface EngineCallbacks {
  onAttempt: (isCorrect: boolean, feedbackDetail?: string) => void;
  isMastered: boolean;
}

export function TwoBasketsEngine({
  exercise,
  onAttempt,
}: { exercise: TwoBasketsExercise } & EngineCallbacks) {
  const [assignments, setAssignments] = useState<Record<string, 'A' | 'B'>>({});
  const [selectedRule, setSelectedRule] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const remainingWords = exercise.words.filter((w) => !assignments[w.id]);
  const currentCard = remainingWords[0] ?? null;

  const dropIntoBasket = (basket: 'A' | 'B') => {
    if (!currentCard) return;
    setAssignments((prev) => ({ ...prev, [currentCard.id]: basket }));
    setChecked(null);
  };

  const removeFromBasket = (wordId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[wordId];
      return next;
    });
    setChecked(null);
  };

  const allAssigned = remainingWords.length === 0;

  const handleCheck = () => {
    const misplaced = exercise.words.filter((w) => assignments[w.id] !== w.targetBasket);
    const ruleOk = selectedRule === exercise.correctRuleIndex;
    const ok = misplaced.length === 0 && ruleOk;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? 'Ты сам сравнил примеры в двух корзинах и точно вывел правило!'
        : misplaced.length > 0
        ? `Слово «${misplaced[0].text}» просится в другую корзину: ${misplaced[0].clue}`
        : 'Слова разложены верно! Теперь перечитай оба столбика и выбери точный вывод.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Текущая карточка слова */}
      <div className="p-6 rounded-2xl bg-[#F1F2FF] border-2 border-[#C7D2FE] text-center space-y-4">
        {currentCard ? (
          <>
            <span className="text-xs font-extrabold text-indigo-800 block">
              Слово {exercise.words.length - remainingWords.length + 1} из {exercise.words.length}{' '}
              · Как напишем правильно?
            </span>
            <div className="inline-block px-6 py-3.5 rounded-2xl bg-white border-2 border-[#C7D2FE] font-display text-2xl font-extrabold text-[#1C2536]">
              {currentCard.text}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => dropIntoBasket('A')}
                className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] cursor-pointer"
              >
                Раздельно: «{currentCard.separatePreview ?? currentCard.text}»
              </button>
              <button
                type="button"
                onClick={() => dropIntoBasket('B')}
                className="tactile-btn px-5 py-3 rounded-2xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] cursor-pointer"
              >
                Слитно: «{currentCard.togetherPreview ?? currentCard.text}»
              </button>
            </div>
          </>
        ) : (
          <p className="text-sm font-extrabold text-indigo-950">
            Все {exercise.words.length} слов разложены! Нажми на любое слово ниже, если хочешь
            переложить его, и выбери правило внизу.
          </p>
        )}
      </div>

      {/* Две корзины */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-[#EFF8FF] border-2 border-[#BAE6FD]">
          <h4 className="text-xs font-extrabold text-sky-950 mb-3">
            Корзина 1 · {exercise.basketA.label}
          </h4>
          <div className="flex flex-wrap gap-2 min-h-10">
            {exercise.words
              .filter((w) => assignments[w.id] === 'A')
              .map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => removeFromBasket(w.id)}
                  title="Нажми, чтобы вернуть слово"
                  className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#BAE6FD] text-xs font-bold text-[#1C2536] hover:bg-sky-50 cursor-pointer"
                >
                  {w.separatePreview ?? w.text}
                </button>
              ))}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-[#FFF8EB] border-2 border-[#FDE68A]">
          <h4 className="text-xs font-extrabold text-amber-950 mb-3">
            Корзина 2 · {exercise.basketB.label}
          </h4>
          <div className="flex flex-wrap gap-2 min-h-10">
            {exercise.words
              .filter((w) => assignments[w.id] === 'B')
              .map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => removeFromBasket(w.id)}
                  title="Нажми, чтобы вернуть слово"
                  className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#FDE68A] text-xs font-bold text-[#1C2536] hover:bg-amber-50 cursor-pointer"
                >
                  {w.togetherPreview ?? w.text}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Шаг 2: вывод */}
      <div
        className={`space-y-2.5 pt-3 border-t-2 border-[#F3EFE6] transition-opacity ${
          allAssigned ? 'opacity-100' : 'opacity-45'
        }`}
      >
        <p className="text-sm font-extrabold text-[#1C2536]">
          {allAssigned
            ? `2. ${exercise.ruleQuestion}`
            : `2. Сначала разложи все ${exercise.words.length} слов, а потом выбери правило:`}
        </p>
        <div className="space-y-2">
          {exercise.ruleOptions.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={!allAssigned}
              onClick={() => {
                setSelectedRule(idx);
                setChecked(null);
              }}
              className={`tactile-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm transition-colors ${
                !allAssigned ? 'cursor-default' : 'cursor-pointer'
              } ${
                selectedRule === idx
                  ? 'bg-[#F1F2FF] border-[#4F46E5] text-indigo-950 font-bold'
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
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#4F46E5] border-2 border-[#3730A3] border-b-4 text-white text-sm font-bold hover:bg-[#4338CA] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить правило</span>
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
            {checked ? 'Правило открыто точно!' : 'Проверим одну деталь в корзинах'}
          </p>
          <p className="mt-1">
            {checked
              ? 'Ты сравнил примеры и сам сформулировал правило — так оно запоминается надолго.'
              : exercise.strategyHint}
          </p>
        </div>
      )}
    </div>
  );
}

const ROLE_META: Record<
  'prefix' | 'root' | 'suffix' | 'ending',
  { label: string; symbol: string; helper: string; activeBg: string; chipBg: string }
> = {
  prefix: {
    label: 'Приставка',
    symbol: '¬',
    helper: 'стоит перед корнем',
    activeBg: 'bg-sky-600 border-sky-800 text-white',
    chipBg: 'bg-[#EFF8FF] border-[#BAE6FD] text-sky-900',
  },
  root: {
    label: 'Корень',
    symbol: '⌒',
    helper: 'главный смысл слова',
    activeBg: 'bg-emerald-600 border-emerald-800 text-white',
    chipBg: 'bg-[#ECFDF5] border-[#A7F3D0] text-emerald-900',
  },
  suffix: {
    label: 'Суффикс',
    symbol: '∧',
    helper: 'после корня',
    activeBg: 'bg-amber-600 border-amber-800 text-white',
    chipBg: 'bg-[#FFF8EB] border-[#FDE68A] text-amber-900',
  },
  ending: {
    label: 'Окончание',
    symbol: '□',
    helper: 'меняется: -ый / -ая / -ые',
    activeBg: 'bg-indigo-600 border-indigo-800 text-white',
    chipBg: 'bg-[#F1F2FF] border-[#C7D2FE] text-indigo-900',
  },
};

export function MorphemeBuilderEngine({
  exercise,
  onAttempt,
}: { exercise: MorphemeBuilderExercise } & EngineCallbacks) {
  const [roles, setRoles] = useState<
    Record<string, 'prefix' | 'root' | 'suffix' | 'ending' | null>
  >({});
  const [selectedPartId, setSelectedPartId] = useState<string>(
    exercise.wordParts[0]?.id ?? ''
  );
  const [checked, setChecked] = useState<boolean | null>(null);

  const allAssigned = exercise.wordParts.every((p) => roles[p.id]);
  const selectedPart =
    exercise.wordParts.find((p) => p.id === selectedPartId) ?? exercise.wordParts[0];

  const handleAssignRole = (role: 'prefix' | 'root' | 'suffix' | 'ending') => {
    if (!selectedPart) return;
    const nextRoles = { ...roles, [selectedPart.id]: role };
    setRoles(nextRoles);
    setChecked(null);

    const nextEmpty = exercise.wordParts.find(
      (p) => p.id !== selectedPart.id && !nextRoles[p.id]
    );
    if (nextEmpty) {
      setSelectedPartId(nextEmpty.id);
    }
  };

  const handleCheck = () => {
    const wrong = exercise.wordParts.find((p) => roles[p.id] !== p.correctRole);
    const ok = !wrong;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : `Проверь кусочек «${wrong.text}»: измени слово или подбери родственное.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Слово-поезд: 4 вагончика в ряд с колёсами */}
      <div className="p-5 rounded-3xl bg-[#F1F2FF] border-2 border-[#C7D2FE] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-indigo-950">
            1. Нажми на любой вагончик слова, чтобы выбрать его:
          </span>
          <span className="text-xs font-bold text-indigo-700">
            Поезд «{exercise.wordParts.map((p) => p.text).join('')}»
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {exercise.wordParts.map((part) => {
            const current = roles[part.id];
            const meta = current ? ROLE_META[current] : null;
            const isSelected = part.id === selectedPart?.id;
            return (
              <div key={part.id} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  className={`tactile-btn w-full p-4 rounded-2xl border-2 border-b-4 text-center space-y-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#4F46E5] ring-2 ring-[#4F46E5]/25 -translate-y-0.5'
                      : 'bg-white/90 border-[#C7D2FE] hover:bg-white'
                  }`}
                >
                  <span className="block font-mono text-lg font-extrabold text-[#4F46E5]">
                    {meta ? meta.symbol : '?'}
                  </span>
                  <span className="block font-display text-2xl font-extrabold text-[#1C2536]">
                    {part.text}
                  </span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-lg border text-[11px] font-bold ${
                      meta ? meta.chipBg : 'bg-[#FAF8F4] border-[#E6DFD3] text-slate-500'
                    }`}
                  >
                    {meta ? meta.label : 'Нажми'}
                  </span>
                </button>
                {/* Колёсики вагончика */}
                <div className="flex items-center justify-center gap-6 -mt-1">
                  <span className="w-4 h-4 rounded-full bg-[#312E81] border-2 border-white shadow-xs" />
                  <span className="w-4 h-4 rounded-full bg-[#312E81] border-2 border-white shadow-xs" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4 крупные кнопки выбора роли для выбранной части */}
      {selectedPart && (
        <div className="space-y-3">
          <p className="text-sm font-extrabold text-[#1C2536]">
            2. Чем является кусочек «{selectedPart.text}»?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(['prefix', 'root', 'suffix', 'ending'] as const).map((r) => {
              const isCurrent = roles[selectedPart.id] === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleAssignRole(r)}
                  className={`tactile-btn p-3.5 rounded-2xl border-2 border-b-4 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isCurrent
                      ? ROLE_META[r].activeBg
                      : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
                  }`}
                >
                  <div>
                    <span className="block text-sm font-extrabold">
                      {ROLE_META[r].symbol} {ROLE_META[r].label}
                    </span>
                    <span
                      className={`block text-xs ${
                        isCurrent ? 'text-white/90' : 'text-slate-500'
                      }`}
                    >
                      {ROLE_META[r].helper}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            setRoles({});
            setSelectedPartId(exercise.wordParts[0]?.id ?? '');
            setChecked(null);
          }}
          className="tactile-btn px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-slate-700 text-sm font-bold hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Очистить</span>
        </button>

        <button
          type="button"
          disabled={!allAssigned}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#4F46E5] border-2 border-[#3730A3] border-b-4 text-white text-sm font-bold hover:bg-[#4338CA] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить слово</span>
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
            {checked ? 'Слово разобрано безупречно!' : 'Давай проверим кусочки по порядку'}
          </p>
          <p className="mt-1">{checked ? exercise.explanation : exercise.strategyHint}</p>
        </div>
      )}
    </div>
  );
}

export function CheckerTrapEngine({
  exercise,
  onAttempt,
}: { exercise: CheckerTrapExercise } & EngineCallbacks) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checkedOption, setCheckedOption] = useState<
    CheckerTrapExercise['options'][number] | null
  >(null);

  const handlePickAndCheck = (opt: CheckerTrapExercise['options'][number]) => {
    setSelectedId(opt.id);
    setCheckedOption(opt);
    onAttempt(opt.isCorrect, opt.reason);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-[#F1F2FF] border-2 border-[#C7D2FE] text-center">
        <span className="text-xs font-extrabold text-indigo-800 block mb-1">
          Нажми на слово, где спорная буква слышится чётко под ударением:
        </span>
        <span className="font-display text-4xl font-extrabold tracking-wide text-[#1C2536]">
          {checkedOption?.isCorrect ? exercise.targetWordFull : exercise.targetWordMasked}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {exercise.options.map((opt) => {
          const isPicked = selectedId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handlePickAndCheck(opt)}
              className={`tactile-btn px-5 py-4 rounded-2xl border-2 border-b-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                isPicked
                  ? opt.isCorrect
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                    : 'bg-amber-50 border-amber-500 text-amber-950'
                  : 'bg-white border-[#E6DFD3] text-[#1C2536] hover:bg-[#FAF8F4]'
              }`}
            >
              <span className="font-display text-lg font-bold">{opt.word}</span>
              <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {checkedOption && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checkedOption.isCorrect
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checkedOption.isCorrect
              ? 'Верно! Настоящее проверочное слово найдено!'
              : 'Попалась ловушка — давай послушаем ударение'}
          </p>
          <p className="mt-1">{checkedOption.reason}</p>
        </div>
      )}
    </div>
  );
}
