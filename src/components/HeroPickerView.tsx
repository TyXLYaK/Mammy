import { ArrowLeft, Check } from 'lucide-react';
import { HERO_LIST, SUBJECTS, getSubjectMeta } from '../domain/heroes';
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
  const currentHeroId = selectedHeroes[activeSubject] ?? subjectMeta.defaultHero;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToSubjects}
          className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Назад к 5 предметам</span>
        </button>

        <button
          type="button"
          onClick={() => onStartSubjectWithHero(activeSubject)}
          className="tactile-btn px-5 py-2.5 rounded-2xl text-white text-sm font-bold border-2 border-b-4 border-black/20 whitespace-nowrap cursor-pointer"
          style={{ backgroundColor: subjectMeta.accentColor }}
        >
          Играть в «{subjectMeta.title}» с этим героем
        </button>
      </div>

      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500">
            Для каждого предмета можно выбрать своего напарника
          </div>
          <h1 className="font-display text-2xl font-extrabold text-[#1C2536]">
            Кто поможет тебе в предмете «{subjectMeta.title}»?
          </h1>
          <p className="text-sm text-slate-600">
            Выбранный герой запоминается отдельно для каждого предмета и поддерживает тебя в
            игровых заданиях.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Выбор предмета для настройки героя"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FAF8F4] border border-[#E6DFD3] rounded-2xl w-fit"
        >
          {SUBJECTS.map((subj) => {
            const active = subj.id === activeSubject;
            return (
              <button
                key={subj.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => onChangeSubject(subj.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#1C2536] border border-[#E6DFD3]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {subj.title}
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {HERO_LIST.map((hero) => {
          const isSelected = hero.id === currentHeroId;
          return (
            <article
              key={hero.id}
              className={`bg-white rounded-3xl p-6 border-2 flex flex-col justify-between gap-4 transition-colors ${
                isSelected ? 'border-[#1C2536] ring-2 ring-[#1C2536]/10' : 'border-[#E6DFD3]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <HeroAvatar hero={hero} size="xl" />
                  <div className="min-w-0 space-y-1">
                    <h2 className="font-display text-lg font-extrabold text-[#1C2536]">
                      {hero.name}
                    </h2>
                    <p className="text-xs font-semibold text-slate-500">{hero.tagline}</p>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 pt-1">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Выбран сейчас</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{hero.bio}</p>

                {/* Speech bubble preview */}
                <div className="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3]">
                  <span className="block text-[11px] font-bold text-slate-500 mb-1">
                    Совет напарника по теме «{subjectMeta.title}»:
                  </span>
                  <p className="text-xs font-medium text-[#1C2536] leading-relaxed">
                    «{hero.subjectTips[activeSubject]}»
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectHero(activeSubject, hero.id)}
                className={`tactile-btn w-full py-2.5 px-4 rounded-2xl border-2 border-b-4 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#1C2536] border-[#0F172A] text-white'
                    : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
                }`}
              >
                {isSelected ? 'Выбран для предмета' : `Позвать: ${hero.name}`}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
