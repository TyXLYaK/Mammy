import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { HEROES, HERO_LIST, SUBJECTS } from '../domain/heroes';
import { KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import { SUBJECT_ART, WORLD_MAP_ART } from '../domain/storybookArt';
import { TEXTBOOK_THEMES } from '../domain/textbookTheme';
import type { AppUserState, HeroId, SubjectId } from '../domain/types';
import { CelebrationBurst } from './CelebrationBurst';
import { HeroAvatar } from './HeroAvatar';

interface PlayroomViewProps {
  userState: AppUserState;
  onOpenSubject: (subjectId: SubjectId, skillId?: string) => void;
}

type PlayTab = 'wheel' | 'memory' | 'postcard' | 'berries' | 'words';

interface BelRuCard {
  id: string;
  bel: string;
  belHighlight: string;
  ru: string;
  clue: string;
  accentHex: string;
}

const BEL_RU_CARDS: BelRuCard[] = [
  {
    id: 'vouk',
    bel: 'воўк',
    belHighlight: 'ў',
    ru: 'волк',
    clue: 'После гласного «о» вместо твёрдого «л» звучит «ў»',
    accentHex: '#E11D48',
  },
  {
    id: 'busel',
    bel: 'бусел',
    belHighlight: 'е',
    ru: 'аист',
    clue: 'Символ Беларуси — наш напарник Буслік!',
    accentHex: '#0284C7',
  },
  {
    id: 'vyasyolka',
    bel: 'вясёлка',
    belHighlight: 'я · ё',
    ru: 'радуга',
    clue: 'Яканне в первом слоге перед ударением: вясёлка',
    accentHex: '#5B4FE9',
  },
  {
    id: 'soneyka',
    bel: 'сонейка',
    belHighlight: 'ей',
    ru: 'солнышко',
    clue: 'Ласковое слово — звучит тепло и мягко',
    accentHex: '#EA580C',
  },
  {
    id: 'dzyadulya',
    bel: 'дзядуля',
    belHighlight: 'дз',
    ru: 'дедушка',
    clue: 'Дзеканне: перед мягким гласным «д» превращается в «дз»',
    accentHex: '#059669',
  },
  {
    id: 'tsikavy',
    bel: 'цікавы',
    belHighlight: 'ц',
    ru: 'интересный',
    clue: 'Цеканне: мягкое «т» в белорусском звучит как «ц»',
    accentHex: '#D97706',
  },
  {
    id: 'kvietka',
    bel: 'кветка',
    belHighlight: 'кв',
    ru: 'цветок',
    clue: 'Весенние кветкі на лугу и васількі в поле',
    accentHex: '#E11D48',
  },
  {
    id: 'zorachka',
    bel: 'зорачка',
    belHighlight: 'ч (цв.)',
    ru: 'звёздочка',
    clue: 'Звук «ч» в белорусском всегда твёрдый — пишем «ча», «чо»',
    accentHex: '#5B4FE9',
  },
];

const WHEEL_COLORS = ['#0284C7', '#5B4FE9', '#E11D48', '#EA580C', '#059669'];

interface MemoryCard {
  uid: string;
  heroId: HeroId;
}

function buildShuffledMemoryDeck(): MemoryCard[] {
  const deck: MemoryCard[] = [];
  HERO_LIST.forEach((h) => {
    deck.push({ uid: `${h.id}-a`, heroId: h.id });
    deck.push({ uid: `${h.id}-b`, heroId: h.id });
  });
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

type StampKind =
  | { type: 'hero'; heroId: HeroId; label: string }
  | { type: 'svg'; icon: 'star' | 'flower' | 'sun' | 'cookie' | 'compass' | 'rainbow'; label: string };

const POSTCARD_STAMPS: StampKind[] = [
  ...HERO_LIST.map((h) => ({
    type: 'hero' as const,
    heroId: h.id,
    label: h.name.split(' ')[0],
  })),
  { type: 'svg', icon: 'star', label: 'Звезда' },
  { type: 'svg', icon: 'flower', label: 'Васілёк' },
  { type: 'svg', icon: 'sun', label: 'Солнце' },
  { type: 'svg', icon: 'cookie', label: 'Печенье' },
  { type: 'svg', icon: 'compass', label: 'Компас' },
  { type: 'svg', icon: 'rainbow', label: 'Радуга' },
];

interface PlacedStamp {
  id: number;
  x: number;
  y: number;
  stamp: StampKind;
}

const POSTCARD_BACKDROPS = [
  { id: 'map', label: 'Остров', image: WORLD_MAP_ART },
  ...SUBJECTS.map((s) => ({
    id: s.id,
    label: SUBJECT_ART[s.id].islandName,
    image: SUBJECT_ART[s.id].coverImage,
  })),
];

function StampGlyph({ icon }: { icon: 'star' | 'flower' | 'sun' | 'cookie' | 'compass' | 'rainbow' }) {
  return (
    <svg viewBox="0 0 44 44" className="w-10 h-10 drop-shadow-sm" aria-hidden="true">
      {icon === 'star' && (
        <path
          d="M22 4l5.2 10.6 11.7 1.7-8.5 8.2 2 11.6L22 30.6 11.6 36.1l2-11.6-8.5-8.2 11.7-1.7z"
          fill="#F59E0B"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
      {icon === 'flower' && (
        <>
          <circle cx="22" cy="11" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="32" cy="19" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="28" cy="31" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="16" cy="31" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="12" cy="19" r="6" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="22" cy="22" r="6.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.5" />
        </>
      )}
      {icon === 'sun' && (
        <>
          <circle cx="22" cy="22" r="12" fill="#FBBF24" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="18" cy="20" r="1.6" fill="#92400E" />
          <circle cx="26" cy="20" r="1.6" fill="#92400E" />
          <path d="M18 25c1.5 2 6.5 2 8 0" stroke="#92400E" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      )}
      {icon === 'cookie' && (
        <>
          <circle cx="22" cy="22" r="15" fill="#D97706" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="16" cy="17" r="2.2" fill="#451A03" />
          <circle cx="26" cy="15" r="2.2" fill="#451A03" />
          <circle cx="21" cy="24" r="2.4" fill="#451A03" />
          <circle cx="28" cy="26" r="2" fill="#451A03" />
          <circle cx="15" cy="27" r="2" fill="#451A03" />
        </>
      )}
      {icon === 'compass' && (
        <>
          <circle cx="22" cy="22" r="16" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
          <polygon points="22,9 18,22 26,22" fill="#E11D48" />
          <polygon points="22,35 18,22 26,22" fill="#0284C7" />
          <circle cx="22" cy="22" r="2.5" fill="#065F46" />
        </>
      )}
      {icon === 'rainbow' && (
        <>
          <path d="M6 31a16 16 0 0 1 32 0" fill="none" stroke="#E11D48" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M10 31a12 12 0 0 1 24 0" fill="none" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M14 31a8 8 0 0 1 16 0" fill="none" stroke="#0284C7" strokeWidth="4.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function PlayroomView({ userState, onOpenSubject }: PlayroomViewProps) {
  const [activeTab, setActiveTab] = useState<PlayTab>('wheel');

  // 1. Adventure Wheel state
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [pickedSubject, setPickedSubject] = useState<SubjectId | null>(null);
  const [pickedSkillId, setPickedSkillId] = useState<string | null>(null);

  // 2. Hero Memory Match state
  const [memoryDeck, setMemoryDeck] = useState<MemoryCard[]>(() =>
    buildShuffledMemoryDeck()
  );
  const [openCards, setOpenCards] = useState<string[]>([]);
  const [matchedHeroes, setMatchedHeroes] = useState<HeroId[]>([]);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryLocked, setMemoryLocked] = useState(false);
  const [memoryWinBurst, setMemoryWinBurst] = useState(0);

  // 3. Interactive Postcard Studio state
  const [backdropId, setBackdropId] = useState<string>('map');
  const [selectedStampIdx, setSelectedStampIdx] = useState<number>(0);
  const [placedStamps, setPlacedStamps] = useState<PlacedStamp[]>([]);
  const [postcardTitle, setPostcardTitle] = useState(
    `Привет с острова от ${userState.childNickname}!`
  );

  // 4. Berry Multiplication Garden state
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(6);
  const [quizMode, setQuizMode] = useState(false);
  const [guessInput, setGuessInput] = useState('');
  const [guessStatus, setGuessStatus] = useState<'idle' | 'correct' | 'retry'>('idle');

  // 5. Flip-cards state
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [learnedIds, setLearnedIds] = useState<string[]>([]);

  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    const chosenIndex = Math.floor(Math.random() * SUBJECTS.length);
    const wedgeDeg = 360 / SUBJECTS.length;
    const targetAngle = 360 - (chosenIndex * wedgeDeg + wedgeDeg / 2);
    const extraSpins = 3 * 360;
    const nextRotation =
      rotation - (rotation % 360) + extraSpins + targetAngle;
    setRotation(nextRotation);

    window.setTimeout(() => {
      const subj = SUBJECTS[chosenIndex];
      const skills = KNOWLEDGE_GRAPH.filter((s) => s.subject === subj.id);
      const nextUnmastered = skills.find(
        (s) => !userState.masteredSkillIds.includes(s.id)
      );
      const chosenSkill =
        nextUnmastered ?? skills[Math.floor(Math.random() * skills.length)];
      setPickedSubject(subj.id);
      setPickedSkillId(chosenSkill?.id ?? null);
      setIsSpinning(false);
    }, 1500);
  };

  const handleResetMemory = () => {
    setMemoryDeck(buildShuffledMemoryDeck());
    setOpenCards([]);
    setMatchedHeroes([]);
    setMemoryMoves(0);
    setMemoryLocked(false);
  };

  const handleFlipMemoryCard = (card: MemoryCard) => {
    if (memoryLocked) return;
    if (matchedHeroes.includes(card.heroId)) return;
    if (openCards.includes(card.uid)) return;

    const nextOpen = [...openCards, card.uid];
    setOpenCards(nextOpen);

    if (nextOpen.length === 2) {
      setMemoryMoves((m) => m + 1);
      const firstCard = memoryDeck.find((c) => c.uid === nextOpen[0]);
      if (firstCard && firstCard.heroId === card.heroId) {
        const nextMatched = [...matchedHeroes, card.heroId];
        setMatchedHeroes(nextMatched);
        setOpenCards([]);
        if (nextMatched.length === HERO_LIST.length) {
          setMemoryWinBurst((c) => c + 1);
        }
      } else {
        setMemoryLocked(true);
        window.setTimeout(() => {
          setOpenCards([]);
          setMemoryLocked(false);
        }, 720);
      }
    }
  };

  const handleStampOnPostcard = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(94, Math.max(6, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(88, Math.max(12, ((e.clientY - rect.top) / rect.height) * 100));
    const stamp = POSTCARD_STAMPS[selectedStampIdx];
    setPlacedStamps((prev) => [
      ...prev.slice(-24),
      { id: Date.now() + Math.random(), x, y, stamp },
    ]);
  };

  const product = rows * cols;

  const handleRandomBerryTask = () => {
    const nextRows = Math.floor(Math.random() * 8) + 2;
    const nextCols = Math.floor(Math.random() * 8) + 2;
    setRows(nextRows);
    setCols(nextCols);
    setGuessInput('');
    setGuessStatus('idle');
  };

  const handleCheckBerryGuess = () => {
    const num = Number(guessInput.trim());
    if (!Number.isFinite(num) || guessInput.trim() === '') return;
    if (num === product) {
      setGuessStatus('correct');
    } else {
      setGuessStatus('retry');
    }
  };

  const toggleFlipCard = (id: string) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleLearnedCard = (id: string) => {
    setLearnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const pickedMeta = pickedSubject
    ? SUBJECTS.find((s) => s.id === pickedSubject) ?? null
    : null;
  const pickedHero = pickedMeta
    ? HEROES[userState.selectedHeroes[pickedMeta.id] ?? pickedMeta.defaultHero]
    : null;
  const pickedSkill = pickedSkillId
    ? KNOWLEDGE_GRAPH.find((s) => s.id === pickedSkillId) ?? null
    : null;

  const currentBackdrop =
    POSTCARD_BACKDROPS.find((b) => b.id === backdropId) ?? POSTCARD_BACKDROPS[0];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="bg-[#FFFDF9] border-2 border-[#C7D2FE] rounded-3xl overflow-hidden shadow-sm">
        <div className="px-6 py-2.5 bg-[#5B4FE9] text-white text-xs font-extrabold flex flex-wrap items-center justify-between gap-2">
          <span>Свободная мастерская игр · Без таймеров и оценок</span>
          <span>5 интерактивных мини-игр</span>
        </div>
        <div className="p-6 md:p-7 space-y-4">
          <div className="space-y-1 max-w-2xl">
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#2B2433]">
              Игротека исследователя
            </h1>
            <p className="text-sm text-[#5C5366] leading-relaxed">
              Крути колесо, находи пары героев в Мемори, собирай свою иллюстрированную открытку,
              считай ягоды в Саду умножения или открывай белорусские слова.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FCF8F0] border-2 border-[#EAE1D2] rounded-2xl w-fit">
            <button
              type="button"
              onClick={() => setActiveTab('wheel')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'wheel'
                  ? 'bg-[#5B4FE9] text-white shadow-xs'
                  : 'text-[#5C5366] hover:text-[#2B2433]'
              }`}
            >
              Колесо приключений
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('memory')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'memory'
                  ? 'bg-[#059669] text-white shadow-xs'
                  : 'text-[#5C5366] hover:text-[#2B2433]'
              }`}
            >
              Мемори с героями
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('postcard')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'postcard'
                  ? 'bg-[#EA580C] text-white shadow-xs'
                  : 'text-[#5C5366] hover:text-[#2B2433]'
              }`}
            >
              Собери открытку
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('berries')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'berries'
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'text-[#5C5366] hover:text-[#2B2433]'
              }`}
            >
              Сад умножения
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('words')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === 'words'
                  ? 'bg-[#E11D48] text-white shadow-xs'
                  : 'text-[#5C5366] hover:text-[#2B2433]'
              }`}
            >
              Сундучок слоў
            </button>
          </div>
        </div>
      </section>

      {/* TAB 1: Adventure Wheel */}
      {activeTab === 'wheel' && (
        <section className="bg-[#FFFDF9] border-2 border-[#EAE1D2] rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-center gap-5">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-10"
              >
                <svg width="28" height="28" viewBox="0 0 28 28">
                  <polygon
                    points="14,26 4,4 24,4"
                    fill="#F59E0B"
                    stroke="#92400E"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <svg
                viewBox="0 0 220 220"
                className="w-full h-full drop-shadow-sm"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: isSpinning
                    ? 'transform 1500ms cubic-bezier(0.16, 1, 0.3, 1)'
                    : 'none',
                }}
              >
                {SUBJECTS.map((subj, idx) => {
                  const startAngle = ((idx * 72 - 90) * Math.PI) / 180;
                  const endAngle = (((idx + 1) * 72 - 90) * Math.PI) / 180;
                  const r = 102;
                  const cx = 110;
                  const cy = 110;
                  const x1 = cx + r * Math.cos(startAngle);
                  const y1 = cy + r * Math.sin(startAngle);
                  const x2 = cx + r * Math.cos(endAngle);
                  const y2 = cy + r * Math.sin(endAngle);
                  const midAngle = (startAngle + endAngle) / 2;
                  const tx = cx + 64 * Math.cos(midAngle);
                  const ty = cy + 64 * Math.sin(midAngle);
                  const shortName = subj.title.split(' ')[0];

                  return (
                    <g key={subj.id}>
                      <path
                        d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
                        fill={WHEEL_COLORS[idx]}
                        stroke="#FFFDF9"
                        strokeWidth="3"
                      />
                      <text
                        x={tx}
                        y={ty}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="800"
                      >
                        {shortName}
                      </text>
                    </g>
                  );
                })}
                <circle
                  cx="110"
                  cy="110"
                  r="24"
                  fill="#FFFDF9"
                  stroke="#EAE1D2"
                  strokeWidth="4"
                />
                <text
                  x="110"
                  y="114"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill="#2B2433"
                >
                  3 кл
                </text>
              </svg>
            </div>

            <button
              type="button"
              onClick={handleSpinWheel}
              disabled={isSpinning}
              className="tactile-btn px-6 py-3.5 rounded-2xl bg-[#5B4FE9] hover:bg-[#4338CA] border-2 border-[#3730A3] border-b-4 text-white text-sm font-extrabold inline-flex items-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              <RotateCw
                className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{isSpinning ? 'Колесо крутится...' : 'Крутить колесо!'}</span>
            </button>
          </div>

          <div className="space-y-4">
            {pickedMeta && pickedHero && pickedSkill ? (
              <div
                className={`rounded-3xl border-2 overflow-hidden ${TEXTBOOK_THEMES[pickedMeta.id].softSurface} ${TEXTBOOK_THEMES[pickedMeta.id].cardBorder}`}
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={SUBJECT_ART[pickedMeta.id].coverImage}
                    alt={SUBJECT_ART[pickedMeta.id].coverAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                  />
                  <span className="absolute bottom-3 left-4 font-display text-lg font-extrabold text-white">
                    {SUBJECT_ART[pickedMeta.id].islandName} · {pickedMeta.title}
                  </span>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <HeroAvatar hero={pickedHero} size="md" className="border-white" />
                    <div>
                      <p className="text-xs font-bold text-[#6E6578]">
                        {pickedHero.name} приглашает в тему:
                      </p>
                      <h2 className="font-display text-lg font-extrabold text-[#2B2433]">
                        {pickedSkill.title}
                      </h2>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenSubject(pickedMeta.id, pickedSkill.id)}
                    className={`tactile-btn w-full py-3.5 px-5 rounded-2xl border-2 border-b-4 text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer ${TEXTBOOK_THEMES[pickedMeta.id].primaryBtn}`}
                  >
                    <span>Открыть это задание</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-3xl border-2 border-dashed border-[#D8CEBE] bg-[#FCF8F0] space-y-2">
                <h2 className="font-display text-xl font-extrabold text-[#2B2433]">
                  Не знаешь, на какой остров отправиться?
                </h2>
                <p className="text-sm text-[#5C5366] leading-relaxed">
                  Нажми «Крутить колесо!» — оно случайно выберет цветной учебник и покажет
                  следующее интересное задание вместе с твоим героем.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 2: Illustrated Hero Memory Match */}
      {activeTab === 'memory' && (
        <section className="relative bg-[#FFFDF9] border-2 border-[#A7F3D0] rounded-3xl p-6 md:p-8 space-y-6 overflow-hidden">
          <CelebrationBurst triggerKey={memoryWinBurst} />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl md:text-2xl font-extrabold text-[#2B2433]">
                Мемори с героями — найди все 6 пар напарников!
              </h2>
              <p className="text-xs sm:text-sm text-[#5C5366]">
                Открывай по две карточки, запоминай, кто где спрятался, и собирай всю команду без спешки.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-extrabold text-[#047857] tabular-nums">
                Найдено пар: {matchedHeroes.length} из {HERO_LIST.length} · Ходов: {memoryMoves}
              </span>
              <button
                type="button"
                onClick={handleResetMemory}
                className="tactile-btn px-4 py-2 rounded-xl bg-[#EAFBF1] border-2 border-[#6EE7B7] border-b-4 text-[#065F46] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Перемешать</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
            {memoryDeck.map((card) => {
              const hero = HEROES[card.heroId];
              const isMatched = matchedHeroes.includes(card.heroId);
              const isOpen = isMatched || openCards.includes(card.uid);

              return (
                <button
                  key={card.uid}
                  type="button"
                  onClick={() => handleFlipMemoryCard(card)}
                  aria-label={isOpen ? hero.name : 'Закрытая карточка героя'}
                  className={`aspect-square rounded-3xl border-2 border-b-4 p-2 sm:p-3 flex flex-col items-center justify-center gap-1.5 transition-transform cursor-pointer ${
                    isMatched
                      ? 'bg-[#E9FBF2] border-[#10B981] scale-[0.98]'
                      : isOpen
                      ? 'bg-white border-[#0284C7] hero-pop shadow-sm'
                      : 'bg-gradient-to-br from-[#0284C7] to-[#5B4FE9] border-[#3730A3] hover:-translate-y-1 shadow-sm'
                  }`}
                >
                  {isOpen ? (
                    <>
                      <img
                        src={hero.imagePath}
                        alt={hero.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-white shadow-xs"
                      />
                      <span className="text-[11px] sm:text-xs font-extrabold text-[#2B2433] leading-tight text-center truncate w-full">
                        {hero.name.split(' ')[0]}
                      </span>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-white/95">
                      <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-[#FDE68A]" aria-hidden="true" />
                      <span className="text-[10px] font-extrabold opacity-90">Кто там?</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {matchedHeroes.length === HERO_LIST.length && (
            <div className="p-5 rounded-2xl bg-[#E9FBF2] border-2 border-[#6EE7B7] flex flex-wrap items-center justify-between gap-4 max-w-2xl mx-auto">
              <div className="space-y-0.5">
                <p className="font-display text-lg font-extrabold text-[#064E3B]">
                  Ура! Вся команда героев в сборе!
                </p>
                <p className="text-xs font-semibold text-[#065F46]">
                  Отличная память — ты нашёл все 6 пар за {memoryMoves} ходов!
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetMemory}
                className="tactile-btn px-5 py-2.5 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-xs font-extrabold cursor-pointer"
              >
                Сыграть ещё раз
              </button>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Interactive Storybook Postcard Studio */}
      {activeTab === 'postcard' && (
        <section className="bg-[#FFFDF9] border-2 border-[#FED7AA] rounded-3xl p-6 md:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="font-display text-xl md:text-2xl font-extrabold text-[#2B2433]">
                Собери свою открытку — нажимай на картинку, чтобы клеить наклейки!
              </h2>
              <p className="text-xs sm:text-sm text-[#5C5366]">
                Выбери сказочный фон, отметь героя или значок и нажимай в любое место картины.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlacedStamps((prev) => prev.slice(0, -1))}
                disabled={placedStamps.length === 0}
                className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#EAE1D2] border-b-4 bg-white text-[#4E4657] text-xs font-bold disabled:opacity-45 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Назад</span>
              </button>
              <button
                type="button"
                onClick={() => setPlacedStamps([])}
                disabled={placedStamps.length === 0}
                className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#FECDD3] border-b-4 bg-[#FFF1F4] text-[#9F1239] text-xs font-bold disabled:opacity-45 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Очистить</span>
              </button>
            </div>
          </div>

          {/* Backdrop selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-[#6E6578] mr-1">Фон открытки:</span>
            {POSTCARD_BACKDROPS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBackdropId(b.id)}
                className={`px-3 py-1.5 rounded-xl border-2 text-xs font-bold cursor-pointer transition-colors ${
                  backdropId === b.id
                    ? 'bg-[#EA580C] border-[#9A3412] text-white'
                    : 'bg-[#FCF8F0] border-[#EAE1D2] text-[#4E4657] hover:bg-white'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-5 items-start">
            {/* Interactive Postcard Canvas */}
            <div className="space-y-3">
              <div
                onClick={handleStampOnPostcard}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const stamp = POSTCARD_STAMPS[selectedStampIdx];
                    setPlacedStamps((prev) => [
                      ...prev.slice(-24),
                      {
                        id: Date.now() + Math.random(),
                        x: 20 + Math.random() * 60,
                        y: 25 + Math.random() * 50,
                        stamp,
                      },
                    ]);
                  }
                }}
                aria-label="Холст открытки — нажми, чтобы приклеить выбранную наклейку"
                className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border-4 border-[#FFFDF9] ring-2 ring-[#FED7AA] shadow-md cursor-crosshair select-none bg-[#FEF3C7]"
              >
                <img
                  src={currentBackdrop.image}
                  alt={currentBackdrop.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover pointer-events-none"
                />

                {placedStamps.map((item) => (
                  <div
                    key={item.id}
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                    className="stamp-pop pointer-events-none absolute"
                  >
                    {item.stamp.type === 'hero' ? (
                      <div className="p-1 rounded-2xl bg-white/95 shadow-md border-2 border-white">
                        <HeroAvatar
                          hero={HEROES[item.stamp.heroId]}
                          size="sm"
                          className="w-12 h-12 sm:w-14 sm:h-14 border-0"
                        />
                      </div>
                    ) : (
                      <StampGlyph icon={item.stamp.icon} />
                    )}
                  </div>
                ))}

                {/* Postcard Title Ribbon */}
                <div className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-center">
                  <span className="px-4 py-1.5 rounded-2xl bg-white/92 border border-[#EAE1D2] font-display text-xs sm:text-sm font-extrabold text-[#2B2433] shadow-sm">
                    {postcardTitle || 'Моя волшебная открытка!'}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="postcard-caption"
                  className="text-xs font-bold text-[#6E6578] whitespace-nowrap"
                >
                  Подпись:
                </label>
                <input
                  id="postcard-caption"
                  type="text"
                  maxLength={45}
                  value={postcardTitle}
                  onChange={(e) => setPostcardTitle(e.target.value)}
                  className="flex-1 px-3.5 py-2 rounded-xl border-2 border-[#EAE1D2] bg-[#FCF8F0] text-xs font-bold text-[#2B2433] focus:bg-white focus:outline-2 focus:outline-[#EA580C]"
                />
              </div>
            </div>

            {/* Stamp Palette */}
            <div className="p-4 rounded-3xl bg-[#FCF8F0] border-2 border-[#EAE1D2] space-y-3">
              <p className="text-xs font-extrabold text-[#2B2433]">
                Выбери наклейку ({placedStamps.length} на открытке):
              </p>
              <div className="grid grid-cols-3 gap-2">
                {POSTCARD_STAMPS.map((st, idx) => {
                  const isPicked = selectedStampIdx === idx;
                  return (
                    <button
                      key={`${st.type}-${st.label}`}
                      type="button"
                      onClick={() => setSelectedStampIdx(idx)}
                      className={`p-2 rounded-2xl border-2 flex flex-col items-center gap-1 transition-transform cursor-pointer ${
                        isPicked
                          ? 'bg-[#FFF6E5] border-[#EA580C] scale-105 shadow-xs'
                          : 'bg-white border-[#EAE1D2] hover:border-[#FDBA74]'
                      }`}
                    >
                      {st.type === 'hero' ? (
                        <HeroAvatar
                          hero={HEROES[st.heroId]}
                          size="sm"
                          className="w-10 h-10 border-white"
                        />
                      ) : (
                        <StampGlyph icon={st.icon} />
                      )}
                      <span className="text-[10px] font-extrabold text-[#2B2433] truncate w-full text-center">
                        {st.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: Interactive Berry Multiplication Garden */}
      {activeTab === 'berries' && (
        <section className="bg-[#FFFDF9] border-2 border-[#BAE6FD] rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl md:text-2xl font-extrabold text-[#2B2433]">
                Сад умножения — нажми на любую грядку или двигай ползунки
              </h2>
              <p className="text-xs sm:text-sm text-[#5C5366]">
                Умножение — это просто ровные ряды! Посмотри, сколько всего ягод в{' '}
                <strong className="text-[#075985]">{rows}</strong> рядах по{' '}
                <strong className="text-[#075985]">{cols}</strong> штук.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setQuizMode((v) => !v);
                  setGuessInput('');
                  setGuessStatus('idle');
                }}
                className={`tactile-btn px-4 py-2.5 rounded-2xl border-2 border-b-4 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer ${
                  quizMode
                    ? 'bg-[#EA580C] border-[#9A3412] text-white'
                    : 'bg-[#FFF7E6] border-[#FCD34D] text-[#7C2D12]'
                }`}
              >
                {quizMode ? (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{quizMode ? 'Показать ответ' : 'Режим загадки'}</span>
              </button>
              <button
                type="button"
                onClick={handleRandomBerryTask}
                className="tactile-btn px-4 py-2.5 rounded-2xl border-2 border-[#BAE6FD] border-b-4 bg-[#E8F6FF] text-[#075985] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Случайный пример</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
            <div className="p-4 sm:p-5 rounded-3xl bg-[#F4FAFF] border-2 border-[#BAE6FD] overflow-x-auto">
              <div className="grid grid-cols-10 gap-1.5 min-w-[280px] max-w-[440px] mx-auto">
                {Array.from({ length: 10 }).map((_, rIdx) =>
                  Array.from({ length: 10 }).map((__, cIdx) => {
                    const active = rIdx < rows && cIdx < cols;
                    return (
                      <button
                        key={`${rIdx}-${cIdx}`}
                        type="button"
                        onClick={() => {
                          setRows(rIdx + 1);
                          setCols(cIdx + 1);
                          setGuessInput('');
                          setGuessStatus('idle');
                        }}
                        aria-label={`${rIdx + 1} умножить на ${cIdx + 1}`}
                        className={`aspect-square rounded-xl border-2 flex items-center justify-center transition-transform cursor-pointer ${
                          active
                            ? 'bg-[#0284C7] border-[#075985] scale-100 shadow-xs'
                            : 'bg-white border-[#E0F2FE] hover:border-[#7DD3FC]'
                        }`}
                      >
                        {active && (
                          <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-[#FDE68A] border border-[#D97706] block" />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
              <p className="text-[11px] font-semibold text-[#5C5366] text-center mt-3">
                Нажми на любую клеточку сетки — она сразу выделит прямоугольник ягод!
              </p>
            </div>

            <div className="p-5 rounded-3xl bg-[#FCF8F0] border-2 border-[#EAE1D2] space-y-5">
              <div className="p-4 rounded-2xl bg-white border-2 border-[#BAE6FD] text-center space-y-1">
                <p className="text-xs font-bold text-[#6E6578]">Пример в картинке</p>
                <p className="font-mono text-3xl sm:text-4xl font-extrabold text-[#075985] tabular-nums">
                  {rows} × {cols} = {quizMode && guessStatus !== 'correct' ? '?' : product}
                </p>
                <p className="text-xs font-semibold text-[#5C5366]">
                  {rows} {rows === 1 ? 'ряд' : rows < 5 ? 'ряда' : 'рядов'} по {cols} ягод
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#2B2433] mb-1">
                    <label htmlFor="berry-rows">Рядов (сверху вниз)</label>
                    <span className="font-mono tabular-nums text-[#0284C7]">{rows}</span>
                  </div>
                  <input
                    id="berry-rows"
                    type="range"
                    min={1}
                    max={10}
                    value={rows}
                    onChange={(e) => {
                      setRows(Number(e.target.value));
                      setGuessInput('');
                      setGuessStatus('idle');
                    }}
                    className="w-full accent-[#0284C7] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-[#2B2433] mb-1">
                    <label htmlFor="berry-cols">Ягод в каждом ряду</label>
                    <span className="font-mono tabular-nums text-[#0284C7]">{cols}</span>
                  </div>
                  <input
                    id="berry-cols"
                    type="range"
                    min={1}
                    max={10}
                    value={cols}
                    onChange={(e) => {
                      setCols(Number(e.target.value));
                      setGuessInput('');
                      setGuessStatus('idle');
                    }}
                    className="w-full accent-[#0284C7] cursor-pointer"
                  />
                </div>
              </div>

              {quizMode && (
                <div className="pt-2 border-t border-[#EAE1D2] space-y-2.5">
                  <label
                    htmlFor="berry-guess"
                    className="block text-xs font-extrabold text-[#2B2433]"
                  >
                    Сколько всего ягод на грядке?
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="berry-guess"
                      type="number"
                      inputMode="numeric"
                      value={guessInput}
                      onChange={(e) => {
                        setGuessInput(e.target.value);
                        setGuessStatus('idle');
                      }}
                      placeholder="Введи число"
                      className="flex-1 px-3.5 py-2.5 rounded-xl border-2 border-[#D8CEBE] bg-white font-mono text-base font-bold text-[#2B2433] focus:outline-2 focus:outline-[#0284C7]"
                    />
                    <button
                      type="button"
                      onClick={handleCheckBerryGuess}
                      className="tactile-btn px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] border-2 border-[#075985] border-b-4 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Проверить
                    </button>
                  </div>

                  {guessStatus === 'correct' && (
                    <div className="p-3 rounded-xl bg-[#E9FBF2] border-2 border-[#6EE7B7] text-xs font-bold text-[#065F46] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        Точно! {rows} × {cols} = {product}. Попробуй следующий пример!
                      </span>
                    </div>
                  )}
                  {guessStatus === 'retry' && (
                    <div className="p-3 rounded-xl bg-[#FFF7E6] border-2 border-[#FCD34D] text-xs font-bold text-[#7C2D12]">
                      Хорошая попытка! Посчитай ещё раз по рядам: в одном ряду {cols}, а всего рядов{' '}
                      {rows}.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 5: Belarusian-Russian Flip Cards */}
      {activeTab === 'words' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#2B2433]">
                Беларускі сундучок — нажми на карточку, чтобы перевернуть
              </h2>
              <p className="text-xs text-[#5C5366]">
                Сравнивай, как красиво звучат слова по-белорусски и по-русски.
              </p>
            </div>
            <span className="text-xs font-extrabold text-[#E11D48] tabular-nums">
              Запомнил: {learnedIds.length} из {BEL_RU_CARDS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BEL_RU_CARDS.map((card) => {
              const isFlipped = flippedIds.includes(card.id);
              const isLearned = learnedIds.includes(card.id);

              return (
                <div
                  key={card.id}
                  className={`rounded-3xl border-2 bg-[#FFFDF9] p-5 flex flex-col justify-between gap-4 transition-all ${
                    isLearned
                      ? 'border-[#6EE7B7] bg-[#F1FCF6]'
                      : 'border-[#FECDD3] hover:border-[#FB7185]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFlipCard(card.id)}
                    className="text-left space-y-2.5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#6E6578]">
                      <span>{isFlipped ? 'По-русски' : 'Па-беларуску'}</span>
                      <span
                        className="font-extrabold"
                        style={{ color: card.accentHex }}
                      >
                        {isFlipped ? 'Перевернуть ↺' : `Секрет: ${card.belHighlight}`}
                      </span>
                    </div>

                    <p
                      className="font-display text-2xl font-extrabold"
                      style={{ color: isFlipped ? '#2B2433' : card.accentHex }}
                    >
                      {isFlipped ? card.ru : card.bel}
                    </p>

                    <p className="text-xs text-[#4E4657] leading-relaxed min-h-[36px]">
                      {isFlipped
                        ? `${card.bel} — это «${card.ru}». ${card.clue}`
                        : 'Нажми на карточку, чтобы узнать перевод и секрет слова'}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLearnedCard(card.id)}
                    className={`tactile-btn w-full py-2 px-3 rounded-xl border-2 border-b-4 text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      isLearned
                        ? 'bg-[#059669] border-[#065F46] text-white'
                        : 'bg-white border-[#EAE1D2] text-[#4E4657] hover:bg-[#FCF8F0]'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isLearned ? 'Запомнил!' : 'Отметить как знакомое'}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
