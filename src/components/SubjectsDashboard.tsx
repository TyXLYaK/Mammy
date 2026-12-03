import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Gamepad2,
  Lightbulb,
  MoonStar,
  Pencil,
  Sparkles,
  Sun,
  Sunset,
  Users,
} from 'lucide-react';
import { DAILY_RIDDLES } from '../domain/grandQuiz';
import { HEROES, SUBJECTS } from '../domain/heroes';
import { KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import { getSubjectProgress } from '../domain/progress';
import { SUBJECT_ART, WORLD_MAP_ART } from '../domain/storybookArt';
import { TEXTBOOK_THEMES } from '../domain/textbookTheme';
import type { AppUserState, SubjectId } from '../domain/types';
import { CelebrationBurst } from './CelebrationBurst';
import { HeroAvatar } from './HeroAvatar';

interface SubjectsDashboardProps {
  userState: AppUserState;
  onOpenSubject: (subjectId: SubjectId, skillId?: string) => void;
  onChooseHeroForSubject: (subjectId: SubjectId) => void;
  onOpenPlayroom: () => void;
  onOpenGrandQuiz: () => void;
  onOpenAtlas: () => void;
  onUpdateNickname: (nickname: string) => void;
}

type SkyMood = 'day' | 'sunset' | 'magic';

const SKY_FILTER: Record<SkyMood, string> = {
  day: 'brightness(1) saturate(1.04)',
  sunset: 'sepia(0.18) saturate(1.25) brightness(0.97) hue-rotate(-8deg)',
  magic: 'saturate(1.12) brightness(0.84) contrast(1.06) hue-rotate(14deg)',
};

const CHILD_MOODS = [
  {
    id: 'energetic',
    label: 'Бодрый настрой!',
    reply: 'Отличная энергия! Давай покорим новую тему или пройдём быстрый квест на 5 вопросов.',
  },
  {
    id: 'playful',
    label: 'Хочу поиграть',
    reply: 'Тогда загляни в Игротеку — там ждёт Мемори с героями, Колесо и Открытка-мастерская!',
  },
  {
    id: 'calm',
    label: 'Спокойно поучусь',
    reply: 'Никакой спешки! Выбирай любой уютный учебник — твой напарник тихонько поможет рядом.',
  },
  {
    id: 'curious',
    label: 'Любопытно!',
    reply: 'Для самых любопытных у нас в каждом учебнике теперь по 5 игр и живые опыты на природе!',
  },
] as const;

export function SubjectsDashboard({
  userState,
  onOpenSubject,
  onChooseHeroForSubject,
  onOpenPlayroom,
  onOpenGrandQuiz,
  onOpenAtlas,
  onUpdateNickname,
}: SubjectsDashboardProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(userState.childNickname);
  const [skyMood, setSkyMood] = useState<SkyMood>('day');
  const [waveTick, setWaveTick] = useState(0);
  const [mapNote, setMapNote] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  // Interactive Daily Riddle state
  const [riddleIdx, setRiddleIdx] = useState(0);
  const [riddlePick, setRiddlePick] = useState<number | null>(null);
  const [riddleBurst, setRiddleBurst] = useState(0);

  const totalMastered = userState.masteredSkillIds.length;
  const totalSkills = KNOWLEDGE_GRAPH.length;

  const defaultFocusSkill =
    KNOWLEDGE_GRAPH.find((s) => !userState.masteredSkillIds.includes(s.id)) ??
    KNOWLEDGE_GRAPH[0];

  const [focusedIsland, setFocusedIsland] = useState<SubjectId>(
    defaultFocusSkill.subject
  );

  const focusedSubject =
    SUBJECTS.find((s) => s.id === focusedIsland) ?? SUBJECTS[0];
  const focusedArt = SUBJECT_ART[focusedSubject.id];
  const focusedTheme = TEXTBOOK_THEMES[focusedSubject.id];
  const focusedHero =
    HEROES[
      userState.selectedHeroes[focusedSubject.id] ?? focusedSubject.defaultHero
    ];
  const focusedSkills = KNOWLEDGE_GRAPH.filter(
    (s) => s.subject === focusedSubject.id
  );
  const focusedNextSkill =
    focusedSkills.find((s) => !userState.masteredSkillIds.includes(s.id)) ??
    focusedSkills[0];

  const currentRiddle = DAILY_RIDDLES[riddleIdx % DAILY_RIDDLES.length];
  const riddleTheme = TEXTBOOK_THEMES[currentRiddle.subject];

  const handleSaveName = () => {
    const cleaned = nameDraft.trim().slice(0, 22);
    if (cleaned) {
      onUpdateNickname(cleaned);
    } else {
      setNameDraft(userState.childNickname);
    }
    setEditingName(false);
  };

  const handleWaveHeroes = () => {
    const nextTick = waveTick + 1;
    setWaveTick(nextTick);
    const subj = SUBJECTS[nextTick % SUBJECTS.length];
    setFocusedIsland(subj.id);
    setMapNote(SUBJECT_ART[subj.id].funFact);
  };

  const handlePickMood = (moodId: string, reply: string) => {
    setSelectedMood(moodId);
    setWaveTick((t) => t + 1);
    setMapNote(reply);
  };

  const handleAnswerRiddle = (idx: number) => {
    if (riddlePick !== null) return;
    setRiddlePick(idx);
    if (idx === currentRiddle.correctIndex) {
      setRiddleBurst((b) => b + 1);
    }
  };

  const handleNextRiddle = () => {
    setRiddleIdx((i) => (i + 1) % DAILY_RIDDLES.length);
    setRiddlePick(null);
  };

  return (
    <div className="space-y-8">
      {/* Interactive Illustrated Storybook Island Map */}
      <section className="bg-[#FFFDF9] border-2 border-[#EAE1D2] rounded-3xl overflow-hidden shadow-sm">
        {/* Top Greeting & Sky Mood Bar */}
        <div className="px-5 sm:px-7 py-5 border-b-2 border-[#F3ECE0] space-y-3.5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-[#6E6578] flex flex-wrap items-center gap-2">
                {editingName ? (
                  <span className="inline-flex items-center gap-1.5">
                    <span>Привет,</span>
                    <input
                      type="text"
                      value={nameDraft}
                      onChange={(e) => setNameDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveName();
                        if (e.key === 'Escape') {
                          setNameDraft(userState.childNickname);
                          setEditingName(false);
                        }
                      }}
                      maxLength={22}
                      autoFocus
                      aria-label="Как тебя зовут?"
                      className="px-2.5 py-0.5 rounded-lg border-2 border-[#0284C7] bg-white text-[#2B2433] text-xs font-extrabold w-36 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleSaveName}
                      className="px-2.5 py-0.5 rounded-lg bg-[#0284C7] text-white text-[11px] font-bold cursor-pointer"
                    >
                      Ок
                    </button>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(userState.childNickname);
                      setEditingName(true);
                    }}
                    title="Нажми, чтобы написать своё имя"
                    className="inline-flex items-center gap-1.5 text-[#2B2433] hover:text-[#0284C7] transition-colors cursor-pointer"
                  >
                    <span>Привет, {userState.childNickname}!</span>
                    <Pencil className="w-3 h-3 text-[#6E6578]" aria-hidden="true" />
                  </button>
                )}
                <span aria-hidden="true">·</span>
                <span>3 класс</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#0284C7]">
                  Открыто {totalMastered} из {totalSkills} тем
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#2B2433] leading-snug">
                Волшебный остров учебников
              </h1>
            </div>

            {/* Playful Sky Switcher + Wave button */}
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Погода на острове"
                className="flex items-center gap-1 p-1 rounded-xl bg-[#FCF8F0] border border-[#EAE1D2]"
              >
                <button
                  type="button"
                  onClick={() => setSkyMood('day')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                    skyMood === 'day'
                      ? 'bg-[#F59E0B] text-white shadow-xs'
                      : 'text-[#5C5366] hover:text-[#2B2433]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">День</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSkyMood('sunset')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                    skyMood === 'sunset'
                      ? 'bg-[#EA580C] text-white shadow-xs'
                      : 'text-[#5C5366] hover:text-[#2B2433]'
                  }`}
                >
                  <Sunset className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Закат</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSkyMood('magic')}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
                    skyMood === 'magic'
                      ? 'bg-[#5B4FE9] text-white shadow-xs'
                      : 'text-[#5C5366] hover:text-[#2B2433]'
                  }`}
                >
                  <MoonStar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Сказка</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleWaveHeroes}
                className="tactile-btn px-3.5 py-2 rounded-xl bg-[#FFF7E6] border-2 border-[#FCD34D] border-b-4 text-[#7C2D12] text-xs font-extrabold hover:bg-[#FEF3C7] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D97706]" aria-hidden="true" />
                <span>Помахать героям!</span>
              </button>
            </div>
          </div>

          {/* Interactive Daily Mood Selector */}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="text-xs font-bold text-[#6E6578] mr-1">
              Как настроение сегодня?
            </span>
            {CHILD_MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handlePickMood(m.id, m.reply)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedMood === m.id
                    ? 'bg-[#0284C7] border-[#075985] text-white shadow-xs'
                    : 'bg-[#FCF8F0] border-[#EAE1D2] text-[#4E4657] hover:bg-white hover:border-[#0284C7]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Full-bleed Illustrated Map Canvas with Animated Clouds + 5 Interactive Hero Pins */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[21/10] bg-gradient-to-b from-[#E0F2FE] via-[#ECFDF5] to-[#FEF3C7] overflow-hidden">
          <img
            src={WORLD_MAP_ART}
            alt="Волшебная иллюстрированная карта пяти островов учебников для 3 класса"
            referrerPolicy="no-referrer"
            style={{ filter: SKY_FILTER[skyMood] }}
            className="w-full h-full object-cover object-center transition-all duration-300 select-none"
          />

          {/* Subtle drifting storybook clouds */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 44"
            className="cloud-drift pointer-events-none absolute top-3 left-[6%] w-20 sm:w-28 opacity-75"
          >
            <ellipse cx="44" cy="26" rx="28" ry="12" fill="#FFFFFF" />
            <ellipse cx="70" cy="24" rx="22" ry="11" fill="#FFFFFF" />
            <ellipse cx="56" cy="18" rx="18" ry="11" fill="#FFFFFF" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 120 44"
            className="cloud-drift-alt pointer-events-none absolute top-4 right-[9%] w-16 sm:w-24 opacity-70"
          >
            <ellipse cx="46" cy="26" rx="26" ry="11" fill="#FFFFFF" />
            <ellipse cx="68" cy="24" rx="20" ry="10" fill="#FFFFFF" />
          </svg>

          {skyMood === 'magic' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#312E81]/30 via-transparent to-[#1E1B4B]/25"
            />
          )}

          {/* 5 Interactive Hero Landmarks */}
          {SUBJECTS.map((subj, idx) => {
            const art = SUBJECT_ART[subj.id];
            const theme = TEXTBOOK_THEMES[subj.id];
            const hero = HEROES[userState.selectedHeroes[subj.id] ?? subj.defaultHero];
            const prog = getSubjectProgress(userState.masteredSkillIds, subj.id);
            const isSelected = focusedIsland === subj.id;

            return (
              <button
                key={`${subj.id}-${waveTick}`}
                type="button"
                onClick={() => {
                  setFocusedIsland(subj.id);
                  setMapNote(null);
                }}
                onDoubleClick={() => onOpenSubject(subj.id)}
                style={{
                  left: `${art.mapX}%`,
                  top: `${art.mapY}%`,
                  animationDelay: `${idx * 260}ms`,
                }}
                aria-label={`${art.islandName}: ${subj.title} (${prog.mastered} из ${prog.total})`}
                className={`map-pin absolute z-10 group flex flex-col items-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                  waveTick > 0 ? 'hero-pop' : ''
                }`}
              >
                <div
                  className={`p-0.5 sm:p-1 rounded-2xl border-2 shadow-md transition-transform ${
                    isSelected
                      ? 'scale-110 sm:scale-115 bg-white ring-3 sm:ring-4 ring-white/85'
                      : 'bg-white/95 hover:scale-110'
                  }`}
                  style={{ borderColor: theme.coverHex }}
                >
                  <HeroAvatar
                    hero={hero}
                    size="sm"
                    className="w-9 h-9 sm:w-12 sm:h-12 border-0"
                  />
                </div>
                <span
                  className="px-2 sm:px-2.5 py-0.5 rounded-xl text-[10px] sm:text-xs font-extrabold text-white shadow-md whitespace-nowrap border border-white/75"
                  style={{ backgroundColor: theme.coverHex }}
                >
                  {art.islandName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Island Adventure Dock below the Map */}
        <div
          className={`p-5 sm:p-6 border-t-2 flex flex-col lg:flex-row lg:items-center justify-between gap-5 ${focusedTheme.softSurface}`}
          style={{ borderTopColor: `${focusedTheme.coverHex}45` }}
        >
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <HeroAvatar
              hero={focusedHero}
              size="lg"
              className="border-white shadow-sm shrink-0"
            />
            <div className="space-y-1 min-w-0">
              <div
                className="text-xs font-extrabold flex flex-wrap items-center gap-1.5"
                style={{ color: focusedTheme.coverDarkHex }}
              >
                <span>{focusedArt.islandName}</span>
                <span aria-hidden="true">·</span>
                <span>{focusedSubject.title}</span>
                <span aria-hidden="true">·</span>
                <span>Напарник: {focusedHero.name}</span>
              </div>
              <p className="font-display text-base sm:text-lg font-extrabold text-[#2B2433] leading-snug">
                {focusedNextSkill.title}
              </p>
              <p className="text-xs sm:text-sm text-[#4E4657] leading-relaxed">
                {mapNote ?? focusedArt.islandBlurb}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                onOpenSubject(focusedSubject.id, focusedNextSkill.id)
              }
              className={`tactile-btn px-5 py-3 rounded-2xl border-2 border-b-4 text-sm font-extrabold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${focusedTheme.primaryBtn}`}
            >
              <span>Начать игру</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenGrandQuiz}
              className="tactile-btn px-4 py-3 rounded-2xl bg-[#059669] hover:bg-[#047857] border-2 border-[#065F46] border-b-4 text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Общий тест</span>
            </button>
            <button
              type="button"
              onClick={onOpenPlayroom}
              className="tactile-btn px-4 py-3 rounded-2xl bg-[#5B4FE9] hover:bg-[#4338CA] border-2 border-[#3730A3] border-b-4 text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" aria-hidden="true" />
              <span>Игротека</span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Activity Strip: Daily Riddle + Grand Quiz / Atlas Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-5 items-stretch">
        {/* Live Interactive Daily Riddle */}
        <div
          className={`relative bg-[#FFFDF9] border-2 rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xs overflow-hidden ${riddleTheme.cardBorder}`}
        >
          <CelebrationBurst triggerKey={riddleBurst} />

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-xs font-extrabold"
                style={{ color: riddleTheme.coverDarkHex }}
              >
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                <span>Загадка дня · Разминка для ума</span>
              </span>
              <span className="text-xs font-bold text-[#6E6578] tabular-nums">
                {riddleIdx + 1} из {DAILY_RIDDLES.length}
              </span>
            </div>

            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2B2433] leading-snug">
              {currentRiddle.question}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {currentRiddle.options.map((opt, idx) => {
                const revealed = riddlePick !== null;
                const isCorrect = idx === currentRiddle.correctIndex;
                const isPicked = riddlePick === idx;

                let btnClass =
                  'bg-[#FCF8F0] border-[#EAE1D2] text-[#2B2433] hover:bg-white hover:border-[#0284C7]';
                if (revealed) {
                  if (isCorrect) {
                    btnClass = 'bg-[#E9FBF2] border-[#10B981] text-[#064E3B]';
                  } else if (isPicked) {
                    btnClass = 'bg-[#FFF7E6] border-[#F59E0B] text-[#7C2D12]';
                  } else {
                    btnClass = 'bg-[#FCF8F0] border-[#EAE1D2] text-[#6E6578] opacity-65';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={revealed}
                    onClick={() => handleAnswerRiddle(idx)}
                    className={`tactile-btn px-3.5 py-2.5 rounded-2xl border-2 border-b-4 text-xs sm:text-sm font-bold text-center transition-colors ${btnClass} ${
                      revealed ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {riddlePick !== null && (
            <div className="pt-2 border-t border-[#F3ECE0] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-semibold text-[#4E4657] leading-relaxed flex-1">
                {riddlePick === currentRiddle.correctIndex ? 'Ура, верно! ' : 'Почти! '}
                {currentRiddle.fact}
              </p>
              <button
                type="button"
                onClick={handleNextRiddle}
                className={`tactile-btn px-4 py-2 rounded-xl border-2 border-b-4 text-xs font-extrabold whitespace-nowrap cursor-pointer ${riddleTheme.primaryBtn}`}
              >
                Ещё загадка →
              </button>
            </div>
          )}
        </div>

        {/* Grand Quiz & Atlas Quick Launcher */}
        <div className="bg-[#FFF7E6] border-2 border-[#FDE68A] rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-xs">
          <div className="space-y-2">
            <span className="text-xs font-extrabold text-[#B45309]">
              Квест-проверка 3 класса
            </span>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#2B2433] leading-snug">
              Собери Диплом исследователя по всем 5 учебникам!
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5366] leading-relaxed">
              5 или 15 весёлых вопросов сразу по всем предметам — без таймера, с подсказками и
              именным дипломом в конце.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenGrandQuiz}
              className="tactile-btn flex-1 px-4 py-3 rounded-2xl bg-[#D97706] hover:bg-[#B45309] border-2 border-[#92400E] border-b-4 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Пройти общий тест</span>
            </button>
            <button
              type="button"
              onClick={onOpenAtlas}
              className="tactile-btn px-4 py-3 rounded-2xl bg-white border-2 border-[#FCD34D] border-b-4 text-[#7C2D12] text-xs sm:text-sm font-bold hover:bg-[#FEF3C7] whitespace-nowrap cursor-pointer tabular-nums"
            >
              Атлас ({userState.atlasDiscoveries.length})
            </button>
          </div>
        </div>
      </section>

      {/* 5 Illustrated Color-Coded School Textbooks (now 5 topics each = 25 total!) */}
      <section aria-labelledby="subjects-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <h2 id="subjects-heading" className="font-display text-xl sm:text-2xl font-extrabold text-[#2B2433]">
            Полка иллюстрированных учебников · 3 класс
          </h2>
          <span className="text-xs font-semibold text-[#6E6578]">
            По 5 живых заданий в каждом учебнике — нажимай на любую тему
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5">
          {SUBJECTS.map((subject, index) => {
            const heroId = userState.selectedHeroes[subject.id] ?? subject.defaultHero;
            const hero = HEROES[heroId];
            const art = SUBJECT_ART[subject.id];
            const progress = getSubjectProgress(userState.masteredSkillIds, subject.id);
            const subjectSkills = KNOWLEDGE_GRAPH.filter((s) => s.subject === subject.id);
            const theme = TEXTBOOK_THEMES[subject.id];
            const spanClass = index < 3 ? 'xl:col-span-2' : 'xl:col-span-3';
            const percent =
              subjectSkills.length > 0
                ? Math.round((progress.mastered / subjectSkills.length) * 100)
                : 0;

            return (
              <article
                key={subject.id}
                className={`group bg-[#FFFDF9] border-2 rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm transition-colors ${theme.cardBorder} ${theme.cardHoverBorder} ${spanClass}`}
              >
                <div>
                  {/* Vibrant Full-Bleed Gouache Textbook Cover */}
                  <button
                    type="button"
                    onClick={() => onOpenSubject(subject.id)}
                    className="relative block w-full aspect-[16/10] overflow-hidden text-left cursor-pointer"
                    style={{ backgroundColor: `${theme.coverHex}20` }}
                  >
                    <img
                      src={art.coverImage}
                      alt={art.coverAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/25 to-transparent"
                    />
                    <div
                      className={`absolute top-3 left-3 px-3 py-1 rounded-xl text-[11px] font-extrabold text-white shadow-sm ${theme.coverBandBg}`}
                    >
                      {art.islandName}
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-white/92 text-[#2B2433] text-[11px] font-extrabold tabular-nums shadow-sm">
                      {progress.mastered} / {subjectSkills.length}
                    </div>

                    <div className="absolute inset-x-4 bottom-3.5 text-white">
                      <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-tight drop-shadow-xs">
                        {subject.title}
                      </h3>
                      <p className="text-xs font-semibold text-white/90 line-clamp-1 mt-0.5">
                        {subject.methodology}
                      </p>
                    </div>
                  </button>

                  {/* Visual progress ribbon */}
                  <div className="px-5 pt-4">
                    <div
                      className="h-2 rounded-full bg-[#F3ECE0] overflow-hidden"
                      role="progressbar"
                      aria-valuenow={progress.mastered}
                      aria-valuemin={0}
                      aria-valuemax={subjectSkills.length}
                      aria-label={`Прогресс по предмету ${subject.title}`}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${percent}%`,
                          backgroundColor: theme.coverHex,
                        }}
                      />
                    </div>
                  </div>

                  {/* Clickable topic bookmarks */}
                  <div className="p-5 pb-3 pt-3.5">
                    <ul className="space-y-1.5">
                      {subjectSkills.map((sk, idx) => {
                        const done = userState.masteredSkillIds.includes(sk.id);
                        return (
                          <li key={sk.id}>
                            <button
                              type="button"
                              onClick={() => onOpenSubject(subject.id, sk.id)}
                              className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition-colors hover:bg-white cursor-pointer ${
                                done ? theme.topicDone : theme.topicOpen
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 ${
                                    done
                                      ? theme.checkDotDone
                                      : 'bg-white border border-[#D8CEBE] text-[#6E6578]'
                                  }`}
                                >
                                  {done ? (
                                    <Check className="w-2.5 h-2.5" aria-hidden="true" />
                                  ) : (
                                    idx + 1
                                  )}
                                </span>
                                <span className="truncate leading-snug">{sk.title}</span>
                              </span>
                              <ArrowRight
                                className="w-3.5 h-3.5 opacity-55 shrink-0"
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                {/* Companion sticker + vibrant textbook CTA */}
                <div className="px-5 pb-5 pt-2 space-y-3">
                  <div className="p-2.5 rounded-2xl bg-[#FCF8F0] border border-[#EAE1D2] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <HeroAvatar hero={hero} size="sm" />
                      <div className="min-w-0">
                        <span className="block text-[11px] font-medium text-[#6E6578]">
                          Напарник
                        </span>
                        <span className="block text-xs font-extrabold text-[#2B2433] truncate">
                          {hero.name}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onChooseHeroForSubject(subject.id)}
                      aria-label={`Сменить героя для предмета ${subject.title}`}
                      className="px-2.5 py-1.5 rounded-xl border border-[#EAE1D2] bg-white text-[#4E4657] text-xs font-bold hover:bg-[#FCF8F0] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Сменить</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenSubject(subject.id)}
                    className={`tactile-btn w-full py-3 px-4 rounded-2xl border-2 border-b-4 text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${theme.primaryBtn}`}
                  >
                    <span>
                      {progress.mastered > 0 ? 'Продолжить учебник' : 'Открыть учебник'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
