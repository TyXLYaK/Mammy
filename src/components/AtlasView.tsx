import { useState } from 'react';
import { ArrowRight, BookOpen, Lock } from 'lucide-react';
import { SUBJECTS, getSubjectMeta } from '../domain/heroes';
import { KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import { getSubjectProgress } from '../domain/progress';
import { TEXTBOOK_THEMES } from '../domain/textbookTheme';
import type { AppUserState, SubjectId } from '../domain/types';

interface AtlasViewProps {
  userState: AppUserState;
  onUpdateNote: (skillId: string, note: string) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
}

interface StickerSpec {
  id: string;
  title: string;
  howToUnlock: string;
  unlocked: boolean;
  bgHex: string;
  borderHex: string;
  accentHex: string;
  glyph: 'star' | 'abacus' | 'train' | 'flower' | 'house' | 'leaf' | 'compass' | 'quill';
}

function StickerSvg({
  glyph,
  accentHex,
  unlocked,
}: {
  glyph: StickerSpec['glyph'];
  accentHex: string;
  unlocked: boolean;
}) {
  const fill = unlocked ? accentHex : '#CBD5E1';
  const sub = unlocked ? '#FDE68A' : '#E2E8F0';
  return (
    <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
      {glyph === 'star' && (
        <path
          d="M24 6l5.4 11.2 12.3 1.7-9 8.6 2.2 12.3L24 34l-10.9 5.8 2.2-12.3-9-8.6 12.3-1.7z"
          fill={fill}
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {glyph === 'abacus' && (
        <>
          <rect x="8" y="10" width="32" height="28" rx="6" fill={fill} />
          <circle cx="17" cy="19" r="3.5" fill={sub} />
          <circle cx="26" cy="19" r="3.5" fill="#FFFFFF" />
          <circle cx="22" cy="29" r="3.5" fill="#FFFFFF" />
          <circle cx="31" cy="29" r="3.5" fill={sub} />
        </>
      )}
      {glyph === 'train' && (
        <>
          <rect x="8" y="14" width="32" height="18" rx="6" fill={fill} />
          <rect x="13" y="18" width="9" height="8" rx="2" fill="#FFFFFF" />
          <rect x="26" y="18" width="9" height="8" rx="2" fill={sub} />
          <circle cx="16" cy="36" r="4" fill={fill} />
          <circle cx="32" cy="36" r="4" fill={fill} />
        </>
      )}
      {glyph === 'flower' && (
        <>
          <circle cx="24" cy="13" r="6" fill={fill} />
          <circle cx="35" cy="21" r="6" fill={fill} />
          <circle cx="31" cy="34" r="6" fill={fill} />
          <circle cx="17" cy="34" r="6" fill={fill} />
          <circle cx="13" cy="21" r="6" fill={fill} />
          <circle cx="24" cy="24" r="6.5" fill={sub} />
        </>
      )}
      {glyph === 'house' && (
        <>
          <polygon points="24,7 8,22 40,22" fill={fill} />
          <rect x="12" y="22" width="24" height="18" rx="4" fill={sub} stroke={fill} strokeWidth="2.5" />
          <rect x="20" y="28" width="8" height="12" rx="2" fill={fill} />
        </>
      )}
      {glyph === 'leaf' && (
        <>
          <path
            d="M11 36C11 19 23 10 38 10c0 16-9 27-27 26z"
            fill={fill}
          />
          <line x1="12" y1="36" x2="31" y2="17" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {glyph === 'compass' && (
        <>
          <circle cx="24" cy="24" r="16" fill="#FFFFFF" stroke={fill} strokeWidth="3" />
          <polygon points="24,11 19.5,24 28.5,24" fill="#E11D48" />
          <polygon points="24,37 19.5,24 28.5,24" fill={fill} />
        </>
      )}
      {glyph === 'quill' && (
        <>
          <path d="M12 36l6-14L35 9l4 4-13 17-14 6z" fill={fill} />
          <line x1="12" y1="38" x2="36" y2="38" stroke={sub} strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function AtlasView({
  userState,
  onUpdateNote,
  onOpenSubject,
}: AtlasViewProps) {
  const [filter, setFilter] = useState<'all' | SubjectId>('all');
  const [bouncedSticker, setBouncedSticker] = useState<string | null>(null);

  const mathProg = getSubjectProgress(userState.masteredSkillIds, 'math');
  const rusProg = getSubjectProgress(userState.masteredSkillIds, 'russian');
  const belProg = getSubjectProgress(userState.masteredSkillIds, 'belarusian');
  const engProg = getSubjectProgress(userState.masteredSkillIds, 'english');
  const worldProg = getSubjectProgress(userState.masteredSkillIds, 'world');

  const distinctSubjectsUnlocked = new Set(
    userState.atlasDiscoveries.map((d) => d.subject)
  ).size;
  const hasPersonalNote = userState.atlasDiscoveries.some(
    (d) => (d.studentNote ?? '').trim().length >= 3
  );

  const stickers: StickerSpec[] = [
    {
      id: 'first-step',
      title: 'Первый шаг',
      howToUnlock: 'Открой любую 1 тему',
      unlocked: userState.masteredSkillIds.length >= 1,
      bgHex: '#FFF7E6',
      borderHex: '#FDE68A',
      accentHex: '#D97706',
      glyph: 'star',
    },
    {
      id: 'math-master',
      title: 'Мастер чисел',
      howToUnlock: 'Пройди все 5 тем Математики',
      unlocked: mathProg.total > 0 && mathProg.mastered === mathProg.total,
      bgHex: '#E8F6FF',
      borderHex: '#BAE6FD',
      accentHex: '#0284C7',
      glyph: 'abacus',
    },
    {
      id: 'rus-detective',
      title: 'Детектив слов',
      howToUnlock: 'Пройди все 5 тем Русского',
      unlocked: rusProg.total > 0 && rusProg.mastered === rusProg.total,
      bgHex: '#EEF0FF',
      borderHex: '#C7D2FE',
      accentHex: '#5B4FE9',
      glyph: 'train',
    },
    {
      id: 'bel-friend',
      title: 'Сябар Бусліка',
      howToUnlock: 'Пройди все 5 тем Беларускай мовы',
      unlocked: belProg.total > 0 && belProg.mastered === belProg.total,
      bgHex: '#FFF1F4',
      borderHex: '#FECDD3',
      accentHex: '#E11D48',
      glyph: 'flower',
    },
    {
      id: 'eng-explorer',
      title: 'English Star',
      howToUnlock: 'Пройди все 5 тем Английского',
      unlocked: engProg.total > 0 && engProg.mastered === engProg.total,
      bgHex: '#FFF6E5',
      borderHex: '#FED7AA',
      accentHex: '#EA580C',
      glyph: 'house',
    },
    {
      id: 'nature-keeper',
      title: 'Хранитель природы',
      howToUnlock: 'Пройди все 5 опытов Человек и мир',
      unlocked: worldProg.total > 0 && worldProg.mastered === worldProg.total,
      bgHex: '#EAFBF1',
      borderHex: '#A7F3D0',
      accentHex: '#059669',
      glyph: 'leaf',
    },
    {
      id: 'curious-traveler',
      title: 'Любознательный',
      howToUnlock: 'Попробуй 3 разных учебника',
      unlocked: distinctSubjectsUnlocked >= 3,
      bgHex: '#F0F9FF',
      borderHex: '#BAE6FD',
      accentHex: '#0284C7',
      glyph: 'compass',
    },
    {
      id: 'own-thought',
      title: 'Автор заметки',
      howToUnlock: 'Напиши свою заметку в карточке Атласа',
      unlocked: hasPersonalNote,
      bgHex: '#FEF3C7',
      borderHex: '#FCD34D',
      accentHex: '#B45309',
      glyph: 'quill',
    },
  ];

  const unlockedStickersCount = stickers.filter((s) => s.unlocked).length;

  const discoveries =
    filter === 'all'
      ? userState.atlasDiscoveries
      : userState.atlasDiscoveries.filter((d) => d.subject === filter);

  return (
    <div className="space-y-6">
      <section className="bg-[#FFFDF9] border-2 border-[#FDE68A] rounded-3xl overflow-hidden shadow-sm">
        <div className="px-6 py-2.5 bg-[#D97706] text-white text-xs font-extrabold flex items-center justify-between">
          <span>Твоя личная книга понятых правил</span>
          <span className="tabular-nums">
            Открыто {userState.atlasDiscoveries.length} из {KNOWLEDGE_GRAPH.length} тем
          </span>
        </div>
        <div className="p-6 md:p-8 space-y-2">
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#2B2433]">
            Атлас открытий
          </h1>
          <p className="text-sm text-[#5C5366] max-w-2xl">
            Сюда попадает каждое правило и опыт, которые ты проверил и понял сам. За настоящие
            открытия в альбоме ниже открываются цветные наклейки — без оценок и спешки.
          </p>
        </div>
      </section>

      {/* Storybook Sticker Album */}
      <section className="bg-[#FFFDF9] border-2 border-[#EAE1D2] rounded-3xl p-5 md:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#2B2433]">
              Альбом наклеек исследователя
            </h2>
            <p className="text-xs text-[#6E6578]">
              Нажимай на открытые наклейки, чтобы порадоваться своим успехам
            </p>
          </div>
          <span className="text-xs font-extrabold text-[#D97706] tabular-nums">
            Собрано {unlockedStickersCount} из {stickers.length}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stickers.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                setBouncedSticker(null);
                window.requestAnimationFrame(() => setBouncedSticker(st.id));
              }}
              style={
                st.unlocked
                  ? { backgroundColor: st.bgHex, borderColor: st.borderHex }
                  : undefined
              }
              className={`p-3.5 rounded-2xl border-2 text-left flex flex-col items-center text-center gap-2 transition-transform cursor-pointer ${
                st.unlocked
                  ? 'shadow-xs hover:-translate-y-0.5'
                  : 'bg-[#FCF8F0] border-dashed border-[#D8CEBE] opacity-80'
              } ${bouncedSticker === st.id ? 'hero-pop' : ''}`}
            >
              <div className="relative">
                <StickerSvg
                  glyph={st.glyph}
                  accentHex={st.accentHex}
                  unlocked={st.unlocked}
                />
                {!st.unlocked && (
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white border border-[#D8CEBE] flex items-center justify-center">
                    <Lock className="w-2.5 h-2.5 text-[#6E6578]" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="space-y-0.5">
                <span className="block text-xs font-extrabold text-[#2B2433]">
                  {st.title}
                </span>
                <span className="block text-[11px] font-medium text-[#5C5366] leading-snug">
                  {st.unlocked ? 'Наклейка открыта!' : st.howToUnlock}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FFFDF9] border-2 border-[#EAE1D2] rounded-2xl w-fit">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
            filter === 'all'
              ? 'bg-[#D97706] text-white shadow-xs'
              : 'text-[#5C5366] hover:text-[#2B2433] hover:bg-[#FCF8F0]'
          }`}
        >
          Все учебники ({userState.atlasDiscoveries.length})
        </button>
        {SUBJECTS.map((s) => {
          const theme = TEXTBOOK_THEMES[s.id];
          const isActive = filter === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setFilter(s.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                isActive
                  ? `${theme.coverBandBg} text-white shadow-xs`
                  : 'text-[#5C5366] hover:text-[#2B2433] hover:bg-[#FCF8F0]'
              }`}
            >
              {s.title}
            </button>
          );
        })}
      </div>

      {discoveries.length === 0 ? (
        <div className="bg-[#FFFDF9] border-2 border-[#EAE1D2] rounded-3xl p-10 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#FFF6E5] border-2 border-[#FDE68A] mx-auto flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-[#D97706]" aria-hidden="true" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="font-display text-lg font-bold text-[#2B2433]">
              Первая страница Атласа ждёт твоего открытия
            </h2>
            <p className="text-sm text-[#5C5366]">
              Открой любой цветной учебник и пройди одно игровое задание — понятое правило сразу
              появится здесь вместе с примером и полем для твоей заметки.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenSubject(filter === 'all' ? 'math' : filter)}
            className={`tactile-btn px-5 py-3 rounded-2xl border-2 border-b-4 text-sm font-bold inline-flex items-center gap-2 cursor-pointer ${
              filter === 'all'
                ? TEXTBOOK_THEMES.math.primaryBtn
                : TEXTBOOK_THEMES[filter].primaryBtn
            }`}
          >
            <span>Открыть первое задание</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {discoveries.map((item) => {
            const subj = getSubjectMeta(item.subject);
            const theme = TEXTBOOK_THEMES[item.subject];
            return (
              <article
                key={item.skillId}
                className={`bg-[#FFFDF9] border-2 rounded-3xl overflow-hidden shadow-xs ${theme.cardBorder}`}
              >
                <div
                  className={`px-5 py-2 flex items-center justify-between gap-2 text-xs font-bold text-white ${theme.coverBandBg}`}
                >
                  <span>{subj.title}</span>
                  <span className="tabular-nums opacity-95">Попыток: {item.attemptsTaken}</span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h2 className="font-display text-lg font-extrabold text-[#2B2433]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#4E4657] leading-relaxed">{item.rule}</p>
                  </div>

                  <div
                    className={`p-3.5 rounded-2xl border text-xs font-mono text-[#2B2433] ${theme.softSurface} ${theme.softBorder}`}
                  >
                    Пример: {item.example}
                  </div>

                  <div className="pt-2 border-t border-[#EAE1D2]">
                    <label
                      htmlFor={`note-${item.skillId}`}
                      className="block text-xs font-semibold text-[#6E6578] mb-1"
                    >
                      Моя заметка в Атлас:
                    </label>
                    <input
                      id={`note-${item.skillId}`}
                      type="text"
                      value={item.studentNote ?? ''}
                      onChange={(e) => onUpdateNote(item.skillId, e.target.value)}
                      placeholder="Запиши, что помогло запомнить это правило..."
                      className={`w-full px-3.5 py-2 rounded-xl border-2 border-[#EAE1D2] bg-[#FCF8F0] text-xs text-[#2B2433] focus:bg-white focus:outline-2 ${theme.focusRing}`}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
