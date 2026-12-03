import { ArrowLeft, Check } from 'lucide-react';
import { HERO_LIST, SUBJECTS, getSubjectMeta } from '../domain/heroes';
import { TEXTBOOK_THEMES } from '../domain/textbookTheme';
import type { HeroId, SubjectId } from '../domain/types';
import { HeroAvatar } from './HeroAvatar';

interface HeroPickerViewProps {
  activeSubject: SubjectId;
  selectedHeroes: Record<SubjectId, HeroId>;
  onChangeSubject: (subjectId: SubjectId) => void;
  onSelectHero: (subjectId: SubjectId, heroId: HeroId) => void;
  onBackToSubjects: () => void;
  onStartSubjectWithHero: (subjectId: SubjectId) => void;
}

export function HeroPickerView({
  activeSubject,
  selectedHeroes,
  onChangeSubject,
  onSelectHero,
  onBackToSubjects,
  onStartSubjectWithHero,
}: HeroPickerViewProps) {
  const subjectMeta = getSubjectMeta(activeSubject);
  const theme = TEXTBOOK_THEMES[activeSubject];
  const currentHeroId = selectedHeroes[activeSubject] ?? subjectMeta.defaultHero;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToSubjects}
          className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#EAE1D2] border-b-4 bg-[#FFFDF9] text-sm font-bold text-[#2B2433] hover:bg-[#FCF8F0] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Назад к учебникам</span>
        </button>

        <button
          type="button"
          onClick={() => onStartSubjectWithHero(activeSubject)}
          className={`tactile-btn px-5 py-2.5 rounded-2xl text-sm font-bold border-2 border-b-4 whitespace-nowrap cursor-pointer ${theme.primaryBtn}`}
        >
          Открыть «{subjectMeta.title}» с этим героем
        </button>
      </div>

      <section
        className={`bg-[#FFFDF9] border-2 rounded-3xl overflow-hidden shadow-sm ${theme.cardBorder}`}
      >
        <div className={`px-6 py-2.5 text-xs font-extrabold text-white ${theme.coverBandBg}`}>
          {theme.bookLabel} · Выбор напарника
        </div>

        <div className="p-6 space-y-5">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#6E6578]">
              Для каждого учебника можно выбрать своего героя-помощника
            </div>
            <h1 className="font-display text-2xl font-extrabold text-[#2B2433]">
              Кто поможет тебе в учебнике «{subjectMeta.title}»?
            </h1>
            <p className="text-sm text-[#5C5366]">
              Выбранный герой запоминается отдельно для каждого предмета и поддерживает тебя в
              игровых заданиях.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Выбор учебника для настройки героя"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FCF8F0] border border-[#EAE1D2] rounded-2xl w-fit"
          >
            {SUBJECTS.map((subj) => {
              const active = subj.id === activeSubject;
              const subjTheme = TEXTBOOK_THEMES[subj.id];
              return (
                <button
                  key={subj.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onChangeSubject(subj.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? `${subjTheme.coverBandBg} text-white shadow-xs`
                      : 'text-[#5C5366] hover:text-[#2B2433] hover:bg-white'
                  }`}
                >
                  {subj.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {HERO_LIST.map((hero) => {
          const isSelected = hero.id === currentHeroId;
          return (
            <article
              key={hero.id}
              style={
                isSelected
                  ? {
                      borderColor: theme.coverHex,
                      boxShadow: `0 0 0 3px ${theme.coverHex}22`,
                    }
                  : undefined
              }
              className={`bg-[#FFFDF9] rounded-3xl p-6 border-2 flex flex-col justify-between gap-4 transition-all ${
                isSelected ? '' : 'border-[#EAE1D2]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <HeroAvatar hero={hero} size="xl" />
                  <div className="min-w-0 space-y-1">
                    <h2 className="font-display text-lg font-extrabold text-[#2B2433]">
                      {hero.name}
                    </h2>
                    <p className="text-xs font-semibold text-[#6E6578]">{hero.tagline}</p>
                    {isSelected && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-extrabold pt-1 ${theme.accentText}`}
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Выбран для этого учебника</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-[#5C5366] leading-relaxed">{hero.bio}</p>

                <div className={`p-3.5 rounded-2xl border ${theme.softSurface} ${theme.softBorder}`}>
                  <span className={`block text-[11px] font-bold mb-1 ${theme.accentText}`}>
                    Совет напарника в «{subjectMeta.title}»:
                  </span>
                  <p className="text-xs font-medium text-[#2B2433] leading-relaxed">
                    «{hero.subjectTips[activeSubject]}»
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectHero(activeSubject, hero.id)}
                className={`tactile-btn w-full py-2.5 px-4 rounded-2xl border-2 border-b-4 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  isSelected
                    ? theme.primaryBtn
                    : 'bg-[#FCF8F0] border-[#EAE1D2] text-[#2B2433] hover:bg-white'
                }`}
              >
                {isSelected ? 'Выбран для учебника' : `Позвать: ${hero.name}`}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
