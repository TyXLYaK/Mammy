import { useEffect, useState } from 'react';
import {
  DEFAULT_USER_STATE,
  recordExerciseAttempt,
  selectHeroForSubject,
  updateAtlasNote,
} from './domain/progress';
import { getTextbookTheme } from './domain/textbookTheme';
import type { AppUserState, AtlasDiscovery, HeroId, SubjectId } from './domain/types';
import { SubjectsDashboard } from './components/SubjectsDashboard';
import { HeroPickerView } from './components/HeroPickerView';
import { InteractiveWorkspace } from './components/InteractiveWorkspace';
import { HomeworkLadderView } from './components/HomeworkLadderView';
import { AtlasView } from './components/AtlasView';
import { ParentsArchitectureView } from './components/ParentsArchitectureView';
import { PlayroomView } from './components/PlayroomView';
import { GrandQuizView } from './components/GrandQuizView';

type ActiveScreen =
  | 'subjects'
  | 'grand-quiz'
  | 'playroom'
  | 'hero-picker'
  | 'workspace'
  | 'homework'
  | 'atlas'
  | 'parents';

const STORAGE_KEY = 'atlas_znaniy_rb3_v1';

const WORKSPACE_PAPER_CLASS: Record<SubjectId, string> = {
  math: 'paper-math-grid',
  russian: 'paper-lined-rus',
  belarusian: 'paper-ornament-bel',
  english: 'paper-sunny-eng',
  world: 'paper-meadow-world',
};

function loadSavedState(): AppUserState {
  if (typeof window === 'undefined') return DEFAULT_USER_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_STATE;
    const parsed = JSON.parse(raw) as Partial<AppUserState>;
    return {
      ...DEFAULT_USER_STATE,
      ...parsed,
      selectedHeroes: {
        ...DEFAULT_USER_STATE.selectedHeroes,
        ...(parsed.selectedHeroes ?? {}),
      },
      masteredSkillIds: Array.isArray(parsed.masteredSkillIds)
        ? parsed.masteredSkillIds
        : [],
      attemptsBySkill:
        parsed.attemptsBySkill && typeof parsed.attemptsBySkill === 'object'
          ? parsed.attemptsBySkill
          : {},
      atlasDiscoveries: Array.isArray(parsed.atlasDiscoveries)
        ? parsed.atlasDiscoveries
        : [],
    };
  } catch {
    return DEFAULT_USER_STATE;
  }
}

