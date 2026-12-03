import type { SubjectId } from './types';

export interface TextbookPalette {
  id: SubjectId;
  bookLabel: string;
  coverHex: string;
  coverDarkHex: string;
  ribbonHex: string;
  // Cover & dashboard card surfaces
  cardBorder: string;
  cardHoverBorder: string;
  coverBg: string;
  coverBandBg: string;
  coverTitleText: string;
  accentText: string;
  // Workspace textbook spread atmosphere
  pageTintBg: string;
  stageBorder: string;
  notebookBgStyle: 'math-grid' | 'lined-rus' | 'ornament-bel' | 'sunny-eng' | 'meadow-world';
  // Interactive tactile buttons & active tabs (ZERO black!)
  primaryBtn: string;
  activeTab: string;
  softSurface: string;
  softBorder: string;
  topicDone: string;
  topicOpen: string;
  checkDotDone: string;
  focusRing: string;
}

/**
 * Цветовая система «Цветные учебники 3 класса РБ».
 * Каждый предмет имеет свою тёплую, узнаваемую палитру обложки и страниц —
 * без чёрного и мрачного тёмно-серого фона.
 */
export const TEXTBOOK_THEMES: Record<SubjectId, TextbookPalette> = {
  math: {
    id: 'math',
    bookLabel: 'Учебник · Математика 3',
    coverHex: '#0284C7',
    coverDarkHex: '#0369A1',
    ribbonHex: '#F59E0B',
    cardBorder: 'border-[#BAE6FD]',
    cardHoverBorder: 'hover:border-[#0284C7]',
    coverBg: 'bg-[#E8F6FF]',
    coverBandBg: 'bg-[#0284C7]',
    coverTitleText: 'text-[#0C4A6E]',
    accentText: 'text-[#0369A1]',
    pageTintBg: 'bg-[#F2F9FF]',
    stageBorder: 'border-[#BAE6FD]',
    notebookBgStyle: 'math-grid',
    primaryBtn:
      'bg-[#0284C7] hover:bg-[#0369A1] border-[#075985] text-white',
    activeTab:
      'bg-[#0284C7] border-[#075985] text-white',
    softSurface: 'bg-[#EFF8FF]',
    softBorder: 'border-[#BAE6FD]',
    topicDone: 'bg-[#E8F6FF] border-[#7DD3FC] text-[#0C4A6E]',
    topicOpen: 'bg-[#FCF9F3] border-[#EAE1D2] text-[#4E4657]',
    checkDotDone: 'bg-[#0284C7] text-white',
    focusRing: 'focus:outline-[#0284C7]',
  },
  russian: {
    id: 'russian',
    bookLabel: 'Учебник · Русский язык 3',
    coverHex: '#5B4FE9',
    coverDarkHex: '#4338CA',
    ribbonHex: '#F59E0B',
    cardBorder: 'border-[#C7D2FE]',
    cardHoverBorder: 'hover:border-[#5B4FE9]',
    coverBg: 'bg-[#EEF0FF]',
    coverBandBg: 'bg-[#5B4FE9]',
    coverTitleText: 'text-[#312E81]',
    accentText: 'text-[#4338CA]',
    pageTintBg: 'bg-[#F5F5FF]',
    stageBorder: 'border-[#C7D2FE]',
    notebookBgStyle: 'lined-rus',
    primaryBtn:
      'bg-[#5B4FE9] hover:bg-[#4338CA] border-[#3730A3] text-white',
    activeTab:
      'bg-[#5B4FE9] border-[#3730A3] text-white',
    softSurface: 'bg-[#EEF0FF]',
    softBorder: 'border-[#C7D2FE]',
    topicDone: 'bg-[#EEF0FF] border-[#A5B4FC] text-[#312E81]',
    topicOpen: 'bg-[#FCF9F3] border-[#EAE1D2] text-[#4E4657]',
    checkDotDone: 'bg-[#5B4FE9] text-white',
    focusRing: 'focus:outline-[#5B4FE9]',
  },
  belarusian: {
    id: 'belarusian',
    bookLabel: 'Падручнік · Беларуская мова 3',
    coverHex: '#E11D48',
    coverDarkHex: '#BE123C',
    ribbonHex: '#2563EB',
    cardBorder: 'border-[#FECDD3]',
    cardHoverBorder: 'hover:border-[#E11D48]',
    coverBg: 'bg-[#FFF0F3]',
    coverBandBg: 'bg-[#E11D48]',
    coverTitleText: 'text-[#881337]',
    accentText: 'text-[#BE123C]',
    pageTintBg: 'bg-[#FFF6F8]',
    stageBorder: 'border-[#FECDD3]',
    notebookBgStyle: 'ornament-bel',
    primaryBtn:
      'bg-[#E11D48] hover:bg-[#BE123C] border-[#9F1239] text-white',
    activeTab:
      'bg-[#E11D48] border-[#9F1239] text-white',
    softSurface: 'bg-[#FFF0F3]',
    softBorder: 'border-[#FECDD3]',
    topicDone: 'bg-[#FFF0F3] border-[#FDA4AF] text-[#881337]',
    topicOpen: 'bg-[#FCF9F3] border-[#EAE1D2] text-[#4E4657]',
    checkDotDone: 'bg-[#E11D48] text-white',
    focusRing: 'focus:outline-[#E11D48]',
  },
  english: {
    id: 'english',
    bookLabel: 'Textbook · English 3',
    coverHex: '#EA580C',
    coverDarkHex: '#C2410C',
    ribbonHex: '#0284C7',
    cardBorder: 'border-[#FDE68A]',
    cardHoverBorder: 'hover:border-[#EA580C]',
    coverBg: 'bg-[#FFF6E5]',
    coverBandBg: 'bg-[#EA580C]',
    coverTitleText: 'text-[#7C2D12]',
    accentText: 'text-[#C2410C]',
    pageTintBg: 'bg-[#FFF9ED]',
    stageBorder: 'border-[#FCD34D]',
    notebookBgStyle: 'sunny-eng',
    primaryBtn:
      'bg-[#EA580C] hover:bg-[#C2410C] border-[#9A3412] text-white',
    activeTab:
      'bg-[#EA580C] border-[#9A3412] text-white',
    softSurface: 'bg-[#FFF6E5]',
    softBorder: 'border-[#FDE68A]',
    topicDone: 'bg-[#FFF6E5] border-[#FDBA74] text-[#7C2D12]',
    topicOpen: 'bg-[#FCF9F3] border-[#EAE1D2] text-[#4E4657]',
    checkDotDone: 'bg-[#EA580C] text-white',
    focusRing: 'focus:outline-[#EA580C]',
  },
  world: {
    id: 'world',
    bookLabel: 'Учебник · Человек и мир 3',
    coverHex: '#059669',
    coverDarkHex: '#047857',
    ribbonHex: '#EAB308',
    cardBorder: 'border-[#A7F3D0]',
    cardHoverBorder: 'hover:border-[#059669]',
    coverBg: 'bg-[#E9FBF2]',
    coverBandBg: 'bg-[#059669]',
    coverTitleText: 'text-[#065F46]',
    accentText: 'text-[#047857]',
    pageTintBg: 'bg-[#F0FDF6]',
    stageBorder: 'border-[#A7F3D0]',
    notebookBgStyle: 'meadow-world',
    primaryBtn:
      'bg-[#059669] hover:bg-[#047857] border-[#065F46] text-white',
    activeTab:
      'bg-[#059669] border-[#065F46] text-white',
    softSurface: 'bg-[#E9FBF2]',
    softBorder: 'border-[#A7F3D0]',
    topicDone: 'bg-[#E9FBF2] border-[#6EE7B7] text-[#065F46]',
    topicOpen: 'bg-[#FCF9F3] border-[#EAE1D2] text-[#4E4657]',
    checkDotDone: 'bg-[#059669] text-white',
    focusRing: 'focus:outline-[#059669]',
  },
};

export function getTextbookTheme(subjectId: SubjectId): TextbookPalette {
  return TEXTBOOK_THEMES[subjectId] ?? TEXTBOOK_THEMES.math;
}
