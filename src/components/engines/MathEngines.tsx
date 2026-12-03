import { useState } from 'react';
import { Minus, Plus, CheckCircle2, RotateCcw, Scissors } from 'lucide-react';
import type {
  CpaBlocksExercise,
  CpaFractionsExercise,
  CpaPaletkaExercise,
  CpaRemainderExercise,
} from '../../domain/types';

interface EngineCallbacks {
  onAttempt: (isCorrect: boolean, feedbackDetail?: string) => void;
  isMastered: boolean;
}

function ChalkBoxSvg() {
  return (
    <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" aria-hidden="true">
      <rect x="4" y="8" width="36" height="30" rx="6" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
      <rect x="9" y="13" width="26" height="20" rx="3" fill="#E0F2FE" />
      <text x="22" y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill="#075985">
        100
      </text>
    </svg>
  );
}

function ChalkPackSvg() {
  return (
    <svg viewBox="0 0 28 44" className="w-6 h-11 shrink-0" aria-hidden="true">
      <rect x="3" y="4" width="22" height="36" rx="4" fill="#059669" stroke="#065F46" strokeWidth="2.5" />
      <rect x="6" y="12" width="16" height="18" rx="2" fill="#D1FAE5" />
      <text x="14" y="25" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065F46">
        10
      </text>
    </svg>
  );
}

function ChalkStickSvg() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="3" fill="#FEF3C7" />
    </svg>
  );
}

function CookieBiscuitSvg({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      className="shrink-0 drop-shadow-xs"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="15" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
      <circle cx="18" cy="18" r="11.5" fill="#F59E0B" opacity="0.35" />
      <circle cx="13" cy="13" r="2.2" fill="#78350F" />
      <circle cx="22" cy="12" r="2" fill="#78350F" />
      <circle cx="16" cy="21" r="2.3" fill="#78350F" />
      <circle cx="24" cy="21" r="1.9" fill="#78350F" />
      <circle cx="11" cy="23" r="1.7" fill="#78350F" />
    </svg>
  );
}

