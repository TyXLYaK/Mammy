import type { SubjectId } from './types';

export const WORLD_MAP_ART =
  '/src/assets/images/world_map_hero_banner_1796310120316.jpg';

export interface SubjectArtSpec {
  coverImage: string;
  coverAlt: string;
  islandName: string;
  islandBlurb: string;
  mapX: number; // percentage on 16:9 world map
  mapY: number; // percentage on 16:9 world map
  funFact: string;
}

export const SUBJECT_ART: Record<SubjectId, SubjectArtSpec> = {
  math: {
    coverImage: '/src/assets/images/book_cover_math_1796310120727.jpg',
    coverAlt: 'Иллюстрация учебника Математики: кубики, банка с печеньем, линейка и кусочек пирога на лугу',
    islandName: 'Замок Чисел',
    islandBlurb: 'Собираем сотни из мелков, делим печенье по тарелкам и измеряем фигуры палеткой.',
    mapX: 16,
    mapY: 39,
    funFact: 'Знаешь ли ты? Остаток при делении всегда-всегда меньше делителя — как лишнее печенье в банке!',
  },
  russian: {
    coverImage: '/src/assets/images/book_cover_russian_1796310120614.jpg',
    coverAlt: 'Иллюстрация учебника Русского языка: фиолетовый паровозик везёт вагончики с книгами и лупой',
    islandName: 'Станция Слов',
    islandBlurb: 'Собираем слово-поезд из морфем, проверяем гласные лупой и различаем предлоги.',
    mapX: 35,
    mapY: 62,
    funFact: 'Секрет детектива: между предлогом и словом легко вставить другое слово — например, «в (большой) лес»!',
  },
  belarusian: {
    coverImage: '/src/assets/images/book_cover_belarusian_1796310121272.jpg',
    coverAlt: 'Иллюстрация Беларускай мовы: васильковое поле, золотая пшеница, хатка и бусел на крыше',
    islandName: 'Луг Васількоў',
    islandBlurb: 'Ловим волшебную літару «ў», замечаем дзеканне и цеканне вместе с Буслікам.',
    mapX: 58,
    mapY: 31,
    funFact: 'Цікавы факт: літара «ў» (у нескладовае) ёсць толькі ў беларускім алфавіце — у Полацку ёй нават паставілі помнік!',
  },
  english: {
    coverImage: '/src/assets/images/book_cover_english_1796310121364.jpg',
    coverAlt: 'Иллюстрация Английского языка: уютный рыжий домик с синей дверью, флажками и птичкой',
    islandName: 'Домик Историй',
    islandBlurb: 'Расселяем гласные по открытым и закрытым домикам и помогаем Кеше чинить фразы.',
    mapX: 67,
    mapY: 74,
    funFact: 'Секрет Кеши: немая буква «e» в конце слова — как волшебная палочка, она открывает домик гласной!',
  },
  world: {
    coverImage: '/src/assets/images/book_cover_world_1796310123945.jpg',
    coverAlt: 'Иллюстрация Человек и мир: деревянная экотропа в лесу, клюква, ёжик, бабочки и компас',
    islandName: 'Тропа Природы',
    islandBlurb: 'Проводим живые опыты на болоте Ельня, ориентируемся по солнцу и бережём зрение.',
    mapX: 86,
    mapY: 43,
    funFact: 'Тайна природы: белорусские болота называют «лёгкими Европы» — они очищают воздух и хранят чистую воду!',
  },
};
