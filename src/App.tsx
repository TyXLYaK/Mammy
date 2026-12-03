import { useEffect, useState } from 'react';
import {
  DEFAULT_USER_STATE,
  recordExerciseAttempt,
  selectHeroForSubject,
  updateAtlasNote,
} from './domain/progress';
import type { AppUserState, AtlasDiscovery, HeroId, SubjectId } from './domain/types';
import { SubjectsDashboard } from './components/SubjectsDashboard';
import { HeroPickerView } from './components/HeroPickerView';
import { InteractiveWorkspace } from './components/InteractiveWorkspace';
import { HomeworkLadderView } from './components/HomeworkLadderView';
import { AtlasView } from './components/AtlasView';
import { ParentsArchitectureView } from './components/ParentsArchitectureView';

type ActiveScreen =
  | 'subjects'
  | 'hero-picker'
  | 'workspace'
  | 'homework'
  | 'atlas'
  | 'parents';

const STORAGE_KEY = 'atlas_znaniy_rb3_v1';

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

  const handleOpenSubject = (subjectId: SubjectId) => {
    setActiveSubject(subjectId);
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
    let unlocked: AtlasDiscovery | null = null;
    setUserState((prev) => {
      const res = recordExerciseAttempt(prev, skillId, isCorrect);
      unlocked = res.newlyUnlockedDiscovery;
      return res.nextState;
    });
    return unlocked;
  };

  const handleUpdateNote = (skillId: string, note: string) => {
    setUserState((prev) => updateAtlasNote(prev, skillId, note));
  };

  const handleUpdateProfile = (patch: Partial<AppUserState>) => {
    setUserState((prev) => ({ ...prev, ...patch }));
  };

  const navItems: Array<{ id: ActiveScreen; label: string }> = [
    { id: 'subjects', label: 'Предметы' },
    { id: 'hero-picker', label: 'Герои' },
    { id: 'atlas', label: 'Атлас открытий' },
    { id: 'parents', label: 'Родителям' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6EE] text-[#1C2536]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="bg-white border-b-2 border-[#E6DFD3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setScreen('subjects')}
            className="font-display text-lg font-extrabold tracking-tight text-[#1C2536] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Атлас Знаний
          </button>

          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            {navItems.map((item) => {
              const isCurrent =
                screen === item.id ||
                (screen === 'workspace' && item.id === 'subjects');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScreen(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#1C2536] font-bold underline decoration-2 underline-offset-8 decoration-[#0284C7]'
                      : 'hover:text-[#1C2536]'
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
                  : 'bg-[#1C2536] border-[#0F172A] text-white hover:bg-slate-800'
              }`}
            >
              Помощь с ДЗ
            </button>
          </div>
        </div>

        <nav
          aria-label="Мобильная навигация"
          className="md:hidden border-t border-[#E6DFD3] px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-semibold text-slate-600"
        >
          {navItems.map((item) => {
            const isCurrent =
              screen === item.id ||
              (screen === 'workspace' && item.id === 'subjects');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScreen(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent ? 'text-[#0284C7] font-bold' : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8">
        {screen === 'subjects' && (
          <SubjectsDashboard
            userState={userState}
            onOpenSubject={handleOpenSubject}
            onChooseHeroForSubject={handleChooseHeroForSubject}
            onOpenHomeworkHelp={() => setScreen('homework')}
            onOpenAtlas={() => setScreen('atlas')}
          />
        )}

        {screen === 'hero-picker' && (
          <HeroPickerView
            activeSubject={activeSubject}
            selectedHeroes={userState.selectedHeroes}
            onChangeSubject={setActiveSubject}
            onSelectHero={handleSelectHero}
            onBackToSubjects={() => setScreen('subjects')}
            onStartSubjectWithHero={handleOpenSubject}
          />
        )}

        {screen === 'workspace' && (
          <InteractiveWorkspace
            subjectId={activeSubject}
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
            onOpenSubject={handleOpenSubject}
          />
        )}

        {screen === 'parents' && (
          <ParentsArchitectureView
            userState={userState}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      <footer className="border-t-2 border-[#E6DFD3] bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            Атлас Знаний · Учебная среда 3 класса РБ (архитектура 1–11 классов)
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setScreen('parents')}
              className="hover:text-[#1C2536] cursor-pointer"
            >
              Закон РБ № 99-З и тарифы
            </button>
            <button
              type="button"
              onClick={() => setScreen('atlas')}
              className="hover:text-[#1C2536] cursor-pointer"
            >
              Атлас открытий
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
