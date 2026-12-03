import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import {
  GRAND_QUIZ_QUESTIONS,
  type GrandQuizQuestion,
} from '../domain/grandQuiz';
import { HEROES, SUBJECTS, getSubjectMeta } from '../domain/heroes';
import { SUBJECT_ART } from '../domain/storybookArt';
import { TEXTBOOK_THEMES } from '../domain/textbookTheme';
import type { AppUserState, SubjectId } from '../domain/types';
import { CelebrationBurst } from './CelebrationBurst';
import { HeroAvatar } from './HeroAvatar';

interface GrandQuizViewProps {
  userState: AppUserState;
  onOpenSubject: (subjectId: SubjectId, skillId?: string) => void;
}

type QuizMode = 'quick-5' | 'full-15' | SubjectId;

function buildQuizDeck(mode: QuizMode): GrandQuizQuestion[] {
  if (mode === 'full-15') {
    return GRAND_QUIZ_QUESTIONS;
  }
  if (mode === 'quick-5') {
    return SUBJECTS.map(
      (s) => GRAND_QUIZ_QUESTIONS.find((q) => q.subject === s.id)!
    ).filter(Boolean);
  }
  return GRAND_QUIZ_QUESTIONS.filter((q) => q.subject === mode);
}

export function GrandQuizView({
  userState,
  onOpenSubject,
}: GrandQuizViewProps) {
  const [phase, setPhase] = useState<'setup' | 'playing' | 'results'>('setup');
  const [selectedMode, setSelectedMode] = useState<QuizMode>('quick-5');
  const [deck, setDeck] = useState<GrandQuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [chosenOption, setChosenOption] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [answers, setAnswers] = useState<
    Array<{ question: GrandQuizQuestion; isCorrect: boolean }>
  >([]);
  const [burstKey, setBurstKey] = useState(0);

  const handleStart = (mode: QuizMode) => {
    const questions = buildQuizDeck(mode);
    setSelectedMode(mode);
    setDeck(questions);
    setCurrentIndex(0);
    setChosenOption(null);
    setShowHint(false);
    setAnswers([]);
    setPhase('playing');
  };

  const currentQuestion = deck[currentIndex] ?? null;

  const handleChooseOption = (optionIdx: number) => {
    if (!currentQuestion || chosenOption !== null) return;
    setChosenOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.correctIndex;
    setAnswers((prev) => [...prev, { question: currentQuestion, isCorrect }]);
    if (isCorrect) {
      setBurstKey((k) => k + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < deck.length) {
      setCurrentIndex((i) => i + 1);
      setChosenOption(null);
      setShowHint(false);
    } else {
      setPhase('results');
      setBurstKey((k) => k + 1);
    }
  };

  const correctTotal = answers.filter((a) => a.isCorrect).length;

  return (
    <div className="space-y-6">
      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <div className="space-y-6">
          <section className="bg-[#FFFDF9] border-2 border-[#BAE6FD] rounded-3xl overflow-hidden shadow-sm">
            <div className="px-6 py-2.5 bg-[#0284C7] text-white text-xs font-extrabold flex flex-wrap items-center justify-between gap-2">
              <span>Общий квест-тест 3 класса · Все 5 учебников</span>
              <span>Без таймера и строгих оценок</span>
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-2 max-w-2xl">
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2433] leading-tight">
                  Большое приключение по всем предметам
                </h1>
                <p className="text-sm sm:text-base text-[#5C5366] leading-relaxed">
                  Проверь свою смекалку сразу по всем учебникам или выбери один любимый предмет.
                  В конце ты получишь именной Диплом исследователя и подсказки, в какую игру
                  заглянуть дальше!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleStart('quick-5')}
                  className="tactile-btn text-left p-5 sm:p-6 rounded-3xl bg-[#E8F6FF] border-2 border-[#7DD3FC] border-b-4 hover:bg-[#DBEAFE] space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-extrabold text-[#0C4A6E]">
                      Быстрая разминка
                    </span>
                    <span className="font-mono text-xs font-extrabold text-[#0284C7] tabular-nums">
                      5 вопросов
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    По 1 интересному вопросу из каждого учебника — идеально для бодрого старта!
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0284C7] pt-1">
                    <span>Начать разминку</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleStart('full-15')}
                  className="tactile-btn text-left p-5 sm:p-6 rounded-3xl bg-[#EEF0FF] border-2 border-[#A5B4FC] border-b-4 hover:bg-[#E0E7FF] space-y-2 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-extrabold text-[#312E81]">
                      Большой квест 3 класса
                    </span>
                    <span className="font-mono text-xs font-extrabold text-[#5B4FE9] tabular-nums">
                      15 вопросов
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    По 3 вопроса из каждого предмета — полное путешествие по всем пяти островам!
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#5B4FE9] pt-1">
                    <span>Отправиться в большой квест</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Single-subject mini-test row */}
          <section className="space-y-3">
            <h2 className="font-display text-lg font-extrabold text-[#2B2433] px-1">
              Или проверь знания по одному учебнику (по 3 вопроса)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {SUBJECTS.map((subj) => {
                const theme = TEXTBOOK_THEMES[subj.id];
                const hero =
                  HEROES[userState.selectedHeroes[subj.id] ?? subj.defaultHero];
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => handleStart(subj.id)}
                    className={`tactile-btn p-4 rounded-2xl border-2 border-b-4 bg-[#FFFDF9] hover:bg-white text-left flex flex-col justify-between gap-3 cursor-pointer ${theme.cardBorder}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <HeroAvatar hero={hero} size="sm" />
                      <div className="min-w-0">
                        <span
                          className="block font-display text-sm font-extrabold truncate"
                          style={{ color: theme.coverDarkHex }}
                        >
                          {subj.title}
                        </span>
                        <span className="block text-[11px] font-semibold text-[#6E6578]">
                          3 вопроса
                        </span>
                      </div>
                    </div>
                    <span
                      className="text-xs font-extrabold inline-flex items-center gap-1"
                      style={{ color: theme.coverHex }}
                    >
                      <span>Пройти мини-тест</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* PLAYING PHASE */}
      {phase === 'playing' && currentQuestion && (
        <section
          className={`relative bg-[#FFFDF9] border-2 rounded-3xl overflow-hidden shadow-sm ${TEXTBOOK_THEMES[currentQuestion.subject].stageBorder}`}
        >
          <CelebrationBurst triggerKey={burstKey} />

          {/* Illustrated Subject Strip */}
          <div className="relative h-24 overflow-hidden">
            <img
              src={SUBJECT_ART[currentQuestion.subject].coverImage}
              alt={SUBJECT_ART[currentQuestion.subject].coverAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/45 to-black/60"
            />
            <div className="absolute inset-0 px-5 sm:px-8 flex flex-wrap items-center justify-between gap-2 text-white">
              <span
                className={`px-3 py-1 rounded-xl text-xs font-extrabold shadow-sm ${TEXTBOOK_THEMES[currentQuestion.subject].coverBandBg}`}
              >
                {getSubjectMeta(currentQuestion.subject).title} ·{' '}
                {SUBJECT_ART[currentQuestion.subject].islandName}
              </span>
              <span className="px-3 py-1 rounded-xl bg-white/92 text-[#2B2433] text-xs font-extrabold tabular-nums">
                Вопрос {currentIndex + 1} из {deck.length}
              </span>
            </div>
          </div>

          {/* Step dots bar */}
          <div className="px-5 sm:px-8 pt-4">
            <div className="flex items-center gap-1.5">
              {deck.map((q, idx) => {
                const answered = answers[idx];
                const isCurrent = idx === currentIndex;
                return (
                  <span
                    key={q.id}
                    className={`h-2 flex-1 rounded-full transition-colors ${
                      answered
                        ? answered.isCorrect
                          ? 'bg-[#10B981]'
                          : 'bg-[#F59E0B]'
                        : isCurrent
                        ? TEXTBOOK_THEMES[q.subject].coverBandBg
                        : 'bg-[#EAE1D2]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="p-5 sm:p-8 space-y-6">
            {/* Hero Companion + Question */}
            {(() => {
              const subj = getSubjectMeta(currentQuestion.subject);
              const hero =
                HEROES[
                  userState.selectedHeroes[currentQuestion.subject] ??
                    subj.defaultHero
                ];
              return (
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <HeroAvatar
                      hero={hero}
                      size="md"
                      className="border-white shadow-xs shrink-0"
                    />
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-[#6E6578]">
                        {hero.name} спрашивает:
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#2B2433] leading-snug">
                        {currentQuestion.question}
                      </h2>
                    </div>
                  </div>

                  {chosenOption === null && (
                    <button
                      type="button"
                      onClick={() => setShowHint((v) => !v)}
                      className="tactile-btn px-3.5 py-2 rounded-xl bg-[#FFF7E6] border-2 border-[#FCD34D] border-b-4 text-[#7C2D12] text-xs font-extrabold inline-flex items-center gap-1.5 self-start shrink-0 cursor-pointer"
                    >
                      <HelpCircle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                      <span>{showHint ? 'Скрыть подсказку' : 'Подсказка'}</span>
                    </button>
                  )}
                </div>
              );
            })()}

            {showHint && chosenOption === null && (
              <div className="p-4 rounded-2xl bg-[#FFF7E6] border-2 border-[#FCD34D] text-sm font-semibold text-[#7C2D12]">
                {currentQuestion.hint}
              </div>
            )}

            {/* Answer options — neutral until clicked */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQuestion.options.map((opt, idx) => {
                const isRevealed = chosenOption !== null;
                const isThisChosen = chosenOption === idx;
                const isThisCorrect = idx === currentQuestion.correctIndex;

                let cardStyle =
                  'bg-[#FCF8F0] border-[#EAE1D2] text-[#2B2433] hover:bg-white hover:border-[#0284C7]';
                if (isRevealed) {
                  if (isThisCorrect) {
                    cardStyle =
                      'bg-[#E9FBF2] border-[#10B981] text-[#064E3B]';
                  } else if (isThisChosen) {
                    cardStyle =
                      'bg-[#FFF7E6] border-[#F59E0B] text-[#7C2D12]';
                  } else {
                    cardStyle =
                      'bg-[#FCF8F0] border-[#EAE1D2] text-[#6E6578] opacity-65';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={isRevealed}
                    onClick={() => handleChooseOption(idx)}
                    className={`tactile-btn p-4 sm:p-5 rounded-2xl border-2 border-b-4 text-left text-sm sm:text-base font-bold flex items-center justify-between gap-3 transition-colors ${cardStyle} ${
                      isRevealed ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span>{opt}</span>
                    {isRevealed && isThisCorrect && (
                      <CheckCircle2
                        className="w-5 h-5 text-[#059669] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Kind Growth Mindset explanation after answering */}
            {chosenOption !== null && (
              <div
                className={`p-5 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  chosenOption === currentQuestion.correctIndex
                    ? 'bg-[#E9FBF2] border-[#6EE7B7]'
                    : 'bg-[#FFF7E6] border-[#FCD34D]'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-sm font-extrabold text-[#2B2433]">
                    {chosenOption === currentQuestion.correctIndex
                      ? 'Супер! Верный ответ!'
                      : 'Хорошая попытка! Давай запомним секрет:'}
                  </p>
                  <p className="text-xs sm:text-sm text-[#4E4657] leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className={`tactile-btn px-5 py-3 rounded-2xl border-2 border-b-4 text-sm font-extrabold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${TEXTBOOK_THEMES[currentQuestion.subject].primaryBtn}`}
                >
                  <span>
                    {currentIndex + 1 < deck.length
                      ? 'Следующий вопрос'
                      : 'Посмотреть диплом'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* RESULTS DIPLOMA PHASE */}
      {phase === 'results' && (
        <section className="relative bg-[#FFFDF9] border-2 border-[#FDE68A] rounded-3xl overflow-hidden shadow-sm">
          <CelebrationBurst triggerKey={burstKey} />

          <div className="px-6 py-3 bg-[#D97706] text-white text-xs font-extrabold flex items-center justify-between">
            <span>Диплом исследователя 3 класса</span>
            <span className="tabular-nums">
              {correctTotal} из {deck.length} верных открытий
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-[#F3ECE0]">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#FFF7E6] border-2 border-[#FCD34D] flex items-center justify-center shrink-0">
                  <Award className="w-9 h-9 text-[#D97706]" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-extrabold text-[#D97706]">
                    Награждается {userState.childNickname}
                  </span>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2433]">
                    {correctTotal === deck.length
                      ? 'Блестяще! Все вопросы разгаданы!'
                      : correctTotal >= Math.ceil(deck.length * 0.7)
                      ? 'Отличный результат, исследователь!'
                      : 'Смелый старт — ты уже узнал новые секреты!'}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStart(selectedMode)}
                  className="tactile-btn px-4 py-2.5 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] border-2 border-[#075985] border-b-4 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Пройти ещё раз</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="tactile-btn px-4 py-2.5 rounded-2xl bg-[#FCF8F0] border-2 border-[#EAE1D2] border-b-4 text-[#2B2433] text-xs font-extrabold cursor-pointer"
                >
                  Выбрать другой режим
                </button>
              </div>
            </div>

            {/* Per-subject breakdown with direct textbook jump */}
            <div className="space-y-3">
              <h2 className="font-display text-lg font-extrabold text-[#2B2433]">
                Твоя карта сил по учебникам
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {SUBJECTS.map((subj) => {
                  const subjAnswers = answers.filter(
                    (a) => a.question.subject === subj.id
                  );
                  if (subjAnswers.length === 0) return null;
                  const subjCorrect = subjAnswers.filter((a) => a.isCorrect).length;
                  const theme = TEXTBOOK_THEMES[subj.id];
                  const firstWrong = subjAnswers.find((a) => !a.isCorrect);

                  return (
                    <div
                      key={subj.id}
                      className={`p-4 rounded-2xl border-2 flex items-center justify-between gap-3 ${theme.softSurface} ${theme.softBorder}`}
                    >
                      <div className="space-y-1 min-w-0">
                        <span
                          className="block font-display text-sm font-extrabold"
                          style={{ color: theme.coverDarkHex }}
                        >
                          {subj.title}
                        </span>
                        <span className="block text-xs font-semibold text-[#4E4657] tabular-nums">
                          {subjCorrect} из {subjAnswers.length} ·{' '}
                          {subjCorrect === subjAnswers.length
                            ? 'Уверенный результат!'
                            : 'Можно закрепить в игре'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenSubject(
                            subj.id,
                            firstWrong?.question.relatedSkillId
                          )
                        }
                        className={`tactile-btn px-3.5 py-2 rounded-xl border-2 border-b-4 text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer ${theme.primaryBtn}`}
                      >
                        {firstWrong ? 'Потренировать' : 'Открыть'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FCF8F0] border border-[#EAE1D2] flex items-center gap-3 text-xs font-semibold text-[#5C5366]">
              <Sparkles className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
              <span>
                Ошибки в квесте не портят прогресс — они просто показывают, в какой цветной
                учебник интересно заглянуть следующим!
              </span>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
