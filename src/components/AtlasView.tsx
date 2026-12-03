import { useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { SUBJECTS, getSubjectMeta } from '../domain/heroes';
import { KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import type { AppUserState, SubjectId } from '../domain/types';

interface AtlasViewProps {
  userState: AppUserState;
  onUpdateNote: (skillId: string, note: string) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
}

export function AtlasView({
  userState,
  onUpdateNote,
  onOpenSubject,
}: AtlasViewProps) {
  const [filter, setFilter] = useState<'all' | SubjectId>('all');

  const discoveries =
    filter === 'all'
      ? userState.atlasDiscoveries
      : userState.atlasDiscoveries.filter((d) => d.subject === filter);

  return (
    <div className="space-y-6">
      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-slate-500 flex items-center gap-2">
            <span>Личная книга понятых правил</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Открыто {userState.atlasDiscoveries.length} из {KNOWLEDGE_GRAPH.length} тем
            </span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#1C2536]">
            Атлас открытий
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Сюда попадает каждое правило и опыт, которые ты проверил и понял сам. Прогресс не
            сгорает после пауз и каникул.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#E6DFD3] rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
            filter === 'all'
              ? 'bg-[#1C2536] text-white'
              : 'text-slate-600 hover:text-[#1C2536]'
          }`}
        >
          Все предметы ({userState.atlasDiscoveries.length})
        </button>
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setFilter(s.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
              filter === s.id
                ? 'bg-[#1C2536] text-white'
                : 'text-slate-600 hover:text-[#1C2536]'
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>

      {discoveries.length === 0 ? (
        <div className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-10 text-center space-y-4">
          <BookOpen className="w-10 h-10 text-amber-600 mx-auto" aria-hidden="true" />
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="font-display text-lg font-bold text-[#1C2536]">
              Первая страница Атласа ждёт твоего открытия
            </h2>
            <p className="text-sm text-slate-600">
              Выбери любой предмет и пройди одно игровое задание — понятое правило сразу
              появится здесь вместе с примером.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenSubject(filter === 'all' ? 'math' : filter)}
            className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] border-2 border-[#075985] border-b-4 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Открыть первое задание</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {discoveries.map((item) => {
            const subj = getSubjectMeta(item.subject);
            return (
              <article
                key={item.skillId}
                className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-bold" style={{ color: subj.accentColor }}>
                    {subj.title}
                  </span>
                  <span className="tabular-nums">Попыток: {item.attemptsTaken}</span>
                </div>

                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#1C2536]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">{item.rule}</p>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] text-xs font-mono text-[#1C2536]">
                  Пример: {item.example}
                </div>

                <div className="pt-2 border-t border-[#E6DFD3]">
                  <label
                    htmlFor={`note-${item.skillId}`}
                    className="block text-xs font-semibold text-slate-500 mb-1"
                  >
                    Моя заметка в Атлас:
                  </label>
                  <input
                    id={`note-${item.skillId}`}
                    type="text"
                    value={item.studentNote ?? ''}
                    onChange={(e) => onUpdateNote(item.skillId, e.target.value)}
                    placeholder="Запиши, что помогло запомнить это правило..."
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E6DFD3] bg-[#FAF8F4] text-xs text-[#1C2536] focus:bg-white focus:outline-2 focus:outline-sky-600"
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
