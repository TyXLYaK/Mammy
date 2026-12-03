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
        ? 'Отличный опыт: Угадал → Посмотрел на рисунке → Сделал верный вывод!'
        : 'Покрути ползунок ещё раз, посмотри на рисунок и перепроверь вывод.'
    );
  };

  return (
    <div className="space-y-6">
      {/* ШАГ 1: УГАДАЙ */}
      <div className="p-5 rounded-2xl bg-[#E9FBF2] border-2 border-[#A7F3D0] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-[#065F46]">
            1. Сначала угадай, что будет!
          </span>
          {predictionLocked && (
            <span className="text-xs font-bold text-[#047857]">
              Догадка сохранена — теперь покрути рычажок ниже
            </span>
          )}
        </div>
        <p className="text-sm font-extrabold text-[#2B2433]">{exercise.predictionQuestion}</p>
        <div className="space-y-2">
          {exercise.predictionOptions.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={predictionLocked}
              onClick={() => setPredictionIndex(idx)}
              className={`tactile-btn w-full text-left px-4 py-3 rounded-2xl border-2 text-sm transition-colors ${
                predictionIndex === idx
                  ? 'bg-white border-[#059669] text-[#064E3B] font-bold'
                  : 'bg-white/75 border-[#A7F3D0] text-[#2B2433] hover:bg-white'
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

      {/* ШАГ 2: ПОКРУТИ РЫЧАЖОК И ПОСМОТРИ РИСУНОК */}
      <div
        className={`p-5 rounded-2xl border-2 transition-opacity ${
          predictionLocked
            ? 'bg-white border-[#A7F3D0] opacity-100'
            : 'bg-[#F3ECE0]/60 border-[#EAE1D2] opacity-45 pointer-events-none select-none'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-extrabold text-[#047857]">
            2. Покрути рычажок и посмотри, как меняется рисунок
          </span>
          <span className="font-mono text-xs font-bold text-[#2B2433] tabular-nums">
            {exercise.parameterLabel}: {paramValue}
            {exercise.parameterUnit}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[290px_1fr] gap-5 items-center mb-5">
          {/* Живая книжная SVG-сцена */}
          <div className="h-52 rounded-2xl border-2 border-[#A7F3D0] bg-[#FCF8F0] overflow-hidden flex items-center justify-center">
            {exercise.scenarioType === 'bog-ecosystem' && (
              <svg viewBox="0 0 280 190" className="w-full h-full" aria-label="Живая сцена верхового болота Ельня">
                <rect
                  width="280"
                  height="190"
                  fill={simZone === 'low' ? '#FEF3C7' : simZone === 'high' ? '#DBEAFE' : '#E0F2FE'}
                />
                {/* Солнце и облака */}
                <circle cx="238" cy="34" r="16" fill={simZone === 'low' ? '#EA580C' : '#FBBF24'} />
                <g fill="#FFFFFF" opacity="0.9">
                  <ellipse cx="64" cy="34" rx="22" ry="10" />
                  <ellipse cx="82" cy="32" rx="16" ry="8" />
                  <ellipse cx="164" cy="28" rx="18" ry="8" />
                </g>
                {/* Сосновый бор вдалеке */}
                <polygon points="12,116 32,62 52,116" fill={simZone === 'low' ? '#854D0E' : '#166534'} opacity="0.75" />
                <polygon points="40,116 58,68 76,116" fill={simZone === 'low' ? '#A16207' : '#15803D'} opacity="0.82" />
                <polygon points="205,116 226,64 247,116" fill={simZone === 'low' ? '#854D0E' : '#166534'} opacity="0.75" />
                <polygon points="234,116 254,72 274,116" fill={simZone === 'low' ? '#A16207' : '#15803D'} opacity="0.82" />
                {/* Уровень воды */}
                <rect
                  x="0"
                  y={172 - paramValue * 0.8}
                  width="280"
                  height={paramValue * 0.8 + 25}
                  fill="#0EA5E9"
                  opacity="0.5"
                />
                {/* Кочки мха сфагнума */}
                <path
                  d="M0,136 Q68,108 140,130 T280,126 L280,190 L0,190 Z"
                  fill={simZone === 'low' ? '#B45309' : simZone === 'high' ? '#047857' : '#16A34A'}
                />
                <path
                  d="M0,158 Q90,142 180,156 T280,150 L280,190 L0,190 Z"
                  fill={simZone === 'low' ? '#92400E' : '#15803D'}
                  opacity="0.7"
                />
                {/* Трещинки сухого торфа при засухе */}
                {simZone === 'low' && (
                  <g stroke="#78350F" strokeWidth="2" fill="none">
                    <path d="M55,146 L65,156 L58,166" />
                    <path d="M165,142 L176,154 L168,164" />
                  </g>
                )}
                {/* Клюква и журавли при здоровом болоте */}
                {simZone === 'optimal' && (
                  <>
                    <g fill="#E11D48">
                      <circle cx="52" cy="132" r="4.5" />
                      <circle cx="66" cy="136" r="4" />
                      <circle cx="152" cy="130" r="4.5" />
                      <circle cx="168" cy="135" r="4" />
                      <circle cx="212" cy="131" r="4.5" />
                      <circle cx="226" cy="136" r="3.8" />
                    </g>
                    <g fill="none" stroke="#334155" strokeWidth="2.4" strokeLinecap="round">
                      <path d="M116,54 Q126,44 136,54 Q146,44 156,54" />
                      <path d="M158,68 Q165,61 172,68 Q179,61 186,68" />
                    </g>
                  </>
                )}
                {/* Волны при сильном затоплении */}
                {simZone === 'high' && (
                  <g stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.8">
                    <path d="M40,118 Q52,113 64,118 T88,118" />
                    <path d="M160,114 Q172,109 184,114 T208,114" />
                  </g>
                )}
              </svg>
            )}

            {exercise.scenarioType === 'compass-sun' && (
              <svg viewBox="0 0 280 190" className="w-full h-full" aria-label="Живая сцена компаса и полуденного солнца">
                <rect width="280" height="190" fill="#E8F6FF" />
                <rect x="0" y="132" width="280" height="58" fill="#A7F3D0" />
                {/* Полуденное солнце на Юге */}
                <circle cx="236" cy="156" r="18" fill="#F59E0B" />
                <circle cx="236" cy="156" r="24" fill="#FDE68A" opacity="0.45" />
                <text x="236" y="184" textAnchor="middle" fontSize="10" fontWeight="800" fill="#9A3412">
                  Солнце (Юг)
                </text>
                {/* Деревце и его тень на Север */}
                <line x1="44" y1="142" x2="44" y2="96" stroke="#065F46" strokeWidth="5" strokeLinecap="round" opacity="0.25" />
                <polygon points="30,136 44,104 58,136" fill="#059669" />
                <rect x="41" y="136" width="6" height="12" rx="2" fill="#92400E" />
                <text x="44" y="90" textAnchor="middle" fontSize="10" fontWeight="800" fill="#065F46">
                  Тень → С
                </text>
                {/* Компас */}
                <circle cx="144" cy="96" r="56" fill="#FFFDF9" stroke="#D97706" strokeWidth="5" />
                <circle cx="144" cy="96" r="48" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
                <text x="144" y="61" textAnchor="middle" fontSize="13" fontWeight="800" fill="#E11D48">С</text>
                <text x="144" y="138" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5C5366">Ю</text>
                <text x="105" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5C5366">З</text>
                <text x="183" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill="#5C5366">В</text>
                <g transform={`rotate(${paramValue} 144 96)`}>
                  <polygon points="144,62 137,96 151,96" fill="#E11D48" />
                  <polygon points="144,130 137,96 151,96" fill="#0284C7" />
                </g>
                <circle cx="144" cy="96" r="5.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />
              </svg>
            )}

            {exercise.scenarioType === 'eye-hygiene' && (
              <svg viewBox="0 0 280 190" className="w-full h-full" aria-label="Живая сцена расстояния от глаз до книги">
                <rect width="280" height="190" fill="#FFF9ED" />
                {/* Тёплый свет настольной лампы слева */}
                <path d="M26,42 L76,144 L0,144 Z" fill="#FDE68A" opacity="0.35" />
                <path d="M18,44 Q28,28 38,44 Z" fill="#F59E0B" />
                <line x1="28" y1="24" x2="28" y2="34" stroke="#B45309" strokeWidth="3" />
                {/* Парта */}
                <rect x="14" y="142" width="252" height="16" rx="6" fill="#D97706" />
                <rect x="14" y="142" width="252" height="5" rx="3" fill="#F59E0B" />
                {/* Выразительный глаз */}
                <ellipse
                  cx="62"
                  cy="84"
                  rx="24"
                  ry={simZone === 'optimal' ? 15 : 10}
                  fill="#FFFFFF"
                  stroke={simZone === 'optimal' ? '#059669' : '#EA580C'}
                  strokeWidth="3.5"
                />
                <circle cx="69" cy="84" r="6.5" fill="#0284C7" />
                <circle cx="71" cy="82" r="2" fill="#FFFFFF" />
                {/* Бровь (спокойная или напряжённая) */}
                <path
                  d={simZone === 'optimal' ? 'M42,63 Q62,56 82,63' : 'M42,67 Q62,72 82,65'}
                  fill="none"
                  stroke="#5C5366"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Линия дистанции */}
                <line
                  x1="90"
                  y1="84"
                  x2={102 + (paramValue - 12) * 2.7}
                  y2="84"
                  stroke={simZone === 'optimal' ? '#059669' : '#EA580C'}
                  strokeWidth="3"
                  strokeDasharray="5 4"
                />
                {/* Открытый цветной учебник */}
                <rect
                  x={106 + (paramValue - 12) * 2.7}
                  y="62"
                  width="42"
                  height="56"
                  rx="6"
                  fill="#0284C7"
                  stroke="#075985"
                  strokeWidth="2.5"
                />
                <rect
                  x={111 + (paramValue - 12) * 2.7}
                  y="67"
                  width="32"
                  height="46"
                  rx="3"
                  fill="#FFFDF9"
                />
                <line
                  x1={116 + (paramValue - 12) * 2.7}
                  y1="79"
                  x2={138 + (paramValue - 12) * 2.7}
                  y2="79"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                <line
                  x1={116 + (paramValue - 12) * 2.7}
                  y1="91"
                  x2={138 + (paramValue - 12) * 2.7}
                  y2="91"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                <line
                  x1={116 + (paramValue - 12) * 2.7}
                  y1="103"
                  x2={132 + (paramValue - 12) * 2.7}
                  y2="103"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
              </svg>
            )}

            {exercise.scenarioType === 'water-cycle' && (
              <svg viewBox="0 0 280 190" className="w-full h-full" aria-label="Живая сцена круговорота воды в природе">
                <rect
                  width="280"
                  height="190"
                  fill={simZone === 'low' ? '#E0F2FE' : simZone === 'high' ? '#FEF3C7' : '#DBEAFE'}
                />
                <circle
                  cx="236"
                  cy="36"
                  r={simZone === 'high' ? 22 : simZone === 'optimal' ? 18 : 14}
                  fill={simZone === 'high' ? '#EA580C' : '#FBBF24'}
                />
                <g
                  fill={simZone === 'optimal' ? '#94A3B8' : '#FFFFFF'}
                  opacity={simZone === 'high' ? 0.55 : 0.95}
                >
                  <ellipse cx="96" cy="42" rx="34" ry="15" />
                  <ellipse cx="122" cy="36" rx="26" ry="14" />
                  <ellipse cx="72" cy="44" rx="20" ry="11" />
                </g>
                {simZone === 'optimal' && (
                  <g stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="78" y1="62" x2="73" y2="78" />
                    <line x1="98" y1="64" x2="93" y2="82" />
                    <line x1="118" y1="62" x2="113" y2="79" />
                    <line x1="88" y1="86" x2="83" y2="102" />
                    <line x1="108" y1="88" x2="103" y2="104" />
                  </g>
                )}
                {paramValue >= 14 && (
                  <g stroke="#38BDF8" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.9">
                    <path d="M174,132 Q168,116 174,102 Q180,88 174,74" />
                    <path d="M198,130 Q192,114 198,100 Q204,86 198,72" />
                    <path d="M220,134 Q214,118 220,104" />
                  </g>
                )}
                <path d="M0,126 Q65,112 115,134 L115,190 L0,190 Z" fill={simZone === 'high' ? '#CA8A04' : '#16A34A'} />
                <rect
                  x="95"
                  y="136"
                  width="185"
                  height="54"
                  fill={paramValue <= 0 ? '#BAE6FD' : '#0EA5E9'}
                />
                {paramValue <= 0 && (
                  <g fill="#FFFFFF" opacity="0.85">
                    <polygon points="126,144 156,140 164,152 132,154" />
                    <polygon points="194,148 228,143 236,154 202,158" />
                  </g>
                )}
                <polygon points="22,126 38,88 54,126" fill="#15803D" />
                <polygon points="48,130 62,98 76,130" fill="#166534" />
              </svg>
            )}

            {exercise.scenarioType === 'forest-layers' && (
              <svg viewBox="0 0 280 190" className="w-full h-full" aria-label="Живая сцена этажей белорусского леса">
                <rect
                  width="280"
                  height="190"
                  fill={simZone === 'low' ? '#CBD5E1' : simZone === 'high' ? '#FEF3C7' : '#E0F2FE'}
                />
                <g opacity={Math.min(0.65, paramValue / 130)}>
                  <polygon points="120,0 165,0 130,158 78,158" fill="#FDE68A" />
                  <polygon points="180,0 222,0 212,158 158,158" fill="#FDE68A" />
                </g>
                <rect x="34" y="54" width="10" height="106" fill="#92400E" />
                <rect x="226" y="48" width="11" height="112" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
                <circle cx="40" cy="44" r={simZone === 'low' ? 48 : 34} fill="#15803D" />
                <circle cx="92" cy="34" r={simZone === 'low' ? 42 : 26} fill="#16A34A" />
                <circle cx="232" cy="40" r={simZone === 'low' ? 46 : 32} fill="#22C55E" />
                <ellipse cx="78" cy="138" rx="30" ry="18" fill="#16A34A" />
                <ellipse cx="198" cy="138" rx="32" ry="18" fill="#15803D" />
                <rect
                  x="0"
                  y="148"
                  width="280"
                  height="42"
                  fill={simZone === 'high' ? '#B45309' : '#059669'}
                />
                {simZone === 'optimal' && (
                  <g fill="#312E81" stroke="#A5B4FC" strokeWidth="1">
                    <circle cx="114" cy="156" r="4.5" />
                    <circle cx="128" cy="162" r="4.5" />
                    <circle cx="144" cy="155" r="4.5" />
                    <circle cx="158" cy="161" r="4.5" />
                    <circle cx="172" cy="156" r="4.5" />
                  </g>
                )}
              </svg>
            )}
          </div>

          <div className="space-y-3">
            <label htmlFor="poe-slider" className="block text-sm font-bold text-[#2B2433]">
              {exercise.parameterLabel}:{' '}
              <strong className="font-mono text-[#047857] tabular-nums">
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
            <div className="flex justify-between text-[11px] font-mono font-semibold text-[#6E6578] tabular-nums">
              <span>
                {exercise.parameterMin}
                {exercise.parameterUnit}
              </span>
              <span>Двигай ползунок и наблюдай за рисунком</span>
              <span>
                {exercise.parameterMax}
                {exercise.parameterUnit}
              </span>
            </div>

            <div
              className={`p-3.5 rounded-2xl border-2 text-sm ${
                simZone === 'optimal'
                  ? 'bg-[#E9FBF2] border-[#A7F3D0] text-[#064E3B]'
                  : 'bg-[#FFF6E5] border-[#FDE68A] text-[#7C2D12]'
              }`}
            >
              <p className="font-extrabold">{currentState.statusLabel}</p>
              <p className="mt-1 text-xs font-medium">{currentState.summary}</p>
              <p className="mt-1 text-xs opacity-85">{currentState.detail}</p>
            </div>
          </div>
        </div>

        {/* ШАГ 3: СДЕЛАЙ ВЫВОД */}
        <div className="pt-4 border-t-2 border-[#F3ECE0] space-y-3">
          <span className="text-xs font-extrabold text-[#047857] block">
            3. Сделай вывод по картинке
          </span>
          <p className="text-sm font-extrabold text-[#2B2433]">{exercise.explanationQuestion}</p>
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
                    ? 'bg-[#E9FBF2] border-[#059669] text-[#064E3B] font-bold'
                    : 'bg-[#FCF8F0] border-[#EAE1D2] text-[#2B2433] hover:bg-white'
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
            {checked ? 'Опыт удался на отлично!' : 'Сверь вывод с картинкой выше'}
          </p>
          <p className="mt-1">
            {checked
              ? 'Твоё объяснение точно связывает причину и результат. Открытие сохранено в Атласе!'
              : exercise.strategyHint}
          </p>
        </div>
      )}
    </div>
  );
}
