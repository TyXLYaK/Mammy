import type { SkillNode } from './types.ts';

/**
 * Граф знаний (Knowledge Graph) для 3 класса РБ (программа adu.by)
 * с привязкой к КТП и архитектурой зависимостей (prerequisites),
 * готовый к расширению на 1–11 классы и маппингу на ФГОС / ГОСО.
 */
export const KNOWLEDGE_GRAPH: SkillNode[] = [
  // МАТЕМАТИКА (140 ч/год)
  {
    id: 'math-place-value-1000',
    subject: 'math',
    grade: 3,
    title: 'Трёхзначные числа до 1000 и разряды',
    ktpCode: 'КТП РБ · 3 кл. · Раздел «Нумерация»',
    prerequisites: [],
    engineType: 'cpa-blocks',
    discoveryTitle: 'Как устроены разряды до 1000',
    discoveryRule:
      'Любое трёхзначное число состоит из сотен, десятков и единиц. 10 единиц образуют 1 десяток, а 10 десятков — 1 сотню.',
    discoveryExample: '342 = 3 сотни + 4 десятка + 2 единицы (300 + 40 + 2).',
  },
  {
    id: 'math-division-remainder',
    subject: 'math',
    grade: 3,
    title: 'Деление с остатком (остаток < делителя)',
    ktpCode: 'КТП РБ · 3 кл. · Внетабличное деление',
    prerequisites: ['math-place-value-1000'],
    engineType: 'cpa-remainder',
    discoveryTitle: 'Главный закон остатка',
    discoveryRule:
      'При делении с остатком остаток ВСЕГДА должен быть меньше делителя. Если остаток больше или равен делителю, значит можно раздать ещё по одной части!',
    discoveryExample: '17 : 5 = 3 (ост. 2), потому что 2 < 5.',
  },
  {
    id: 'math-fractions-bars',
    subject: 'math',
    grade: 3,
    title: 'Доли величины и задачи с долями',
    ktpCode: 'КТП РБ · 3 кл. · Величины и доли',
    prerequisites: ['math-division-remainder'],
    engineType: 'cpa-fractions',
    discoveryTitle: 'Чем больше частей, тем меньше каждая доля',
    discoveryRule:
      'Когда целую ленту делят на большее число равных частей, каждая доля становится короче. Чтобы найти долю числа, целое делят на количество частей.',
    discoveryExample: '1/3 ленты больше, чем 1/6 той же ленты; 1/4 от 24 см = 24 : 4 = 6 см.',
  },
  {
    id: 'math-area-paletka',
    subject: 'math',
    grade: 3,
    title: 'Измерение площади палеткой',
    ktpCode: 'КТП РБ · 3 кл. · Геометрические фигуры',
    prerequisites: ['math-fractions-bars'],
    engineType: 'cpa-paletka',
    discoveryTitle: 'Формула палетки для неровных фигур',
    discoveryRule:
      'Считаем количество целых квадратных сантиметров внутри фигуры и прибавляем половину количества неполных клеток (каждые 2 неполные ≈ 1 целая).',
    discoveryExample: '6 целых клеток + 4 половинки (4 : 2 = 2) = 8 см².',
  },
  {
    id: 'math-division-remainder-2',
    subject: 'math',
    grade: 3,
    title: 'Деление с остатком в лесных задачах (23 : 4)',
    ktpCode: 'КТП РБ · 3 кл. · Внетабличное деление (практика)',
    prerequisites: ['math-division-remainder'],
    engineType: 'cpa-remainder',
    discoveryTitle: 'Проверка деления с остатком умножением',
    discoveryRule:
      'Чтобы проверить деление с остатком, умножаем частное на делитель и прибавляем остаток — должно получиться делимое, а остаток всегда меньше делителя!',
    discoveryExample: '23 : 4 = 5 (ост. 3). Проверка: 5 × 4 + 3 = 23, и 3 < 4.',
  },

  // РУССКИЙ ЯЗЫК (87 ч/год)
  {
    id: 'rus-ne-verbs-baskets',
    subject: 'russian',
    grade: 3,
    title: 'Частица «не» с глаголами vs приставки',
    ktpCode: 'КТП РБ · 3 кл. · Части речи',
    prerequisites: [],
    engineType: 'two-baskets',
    discoveryTitle: 'Когда «не» живёт отдельно',
    discoveryRule:
      'Частица «не» с глаголами почти всегда пишется раздельно (не читал, не пошёл). Слитно пишутся только глаголы, которые без «не» не употребляются (ненавидеть, негодовать), и существительные с приставкой не-.',
    discoveryExample: 'не спешит (раздельно), но: ненавидеть (без «не» не бывает).',
  },
  {
    id: 'rus-morpheme-builder',
    subject: 'russian',
    grade: 3,
    title: 'Состав слова: приставка, корень, суффикс, окончание',
    ktpCode: 'КТП РБ · 3 кл. · Состав слова',
    prerequisites: ['rus-ne-verbs-baskets'],
    engineType: 'morpheme-builder',
    discoveryTitle: 'Алгоритм разбора слова',
    discoveryRule:
      'Разбор начинаем с окончания (изменяем форму слова), затем находим основу, подбираем однокоренные слова для корня и отделяем приставку с суффиксом.',
    discoveryExample: 'при-школь-н-ый: окончание -ый, корень -школь-, приставка при-, суффикс -н-.',
  },
  {
    id: 'rus-unstressed-vowel-trap',
    subject: 'russian',
    grade: 3,
    title: 'Безударные гласные в корне без ловушек',
    ktpCode: 'КТП РБ · 3 кл. · Орфограммы корня',
    prerequisites: ['rus-morpheme-builder'],
    engineType: 'checker-trap',
    discoveryTitle: 'Проверочное слово-фонарик',
    discoveryRule:
      'Проверочным может быть только родственное слово, где проверяемый гласный звук стоит строго ПОД УДАРЕНИЕМ. Однокоренное слово с безударным гласным — ловушка!',
    discoveryExample: 'с_сна → со́сны (проверочное), а «сосновый» — ловушка, там тоже безударная.',
  },
  {
    id: 'rus-preposition-vs-prefix',
    subject: 'russian',
    grade: 3,
    title: 'Предлог или приставка: секрет вставного слова',
    ktpCode: 'КТП РБ · 3 кл. · Части слова и предлоги',
    prerequisites: ['rus-morpheme-builder'],
    engineType: 'two-baskets',
    discoveryTitle: 'Как отличить предлог от приставки',
    discoveryRule:
      'Предлог — это отдельное слово, между ним и словом можно вставить другое слово (по широкой дороге). Приставка — часть слова, вставить внутрь слово нельзя (побежал), и перед глаголами предлогов не бывает!',
    discoveryExample: 'по (лесной) дороге — предлог (раздельно), но: побежал — приставка (слитно).',
  },
  {
    id: 'rus-paired-consonant-trap',
    subject: 'russian',
    grade: 3,
    title: 'Парные согласные на конце слова (б/п, д/т, ж/ш)',
    ktpCode: 'КТП РБ · 3 кл. · Орфограммы корня',
    prerequisites: ['rus-unstressed-vowel-trap'],
    engineType: 'checker-trap',
    discoveryTitle: 'Как услышать хитрую парную согласную',
    discoveryRule:
      'Чтобы проверить парную согласную на конце слова, измени слово так, чтобы после этой согласной стоял гласный звук (один → много: дуб → дубы, сугроб → сугробы).',
    discoveryExample: 'ду[п] → дубы (слышим чётко «б», пишем «дуб»).',
  },

  // БЕЛАРУСКАЯ МОВА (87 ч/год)
  {
    id: 'bel-u-neskladovae',
    subject: 'belarusian',
    grade: 3,
    title: 'Літара «ў» (у нескладовае) пасля галосных',
    ktpCode: 'КТП РБ · 3 кл. · Гукі і літары',
    prerequisites: [],
    engineType: 'contrastive-pair',
    discoveryTitle: 'Правіла літары «ў»',
    discoveryRule:
      'У беларускай мове пасля галоснай гук [у] скарачаецца і ператвараецца ў «ў» (настаўнік, воўк, поўдзень). На пачатку слова пасля зычнага або паўзы пішацца звычайная «у».',
    discoveryExample: 'волк (RU) ↔ воўк (BY), учитель (RU) ↔ настаўнік (BY).',
  },
  {
    id: 'bel-dzekanne-shypiachyja',
    subject: 'belarusian',
    grade: 3,
    title: 'Дзеканне, цеканне і цвёрдыя шыпячыя (жы, шы, ча)',
    ktpCode: 'КТП РБ · 3 кл. · Зычныя гукі',
    prerequisites: ['bel-u-neskladovae'],
    engineType: 'contrastive-pair',
    discoveryTitle: 'Цвёрдыя шыпячыя і мяккія «дз/ц»',
    discoveryRule:
      'Шыпячыя ж, ш, ч, ц заўсёды цвёрдыя: пішам «жы», «шы», «ча» (жыццё, машына, чаравікі). А мяккія [д’] і [ц’] пераходзяць у «дз» і «ц» (дзень, ціхі).',
    discoveryExample: 'жизнь (RU) ↔ жыццё (BY), день (RU) ↔ дзень (BY).',
  },
  {
    id: 'bel-gender-homonyms',
    subject: 'belarusian',
    grade: 3,
    title: 'Род слоў і міжмоўныя амонімы (сабака, качка, трус)',
    ktpCode: 'КТП РБ · 3 кл. · Назоўнік і слоўнік',
    prerequisites: ['bel-dzekanne-shypiachyja'],
    engineType: 'contrastive-pair',
    discoveryTitle: 'Пасткі паміж рускай і беларускай мовамі',
    discoveryRule:
      'Слова «сабака» па-беларуску — мужчынскага роду (мой белы сабака). А словы-амонімы маюць іншае значэнне: «качка» — гэта утка, «трус» — кролик.',
    discoveryExample: 'моя собака (RU, ж. р.) ↔ мой сабака (BY, м. р.).',
  },
  {
    id: 'bel-akanne-yakanne',
    subject: 'belarusian',
    grade: 3,
    title: 'Аканне і яканне: як чуем, так і пішам',
    ktpCode: 'КТП РБ · 3 кл. · Галосныя гукі',
    prerequisites: ['bel-u-neskladovae'],
    engineType: 'contrastive-pair',
    discoveryTitle: 'Правіла акання і якання',
    discoveryRule:
      'У беларускай мове без націску замест «о» пішацца «а» (горад, малако), а ў першым складзе перад націскам замест «е» і «ё» пішацца «я» (вясна, зямля).',
    discoveryExample: 'молоко (RU) ↔ малако (BY), весна (RU) ↔ вясна (BY).',
  },
  {
    id: 'bel-apostraf-rule',
    subject: 'belarusian',
    grade: 3,
    title: 'Апостраф (’) замест рускага мяккага знака',
    ktpCode: 'КТП РБ · 3 кл. · Раздзяляльныя знакі',
    prerequisites: ['bel-akanne-yakanne'],
    engineType: 'contrastive-pair',
    discoveryTitle: 'Калі ставіцца апостраф (’)',
    discoveryRule:
      'У беларускай мове апостраф пішацца пасля цвёрдых зычных перад галоснымі е, ё, ю, я, і (сям’я, аб’ява, вераб’і), каб гукі не зліваліся.',
    discoveryExample: 'семья (RU) ↔ сям’я (BY), воробьи (RU) ↔ вераб’і (BY).',
  },

  // АНГЛИЙСКИЙ ЯЗЫК (105 ч/год)
  {
    id: 'eng-have-got-fix',
    subject: 'english',
    grade: 3,
    title: 'Глагол have got / has got и артикли a / an',
    ktpCode: 'КТП РБ · 3 кл. · Семья и питомцы',
    prerequisites: [],
    engineType: 'phrase-forge',
    discoveryTitle: 'Когда ставим have got, а когда has got',
    discoveryRule:
      'С I, you, we, they используем «have got», а для he, she, it — «has got». Артикль «an» ставится перед гласным звуком (an apple), а «a» — перед согласным (a frog).',
    discoveryExample: 'I have got a green frog. / She has got an orange.',
  },
  {
    id: 'eng-phonics-a-sounds',
    subject: 'english',
    grade: 3,
    title: 'Letters & Sounds: короткий [æ] и алфавитный [eɪ]',
    ktpCode: 'КТП РБ · 3 кл. · Фонетика и чтение',
    prerequisites: ['eng-have-got-fix'],
    engineType: 'phonics-houses',
    discoveryTitle: 'Секрет немой буквы «e» на конце слова',
    discoveryRule:
      'В закрытом слоге буква «a» читается коротко [æ] (cat, bag). Но если в конце стоит немая «e», слог открывается, и «a» читается как в алфавите — [eɪ] (cake, plane)!',
    discoveryExample: 'cat [kæt] ↔ cake [keɪk].',
  },
  {
    id: 'eng-plural-can',
    subject: 'english',
    grade: 3,
    title: 'Конструктор фраз: can + глагол и множественное -s/-es',
    ktpCode: 'КТП РБ · 3 кл. · Животные и умения',
    prerequisites: ['eng-phonics-a-sounds'],
    engineType: 'phrase-forge',
    discoveryTitle: 'Окончание -es после шипящих и глагол can',
    discoveryRule:
      'После свистящих и шипящих (-s, -ss, -sh, -ch, -x) во множественном числе добавляем -es (box → boxes). А после «can» глагол остаётся в начальной форме без «to».',
    discoveryExample: 'Two foxes can jump over three boxes.',
  },
  {
    id: 'eng-phonics-i-sounds',
    subject: 'english',
    grade: 3,
    title: 'Домики буквы i: короткий [ɪ] и открытый [aɪ]',
    ktpCode: 'КТП РБ · 3 кл. · Фонетика и правила чтения',
    prerequisites: ['eng-phonics-a-sounds'],
    engineType: 'phonics-houses',
    discoveryTitle: 'Как читается буква «i» в закрытом и открытом слоге',
    discoveryRule:
      'В закрытом слоге буква «i» читается коротко [ɪ] (pig, milk, six). А если в конце слова стоит немая «e», буква «i» читается как в алфавите — [aɪ] (bike, kite, nine)!',
    discoveryExample: 'pig [pɪg] ↔ bike [baɪk], six ↔ nine.',
  },
  {
    id: 'eng-to-be-friends',
    subject: 'english',
    grade: 3,
    title: 'Глаголы am / is / are: рассказ о друге и семье',
    ktpCode: 'КТП РБ · 3 кл. · Знакомство и возраст',
    prerequisites: ['eng-have-got-fix'],
    engineType: 'phrase-forge',
    discoveryTitle: 'С кем дружат am, is и are',
    discoveryRule:
      'Глагол «am» дружит только с «I» (I am eight). Глагол «is» — для одного человека или предмета (he / she / it / my brother is). А «are» — для множественного числа и «you» (we / they / you are).',
    discoveryExample: 'I am nine. My little brother is seven. We are friends.',
  },

  // ЧЕЛОВЕК И МИР (35 ч/год)
  {
    id: 'world-bog-ecosystem',
    subject: 'world',
    grade: 3,
    title: 'Экосистема Беларуси: Верховое болото',
    ktpCode: 'КТП РБ · 3 кл. · Природные сообщества',
    prerequisites: [],
    engineType: 'poe-simulator',
    discoveryTitle: 'Почему болото — природный фильтр и дом для клюквы',
    discoveryRule:
      'Верховое болото держит влагу как губка благодаря мху сфагнуму. При достаточном уровне воды на нём растёт клюква и гнездятся журавли, а осушение разрушает торфяной слой.',
    discoveryExample: 'Оптимальная влажность торфа: 70–85% сохраняет мох сфагнум и ягоды.',
  },
  {
    id: 'world-compass-orientation',
    subject: 'world',
    grade: 3,
    title: 'Ориентирование по компасу и полуденному солнцу',
    ktpCode: 'КТП РБ · 3 кл. · План и карта',
    prerequisites: ['world-bog-ecosystem'],
    engineType: 'poe-simulator',
    discoveryTitle: 'Как найти север, если знаешь положение солнца в полдень',
    discoveryRule:
      'В Беларуси в полдень (около 13:00) солнце находится на ЮГЕ, поэтому тень падает строго на СЕВЕР. Если встать спиной к солнцу в полдень: впереди — север, справа — восток, слева — запад.',
    discoveryExample: 'Азимут 0° / 360° — Север (N), 90° — Восток (E), 180° — Юг (S), 270° — Запад (W).',
  },
  {
    id: 'world-eye-hygiene',
    subject: 'world',
    grade: 3,
    title: 'Органы чувств: зрение и гигиена чтения',
    ktpCode: 'КТП РБ · 3 кл. · Человек и здоровье',
    prerequisites: ['world-compass-orientation'],
    engineType: 'poe-simulator',
    discoveryTitle: 'Правило расстояния 30–35 см и бокового света',
    discoveryRule:
      'Когда книга находится ближе 25 см от глаз, мышцы хрусталика перенапрягаются. Безопасная дистанция для чтения в 3 классе — 30–35 см при достаточном освещении.',
    discoveryExample: 'Дистанция 32 см + свет слева (для правши) сохраняет остроту зрения.',
  },
  {
    id: 'world-water-cycle',
    subject: 'world',
    grade: 3,
    title: 'Круговорот воды: от капли до дождевого облака',
    ktpCode: 'КТП РБ · 3 кл. · Вода в природе',
    prerequisites: ['world-bog-ecosystem'],
    engineType: 'poe-simulator',
    discoveryTitle: 'Как солнце запускает путешествие воды по кругу',
    discoveryRule:
      'Тёплые солнечные лучи нагревают воду в озёрах и реках — она испаряется, поднимается вверх, охлаждается и собирается в облака, а затем возвращается дождём на землю.',
    discoveryExample: 'Озеро (18–26 °C) → тёплый пар → облако → дождь питает реки и леса.',
  },
  {
    id: 'world-forest-layers',
    subject: 'world',
    grade: 3,
    title: 'Этажи белорусского леса: свет для черники и мха',
    ktpCode: 'КТП РБ · 3 кл. · Лес — природное сообщество',
    prerequisites: ['world-water-cycle'],
    engineType: 'poe-simulator',
    discoveryTitle: 'Почему растения в лесу живут «этажами»',
    discoveryRule:
      'В смешанном лесу высокие сосны и берёзы образуют верхний этаж, ниже растут кустарники (орешник, малина), а внизу в полутени — черника, папоротник и мох. Всем хватает света и влаги!',
    discoveryExample: 'Умеренный свет под кронами (45–65%) идеален для черничника и лесных трав.',
  },
];

export const FUTURE_GRADES_ROADMAP = [
  {
    tier: '1–4 классы (Начальная школа)',
    uiProfile: 'Тёплый крупный UI, наглядные схемы и блоки CPA, герой-напарник.',
    subjects: 'Математика, Русский, Беларуская мова, Английский, Человек и мир',
    status: 'Активно в MVP (3 класс РБ)',
  },
  {
    tier: '5–7 классы (Базовая школа)',
    uiProfile: 'Сдержанный трекер тем, лабораторные симуляции физики/биологии, граф навыков.',
    subjects: 'Алгебра/Математика, История Беларуси, Биология, География, Языки',
    status: 'Архитектура JSON-движков готова',
  },
  {
    tier: '8–11 классы (Подготовка к ЦЭ / ЦТ)',
    uiProfile: 'Минималистичный фокус-режим, разбор ошибок без воды, адаптивный план повторения.',
    subjects: 'Физика, Химия, Алгебра, Геометрия, Обществоведение, Подготовка к ЦЭ',
    status: 'Слои Knowledge Graph заложены',
  },
];
