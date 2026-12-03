import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { EXERCISES } from '../domain/exercises';
import { HEROES, getSubjectMeta } from '../domain/heroes';
import { KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import type { AppUserState, AtlasDiscovery, SubjectId } from '../domain/types';
import { HeroAvatar } from './HeroAvatar';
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
  userState: AppUserState;
  onBack: () => void;
  onSwitchHero: () => void;
  onRecordAttempt: (
    skillId: string,
    isCorrect: boolean
  ) => AtlasDiscovery | null;
  onOpenAtlas: () => void;
}

export function InteractiveWorkspace({
  subjectId,
  userState,
  onBack,
  onSwitchHero,
  onRecordAttempt,
  onOpenAtlas,
}: InteractiveWorkspaceProps) {
  const subjectMeta = getSubjectMeta(subjectId);
  const hero = HEROES[userState.selectedHeroes[subjectId] ?? subjectMeta.defaultHero];
  const skills = KNOWLEDGE_GRAPH.filter((s) => s.subject === subjectId);

  const [activeSkillId, setActiveSkillId] = useState<string>(skills[0]?.id ?? '');
  const [showStrategyHint, setShowStrategyHint] = useState(false);
  const [companionMessage, setCompanionMessage] = useState<string>(
    hero.subjectTips[subjectId]
  );
  const [unlockedToast, setUnlockedToast] = useState<AtlasDiscovery | null>(null);
  const [solvedThisVisit, setSolvedThisVisit] = useState(false);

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

  const handleAttempt = (isCorrect: boolean, feedbackDetail?: string) => {
    if (!activeSkill) return;
    const attempts = (userState.attemptsBySkill[activeSkill.id] ?? 0) + 1;
    const newlyUnlocked = onRecordAttempt(activeSkill.id, isCorrect);

    if (isCorrect) {
      setSolvedThisVisit(true);
      const praiseLine =
        hero.successStrategyLines[attempts % hero.successStrategyLines.length];
      setCompanionMessage(
        feedbackDetail ? `${praiseLine} ${feedbackDetail}` : praiseLine
      );
      if (newlyUnlocked) {
        setUnlockedToast(newlyUnlocked);
      }
    } else {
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
      {/* Top bar: back + subject + switch hero */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-sm font-bold text-[#1C2536] hover:bg-[#FAF8F4] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Все предметы</span>
          </button>
          <span
            className="font-display text-lg font-extrabold"
            style={{ color: subjectMeta.accentColor }}
          >
            {subjectMeta.title}
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchHero}
          className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-[#1C2536] text-xs font-bold hover:bg-[#FAF8F4] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <Users className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Сменить героя ({hero.name})</span>
        </button>
      </div>

      {/* Playful Topic Trail */}
      <div
        role="tablist"
        aria-label="Задания предмета"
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
              style={
                isActive
                  ? {
                      backgroundColor: subjectMeta.accentColor,
                      borderColor: subjectMeta.accentColor,
                    }
                  : undefined
              }
              className={`tactile-btn px-4 py-2.5 rounded-2xl border-2 border-b-4 text-left inline-flex items-center gap-2.5 transition-colors cursor-pointer ${
                isActive
                  ? 'text-white shadow-sm'
                  : 'bg-white text-[#1C2536] border-[#E6DFD3] hover:bg-[#FAF8F4]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${
                  mastered
                    ? isActive
                      ? 'bg-white text-emerald-700'
                      : 'bg-emerald-500 text-white'
                    : isActive
                    ? 'bg-white/25 text-white'
                    : 'bg-[#FAF8F4] text-slate-700 border border-[#E6DFD3]'
                }`}
              >
                {mastered ? <CheckCircle2 className="w-3.5 h-3.5" /> : index + 1}
              </span>
              <span className="text-xs font-bold leading-snug">{skill.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Game Stage */}
      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-5 md:p-8 shadow-sm space-y-6">
        {/* Friendly Story Header + Large Companion Speech Bubble */}
        <div className="space-y-4 pb-5 border-b-2 border-[#F3EFE6]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-bold text-slate-500 flex flex-wrap items-center gap-2">
                <span>
                  Задание {activeIndex + 1} из {skills.length}
                </span>
                {isMastered && !solvedThisVisit && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    <span>Пройдено раньше</span>
                  </span>
                )}
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#1C2536]">
                {activeExercise.title}
              </h1>
              <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                {activeExercise.prompt}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowStrategyHint((v) => !v)}
              className={`tactile-btn px-4 py-2.5 rounded-2xl border-2 border-b-4 text-xs font-extrabold inline-flex items-center gap-2 self-start lg:self-center shrink-0 cursor-pointer ${
                showStrategyHint
                  ? 'bg-amber-400 border-amber-700 text-amber-950'
                  : 'bg-[#FFF8EB] border-[#FCD34D] text-amber-950 hover:bg-amber-100'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-amber-800" aria-hidden="true" />
              <span>{showStrategyHint ? 'Скрыть подсказку' : 'Нужна подсказка?'}</span>
            </button>
          </div>

          {/* Expressive Companion Strip */}
          <div className={`p-4 rounded-2xl border-2 flex items-center gap-4 ${hero.surfaceClass}`}>
            <HeroAvatar hero={hero} size="md" className="border-white shadow-xs" />
            <div className="space-y-0.5 min-w-0">
              <span className="block text-xs font-extrabold text-[#1C2536]">
                {hero.name} рядом:
              </span>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">
                «{companionMessage}»
              </p>
            </div>
          </div>

          {showStrategyHint && (
            <div className="p-4 rounded-2xl bg-[#FFF8EB] border-2 border-[#FCD34D] text-sm font-medium text-amber-950 space-y-1">
              <p className="text-xs font-extrabold text-amber-900">
                Подсказка от {hero.genitiveName}:
              </p>
              <p>{activeExercise.strategyHint}</p>
            </div>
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

        {/* Discovery celebration banner shown ONLY after solving in this visit */}
        {(unlockedToast || solvedThisVisit) && (
          <div className="p-5 rounded-2xl bg-[#ECFDF5] border-2 border-[#6EE7B7] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-extrabold text-emerald-950">
                  {unlockedToast
                    ? `Открыто новое правило: «${unlockedToast.title}»`
                    : `Отлично! Правило закреплено: «${activeSkill.discoveryTitle}»`}
                </p>
                <p className="text-xs text-emerald-900 mt-0.5">
                  {unlockedToast?.rule ?? activeSkill.discoveryRule}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenAtlas}
                className="tactile-btn px-4 py-2.5 rounded-xl bg-white border-2 border-[#A7F3D0] border-b-4 text-emerald-950 text-xs font-bold hover:bg-emerald-50 whitespace-nowrap cursor-pointer"
              >
                Посмотреть в Атласе
              </button>
              {nextSkill && (
                <button
                  type="button"
                  onClick={() => handleSelectSkill(nextSkill.id)}
                  className="tactile-btn px-4 py-2.5 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-xs font-bold hover:bg-[#047857] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>Следующее задание</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
