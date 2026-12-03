import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { PoeSimulatorExercise } from '../../domain/types';

interface EngineCallbacks {
  onAttempt: (isCorrect: boolean, feedbackDetail?: string) => void;
  isMastered: boolean;
}

export function PoeSimulatorEngine({
  exercise,
  onAttempt,
}: { exercise: PoeSimulatorExercise } & EngineCallbacks) {
  const [predictionIndex, setPredictionIndex] = useState<number | null>(null);
  const [predictionLocked, setPredictionLocked] = useState(false);
  const [paramValue, setParamValue] = useState(exercise.parameterInitial);
  const [explanationIndex, setExplanationIndex] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const [minOpt, maxOpt] = exercise.targetRange;
  const simZone: 'low' | 'optimal' | 'high' =
    paramValue < minOpt ? 'low' : paramValue > maxOpt ? 'high' : 'optimal';
  const currentState = exercise.states[simZone];

  const handleLockPrediction = () => {
    if (predictionIndex === null) return;
    setPredictionLocked(true);
  };

  const handleCompletePoe = () => {
    if (explanationIndex === null) return;
    const ok = explanationIndex === exercise.correctExplanationIndex;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? 'Отличный опыт: Предсказал → Проверил на модели → Объяснил причину!'
        : 'Посмотри на иллюстрацию при оптимальном значении и перепроверь вывод.'
    );
  };

  return (
    <div className="space-y-6">
      {/* ФАЗА 1: ПРЕДСКАЖИ */}
      <div className="p-5 rounded-2xl bg-[#ECFDF5] border-2 border-[#A7F3D0] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-emerald-900">
            1. Сначала угадай, что будет!
          </span>
          {predictionLocked && (
            <span className="text-xs font-bold text-emerald-700">
              Ответ сохранён — теперь покрути картинку ниже
            </span>
          )}
        </div>
        <p className="text-sm font-extrabold text-[#1C2536]">{exercise.predictionQuestion}</p>
        <div className="space-y-2">
          {exercise.predictionOptions.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={predictionLocked}
              onClick={() => setPredictionIndex(idx)}
              className={`tactile-btn w-full text-left px-4 py-3 rounded-2xl border-2 text-sm transition-colors ${
                predictionIndex === idx
                  ? 'bg-white border-[#059669] text-emerald-950 font-bold'
                  : 'bg-white/70 border-[#A7F3D0] text-[#1C2536] hover:bg-white'
              } ${predictionLocked ? 'cursor-default opacity-85' : 'cursor-pointer'}`}
            >
              {opt}
            </button>
          ))}
        </div>
        {!predictionLocked && (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              disabled={predictionIndex === null}
              onClick={handleLockPrediction}
              className="tactile-btn px-5 py-2.5 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-xs font-bold hover:bg-[#047857] disabled:opacity-45 cursor-pointer"
            >
              Проверить свою догадку
            </button>
          </div>
        )}
      </div>

      {/* ФАЗА 2: ПРОВЕРЬ НА ИЛЛЮСТРИРОВАННОЙ СЦЕНЕ */}
      <div
        className={`p-5 rounded-2xl border-2 transition-opacity ${
          predictionLocked
            ? 'bg-white border-[#E6DFD3] opacity-100'
            : 'bg-slate-100/70 border-[#E6DFD3] opacity-45 pointer-events-none select-none'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-extrabold text-[#059669]">
            2. Покрути рычажок и посмотри, как меняется рисунок
          </span>
          <span className="font-mono text-xs font-bold text-[#1C2536] tabular-nums">
            {exercise.parameterLabel}: {paramValue}
            {exercise.parameterUnit}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-center mb-5">
          {/* Illustrated SVG Stage */}
          <div className="h-48 rounded-2xl border-2 border-[#E6DFD3] bg-[#FAF8F4] overflow-hidden flex items-center justify-center">
            {exercise.scenarioType === 'bog-ecosystem' && (
              <svg viewBox="0 0 260 180" className="w-full h-full" aria-label="Модель болота">
                <rect width="260" height="180" fill={simZone === 'low' ? '#FEF3C7' : '#E0F2FE'} />
                {/* Дальний лес */}
                <polygon points="20,105 40,55 60,105" fill="#166534" opacity="0.7" />
                <polygon points="50,105 68,62 86,105" fill="#15803D" opacity="0.75" />
                <polygon points="195,105 215,58 235,105" fill="#166534" opacity="0.7" />
                {/* Вода на болоте */}
                <rect
                  x="0"
                  y={165 - paramValue * 0.75}
                  width="260"
                  height={paramValue * 0.75 + 20}
                  fill="#0EA5E9"
                  opacity="0.45"
                />
                {/* Торф и кочки сфагнума */}
                <path
                  d="M0,130 Q65,105 130,126 T260,122 L260,180 L0,180 Z"
                  fill={simZone === 'low' ? '#B45309' : '#15803D'}
                />
                {/* Ягоды клюквы в оптимуме */}
                {simZone === 'optimal' && (
                  <g fill="#DC2626">
                    <circle cx="52" cy="126" r="4" />
                    <circle cx="64" cy="129" r="3.5" />
                    <circle cx="155" cy="124" r="4" />
                    <circle cx="170" cy="128" r="3.5" />
                    <circle cx="205" cy="125" r="4" />
                  </g>
                )}
                {/* Силуэт журавля при здоровом болоте */}
                {simZone === 'optimal' && (
                  <path
                    d="M120,46 Q130,38 140,46 Q150,38 160,46"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            )}

            {exercise.scenarioType === 'compass-sun' && (
              <svg viewBox="0 0 260 180" className="w-full h-full" aria-label="Модель компаса и солнца">
                <rect width="260" height="180" fill="#EFF8FF" />
                <circle cx="215" cy="34" r="18" fill="#F59E0B" />
                <rect x="0" y="128" width="260" height="52" fill="#86EFAC" />
                <circle cx="130" cy="95" r="52" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="4" />
                <text x="125" y="56" fontSize="12" fontWeight="bold" fill="#BE123C">С</text>
                <text x="125" y="142" fontSize="12" fontWeight="bold" fill="#475569">Ю</text>
                <text x="86" y="99" fontSize="12" fontWeight="bold" fill="#475569">З</text>
                <text x="165" y="99" fontSize="12" fontWeight="bold" fill="#475569">В</text>
                <g transform={`rotate(${paramValue} 130 95)`}>
                  <polygon points="130,58 124,95 136,95" fill="#BE123C" />
                  <polygon points="130,132 124,95 136,95" fill="#334155" />
                </g>
                <circle cx="130" cy="95" r="5" fill="#1C2536" />
              </svg>
            )}

            {exercise.scenarioType === 'eye-hygiene' && (
              <svg viewBox="0 0 260 180" className="w-full h-full" aria-label="Модель зрения и книги">
                <rect width="260" height="180" fill="#FFFBEB" />
                <rect x="18" y="135" width="224" height="14" rx="4" fill="#B45309" />
                {/* Глаз */}
                <ellipse
                  cx="55"
                  cy="75"
                  rx="22"
                  ry="14"
                  fill="#FFFFFF"
                  stroke={simZone === 'optimal' ? '#059669' : '#DC2626'}
                  strokeWidth="3"
                />
                <circle cx="62" cy="75" r="6" fill="#0284C7" />
                {/* Линия дистанции */}
                <line
                  x1="82"
                  y1="75"
                  x2={95 + (paramValue - 12) * 2.5}
                  y2="75"
                  stroke={simZone === 'optimal' ? '#059669' : '#D97706'}
                  strokeWidth="3"
                  strokeDasharray="5 4"
                />
                {/* Книга */}
                <rect
                  x={98 + (paramValue - 12) * 2.5}
                  y="56"
                  width="38"
                  height="52"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#1C2536"
                  strokeWidth="3"
                />
                <line
                  x1={106 + (paramValue - 12) * 2.5}
                  y1="70"
                  x2={128 + (paramValue - 12) * 2.5}
                  y2="70"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                <line
                  x1={106 + (paramValue - 12) * 2.5}
                  y1="82"
                  x2={128 + (paramValue - 12) * 2.5}
                  y2="82"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
              </svg>
            )}
          </div>

          <div className="space-y-3">
            <label htmlFor="poe-slider" className="block text-sm font-bold text-[#1C2536]">
              {exercise.parameterLabel}:{' '}
              <strong className="font-mono text-[#059669] tabular-nums">
                {paramValue}
                {exercise.parameterUnit}
              </strong>
            </label>
            <input
              id="poe-slider"
              type="range"
              min={exercise.parameterMin}
              max={exercise.parameterMax}
              value={paramValue}
              onChange={(e) => setParamValue(Number(e.target.value))}
              className="w-full accent-[#059669] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono font-semibold text-slate-500 tabular-nums">
              <span>
                {exercise.parameterMin}
                {exercise.parameterUnit}
              </span>
              <span>
                Зона баланса: {minOpt}–{maxOpt}
                {exercise.parameterUnit}
              </span>
              <span>
                {exercise.parameterMax}
                {exercise.parameterUnit}
              </span>
            </div>

            <div
              className={`p-3.5 rounded-2xl border-2 text-sm ${
                simZone === 'optimal'
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-emerald-950'
                  : 'bg-[#FFF8EB] border-[#FDE68A] text-amber-950'
              }`}
            >
              <p className="font-extrabold">{currentState.statusLabel}</p>
              <p className="mt-1 text-xs font-medium">{currentState.summary}</p>
              <p className="mt-1 text-xs text-slate-600">{currentState.detail}</p>
            </div>
          </div>
        </div>

        {/* ФАЗА 3: ОБЪЯСНИ */}
        <div className="pt-4 border-t-2 border-[#F3EFE6] space-y-3">
          <span className="text-xs font-extrabold text-[#059669] block">
            3. Сделай вывод по картинке
          </span>
          <p className="text-sm font-extrabold text-[#1C2536]">{exercise.explanationQuestion}</p>
          <div className="space-y-2">
            {exercise.explanationOptions.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setExplanationIndex(idx);
                  setChecked(null);
                }}
                className={`tactile-btn w-full text-left px-4 py-3 rounded-2xl border-2 border-b-4 text-sm transition-colors cursor-pointer ${
                  explanationIndex === idx
                    ? 'bg-[#ECFDF5] border-[#059669] text-emerald-950 font-bold'
                    : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              disabled={explanationIndex === null}
              onClick={handleCompletePoe}
              className="tactile-btn px-5 py-2.5 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-sm font-bold hover:bg-[#047857] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Записать открытие в Атлас</span>
            </button>
          </div>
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
            {checked ? 'Эксперимент завершён с точным выводом!' : 'Сверь вывод с картинкой выше'}
          </p>
          <p className="mt-1">
            {checked
              ? 'Твоё объяснение связывает причину и следствие. Открытие сохранено в Атласе!'
              : exercise.strategyHint}
          </p>
        </div>
      )}
    </div>
  );
}