export default function App() {
  const [userState, setUserState] = useState<AppUserState>(loadSavedState);
  const [screen, setScreen] = useState<ActiveScreen>('subjects');
  const [activeSubject, setActiveSubject] = useState<SubjectId>('math');
  const [requestedSkillId, setRequestedSkillId] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch {
      // Ignore storage quota errors
    }
  }, [userState]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screen, activeSubject]);

  const handleOpenSubject = (subjectId: SubjectId, skillId?: string) => {
    setActiveSubject(subjectId);
    setRequestedSkillId(skillId);
    setScreen('workspace');
  };

  const handleChooseHeroForSubject = (subjectId: SubjectId) => {
    setActiveSubject(subjectId);
    setScreen('hero-picker');
  };

  const handleSelectHero = (subjectId: SubjectId, heroId: HeroId) => {
    setUserState((prev) => selectHeroForSubject(prev, subjectId, heroId));
  };

  const handleRecordAttempt = (
    skillId: string,
    isCorrect: boolean
  ): AtlasDiscovery | null => {
    const res = recordExerciseAttempt(userState, skillId, isCorrect);
    setUserState(res.nextState);
    return res.newlyUnlockedDiscovery;
  };

  const handleUpdateNote = (skillId: string, note: string) => {
    setUserState((prev) => updateAtlasNote(prev, skillId, note));
  };

  const handleUpdateProfile = (patch: Partial<AppUserState>) => {
    setUserState((prev) => ({ ...prev, ...patch }));
  };

  const navItems: Array<{ id: ActiveScreen; label: string }> = [
    { id: 'subjects', label: 'Учебники' },
    { id: 'grand-quiz', label: 'Общий тест' },
    { id: 'playroom', label: 'Игротека' },
    { id: 'atlas', label: 'Атлас открытий' },
    { id: 'parents', label: 'Родителям' },
  ];

  const activeTheme = getTextbookTheme(activeSubject);
  const pageBgClass =
    screen === 'workspace' ? WORKSPACE_PAPER_CLASS[activeSubject] : 'bg-[#FCF8F0]';
  const headerAccentColor =
    screen === 'workspace' ? activeTheme.coverHex : '#0284C7';

  return (
    <div
      className={`min-h-screen flex flex-col text-[#2B2433] transition-colors duration-200 ${pageBgClass}`}
    >
      {/* Strict 3-zone Top Bar Contract — warm paper, colorful textbook accent, zero black */}
      <header
        className="bg-[#FFFDF9] border-b-2 transition-colors duration-200"
        style={{
          borderBottomColor:
            screen === 'workspace' ? `${activeTheme.coverHex}45` : '#EAE1D2',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setScreen('subjects')}
            className="font-display text-lg font-extrabold tracking-tight text-[#2B2433] hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Атлас Знаний
          </button>

          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#5C5366]"
          >
            {navItems.map((item) => {
              const isCurrent =
                screen === item.id ||
                (screen === 'workspace' && item.id === 'subjects') ||
                (screen === 'hero-picker' && item.id === 'subjects');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScreen(item.id)}
                  style={
                    isCurrent
                      ? { textDecorationColor: headerAccentColor }
                      : undefined
                  }
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#2B2433] font-bold underline decoration-2 underline-offset-8'
                      : 'hover:text-[#2B2433]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setScreen('homework')}
              className={`tactile-btn px-4 py-2 rounded-xl text-xs font-bold border-2 border-b-4 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                screen === 'homework'
                  ? 'bg-[#0284C7] border-[#075985] text-white'
                  : 'bg-[#EA580C] border-[#9A3412] text-white hover:bg-[#C2410C]'
              }`}
            >
              Помощь с ДЗ
            </button>
          </div>
        </div>

        <nav
          aria-label="Мобильная навигация"
          className="md:hidden border-t border-[#EAE1D2] px-4 py-2.5 flex items-center gap-5 overflow-x-auto text-xs font-semibold text-[#5C5366]"
        >
          {navItems.map((item) => {
            const isCurrent =
              screen === item.id ||
              (screen === 'workspace' && item.id === 'subjects') ||
              (screen === 'hero-picker' && item.id === 'subjects');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScreen(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent ? 'text-[#0284C7] font-extrabold' : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {screen === 'subjects' && (
          <SubjectsDashboard
            userState={userState}
            onOpenSubject={handleOpenSubject}
            onChooseHeroForSubject={handleChooseHeroForSubject}
            onOpenPlayroom={() => setScreen('playroom')}
            onOpenGrandQuiz={() => setScreen('grand-quiz')}
            onOpenAtlas={() => setScreen('atlas')}
            onUpdateNickname={(name) =>
              handleUpdateProfile({ childNickname: name })
            }
          />
        )}

        {screen === 'grand-quiz' && (
          <GrandQuizView
            userState={userState}
            onOpenSubject={handleOpenSubject}
          />
        )}

        {screen === 'playroom' && (
          <PlayroomView
            userState={userState}
            onOpenSubject={handleOpenSubject}
          />
        )}

        {screen === 'hero-picker' && (
          <HeroPickerView
            activeSubject={activeSubject}
            selectedHeroes={userState.selectedHeroes}
            onChangeSubject={setActiveSubject}
            onSelectHero={handleSelectHero}
            onBackToSubjects={() => setScreen('subjects')}
            onStartSubjectWithHero={(subj) => handleOpenSubject(subj)}
          />
        )}

        {screen === 'workspace' && (
          <InteractiveWorkspace
            key={`${activeSubject}-${requestedSkillId ?? 'default'}`}
            subjectId={activeSubject}
            initialSkillId={requestedSkillId}
            userState={userState}
            onBack={() => setScreen('subjects')}
            onSwitchHero={() => setScreen('hero-picker')}
            onRecordAttempt={handleRecordAttempt}
            onOpenAtlas={() => setScreen('atlas')}
          />
        )}

        {screen === 'homework' && <HomeworkLadderView userState={userState} />}

        {screen === 'atlas' && (
          <AtlasView
            userState={userState}
            onUpdateNote={handleUpdateNote}
            onOpenSubject={(subj) => handleOpenSubject(subj)}
          />
        )}

        {screen === 'parents' && (
          <ParentsArchitectureView
            userState={userState}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      <footer className="border-t-2 border-[#EAE1D2] bg-[#FFFDF9] mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6E6578]">
          <span>
            Атлас Знаний · Учебная среда 3 класса РБ (архитектура 1–11 классов)
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setScreen('grand-quiz')}
              className="hover:text-[#2B2433] cursor-pointer"
            >
              Общий тест
            </button>
            <button
              type="button"
              onClick={() => setScreen('hero-picker')}
              className="hover:text-[#2B2433] cursor-pointer"
            >
              Выбрать героев
            </button>
            <button
              type="button"
              onClick={() => setScreen('parents')}
              className="hover:text-[#2B2433] cursor-pointer"
            >
              Родителям и тарифы
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
