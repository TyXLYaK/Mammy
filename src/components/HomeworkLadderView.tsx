import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Layers } from 'lucide-react';
import { HEROES, SUBJECTS, getSubjectMeta } from '../domain/heroes';
import { HOMEWORK_PRESETS } from '../domain/homeworkTemplates';
import { TEXTBOOK_THEMES } from '../domain/textbookTheme';
import type { AppUserState, HomeworkLadderResult, SubjectId } from '../domain/types';
import { HeroAvatar } from './HeroAvatar';

interface HomeworkLadderViewProps {
  userState: AppUserState;
}

const STEP_LABELS = [
  { num: 1, title: 'Действие 1 · Понять' },
  { num: 2, title: 'Действие 2 · Правило' },
  { num: 3, title: 'Действие 3 · Схема' },
  { num: 4, title: 'Действие 4 · Начать' },
] as const;

export function HomeworkLadderView({ userState }: HomeworkLadderViewProps) {
  const [subject, setSubject] = useState<SubjectId>('math');
  const [problemText, setProblemText] = useState(HOMEWORK_PRESETS[0].problemText);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [ladder, setLadder] = useState<HomeworkLadderResult | null>(null);
  const [activeAction, setActiveAction] = useState<number>(1);
  const [maxUnlockedAction, setMaxUnlockedAction] = useState<number>(1);
  const [step1Choice, setStep1Choice] = useState<number | null>(null);
  const [substepInput, setSubstepInput] = useState('');
  const [substepStatus, setSubstepStatus] = useState<'idle' | 'ok' | 'retry'>('idle');
  const [whyChoice, setWhyChoice] = useState<number | null>(null);

  const hero = HEROES[userState.selectedHeroes[subject] ?? getSubjectMeta(subject).defaultHero];
  const activeSubjectMeta = getSubjectMeta(subject);
  const theme = TEXTBOOK_THEMES[subject];
  const subjectPresets = HOMEWORK_PRESETS.filter((p) => p.subject === subject);

  const resetProgress = () => {
    setActiveAction(1);
    setMaxUnlockedAction(1);
    setStep1Choice(null);
    setSubstepInput('');
    setSubstepStatus('idle');
    setWhyChoice(null);
  };

  const handleChangeSubject = (nextSubject: SubjectId) => {
    setSubject(nextSubject);
    setLadder(null);
    setErrorMsg(null);
    resetProgress();
    const isUsingAnyPreset = HOMEWORK_PRESETS.some(
      (p) => p.problemText === problemText.trim()
    );
    if (isUsingAnyPreset || problemText.trim().length === 0) {
      const firstForSubject = HOMEWORK_PRESETS.find((p) => p.subject === nextSubject);
      if (firstForSubject) {
        setProblemText(firstForSubject.problemText);
      }
    }
  };

  const handleSelectPreset = (text: string) => {
    setProblemText(text);
    setLadder(null);
    setErrorMsg(null);
    resetProgress();
  };

  const handleBuildLadder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const trimmed = problemText.trim();
    if (trimmed.length < 6) {
      setErrorMsg('Напиши условие домашнего задания (минимум 6 символов) или выбери готовый пример.');
      return;
    }

    try {
      const response = await fetch('/api/homework-ladder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, problemText: trimmed }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error ?? 'Не удалось разобрать задание по действиям.');
        setLadder(null);
      } else {
        setLadder(data as HomeworkLadderResult);
        resetProgress();
      }
    } catch {
      setErrorMsg('Не удалось связаться с сервером подсказок.');
    }
  };

  const goToAction = (num: number) => {
    setActiveAction(num);
    setMaxUnlockedAction((prev) => Math.max(prev, num));
  };

  const handleCheckSubstep = () => {
    if (!ladder?.step4_oneSubstep.expectedSubstepAnswer) {
      setSubstepStatus('ok');
      return;
    }
    const cleanInput = substepInput.trim().replace(/\s+/g, '');
    if (cleanInput === ladder.step4_oneSubstep.expectedSubstepAnswer) {
      setSubstepStatus('ok');
    } else {
      setSubstepStatus('retry');
    }
  };

  const isStep4Done =
    whyChoice === ladder?.step4_oneSubstep.correctWhyIndex &&
    (!ladder?.step4_oneSubstep.expectedSubstepAnswer || substepStatus === 'ok');

  return (
    <div className="space-y-6">
      <section
        className={`bg-[#FFFDF9] border-2 rounded-3xl overflow-hidden shadow-sm transition-colors ${theme.cardBorder}`}
      >
        <div
          className={`px-6 py-2.5 text-xs font-extrabold text-white flex items-center justify-between ${theme.coverBandBg}`}
        >
          <span>Помощь с ДЗ · {theme.bookLabel}</span>
          <span>4 спокойных действия без готового ответа</span>
        </div>

        <div className="p-6 md:p-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#2B2433]">
                Помощь с домашкой по действиям
              </h1>
              <p className="text-sm text-[#5C5366]">
                Выбери цветной учебник и впиши задание. {hero.name} разберёт его в 4 спокойных
                действия — одно за другим, чтобы ты понял решение сам.
              </p>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#FCF8F0] border border-[#EAE1D2] shrink-0">
              <HeroAvatar hero={hero} size="sm" />
              <div className="text-xs">
                <span className="block font-extrabold text-[#2B2433]">{hero.name}</span>
                <span className="text-[#6E6578]">Твой помощник</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-bold text-[#5C5366]">
              1. По какому учебнику задание?
            </span>
            <div
              role="tablist"
              aria-label="Предмет домашнего задания"
              className="flex flex-wrap gap-1.5 p-1.5 bg-[#FCF8F0] border border-[#EAE1D2] rounded-2xl w-fit"
            >
              {SUBJECTS.map((s) => {
                const sTheme = TEXTBOOK_THEMES[s.id];
                const isSelected = subject === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleChangeSubject(s.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      isSelected
                        ? `${sTheme.coverBandBg} text-white shadow-xs`
                        : 'text-[#5C5366] hover:text-[#2B2433] hover:bg-white'
                    }`}
                  >
                    {s.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-bold text-[#5C5366]">
              Или нажми готовый пример для «{activeSubjectMeta.title}»:
            </span>
            <div className="flex flex-wrap gap-2">
              {subjectPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectPreset(preset.problemText)}
                  className={`px-3.5 py-2 rounded-xl border-2 text-xs font-bold cursor-pointer transition-colors ${
                    problemText.trim() === preset.problemText
                      ? `${theme.softSurface} ${theme.cardBorder} ${theme.coverTitleText}`
                      : 'border-[#EAE1D2] bg-[#FCF8F0] text-[#4E4657] hover:bg-white'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleBuildLadder} className="space-y-3">
            <label
              htmlFor="homework-problem-input"
              className="block text-xs font-bold text-[#5C5366]"
            >
              2. Твоё задание по предмету «{activeSubjectMeta.title}»:
            </label>
            <textarea
              id="homework-problem-input"
              rows={3}
              value={problemText}
              onChange={(e) => setProblemText(e.target.value)}
              placeholder="Впиши сюда текст задачи или упражнения из учебника..."
              className={`w-full p-4 rounded-2xl border-2 border-[#EAE1D2] bg-[#FCF8F0] text-sm text-[#2B2433] focus:bg-white focus:outline-2 ${theme.focusRing}`}
            />

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-200 text-xs font-semibold text-rose-900">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#6E6578]">
                Готового ответа для списывания не будет — только понятная пошаговая помощь!
              </span>
              <button
                type="submit"
                className={`tactile-btn px-5 py-3 rounded-2xl border-2 border-b-4 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${theme.primaryBtn}`}
              >
                <Compass className="w-4 h-4" />
                <span>Разобрать задание по действиям</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {ladder && (
        <section
          aria-label="4 действия разбора домашнего задания"
          className={`bg-[#FFFDF9] border-2 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 ${theme.stageBorder}`}
        >
          {/* Task Reminder + 4-Action Horizontal Stepper */}
          <div className="space-y-4 pb-5 border-b-2 border-[#F3ECE0]">
            <div className={`p-3.5 rounded-2xl border text-xs font-semibold ${theme.softSurface} ${theme.softBorder}`}>
              <span className="text-[#6E6578]">Разбираем: </span>
              <span className="text-[#2B2433]">«{ladder.sanitizedProblem}»</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              {STEP_LABELS.map((step) => {
                const isCurrent = activeAction === step.num;
                const isUnlocked = step.num <= maxUnlockedAction;
                const isPast = step.num < activeAction;
                return (
                  <button
                    key={step.num}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => isUnlocked && setActiveAction(step.num)}
                    className={`px-3.5 py-2.5 rounded-2xl border-2 text-left text-xs font-bold flex items-center gap-2 transition-colors ${
                      isCurrent
                        ? `${theme.activeTab}`
                        : isUnlocked
                        ? `${theme.softSurface} ${theme.softBorder} ${theme.coverTitleText} hover:bg-white cursor-pointer`
                        : 'bg-[#FCF8F0] border-[#EAE1D2] text-[#9E95A8] cursor-default'
                    }`}
                  >
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <span
                        className={`w-5 h-5 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                          isCurrent
                            ? 'bg-white text-[#2B2433]'
                            : isUnlocked
                            ? `${theme.coverBandBg} text-white`
                            : 'bg-[#EAE1D2] text-[#6E6578]'
                        }`}
                      >
                        {step.num}
                      </span>
                    )}
                    <span className="truncate">{step.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single Focused Active Action Card */}
          <div className="max-w-3xl space-y-5">
            {activeAction === 1 && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className={`text-xs font-extrabold ${theme.accentText}`}>
                    Действие 1 · Разбираемся, с чего начать
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#2B2433]">
                    {ladder.step1_metacognitive.question}
                  </h2>
                  <p className="text-sm text-[#5C5366]">{ladder.step1_metacognitive.whyItMatters}</p>
                </div>

                <div className="space-y-2.5">
                  {ladder.step1_metacognitive.promptChoices.map((choice, idx) => {
                    const isSelected = step1Choice === idx;
                    const isCorrect = idx === ladder.step1_metacognitive.correctChoiceIndex;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setStep1Choice(idx)}
                        className={`tactile-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm transition-colors cursor-pointer ${
                          isSelected
                            ? isCorrect
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                              : 'bg-amber-50 border-amber-500 text-amber-950 font-bold'
                            : 'bg-[#FCF8F0] border-[#EAE1D2] text-[#2B2433] hover:bg-white'
                        }`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {step1Choice !== null && (
                  <div
                    className={`p-4 rounded-2xl border-2 text-sm font-semibold ${
                      step1Choice === ladder.step1_metacognitive.correctChoiceIndex
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    {ladder.step1_metacognitive.choiceFeedbacks[step1Choice]}
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => goToAction(2)}
                    className={`tactile-btn px-5 py-3 rounded-2xl border-2 border-b-4 text-sm font-bold inline-flex items-center gap-2 cursor-pointer ${theme.primaryBtn}`}
                  >
                    <span>Дальше → Действие 2: правило</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeAction === 2 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <span className={`text-xs font-extrabold ${theme.accentText}`}>
                    Действие 2 · Какое правило поможет
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#2B2433]">
                    {ladder.step2_ruleOrStrategy.ruleTitle}
                  </h2>
                </div>

                <div
                  className={`p-5 rounded-2xl border-2 text-base text-[#2B2433] leading-relaxed font-medium ${theme.softSurface} ${theme.softBorder}`}
                >
                  {ladder.step2_ruleOrStrategy.ruleExplanation}
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveAction(1)}
                    className="px-4 py-2.5 rounded-xl border-2 border-[#EAE1D2] text-xs font-bold text-[#5C5366] hover:bg-[#FCF8F0] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Назад</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToAction(3)}
                    className={`tactile-btn px-5 py-3 rounded-2xl border-2 border-b-4 text-sm font-bold inline-flex items-center gap-2 cursor-pointer ${theme.primaryBtn}`}
                  >
                    <span>Понятно! Дальше → Действие 3: схема</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeAction === 3 && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold text-[#047857]">
                    Действие 3 · Наглядная схема задания
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#2B2433]">
                    {ladder.step3_visualModel.modelTitle}
                  </h2>
                </div>

                <div className="space-y-2.5">
                  {ladder.step3_visualModel.blocks.map((block) => (
                    <div
                      key={block.label}
                      className="p-4 rounded-2xl bg-[#E9FBF2] border-2 border-[#A7F3D0] flex flex-wrap items-center justify-between gap-2 text-sm"
                    >
                      <span className="font-extrabold text-[#064E3B] flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                        {block.label}
                      </span>
                      <span className="font-mono font-bold text-[#2B2433]">{block.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveAction(2)}
                    className="px-4 py-2.5 rounded-xl border-2 border-[#EAE1D2] text-xs font-bold text-[#5C5366] hover:bg-[#FCF8F0] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Назад</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToAction(4)}
                    className="tactile-btn px-5 py-3 rounded-2xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-sm font-bold hover:bg-[#047857] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Дальше → Действие 4: попробуй сам</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeAction === 4 && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold text-[#C2410C]">
                    Действие 4 · Сделай начало сам и дорешай в тетради
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#2B2433]">
                    {ladder.step4_oneSubstep.substepHint}
                  </h2>
                </div>

                {ladder.step4_oneSubstep.expectedSubstepAnswer && (
                  <div className="p-4 rounded-2xl bg-[#FFF6E5] border-2 border-[#FDE68A] space-y-3">
                    <label
                      htmlFor="substep-answer-input"
                      className="block text-sm font-bold text-[#7C2D12]"
                    >
                      {ladder.step4_oneSubstep.substepInputLabel}
                    </label>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <input
                        id="substep-answer-input"
                        type="text"
                        inputMode="numeric"
                        value={substepInput}
                        onChange={(e) => {
                          setSubstepInput(e.target.value);
                          setSubstepStatus('idle');
                        }}
                        placeholder="Число..."
                        className="w-36 px-4 py-2.5 rounded-xl border-2 border-[#FCD34D] bg-white text-base font-mono font-bold text-[#2B2433]"
                      />
                      <button
                        type="button"
                        disabled={substepInput.trim().length === 0}
                        onClick={handleCheckSubstep}
                        className="tactile-btn px-5 py-2.5 rounded-xl bg-[#EA580C] border-2 border-[#9A3412] border-b-4 text-white text-sm font-bold hover:bg-[#C2410C] disabled:opacity-45 cursor-pointer"
                      >
                        Проверить ответ
                      </button>
                    </div>
                    {substepStatus === 'ok' && (
                      <p className="text-sm font-bold text-emerald-800">
                        Верно! Получилось {ladder.step4_oneSubstep.expectedSubstepAnswer}.
                      </p>
                    )}
                    {substepStatus === 'retry' && (
                      <p className="text-sm font-semibold text-[#9A3412]">
                        Пока не сошлось — нажми на «Действие 3 · Схема» сверху и пересчитай ещё
                        раз!
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-2.5">
                  <p className="text-sm font-extrabold text-[#2B2433]">
                    Проверь себя — почему так? {ladder.step4_oneSubstep.whyQuestion}
                  </p>
                  {ladder.step4_oneSubstep.whyOptions.map((opt, idx) => {
                    const picked = whyChoice === idx;
                    const ok = idx === ladder.step4_oneSubstep.correctWhyIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setWhyChoice(idx)}
                        className={`tactile-btn w-full text-left px-4 py-3 rounded-2xl border-2 border-b-4 text-sm transition-colors cursor-pointer ${
                          picked
                            ? ok
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                              : 'bg-amber-50 border-amber-500 text-amber-950 font-bold'
                            : 'bg-[#FCF8F0] border-[#EAE1D2] text-[#2B2433] hover:bg-white'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                  {whyChoice !== null && whyChoice !== ladder.step4_oneSubstep.correctWhyIndex && (
                    <p className="text-xs font-semibold text-[#9A3412]">
                      Подумай ещё разок: загляни в Действие 2, чтобы вспомнить правило!
                    </p>
                  )}
                </div>

                {isStep4Done ? (
                  <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-2">
                    <p className="text-sm font-extrabold text-emerald-900">
                      Отлично, теперь дело за тобой!
                    </p>
                    <p className="text-sm text-emerald-950 leading-relaxed">
                      {ladder.step4_oneSubstep.finalReminder}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs font-medium text-[#6E6578]">
                    {ladder.step4_oneSubstep.expectedSubstepAnswer
                      ? 'Впиши число и выбери ответ «почему так», чтобы получить подсказку для тетради.'
                      : 'Выбери ответ «почему так» выше — и можно смело записывать решение в тетрадь!'}
                  </p>
                )}

                <div className="flex justify-start pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveAction(3)}
                    className="px-4 py-2.5 rounded-xl border-2 border-[#EAE1D2] text-xs font-bold text-[#5C5366] hover:bg-[#FCF8F0] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Назад к схеме</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
