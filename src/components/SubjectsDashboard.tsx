import { ArrowRight, BookOpen, Check, Compass, Users } from 'lucide-react';
import { HEROES, SUBJECTS } from '../domain/heroes';
import { KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import { getSubjectProgress } from '../domain/progress';
import type { AppUserState, SubjectId } from '../domain/types';
import { HeroAvatar } from './HeroAvatar';

interface SubjectsDashboardProps {
  userState: AppUserState;
  onOpenSubject: (subjectId: SubjectId) => void;
  onChooseHeroForSubject: (subjectId: SubjectId) => void;
  onOpenHomeworkHelp: () => void;
  onOpenAtlas: () => void;
}

const SUBJECT_SURFACES: Record<
  SubjectId,
  {
    card: string;
    sceneBg: string;
    btn: string;
    accentBadge: string;
    topicDone: string;
    topicOpen: string;
  }
> = {
  math: {
    card: 'bg-white border-[#BAE6FD] hover:border-[#0284C7]',
    sceneBg: 'bg-[#EFF8FF]',
    btn: 'bg-[#0284C7] hover:bg-[#0369A1] border-[#075985]',
    accentBadge: 'text-[#0369A1]',
    topicDone: 'bg-[#EFF8FF] border-[#7DD3FC] text-sky-950',
    topicOpen: 'bg-[#FAF8F4] border-[#E6DFD3] text-slate-700',
  },
  russian: {
    card: 'bg-white border-[#C7D2FE] hover:border-[#4F46E5]',
    sceneBg: 'bg-[#F1F2FF]',
    btn: 'bg-[#4F46E5] hover:bg-[#4338CA] border-[#3730A3]',
    accentBadge: 'text-[#4338CA]',
    topicDone: 'bg-[#F1F2FF] border-[#A5B4FC] text-indigo-950',
    topicOpen: 'bg-[#FAF8F4] border-[#E6DFD3] text-slate-700',
  },
  belarusian: {
    card: 'bg-white border-[#FECDD3] hover:border-[#BE123C]',
    sceneBg: 'bg-[#FFF1F3]',
    btn: 'bg-[#BE123C] hover:bg-[#9F1239] border-[#881337]',
    accentBadge: 'text-[#BE123C]',
    topicDone: 'bg-[#FFF1F3] border-[#FDA4AF] text-rose-950',
    topicOpen: 'bg-[#FAF8F4] border-[#E6DFD3] text-slate-700',
  },
  english: {
    card: 'bg-white border-[#FDE68A] hover:border-[#D97706]',
    sceneBg: 'bg-[#FFF8EB]',
    btn: 'bg-[#D97706] hover:bg-[#B45309] border-[#92400E]',
    accentBadge: 'text-[#B45309]',
    topicDone: 'bg-[#FFF8EB] border-[#FCD34D] text-amber-950',
    topicOpen: 'bg-[#FAF8F4] border-[#E6DFD3] text-slate-700',
  },
  world: {
    card: 'bg-white border-[#A7F3D0] hover:border-[#059669]',
    sceneBg: 'bg-[#ECFDF5]',
    btn: 'bg-[#059669] hover:bg-[#047857] border-[#065F46]',
    accentBadge: 'text-[#047857]',
    topicDone: 'bg-[#ECFDF5] border-[#6EE7B7] text-emerald-950',
    topicOpen: 'bg-[#FAF8F4] border-[#E6DFD3] text-slate-700',
  },
};

function SubjectIllustration({ subjectId }: { subjectId: SubjectId }) {
  if (subjectId === 'math') {
    return (
      <svg viewBox="0 0 120 72" className="w-24 h-16 shrink-0" aria-hidden="true">
        <rect x="8" y="18" width="28" height="28" rx="6" fill="#0284C7" />
        <rect x="14" y="24" width="7" height="7" rx="1.5" fill="#BAE6FD" />
        <rect x="23" y="24" width="7" height="7" rx="1.5" fill="#BAE6FD" />
        <rect x="14" y="33" width="7" height="7" rx="1.5" fill="#BAE6FD" />
        <rect x="23" y="33" width="7" height="7" rx="1.5" fill="#BAE6FD" />
        <rect x="44" y="14" width="12" height="36" rx="4" fill="#059669" />
        <rect x="64" y="34" width="16" height="16" rx="4" fill="#F59E0B" />
        <rect x="86" y="18" width="24" height="32" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <text x="98" y="39" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0284C7">
          ⅓
        </text>
      </svg>
    );
  }
  if (subjectId === 'russian') {
    return (
      <svg viewBox="0 0 120 72" className="w-24 h-16 shrink-0" aria-hidden="true">
        <rect x="10" y="16" width="66" height="40" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
        <rect x="18" y="26" width="20" height="18" rx="4" fill="#C7D2FE" />
        <rect x="42" y="26" width="26" height="18" rx="4" fill="#A7F3D0" />
        <text x="28" y="39" textAnchor="middle" fontSize="11" fontWeight="800" fill="#312E81">
          при
        </text>
        <text x="55" y="39" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065F46">
          лес
        </text>
        <circle cx="94" cy="30" r="14" fill="#FFF8EB" stroke="#4F46E5" strokeWidth="3" />
        <line x1="104" y1="40" x2="114" y2="52" stroke="#4F46E5" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (subjectId === 'belarusian') {
    return (
      <svg viewBox="0 0 120 72" className="w-24 h-16 shrink-0" aria-hidden="true">
        <rect x="10" y="14" width="52" height="44" rx="10" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2.5" />
        <text x="36" y="45" textAnchor="middle" fontSize="28" fontWeight="800" fill="#BE123C">
          ў
        </text>
        <circle cx="90" cy="34" r="16" fill="#DBEAFE" />
        <circle cx="90" cy="34" r="6" fill="#1D4ED8" />
        <circle cx="90" cy="20" r="4.5" fill="#3B82F6" />
        <circle cx="103" cy="30" r="4.5" fill="#3B82F6" />
        <circle cx="98" cy="46" r="4.5" fill="#3B82F6" />
        <circle cx="82" cy="46" r="4.5" fill="#3B82F6" />
        <circle cx="77" cy="30" r="4.5" fill="#3B82F6" />
      </svg>
    );
  }
  if (subjectId === 'english') {
    return (
      <svg viewBox="0 0 120 72" className="w-24 h-16 shrink-0" aria-hidden="true">
        <rect x="8" y="20" width="32" height="32" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
        <text x="24" y="42" textAnchor="middle" fontSize="16" fontWeight="800" fill="#B45309">
          Aa
        </text>
        <path d="M50 36 L66 20 L82 36 L82 54 L50 54 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2.5" />
        <rect x="61" y="40" width="10" height="14" rx="2" fill="#FFFFFF" />
        <rect x="88" y="24" width="24" height="28" rx="7" fill="#0284C7" />
        <text x="100" y="43" textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">
          e
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 72" className="w-24 h-16 shrink-0" aria-hidden="true">
      <circle cx="28" cy="26" r="12" fill="#F59E0B" />
      <polygon points="56,56 72,22 88,56" fill="#059669" />
      <polygon points="74,56 90,28 106,56" fill="#047857" />
      <circle cx="34" cy="48" r="14" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
      <polygon points="34,37 31,48 37,48" fill="#DC2626" />
      <polygon points="34,59 31,48 37,48" fill="#334155" />
    </svg>
  );
}

export function SubjectsDashboard({
  userState,
  onOpenSubject,
  onChooseHeroForSubject,
  onOpenHomeworkHelp,
  onOpenAtlas,
}: SubjectsDashboardProps) {
  const totalMastered = userState.masteredSkillIds.length;

  return (
    <div className="space-y-8">
      {/* Warm Storybook Hero Banner */}
      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 md:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-center">
        <div className="space-y-4">
          <div className="text-xs font-bold text-slate-500 flex flex-wrap items-center gap-2">
            <span>Привет, {userState.childNickname}!</span>
            <span aria-hidden="true">·</span>
            <span>3 класс</span>
            <span aria-hidden="true">·</span>
            <span>Без оценок и спешки</span>
          </div>

          <h1 className="font-display text-2xl md:text-4xl font-extrabold text-[#1C2536] leading-tight">
            Выбирай предмет и открывай правила вместе с героем
          </h1>

          <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-xl">
            В каждом предмете тебя ждёт короткая понятная мини-игра: разложи печенье, собери слово
            или проведи опыт — а твой напарник поможет не запутаться.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenHomeworkHelp}
              className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] border-2 border-[#075985] border-b-4 text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Помощь с ДЗ</span>
            </button>
            <button
              type="button"
              onClick={onOpenAtlas}
              className="tactile-btn px-4 py-3 rounded-2xl border-2 border-[#E6DFD3] border-b-4 bg-[#FAF8F4] text-[#1C2536] text-sm font-bold hover:bg-[#F3EFE6] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
              <span className="tabular-nums">
                Атлас открытий ({userState.atlasDiscoveries.length})
              </span>
            </button>
          </div>
        </div>

        {/* Squad strip of active heroes across subjects */}
        <div className="bg-[#FAF8F4] border-2 border-[#E6DFD3] rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600">
            <span>Твои напарники на сегодня</span>
            <span className="tabular-nums text-[#0284C7]">{totalMastered} / 16 тем</span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {SUBJECTS.map((subj) => {
              const h = HEROES[userState.selectedHeroes[subj.id] ?? subj.defaultHero];
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => onOpenSubject(subj.id)}
                  title={`${subj.title}: ${h.name}`}
                  className="group flex flex-col items-center gap-2 text-center min-w-0 cursor-pointer"
                >
                  <HeroAvatar
                    hero={h}
                    size="md"
                    className="group-hover:-translate-y-1 transition-transform border-[#E6DFD3] bg-white shadow-xs"
                  />
                  <span className="w-full text-[11px] font-bold text-[#1C2536] leading-tight truncate">
                    {subj.title.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] font-medium text-slate-500 text-center">
            Нажми на любого героя, чтобы сразу начать игру по его предмету
          </p>
        </div>
      </section>

      {/* 5 Kid-Friendly Illustrated Subject Worlds */}
      <section aria-labelledby="subjects-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <h2 id="subjects-heading" className="font-display text-xl font-extrabold text-[#1C2536]">
            Твои 5 предметов
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Выбирай любой — всё сохраняется автоматически
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5">
          {SUBJECTS.map((subject, index) => {
            const heroId = userState.selectedHeroes[subject.id] ?? subject.defaultHero;
            const hero = HEROES[heroId];
            const progress = getSubjectProgress(userState.masteredSkillIds, subject.id);
            const subjectSkills = KNOWLEDGE_GRAPH.filter((s) => s.subject === subject.id);
            const surface = SUBJECT_SURFACES[subject.id];
            const spanClass = index < 3 ? 'xl:col-span-2' : 'xl:col-span-3';

            return (
              <article
                key={subject.id}
                className={`border-2 rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-sm transition-colors ${surface.card} ${spanClass}`}
              >
                {/* Illustrated subject scene header */}
                <div className="space-y-3">
                  <div
                    className={`rounded-2xl p-4 flex items-center justify-between gap-3 ${surface.sceneBg}`}
                  >
                    <div className="space-y-1 min-w-0">
                      <span className={`block text-xs font-bold ${surface.accentBadge}`}>
                        {subjectSkills.length}{' '}
                        {subjectSkills.length === 1
                          ? 'задание'
                          : subjectSkills.length < 5
                          ? 'задания'
                          : 'заданий'}{' '}
                        · Открыто {progress.mastered}
                      </span>
                      <h3 className="font-display text-2xl font-extrabold text-[#1C2536] leading-tight">
                        {subject.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600">
                        {subject.methodology}
                      </p>
                    </div>
                    <SubjectIllustration subjectId={subject.id} />
                  </div>

                  {/* Readable topic chips so the child sees real tasks, not dry numbers */}
                  <ul className="space-y-1.5">
                    {subjectSkills.map((sk, idx) => {
                      const done = userState.masteredSkillIds.includes(sk.id);
                      return (
                        <li
                          key={sk.id}
                          className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                            done ? surface.topicDone : surface.topicOpen
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 ${
                              done
                                ? 'bg-emerald-600 text-white'
                                : 'bg-white border border-slate-300 text-slate-600'
                            }`}
                          >
                            {done ? <Check className="w-2.5 h-2.5" aria-hidden="true" /> : idx + 1}
                          </span>
                          <span className="truncate">{sk.title}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Companion bar + clear Play button */}
                <div className="space-y-3 pt-1">
                  <div className="p-2.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <HeroAvatar hero={hero} size="sm" />
                      <div className="min-w-0">
                        <span className="block text-[11px] font-medium text-slate-500">
                          Помогатор
                        </span>
                        <span className="block text-xs font-extrabold text-[#1C2536] truncate">
                          {hero.name}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onChooseHeroForSubject(subject.id)}
                      aria-label={`Сменить героя для предмета ${subject.title}`}
                      className="px-2.5 py-1.5 rounded-xl border border-[#E6DFD3] bg-white text-slate-700 text-xs font-bold hover:bg-slate-50 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Сменить</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenSubject(subject.id)}
                    className={`tactile-btn w-full py-3 px-4 rounded-2xl border-2 border-b-4 text-white text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${surface.btn}`}
                  >
                    <span>
                      {progress.mastered > 0 ? 'Продолжить игру' : 'Начать игру'}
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
