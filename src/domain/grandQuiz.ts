import type { SubjectId } from './types';

export interface GrandQuizQuestion {
  id: string;
  subject: SubjectId;
  relatedSkillId: string;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export const GRAND_QUIZ_QUESTIONS: GrandQuizQuestion[] = [
  // МАТЕМАТИКА (3)
  {
    id: 'gq-math-1',
    subject: 'math',
    relatedSkillId: 'math-place-value-1000',
    question: 'Какое число состоит из 5 сотен, 0 десятков и 8 единиц?',
    options: ['580', '508', '805', '58'],
    correctIndex: 1,
    hint: 'Поставь сотни на первое место, десятки (0) — в середину, а единицы — в самый конец.',
    explanation: '500 + 0 + 8 = 508! Ноль в середине бережёт пустой столбик десятков.',
  },
  {
    id: 'gq-math-2',
    subject: 'math',
    relatedSkillId: 'math-division-remainder',
    question: 'Какой остаток НЕ МОЖЕТ получиться, если делить число на 6?',
    options: ['1', '3', '5', '6'],
    correctIndex: 3,
    hint: 'Вспомни главный закон: остаток всегда меньше числа, на которое делим!',
    explanation: 'Остаток 6 получиться не может — если осталось 6, их можно раздать ещё по одному!',
  },
  {
    id: 'gq-math-3',
    subject: 'math',
    relatedSkillId: 'math-fractions-bars',
    question: 'Ленту длиной 36 см разделили на 4 равные доли. Чему равна одна такая доля?',
    options: ['6 см', '8 см', '9 см', '12 см'],
    correctIndex: 2,
    hint: 'Раздели всю длину ленты (36 см) поровну на 4 части.',
    explanation: '36 : 4 = 9 см — длина одной четвёртой доли ленты.',
  },

  // РУССКИЙ ЯЗЫК (3)
  {
    id: 'gq-rus-1',
    subject: 'russian',
    relatedSkillId: 'rus-ne-verbs-baskets',
    question: 'В каком варианте «не» пишется РАЗДЕЛЬНО?',
    options: ['(не) навидит', '(не) годует', '(не) рисует', '(не) правда'],
    correctIndex: 2,
    hint: 'Закрой «не» ладошкой: если остался обычный глагол-действие — пишем раздельно!',
    explanation: '«Не рисует» — это глагол действия, поэтому частица «не» живёт отдельно.',
  },
  {
    id: 'gq-rus-2',
    subject: 'russian',
    relatedSkillId: 'rus-preposition-vs-prefix',
    question: 'Найди слово, где «по» — это ПРЕДЛОГ (пишется раздельно):',
    options: ['(по) бежал', '(по) строил', '(по) тропинке', '(по) дарил'],
    correctIndex: 2,
    hint: 'Попробуй вставить слово «узкой» или «лесной» между «по» и словом!',
    explanation: '«По (узкой) тропинке» — слово легко вставляется, значит «по» — предлог.',
  },
  {
    id: 'gq-rus-3',
    subject: 'russian',
    relatedSkillId: 'rus-paired-consonant-trap',
    question: 'Какое слово лучше всего проверит парную согласную на конце слова «сугро_»?',
    options: ['сугробчик', 'сугробы', 'снежный', 'сугробный'],
    correctIndex: 1,
    hint: 'После спорной буквы сразу должен стоять гласный звук!',
    explanation: 'В слове «сугробы» после «б» стоит гласный «ы» — звук слышен чётко и без ловушек.',
  },

  // БЕЛАРУСКАЯ МОВА (3)
  {
    id: 'gq-bel-1',
    subject: 'belarusian',
    relatedSkillId: 'bel-u-neskladovae',
    question: 'У якім беларускім слове правільна напісана літара «ў»?',
    options: ['воўк', 'ўрок', 'ўсмешка', 'стоўл'],
    correctIndex: 0,
    hint: 'Літара «ў» жыве пасля галоснай літары (напрыклад, пасля «о» ці «а»).',
    explanation: '«Воўк»! Пасля галоснай «о» пішам «ў», а ў пачатку слова пасля паўзы — звычайную «у».',
  },
  {
    id: 'gq-bel-2',
    subject: 'belarusian',
    relatedSkillId: 'bel-akanne-yakanne',
    question: 'Як правільна напісаць па-беларуску слова «весна»?',
    options: ['весна', 'вясна', 'вісна', 'вёсна'],
    correctIndex: 1,
    hint: 'У першым складзе перад націскам у беларускай мове працуе яканне!',
    explanation: 'Правільна — «вясна»! Перад націскам замест рускага «е» пішам «я».',
  },
  {
    id: 'gq-bel-3',
    subject: 'belarusian',
    relatedSkillId: 'bel-gender-homonyms',
    question: 'Хто такі «трус» па-беларуску?',
    options: ['Баязлівец', 'Кролік', 'Вожык', 'Заяц'],
    correctIndex: 1,
    hint: 'Гэта пухнаты звярок з доўгімі вушамі, які вельмі любіць моркву!',
    explanation: 'Па-беларуску «трус» — гэта кролік, а «качка» — гэта утка!',
  },

  // АНГЛИЙСКИЙ ЯЗЫК (3)
  {
    id: 'gq-eng-1',
    subject: 'english',
    relatedSkillId: 'eng-phonics-a-sounds',
    question: 'В каком слове буква «a» читается длинно, как в алфавите [eɪ]?',
    options: ['cat', 'bag', 'cake', 'hat'],
    correctIndex: 2,
    hint: 'Поищи волшебную немую букву «e» на самом конце слова!',
    explanation: 'В слове «cake» немая «e» в конце открывает слог, и «a» читается как [eɪ]!',
  },
  {
    id: 'gq-eng-2',
    subject: 'english',
    relatedSkillId: 'eng-have-got-fix',
    question: 'Выбери правильную фразу про девочку Аню: «У неё есть котёнок».',
    options: [
      'She have got a kitten.',
      'She has got a kitten.',
      'She has got an kitten.',
      'She is got a kitten.',
    ],
    correctIndex: 1,
    hint: 'С местоимениями he / she / it всегда дружит «has got», а перед согласным [k] ставим «a».',
    explanation: '«She has got a kitten» — и «has got» для she, и артикль «a» перед «kitten» на месте!',
  },
  {
    id: 'gq-eng-3',
    subject: 'english',
    relatedSkillId: 'eng-to-be-friends',
    question: 'Какое слово пропущено: «We ___ good friends»?',
    options: ['am', 'is', 'are', 'has'],
    correctIndex: 2,
    hint: '«We» означает «мы» — это несколько человек (множественное число).',
    explanation: 'Для «we», «they» и «you» всегда выбираем глагол «are»: We are good friends!',
  },

  // ЧЕЛОВЕК И МИР (3)
  {
    id: 'gq-world-1',
    subject: 'world',
    relatedSkillId: 'world-compass-orientation',
    question: 'В полдень в Беларуси ты встал спиной к солнцу. Куда показывает твоя тень впереди?',
    options: ['На Юг', 'На Север', 'На Запад', 'На Восток'],
    correctIndex: 1,
    hint: 'Вспомни: в полдень солнце светит с южной стороны, а тень всегда падает в противоположную!',
    explanation: 'Тень в полдень указывает строго на Север, а солнце остаётся на Юге за спиной.',
  },
  {
    id: 'gq-world-2',
    subject: 'world',
    relatedSkillId: 'world-bog-ecosystem',
    question: 'Какое растение держит воду на белорусском болоте как мягкая природная губка?',
    options: ['Мох сфагнум', 'Одуванчик', 'Кактус', 'Берёза'],
    correctIndex: 0,
    hint: 'Это пушистый болотный мох, рядом с которым растёт красная клюква.',
    explanation: 'Мох сфагнум впитывает огромное количество воды и очищает её для рек Беларуси!',
  },
  {
    id: 'gq-world-3',
    subject: 'world',
    relatedSkillId: 'world-eye-hygiene',
    question: 'Какое расстояние от глаз до учебника самое полезное для зрения в 3 классе?',
    options: ['10–15 см', '30–35 см (расстояние локтя)', '70–80 см', 'Расстояние не важно'],
    correctIndex: 1,
    hint: 'Попробуй упереться локтем в стол и коснуться пальцами виска — вот столько сантиметров!',
    explanation: '30–35 см при хорошем освещении позволяют глазам читать легко и без усталости.',
  },
];

export interface DailyRiddle {
  id: string;
  subject: SubjectId;
  question: string;
  options: string[];
  correctIndex: number;
  fact: string;
}

export const DAILY_RIDDLES: DailyRiddle[] = [
  {
    id: 'rid-1',
    subject: 'math',
    question: 'У 3 котят и 2 цыплят сколько всего лапок?',
    options: ['10 лапок', '14 лапок', '16 лапок'],
    correctIndex: 2,
    fact: '3 × 4 = 12 лапок у котят и 2 × 2 = 4 лапки у цыплят. Вместе 16!',
  },
  {
    id: 'rid-2',
    subject: 'belarusian',
    question: 'Што такое «вясёлка» па-беларуску?',
    options: ['Веселье', 'Радуга', 'Весна'],
    correctIndex: 1,
    fact: '«Вясёлка» — гэта рознакаляровая вясёлая дуга пасля летняга дожджыку!',
  },
  {
    id: 'rid-3',
    subject: 'russian',
    question: 'В каком слове спряталось ровно 4 слога?',
    options: ['велосипед', 'самолёт', 'берёза'],
    correctIndex: 0,
    fact: 'ве-ло-си-пед — 4 гласные буквы, значит ровно 4 слога!',
  },
  {
    id: 'rid-4',
    subject: 'english',
    question: 'Как по-английски сказать «рыжая лисичка»?',
    options: ['a red fox', 'a green frog', 'a big box'],
    correctIndex: 0,
    fact: 'Лису в английском называют «red fox», хотя по-русски она рыжая!',
  },
  {
    id: 'rid-5',
    subject: 'world',
    question: 'Какая ягода любит расти на верховых болотах Беларуси?',
    options: ['Арбуз', 'Клюква', 'Банан'],
    correctIndex: 1,
    fact: 'Ярко-красная клюква спеет на кочках мха сфагнума прямо до самой зимы!',
  },
];