export function CpaBlocksEngine({
  exercise,
  onAttempt,
}: { exercise: CpaBlocksExercise } & EngineCallbacks) {
  const [hundreds, setHundreds] = useState(0);
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);
  const [checked, setChecked] = useState<boolean | null>(null);

  const goalHundreds = Math.floor(exercise.targetNumber / 100);
  const goalTens = Math.floor((exercise.targetNumber % 100) / 10);
  const goalOnes = exercise.targetNumber % 10;
  const currentTotal = hundreds * 100 + tens * 10 + ones;

  const handleCheck = () => {
    const ok = currentTotal === exercise.targetNumber;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : `Сейчас у тебя получилось ${currentTotal}. Сравни коробки, пачки и мелки с условием!`
    );
  };

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-2xl bg-[#FAF8F4] border-2 border-[#E6DFD3] flex flex-wrap items-center gap-3 text-xs font-bold text-[#1C2536]">
        <span className="text-slate-500">Нужно выложить на стол:</span>
        <span className="px-3 py-1.5 rounded-xl bg-[#EFF8FF] border border-[#BAE6FD] text-sky-950 inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#0284C7]" />
          {goalHundreds} коробки (по 100)
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-emerald-950 inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#059669]" />
          {goalTens} пачки (по 10)
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-[#FFF8EB] border border-[#FDE68A] text-amber-950 inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706]" />
          {goalOnes} мелка (по 1)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Сотни */}
        <div className="p-5 rounded-3xl border-2 border-[#BAE6FD] bg-[#EFF8FF] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-sky-950">Коробки (×100)</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#BAE6FD] font-mono text-lg font-extrabold text-[#0284C7] tabular-nums">
              {hundreds}
            </span>
          </div>
          <div className="min-h-24 p-3 rounded-2xl bg-white/80 border border-[#BAE6FD] flex flex-wrap gap-2 items-center content-start">
            {Array.from({ length: hundreds }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label="Убрать коробку сотни"
                onClick={() => {
                  setHundreds((v) => Math.max(0, v - 1));
                  setChecked(null);
                }}
                className="cursor-pointer hover:scale-95 transition-transform"
              >
                <ChalkBoxSvg />
              </button>
            ))}
            {hundreds === 0 && (
              <span className="text-xs font-medium text-sky-800/70">
                Нажми «+», чтобы положить коробки по 100
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Убрать сотню"
              onClick={() => {
                setHundreds((v) => Math.max(0, v - 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl border-2 border-[#BAE6FD] border-b-4 bg-white hover:bg-sky-50 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-4 h-4 text-sky-900" />
            </button>
            <button
              type="button"
              aria-label="Добавить сотню"
              onClick={() => {
                setHundreds((v) => Math.min(exercise.maxHundreds, v + 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white hover:bg-[#0369A1] flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Десятки */}
        <div className="p-5 rounded-3xl border-2 border-[#A7F3D0] bg-[#ECFDF5] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-emerald-950">Пачки (×10)</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#A7F3D0] font-mono text-lg font-extrabold text-[#059669] tabular-nums">
              {tens}
            </span>
          </div>
          <div className="min-h-24 p-3 rounded-2xl bg-white/80 border border-[#A7F3D0] flex flex-wrap gap-2 items-center content-start">
            {Array.from({ length: tens }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label="Убрать пачку десятков"
                onClick={() => {
                  setTens((v) => Math.max(0, v - 1));
                  setChecked(null);
                }}
                className="cursor-pointer hover:scale-95 transition-transform"
              >
                <ChalkPackSvg />
              </button>
            ))}
            {tens === 0 && (
              <span className="text-xs font-medium text-emerald-800/70">
                Нажми «+», чтобы положить пачки по 10
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Убрать десяток"
              onClick={() => {
                setTens((v) => Math.max(0, v - 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl border-2 border-[#A7F3D0] border-b-4 bg-white hover:bg-emerald-50 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-4 h-4 text-emerald-900" />
            </button>
            <button
              type="button"
              aria-label="Добавить десяток"
              onClick={() => {
                setTens((v) => Math.min(9, v + 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white hover:bg-[#047857] flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Единицы */}
        <div className="p-5 rounded-3xl border-2 border-[#FDE68A] bg-[#FFF8EB] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-amber-950">Мелки (×1)</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#FDE68A] font-mono text-lg font-extrabold text-[#D97706] tabular-nums">
              {ones}
            </span>
          </div>
          <div className="min-h-24 p-3 rounded-2xl bg-white/80 border border-[#FDE68A] flex flex-wrap gap-2 items-center content-start">
            {Array.from({ length: ones }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label="Убрать мелок"
                onClick={() => {
                  setOnes((v) => Math.max(0, v - 1));
                  setChecked(null);
                }}
                className="cursor-pointer hover:scale-95 transition-transform"
              >
                <ChalkStickSvg />
              </button>
            ))}
            {ones === 0 && (
              <span className="text-xs font-medium text-amber-800/70">
                Нажми «+», чтобы положить отдельные мелки
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Убрать единицу"
              onClick={() => {
                setOnes((v) => Math.max(0, v - 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl border-2 border-[#FDE68A] border-b-4 bg-white hover:bg-amber-50 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-4 h-4 text-amber-900" />
            </button>
            <button
              type="button"
              aria-label="Добавить единицу"
              onClick={() => {
                setOnes((v) => Math.min(9, v + 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white hover:bg-[#B45309] flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-[#F3EFE6]">
        <div className="px-4 py-2.5 rounded-2xl bg-[#FAF8F4] border-2 border-[#E6DFD3] font-mono text-base text-slate-700 tabular-nums">
          Получилось: <strong className="text-sky-700">{hundreds * 100}</strong> +{' '}
          <strong className="text-emerald-700">{tens * 10}</strong> +{' '}
          <strong className="text-amber-700">{ones}</strong> ={' '}
          <span className="text-xl font-extrabold text-[#1C2536]">{currentTotal}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setHundreds(0);
              setTens(0);
              setOnes(0);
              setChecked(null);
            }}
            className="tactile-btn px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-slate-700 text-sm font-bold hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Сбросить</span>
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="tactile-btn px-5 py-2.5 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] inline-flex items-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Проверить число</span>
          </button>
        </div>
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
            {checked ? 'Точно собрано!' : 'Почти! Давай сверим разряды'}
          </p>
          <p className="mt-1">
            {checked
              ? exercise.explanation
              : `У тебя получилось ${currentTotal}. Проверь количество коробок (×100), пачек (×10) и отдельных мелков (×1).`}
          </p>
        </div>
      )}
    </div>
  );
}

const PLATE_COLORS = [
  'border-sky-300 bg-sky-50',
  'border-rose-300 bg-rose-50',
  'border-emerald-300 bg-emerald-50',
  'border-violet-300 bg-violet-50',
  'border-amber-300 bg-amber-50',
];

export function CpaRemainderEngine({
  exercise,
  onAttempt,
}: { exercise: CpaRemainderExercise } & EngineCallbacks) {
  const [perPlate, setPerPlate] = useState(0);
  const [checked, setChecked] = useState<boolean | null>(null);

  const used = perPlate * exercise.divisor;
  const remainder = exercise.totalItems - used;
  const maxPerPlate = Math.floor(exercise.totalItems / exercise.divisor) + 1;

  const expectedQuotient = Math.floor(exercise.totalItems / exercise.divisor);
  const expectedRemainder = exercise.totalItems % exercise.divisor;

  const handleCheck = () => {
    const ok = perPlate === expectedQuotient && remainder === expectedRemainder;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : remainder < 0
        ? `Не хватает ${Math.abs(remainder)} печений! Нажми «Убрать по 1», чтобы вернуть лишнее.`
        : `Посмотри на банку: там ещё ${remainder} печений, а тарелок ${exercise.divisor}. Хватит ли положить всем ещё по одному?`
    );
  };

  return (
    <div className="space-y-6">
      {/* Уютный стол с банкой печенья и кнопками раздачи */}
      <div className="p-5 rounded-3xl bg-[#FFF7E6] border-2 border-[#FDE68A] flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          {/* Иллюстрированная банка */}
          <div className="w-16 h-20 rounded-2xl border-2 border-amber-400 bg-white/95 flex flex-col items-center justify-between p-1.5 shrink-0 shadow-xs">
            <div className="w-10 h-2 rounded-full bg-amber-600" />
            <span className="font-mono text-lg font-extrabold text-[#2B2433] tabular-nums">
              {Math.max(0, remainder)}
            </span>
            <span className="text-[10px] font-bold text-[#6E6578]">в банке</span>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold text-[#2B2433] block">
              Печенье в банке (всего было {exercise.totalItems} шт.)
            </span>
            <div className="flex flex-wrap items-center gap-1.5 min-h-8">
              {remainder > 0 ? (
                Array.from({ length: remainder }).map((_, idx) => (
                  <CookieBiscuitSvg key={idx} size={28} />
                ))
              ) : (
                <span className="text-xs font-bold text-[#5C5366]">
                  {remainder < 0
                    ? `На тарелках выложено больше, чем было в банке (на ${Math.abs(remainder)} шт.)`
                    : 'В банке не осталось печений'}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={perPlate <= 0}
            onClick={() => {
              setPerPlate((v) => Math.max(0, v - 1));
              setChecked(null);
            }}
            className="tactile-btn px-3.5 py-2.5 rounded-xl border-2 border-[#FCD34D] border-b-4 bg-white text-[#7C2D12] text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            Убрать по 1
          </button>
          <button
            type="button"
            disabled={perPlate >= maxPerPlate}
            onClick={() => {
              setPerPlate((v) => Math.min(maxPerPlate, v + 1));
              setChecked(null);
            }}
            className="tactile-btn px-4 py-2.5 rounded-xl bg-[#EA580C] border-2 border-[#9A3412] border-b-4 text-white text-xs font-bold hover:bg-[#C2410C] disabled:opacity-40 cursor-pointer"
          >
            Положить по 1 на все тарелки
          </button>
        </div>
      </div>

      {/* 5 цветных керамических тарелок на скатерти — без спойлеров цветом до проверки */}
      <div className="p-4 rounded-3xl bg-[#FCF8F0] border-2 border-[#EAE1D2]">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {Array.from({ length: exercise.divisor }).map((_, plateIdx) => (
            <div
              key={plateIdx}
              className="p-3.5 rounded-2xl bg-white border border-[#EAE1D2] flex flex-col items-center gap-2.5"
            >
              <span className="text-xs font-bold text-[#5C5366]">Тарелка {plateIdx + 1}</span>
              <div
                className={`w-24 h-24 rounded-full border-4 flex flex-wrap items-center justify-center gap-1 p-2 shadow-inner ${
                  PLATE_COLORS[plateIdx % PLATE_COLORS.length]
                }`}
              >
                {perPlate === 0 ? (
                  <span className="text-[11px] font-semibold text-[#8A8094]">пусто</span>
                ) : (
                  Array.from({ length: perPlate }).map((__, itemIdx) => (
                    <CookieBiscuitSvg key={itemIdx} size={22} />
                  ))
                )}
              </div>
              <span className="font-mono text-xs font-extrabold text-[#2B2433] tabular-nums">
                {perPlate} шт.
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Строго нейтральный счётчик до нажатия «Готово, проверить!» */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="px-4 py-2.5 rounded-2xl bg-[#FCF8F0] border-2 border-[#EAE1D2] font-mono text-sm font-bold text-[#2B2433] tabular-nums">
          <span>
            На тарелках: {perPlate} × {exercise.divisor} = {used}
          </span>
          <span className="mx-2 text-[#C8BEAE]" aria-hidden="true">
            |
          </span>
          <span className="text-[#2B2433]">
            {remainder < 0
              ? `Не хватает: ${Math.abs(remainder)}`
              : `В банке осталось: ${remainder}`}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCheck}
          className="tactile-btn px-5 py-3 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Готово, проверить!</span>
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
            {checked
              ? `Верно! ${exercise.totalItems} : ${exercise.divisor} = ${expectedQuotient} (ост. ${expectedRemainder})`
              : 'Посмотри на банку'}
          </p>
          <p className="mt-1">
            {checked
              ? exercise.explanation
              : remainder < 0
              ? 'Ты положил на тарелки больше печений, чем было в банке. Нажми «Убрать по 1»!'
              : `В банке осталось ${remainder} печений, а тарелок ${exercise.divisor}. Если каждому ещё хватает по 1 печенью — нажми «Положить по 1 на все тарелки»!`}
          </p>
        </div>
      )}
    </div>
  );
}

export function CpaFractionsEngine({
  exercise,
  onAttempt,
}: { exercise: CpaFractionsExercise } & EngineCallbacks) {
  const [shadedIndices, setShadedIndices] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const singlePartLength = Math.round(exercise.wholeValue / exercise.partsCount);

  const togglePart = (idx: number) => {
    setShadedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
    setChecked(null);
  };

  const shadedOk = shadedIndices.length === exercise.selectedPartsGoal;
  const readyToCheck = shadedOk && selectedOption !== null;

  const handleCheck = () => {
    const optionOk = selectedOption === exercise.correctOptionIndex;
    const ok = shadedOk && optionOk;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : !shadedOk
        ? `На ленте должно быть закрашено ровно ${exercise.selectedPartsGoal} кусочек из ${exercise.partsCount}.`
        : `Кусочек закрашен верно! Теперь подумай: как разделить всю длину ленты на ${exercise.partsCount} равных куска?`
    );
  };

  return (
    <div className="space-y-6">
      {/* Шаг 1: Иллюстрированная лента 24 см с линейкой */}
      <div className="p-5 rounded-3xl bg-[#E8F6FF] border-2 border-[#BAE6FD] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold text-[#0C4A6E]">
          <span>
            Шаг 1. Нажми на {exercise.selectedPartsGoal} кусочек ленты, чтобы закрасить его:
          </span>
          <span className="font-mono text-xs px-3 py-1 rounded-xl bg-white border border-[#BAE6FD] text-[#2B2433] tabular-nums">
            Закрашено: {shadedIndices.length} из {exercise.partsCount}
          </span>
        </div>

        {/* Общая длина сверху */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold text-[#0C4A6E] px-1">
            <span>|←</span>
            <span className="px-3 py-0.5 rounded-lg bg-white border border-[#BAE6FD]">
              Вся лента = {exercise.wholeValue} {exercise.unitLabel}
            </span>
            <span>→|</span>
          </div>

          {/* Сама лента: 4 соединённых кусочка с пунктиром разреза */}
          <div className="flex rounded-2xl overflow-hidden border-3 border-[#075985] bg-white shadow-sm">
            {Array.from({ length: exercise.partsCount }).map((_, idx) => {
              const active = shadedIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => togglePart(idx)}
                  aria-label={`Кусочек ленты ${idx + 1} из ${exercise.partsCount}`}
                  aria-pressed={active}
                  className={`relative flex-1 h-20 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                    idx < exercise.partsCount - 1 ? 'border-r-2 border-dashed border-[#7DD3FC]' : ''
                  } ${
                    active
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-sky-50/70 text-[#0C4A6E] hover:bg-sky-100'
                  }`}
                >
                  <span className="font-mono text-base font-extrabold">
                    1/{exercise.partsCount}
                  </span>
                  <span
                    className={`text-[11px] font-bold ${
                      active ? 'text-sky-100' : 'text-[#5C5366]'
                    }`}
                  >
                    {active
                      ? checked
                        ? `${singlePartLength} ${exercise.unitLabel}`
                        : `? ${exercise.unitLabel}`
                      : 'нажми'}
                  </span>
                  {idx < exercise.partsCount - 1 && (
                    <Scissors
                      className="w-3.5 h-3.5 text-sky-500 absolute -right-2 top-1.5 bg-white rounded-full p-0.5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Деревянная линейка снизу */}
          <div className="h-6 rounded-xl bg-[#FDE68A] border-2 border-[#D97706] px-3 flex items-center justify-between font-mono text-[11px] font-extrabold text-[#7C2D12] tabular-nums">
            <span>0 {exercise.unitLabel}</span>
            <span className="text-amber-700">|</span>
            <span className="text-amber-700">|</span>
            <span className="text-amber-700">|</span>
            <span>
              {exercise.wholeValue} {exercise.unitLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Шаг 2: Выбор ответа */}
      <div className="space-y-3">
        <p className="text-sm font-extrabold text-[#2B2433]">
          Шаг 2. Сколько сантиметров в этом 1 закрашенном кусочке?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  ? 'bg-[#E8F6FF] border-[#0284C7] text-[#0C4A6E]'
                  : 'bg-[#FCF8F0] border-[#EAE1D2] text-[#2B2433] hover:bg-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <span className="text-xs font-semibold text-[#6E6578]">
          {!shadedOk
            ? `Закрась ровно ${exercise.selectedPartsGoal} кусочек на ленте в Шаге 1`
            : selectedOption === null
            ? 'Теперь выбери длину кусочка в Шаге 2'
            : 'Оба шага готовы — можно проверять!'}
        </span>

        <button
          type="button"
          disabled={!readyToCheck}
          onClick={handleCheck}
          className="tactile-btn px-5 py-3 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить ответ</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium space-y-3 ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <div>
            <p className="font-bold">
              {checked
                ? `Точно! Кусочек равен ${singlePartLength} ${exercise.unitLabel}!`
                : 'Подумаем ещё разок'}
            </p>
            <p className="mt-1">
              {checked
                ? exercise.explanation
                : `Вся лента равна ${exercise.wholeValue} ${exercise.unitLabel}, и её разделили на ${exercise.partsCount} равных кусочка. Какое действие нужно выбрать?`}
            </p>
          </div>

          {checked && exercise.comparisonFraction && (
            <div className="p-3 rounded-xl bg-white/85 border border-emerald-200 space-y-1.5">
              <p className="text-xs font-bold text-emerald-900">
                Сравни на ленте: чем больше частей, тем короче каждый кусочек!
              </p>
              <div className="grid grid-cols-6 gap-1">
                {Array.from({ length: exercise.comparisonFraction.denominator }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-6 rounded-lg border text-[10px] font-mono font-bold flex items-center justify-center ${
                      idx === 0
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-white text-[#5C5366] border-emerald-200'
                    }`}
                  >
                    1/{exercise.comparisonFraction!.denominator} (
                    {Math.round(exercise.wholeValue / exercise.comparisonFraction!.denominator)}{' '}
                    {exercise.unitLabel})
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CpaPaletkaEngine({
  exercise,
  onAttempt,
}: { exercise: CpaPaletkaExercise } & EngineCallbacks) {
  const [markedKeys, setMarkedKeys] = useState<string[]>([]);
  const [selectedArea, setSelectedArea] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const flat = exercise.cells.flat();
  const actualFull = flat.filter((c) => c === 1).length;
  const actualHalf = flat.filter((c) => c === 0.5).length;
  const actualArea = actualFull + actualHalf / 2;

  const markedFull = markedKeys.filter((k) => {
    const [r, c] = k.split('-').map(Number);
    return exercise.cells[r]?.[c] === 1;
  }).length;
  const markedHalf = markedKeys.filter((k) => {
    const [r, c] = k.split('-').map(Number);
    return exercise.cells[r]?.[c] === 0.5;
  }).length;

  const toggleCell = (r: number, c: number) => {
    if (exercise.cells[r][c] === 0) return;
    const key = `${r}-${c}`;
    setMarkedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
    setChecked(null);
  };

  const areaChoices = [actualArea - 1, actualArea, actualArea + 1, actualArea + 2];

  const handleCheck = () => {
    if (selectedArea === null) return;
    const ok = selectedArea === actualArea;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : `Давай пересчитаем клетки домика вместе: отметь кликом все синие целые и жёлтые половинки крыши (каждые 2 половинки складываются в 1 целую).`
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Интерактивная палетка с иллюстрированным домиком */}
        <div className="p-5 rounded-3xl bg-[#E8F6FF] border-2 border-[#BAE6FD] flex flex-col items-center gap-3">
          <span className="text-xs font-extrabold text-[#0C4A6E] text-center">
            1. Покликай по всем цветным клеткам домика, чтобы посчитать их:
          </span>
          <div
            className="grid gap-1.5 bg-sky-200/80 p-2.5 rounded-2xl border-2 border-[#7DD3FC]"
            style={{ gridTemplateColumns: `repeat(${exercise.cols}, 54px)` }}
            aria-label="Интерактивная палетка с домиком"
          >
            {exercise.cells.flatMap((row, rIdx) =>
              row.map((val, cIdx) => {
                const key = `${rIdx}-${cIdx}`;
                const isMarked = markedKeys.includes(key);
                const markNumber = markedKeys.indexOf(key) + 1;
                const isWindowCell = rIdx === 1 && cIdx === 2;
                const isDoorCell = rIdx === 2 && cIdx === 2;
                const cellLabel =
                  val === 1
                    ? `Клетка ${rIdx + 1}-${cIdx + 1}: целая`
                    : val === 0.5
                    ? `Клетка ${rIdx + 1}-${cIdx + 1}: половинка крыши`
                    : `Клетка ${rIdx + 1}-${cIdx + 1}: небо или трава`;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-label={cellLabel}
                    aria-pressed={isMarked}
                    disabled={val === 0}
                    onClick={() => toggleCell(rIdx, cIdx)}
                    className={`w-[54px] h-[54px] relative flex items-center justify-center rounded-lg overflow-hidden ${
                      rIdx === exercise.rows - 1 ? 'bg-emerald-200/85' : 'bg-[#FFFDF9]'
                    } ${
                      val > 0 ? 'cursor-pointer hover:ring-2 hover:ring-[#0284C7]' : 'cursor-default'
                    }`}
                  >
                    {val === 1 && (
                      <div
                        className={`w-full h-full transition-colors relative ${
                          isMarked
                            ? 'bg-[#0284C7]'
                            : rIdx === 0
                            ? 'bg-amber-400'
                            : 'bg-sky-400/85'
                        }`}
                      >
                        {isWindowCell && !isMarked && (
                          <div className="absolute inset-2.5 rounded-sm bg-[#FEF3C7] border-2 border-[#0369A1]/50" />
                        )}
                        {isDoorCell && !isMarked && (
                          <div className="absolute bottom-0 left-3.5 right-3.5 top-2.5 rounded-t-md bg-[#F59E0B]/80 border-t-2 border-x-2 border-[#92400E]/40" />
                        )}
                      </div>
                    )}
                    {val === 0.5 && (
                      <div
                        className={`w-full h-full transition-colors ${
                          isMarked ? 'bg-[#EA580C]' : 'bg-amber-300'
                        }`}
                        style={{
                          clipPath:
                            cIdx < exercise.cols / 2
                              ? 'polygon(100% 0, 100% 100%, 0 100%)'
                              : 'polygon(0 0, 100% 100%, 0 100%)',
                        }}
                      />
                    )}
                    {isMarked && (
                      <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-extrabold text-white drop-shadow">
                        {val === 1 ? markNumber : '½'}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-white border border-[#BAE6FD] text-xs font-mono font-bold text-[#2B2433] tabular-nums">
            Отмечено: {markedFull} целых + {markedHalf} половинок
          </div>
        </div>

        {/* Выбор итоговой площади карточками (без формулы-спойлера до проверки) */}
        <div className="space-y-4">
          <div className="p-3.5 rounded-2xl bg-[#FCF8F0] border-2 border-[#EAE1D2] text-xs font-semibold text-[#5C5366] flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-xs bg-sky-400 inline-block" />
              <span>1 целая клетка = 1 см²</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-xs bg-amber-300 inline-block" />
              <span>2 половинки крыши = 1 целая</span>
            </span>
          </div>

          <p className="text-sm font-extrabold text-[#2B2433]">
            2. Какая площадь у всего домика? Выбери карточку:
          </p>
          <div className="grid grid-cols-2 gap-3">
            {areaChoices.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => {
                  setSelectedArea(area);
                  setChecked(null);
                }}
                className={`tactile-btn py-4 px-4 rounded-2xl border-2 border-b-4 font-mono text-lg font-extrabold cursor-pointer transition-colors ${
                  selectedArea === area
                    ? 'bg-[#0284C7] text-white border-[#075985]'
                    : 'bg-white text-[#2B2433] border-[#EAE1D2] hover:bg-[#FCF8F0]'
                }`}
              >
                {area} см²
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={selectedArea === null}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить площадь</span>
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
            {checked ? 'Точный расчёт!' : 'Пересчитаем половинки вместе'}
          </p>
          <p className="mt-1">
            {checked
              ? exercise.explanation
              : 'Покликай по всем клеткам домика: 2 жёлтые половинки складываются в 1 целую клетку!'}
          </p>
        </div>
      )}
    </div>
  );
}
