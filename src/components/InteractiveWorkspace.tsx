import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Pencil,
  Sparkles,
  Users,
} from 'lucide-react';
import { EXERCISES } from '../domain/exercises';
import { HEROES, getSubjectMeta } from '../domain/heroes';
import { KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import { SUBJECT_ART } from '../domain/storybookArt';
import { TEXTBOOK_THEMES } from '../domain/textbookTheme';
import type { AppUserState, AtlasDiscovery, SubjectId } from '../domain/types';
import { HeroAvatar } from './HeroAvatar';
import { CelebrationBurst } from './CelebrationBurst';
import { ScratchpadDrawer } from './ScratchpadDrawer';
import {
  CpaBlocksEngine,
  CpaFractionsEngine,
  CpaPaletkaEngine,
  CpaRemainderEngine,
} from './engines/MathEngines';
import {
  CheckerTrapEngine,
  MorphemeBuilderEngine,
  TwoBasketsEngine,
} from './engines/LanguageEngines';
import {
  ContrastivePairEngine,
  PhonicsHousesEngine,
  PhraseForgeEngine,
} from './engines/BelarusianEnglishEngines';
import { PoeSimulatorEngine } from './engines/WorldPoeEngine';

interface InteractiveWorkspaceProps {
  subjectId: SubjectId;
  initialSkillId?: string;
  userState: AppUserState;
  onBack: () => void;
  onSwitchHero: () => void;
  onRecordAttempt: (
    skillId: string,
    isCorrect: boolean
  ) => AtlasDiscovery | null;
  onOpenAtlas: () => void;
}

const HIGH_FIVE_CHEERS = [
  'Дай пять! У тебя отличная смекалка — давай смотреть внимательно вместе.',
  'Пять с плюсом за старание! Не торопись, здесь можно пробовать сколько угодно раз.',
  'Классная команда! Если захочется посчитать или порисовать — открой листок-черновик.',
  'Я рядом! Пробуй спокойно, каждая проверка помогает увидеть секрет правила.',
];

export function InteractiveWorkspace({
  subjectId,
  initialSkillId,
  userState,
  onBack,
  onSwitchHero,
  onRecordAttempt,
  onOpenAtlas,
}: InteractiveWorkspaceProps) {
  const subjectMeta = getSubjectMeta(subjectId);
  const theme = TEXTBOOK_THEMES[subjectId];
  const hero = HEROES[userState.selectedHeroes[subjectId] ?? subjectMeta.defaultHero];
  const skills = KNOWLEDGE_GRAPH.filter((s) => s.subject === subjectId);

  const requestedSkill = initialSkillId
    ? skills.find((s) => s.id === initialSkillId)
    : undefined;
  const initialSkill =
    requestedSkill ??
    skills.find((s) => !userState.masteredSkillIds.includes(s.id)) ??
    skills[0];

  const [activeSkillId, setActiveSkillId] = useState<string>(initialSkill?.id ?? '');
  const [showStrategyHint, setShowStrategyHint] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [companionMessage, setCompanionMessage] = useState<string>(
    hero.subjectTips[subjectId]
  );
  const [unlockedToast, setUnlockedToast] = useState<AtlasDiscovery | null>(null);
  const [solvedThisVisit, setSolvedThisVisit] = useState(false);
  const [celebrationCount, setCelebrationCount] = useState(0);
  const [heroPopCount, setHeroPopCount] = useState(0);

  const activeIndex = Math.max(
    0,
    skills.findIndex((s) => s.id === activeSkillId)
  );
  const activeSkill = skills[activeIndex] ?? skills[0];
  const nextSkill = skills[activeIndex + 1] ?? null;
  const activeExercise = EXERCISES.find((e) => e.skillId === activeSkill?.id);

  const handleSelectSkill = (skillId: string) => {
    setActiveSkillId(skillId);
    setShowStrategyHint(false);
    setUnlockedToast(null);
    setSolvedThisVisit(false);
    setCompanionMessage(hero.subjectTips[subjectId]);
  };

  const handleHighFiveHero = () => {
    const nextPop = heroPopCount + 1;
    setHeroPopCount(nextPop);
    setCompanionMessage(HIGH_FIVE_CHEERS[nextPop % HIGH_FIVE_CHEERS.length]);
  };

  const handleAttempt = (isCorrect: boolean, feedbackDetail?: string) => {
    if (!activeSkill) return;
    const attempts = (userState.attemptsBySkill[activeSkill.id] ?? 0) + 1;
    const newlyUnlocked = onRecordAttempt(activeSkill.id, isCorrect);

    if (isCorrect) {
      setSolvedThisVisit(true);
      setCelebrationCount((c) => c + 1);
      setHeroPopCount((c) => c + 1);
      const praiseLine =
        hero.successStrategyLines[attempts % hero.successStrategyLines.length];
      setCompanionMessage(
        feedbackDetail ? `${praiseLine} ${feedbackDetail}` : praiseLine
      );
      if (newlyUnlocked) {
        setUnlockedToast(newlyUnlocked);
      }
    } else {
      setHeroPopCount((c) => c + 1);
      const supportLine =
        hero.errorSupportLines[attempts % hero.errorSupportLines.length];
      setCompanionMessage(
        feedbackDetail ? `${supportLine} ${feedbackDetail}` : supportLine
      );
    }
  };

  if (!activeSkill || !activeExercise) {
    return null;
  }

  const isMastered = userState.masteredSkillIds.includes(activeSkill.id);

  return (
    <div className="space-y-5">
      {/* Top textbook bar: back + textbook label + switch hero */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#EAE1D2] border-b-4 bg-[#FFFDF9] text-sm font-bold text-[#2B2433] hover:bg-[#FCF8F0] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Все учебники</span>
          </button>
          <span
            className={`font-display text-lg font-extrabold ${theme.coverTitleText}`}
          >
            {subjectMeta.title}
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchHero}
          className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#EAE1D2] border-b-4 bg-[#FFFDF9] text-[#2B2433] text-xs font-bold hover:bg-[#FCF8F0] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <Users className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Сменить героя ({hero.name})</span>
        </button>
      </div>

      {/* Playful Textbook Topic Bookmarks */}
      <div
        role="tablist"
        aria-label="Задания учебника"
        className="flex flex-wrap gap-2.5"
      >
        {skills.map((skill, index) => {
          const mastered = userState.masteredSkillIds.includes(skill.id);
          const isActive = skill.id === activeSkill.id;

          return (
            <button
              key={skill.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectSkill(skill.id)}
              className={`tactile-btn px-4 py-2.5 rounded-2xl border-2 border-b-4 text-left inline-flex items-center gap-2.5 transition-colors cursor-pointer ${
                isActive
                  ? `${theme.activeTab} shadow-sm`
                  : 'bg-[#FFFDF9] text-[#2B2433] border-[#EAE1D2] hover:bg-white'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${
                  mastered
                    ? isActive
                      ? 'bg-white text-[#059669]'
                      : 'bg-[#059669] text-white'
                    : isActive
                    ? 'bg-white/25 text-white'
                    : 'bg-[#FCF8F0] text-[#5C5366] border border-[#EAE1D2]'
                }`}
              >
                {mastered ? <CheckCircle2 className="w-3.5 h-3.5" /> : index + 1}
              </span>
              <span className="text-xs font-bold leading-snug">{skill.title}</span>
            </button>
          );
        })}
      </div>

      {/* Open Textbook Spread Game Stage */}
      <section
        className={`relative bg-[#FFFDF9] border-2 rounded-3xl overflow-hidden shadow-sm ${theme.stageBorder}`}
      >
        <CelebrationBurst triggerKey={celebrationCount} />

        {/* Illustrated Storybook Chapter Banner */}
        <div className="relative h-24 sm:h-28 overflow-hidden">
          <img
            src={SUBJECT_ART[subjectId].coverImage}
            alt={SUBJECT_ART[subjectId].coverAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/55"
          />
          <div className="absolute inset-0 px-5 md:px-8 flex flex-wrap items-center justify-between gap-2 text-white">
            <div className="flex items-center gap-2.5">
              <span
                className={`px-3 py-1 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm ${theme.coverBandBg}`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{SUBJECT_ART[subjectId].islandName}</span>
              </span>
              <span className="hidden sm:inline text-xs font-bold text-white/95">
                {theme.bookLabel}
              </span>
            </div>
            <span className="px-3 py-1 rounded-xl bg-white/92 text-[#2B2433] text-xs font-extrabold tabular-nums shadow-sm">
              Задание {activeIndex + 1} из {skills.length}
              {isMastered && !solvedThisVisit ? ' · Пройдено раньше' : ''}
            </span>
          </div>
        </div>

        <div className="p-5 md:p-8 space-y-6">
          {/* Friendly Story Header + Scratchpad & Strategy Hint Controls */}
          <div className="space-y-4 pb-5 border-b-2 border-[#F3ECE0]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#2B2433]">
                  {activeExercise.title}
                </h1>
                <p className="text-sm md:text-base text-[#4E4657] leading-relaxed">
                  {activeExercise.prompt}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start lg:self-center shrink-0">
                <button
                  type="button"
                  onClick={() => setShowScratchpad((v) => !v)}
                  className={`tactile-btn px-3.5 py-2.5 rounded-2xl border-2 border-b-4 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    showScratchpad
                      ? 'bg-[#0284C7] border-[#075985] text-white'
                      : 'bg-[#E8F6FF] border-[#BAE6FD] text-[#075985] hover:bg-[#DBEAFE]'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{showScratchpad ? 'Скрыть черновик' : 'Черновик'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowStrategyHint((v) => !v)}
                  className={`tactile-btn px-4 py-2.5 rounded-2xl border-2 border-b-4 text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    showStrategyHint
                      ? 'bg-amber-400 border-amber-700 text-amber-950'
                      : 'bg-[#FFF7E6] border-[#FCD34D] text-[#7C2D12] hover:bg-amber-100'
                  }`}
                >
                  <HelpCircle className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                  <span>{showStrategyHint ? 'Скрыть подсказку' : 'Нужна подсказка?'}</span>
                </button>
              </div>
            </div>

            {/* Interactive Companion Strip (tap hero to high-five!) */}
            <div className={`p-4 rounded-2xl border-2 flex items-center gap-4 ${hero.surfaceClass}`}>
              <button
                key={heroPopCount}
                type="button"
                onClick={handleHighFiveHero}
                title={`Дать пять ${hero.name}`}
                className={`shrink-0 rounded-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0284C7] ${
                  heroPopCount > 0 ? 'hero-pop' : ''
                }`}
              >
                <HeroAvatar
                  hero={hero}
                  size="md"
                  className={`border-white shadow-xs transition-transform hover:scale-105 ${
                    solvedThisVisit ? 'ring-3 ring-[#10B981]' : ''
                  }`}
                />
              </button>
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-[#2B2433]">
                    {hero.name} рядом:
                  </span>
                  <button
                    type="button"
                    onClick={handleHighFiveHero}
                    className="text-[11px] font-bold text-[#6E6578] hover:text-[#2B2433] cursor-pointer"
                  >
                    Дай пять герою
                  </button>
                </div>
                <p className="text-sm font-medium text-[#3D3547] leading-relaxed">
                  «{companionMessage}»
                </p>
              </div>
            </div>

            {showStrategyHint && (
              <div className="p-4 rounded-2xl bg-[#FFF7E6] border-2 border-[#FCD34D] text-sm font-medium text-[#7C2D12] space-y-1">
                <p className="text-xs font-extrabold text-[#9A3412]">
                  Подсказка от {hero.genitiveName}:
                </p>
                <p>{activeExercise.strategyHint}</p>
              </div>
            )}

            {showScratchpad && (
              <ScratchpadDrawer
                accentHex={theme.coverHex}
                onClose={() => setShowScratchpad(false)}
              />
            )}
          </div>

          {/* Interactive Game Engine */}
          <div key={activeExercise.id}>
            {activeExercise.engine === 'cpa-blocks' && (
              <CpaBlocksEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'cpa-remainder' && (
              <CpaRemainderEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'cpa-fractions' && (
              <CpaFractionsEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'cpa-paletka' && (
              <CpaPaletkaEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'two-baskets' && (
              <TwoBasketsEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'morpheme-builder' && (
              <MorphemeBuilderEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'checker-trap' && (
              <CheckerTrapEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'contrastive-pair' && (
              <ContrastivePairEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'phrase-forge' && (
              <PhraseForgeEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'phonics-houses' && (
              <PhonicsHousesEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
            {activeExercise.engine === 'poe-simulator' && (
              <PoeSimulatorEngine
                exercise={activeExercise}
                onAttempt={handleAttempt}
                isMastered={isMastered}
              />
            )}
          </div>

          {/* Discovery celebration banner shown ONLY after solving in this visit (no spoilers on revisit!) */}
          {(unlockedToast || solvedThisVisit) && (
            <div className="p-5 rounded-2xl bg-[#E9FBF2] border-2 border-[#6EE7B7] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-extrabold text-[#064E3B]">
                    {unlockedToast
                      ? `Открыто новое правило: «${unlockedToast.title}»`
                      : `Отлично! Правило закреплено: «${activeSkill.discoveryTitle}»`}
                  </p>
                  <p className="text-xs text-[#065F46] mt-0.5">
                    {unlockedToast?.rule ?? activeSkill.discoveryRule}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenAtlas}
                  className="tactile-btn px-4 py-2.5 rounded-xl bg-white border-2 border-[#A7F3D0] border-b-4 text-[#064E3B] text-xs font-bold hover:bg-emerald-50 whitespace-nowrap cursor-pointer"
                >
                  Посмотреть в Атласе
                </button>
                {nextSkill ? (
                  <button
                    type="button"
                    onClick={() => handleSelectSkill(nextSkill.id)}
                    className={`tactile-btn px-4 py-2.5 rounded-xl border-2 border-b-4 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${theme.primaryBtn}`}
                  >
                    <span>Следующее задание</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBack}
                    className="tactile-btn px-4 py-2.5 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-xs font-bold hover:bg-[#047857] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>Все задания пройдены · К учебникам</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
