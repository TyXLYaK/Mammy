# Атлас Знаний — Единый документ (Промпт + Файлы проекта)

Этот документ содержит:
1. Готовый подробный промпт для разработки / доработки приложения.
2. Полный список файлов и картинок, которые сейчас есть в проекте.
3. Исходный код всех 27 текстовых файлов проекта в одном месте.

---

## 1. Готовый промпт

```text
Ты — ведущий продуктовый архитектор, EdTech-методист и Senior Full-Stack разработчик (React, TypeScript, Tailwind CSS, Express). Спроектируй и создай интерактивное образовательное веб-приложение «Атлас Знаний» для ученика 3 класса белорусской школы (8–9 лет) с заложенной архитектурой для масштабирования на 1–11 классы и коммерческой модели (семейная подписка B2C и кабинет для учителей/репетиторов).

1. ФИЛОСОФИЯ И ЖЁСТКИЕ ОГРАНИЧЕНИЯ
- Цель — развивать искренний интерес к учёбе и самостоятельное понимание через наглядные мини-игры, а не выдавать готовые ответы или сухие тесты.
- БЕЗ ИИ и БЕЗ озвучки: никаких LLM/API-чатов, полей «спроси что угодно» и никакой роботизированной голосовой озвучки. Вся логика и подсказки работают быстро и детерминированно по программе РБ.
- БЕЗ давления: никаких таймеров, «потери жизней», оценок, штрафов, глобальных рейтингов и «стриков» с выгоранием. Прогресс сохраняется при любой паузе.
- Поддержка после ошибки по модели Growth Mindset: тёплым человеческим языком поддерживаем ход мысли ребёнка и предлагаем посмотреть на рисунок ещё раз (никаких заумных методических фраз вроде «мы нашли границу гипотезы»).
- Запрещены спойлеры до проверки:
  - Счётчики и цифры во время игры остаются нейтрального цвета (не подсвечивать красным/оранжевым как ошибку до нажатия кнопки «Проверить»).
  - Кнопка «Нужна подсказка?» наводит на принцип решения, но никогда не называет готовое число/формулу ответа.
  - Если тема была пройдена раньше, при повторном открытии не показывать готовое правило-спойлер внизу, пока ребёнок не пройдёт задание заново.

2. ВИЗУАЛЬНЫЙ СТИЛЬ И ПОНЯТНОСТЬ ДЛЯ 8–9 ЛЕТ
- Визуальный язык — тёплая иллюстрированная детская книга и живая игровая сцена (тёплый бумажный фон, крупная дружелюбная типографика, тактильные кнопки, кастомные цветные SVG-иллюстрации предметов и сцен).
- Избегать «сухого SaaS-интерфейса» из пустых серых рамок и текстовых таблиц.
- На детских экранах полностью убрать взрослые методические термины («Метод CPA», «Цикл POE», «TPR», «КТП РБ»). Они допустимы только во вкладке «Родителям».
- Каждое задание должно быть понятно ребёнку с первого взгляда за 3 секунды: что нажимать и зачем. Никаких лишних декоративных полосок или несвязанных виджетов рядом с кнопкой «Проверить».

3. ПРЕДМЕТЫ, ГЕРОИ И ИГРОВЫЕ МЕХАНИКИ (5 ПРЕДМЕТОВ, 16 ТЕМ)
Сделай 5 отдельных разделов и 6 милых иллюстрированных героев-напарников (ребёнок выбирает героя отдельно для каждого предмета): Кот Гигибайт, Попугай Кеша, Лисичка-Детектив, Буслік, Медвежонок-Следопыт, Сова Умница.

1) Математика (программа 3 класса РБ):
   - Трёхзначные числа до 1000: наглядные коробки мелков (×100), пачки (×10) и отдельные мелки (×1) с кнопками «+ / −».
   - Деление с остатком (17 : 5): иллюстрированная банка с печеньем + 5 цветных тарелок (на старте пустые, 0 шт.). Ребёнок сам нажимает «Положить по 1 на все тарелки», пока хватает всем, а затем жмёт «Готово, проверить!».
   - Доли и длина (24 см): единая иллюстрированная лента 24 см с пунктирами разреза на 4 части и линейкой снизу — ребёнок закрашивает 1 кусочек и выбирает, как посчитать его длину.
   - Площадь палеткой: иллюстрированный домик на сетке из целых клеток и треугольных половинок крыши (2 половинки = 1 целая).
2) Русский язык:
   - «Не» с глаголами в двух корзинах: сразу на кнопках показывать готовые варианты написания («Раздельно: не спешит» vs «Слитно: неспешит»).
   - Состав слова: наглядный «слово-поезд» из 4 вагончиков с колёсами («при-школь-н-ый»), кликаем вагончик и выбираем его роль (приставка, корень, суффикс, окончание).
   - Безударные гласные в корне: выбор проверочного слова «под ударением» без слов-ловушек.
3) Беларуская мова:
   - Наглядные раскрытые карточки сравнения RU ↔ BY с выделением букв (без лишних кликов для открытия) + проверочный вопрос по темам: «ў» пасля галосных, «жы/шы/дз/ц», род слоў і міжмоўныя амонімы (сабака, качка, трус).
4) Английский язык (обязательный старт в 3 классе РБ):
   - Исправление смешных ошибок Попугая Кеши и сборка фраз в пронумерованных слотах (have/has got, a/an, can + -s/-es), с 2 лишними карточками-ловушками.
   - Два иллюстрированных домика чтения: закрытая дверь [æ] (cat, hat, bag) vs открытая дверь с немой «e» [eɪ] (cake, name, plane).
5) Человек и мир:
   - Интерактивные мини-опыты с живыми SVG-сценами и ползунком: верховое болото Ельня, ориентирование по компасу и полуденному солнцу, безопасная дистанция для зрения при чтении. Порядок: 1) Угадай -> 2) Покрути рычажок и посмотри рисунок -> 3) Сделай вывод.

После прохождения любого задания сразу показывать понятную кнопку «Следующее задание →» и открывать новую карточку в «Атласе открытий» (где ребёнок может дописывать свою заметку).

4. ПОМОЩЬ С ДОМАШНИМ ЗАДАНИЕМ («ПОМОЩЬ С ДЗ»)
Сделай отдельный детерминированный пошаговый разбор домашнего задания без готового ответа (клиент выбирает предмет, типовой пример или вводит свой текст, работает серверный маршрут /api/homework-ladder).
- Интерфейс строго в формате «одно активное действие на экране» со степпером сверху:
  - «Действие 1 · Понять» (выбор, что именно нужно найти в задаче)
  - «Действие 2 · Правило» (короткое правило/приём)
  - «Действие 3 · Схема» (наглядная схема целого и частей)
  - «Действие 4 · Начать» (ребёнок делает только самый первый подшаг, проверяет его и отвечает на вопрос «почему так?», а итог дорешивает в тетради сам).

5. РАЗДЕЛ ДЛЯ РОДИТЕЛЕЙ И МАСШТАБИРОВАНИЕ
- Отдельная вкладка «Родителям»: настройки согласия по Закону РБ № 99-З «О защите персональных данных», тарифная сетка (пробный доступ, учебный год, семья, партнёрка для репетиторов), описание архитектуры графа знаний для расширения на 1–11 классы.
- Все персональные данные (имена, телефоны, email) автоматически очищаются перед обработкой на сервере.
```

---

## 2. Изображения героев (бинарные файлы)

- `src/assets/images/hero_cat_gigabyte_1796285752558.jpg`
- `src/assets/images/hero_parrot_kesha_1796285753112.jpg`
- `src/assets/images/hero_fox_detective_1796285752540.jpg`
- `src/assets/images/hero_stork_buslik_1796285754367.jpg`
- `src/assets/images/hero_bear_scout_1796285754995.jpg`
- `src/assets/images/hero_owl_sova_1796285754922.jpg`

---

## 3. Исходный код всех файлов проекта

### `package.json`

```json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "tsx server.ts",
    "start": "node server.ts",
    "build": "vite build",
    "preview": "vite preview",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.3.3",
    "@vitejs/plugin-react": "^6.1.1",
    "lucide-react": "^0.546.0",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^8.3.0",
    "express": "^4.21.2",
    "dotenv": "^17.2.3",
    "motion": "^12.23.24"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.25.0",
    "tailwindcss": "^4.3.3",
    "tsx": "^4.21.0",
    "typescript": "^7.0.2",
    "@types/express": "^4.17.21"
  }
}
```

### `metadata.json`

```json
{
  "name": "Атлас Знаний — 3 класс РБ",
  "description": "Интерактивная образовательная среда по программе 3 класса белорусской школы с выбором героев-напарников, Growth Mindset и пошаговой лестницей помощи с ДЗ.",
  "requestFramePermissions": [],
  "majorCapabilities": []
}
```

### `index.html`

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Атлас Знаний — Учебная среда для 3 класса РБ</title>
    <meta name="description" content="Интерактивная образовательная среда по программе 3 класса белорусской школы с выбором героев-напарников, игровыми заданиями и пошаговой лестницей помощи с ДЗ." />
    <meta property="og:title" content="Атлас Знаний — Учебная среда для 3 класса РБ" />
    <meta property="og:description" content="Интерактивная образовательная среда по программе 3 класса белорусской школы с выбором героев-напарников, игровыми заданиями и пошаговой лестницей помощи с ДЗ." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Manrope:wght@500;600;700&family=Rubik:wght@600;700;800&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#F9F6EE] text-[#1C2536] antialiased selection:bg-amber-200 selection:text-slate-900">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "types": ["vite/client"],
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "exclude": ["dist"]
}
```

### `vite.config.ts`

```tsx
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
```

### `server.ts`

```tsx
import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import type { SubjectId } from './src/domain/types';
import { sanitizeForLLM } from './src/domain/progress';
import { buildDeterministicHomeworkLadder } from './src/domain/homeworkTemplates';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_SUBJECTS: Set<SubjectId> = new Set([
  'math',
  'russian',
  'belarusian',
  'english',
  'world',
]);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', mode: 'deterministic-pedagogical-engine' });
  });

  app.post('/api/homework-ladder', (req, res) => {
    const rawSubject = String(req.body?.subject ?? '') as SubjectId;
    const rawProblem = String(req.body?.problemText ?? '').trim();

    if (!ALLOWED_SUBJECTS.has(rawSubject)) {
      return res.status(400).json({ error: 'Выберите один из пяти предметов 3 класса.' });
    }
    if (rawProblem.length < 6 || rawProblem.length > 600) {
      return res.status(400).json({
        error: 'Напишите условие задания длиной от 6 до 600 символов.',
      });
    }

    const sanitizedProblem = sanitizeForLLM(rawProblem);
    const ladder = buildDeterministicHomeworkLadder(rawSubject, sanitizedProblem);
    return res.json(ladder);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Atlas Znaniy server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
```

### `.env.example`

```text
# GEMINI_API_KEY: Required for Gemini AI API calls.
# AI Studio automatically injects this at runtime from user secrets.
# Users configure this via the Secrets panel in the AI Studio UI.
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# APP_URL: The URL where this applet is hosted.
# AI Studio automatically injects this at runtime with the Cloud Run service URL.
# Used for self-referential links, OAuth callbacks, and API endpoints.
APP_URL="MY_APP_URL"
```

### `src/index.css`

```css
@import "tailwindcss";

@theme {
  --font-display: "Rubik", system-ui, sans-serif;
  --font-sans: "Manrope", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", monospace;
}

@layer base {
  html {
    font-family: var(--font-sans);
    scroll-behavior: smooth;
  }

  h1, h2, h3, .font-display {
    font-family: var(--font-display);
    text-wrap: balance;
  }

  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }
}

.tactile-btn {
  transition: transform 120ms cubic-bezier(0.16, 1, 0.3, 1), background-color 150ms ease;
}

.tactile-btn:active:not(:disabled) {
  transform: translateY(2px);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### `src/main.tsx`

```tsx
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
```

### `src/App.tsx`

```tsx
import { useEffect, useState } from 'react';
import {
  DEFAULT_USER_STATE,
  recordExerciseAttempt,
  selectHeroForSubject,
  updateAtlasNote,
} from './domain/progress';
import type { AppUserState, AtlasDiscovery, HeroId, SubjectId } from './domain/types';
import { SubjectsDashboard } from './components/SubjectsDashboard';
import { HeroPickerView } from './components/HeroPickerView';
import { InteractiveWorkspace } from './components/InteractiveWorkspace';
import { HomeworkLadderView } from './components/HomeworkLadderView';
import { AtlasView } from './components/AtlasView';
import { ParentsArchitectureView } from './components/ParentsArchitectureView';

type ActiveScreen =
  | 'subjects'
  | 'hero-picker'
  | 'workspace'
  | 'homework'
  | 'atlas'
  | 'parents';

const STORAGE_KEY = 'atlas_znaniy_rb3_v1';

function loadSavedState(): AppUserState {
  if (typeof window === 'undefined') return DEFAULT_USER_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_USER_STATE;
    const parsed = JSON.parse(raw) as Partial<AppUserState>;
    return {
      ...DEFAULT_USER_STATE,
      ...parsed,
      selectedHeroes: {
        ...DEFAULT_USER_STATE.selectedHeroes,
        ...(parsed.selectedHeroes ?? {}),
      },
      masteredSkillIds: Array.isArray(parsed.masteredSkillIds)
        ? parsed.masteredSkillIds
        : [],
      attemptsBySkill:
        parsed.attemptsBySkill && typeof parsed.attemptsBySkill === 'object'
          ? parsed.attemptsBySkill
          : {},
      atlasDiscoveries: Array.isArray(parsed.atlasDiscoveries)
        ? parsed.atlasDiscoveries
        : [],
    };
  } catch {
    return DEFAULT_USER_STATE;
  }
}

export default function App() {
  const [userState, setUserState] = useState<AppUserState>(loadSavedState);
  const [screen, setScreen] = useState<ActiveScreen>('subjects');
  const [activeSubject, setActiveSubject] = useState<SubjectId>('math');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch {
      // Ignore storage quota errors
    }
  }, [userState]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screen, activeSubject]);

  const handleOpenSubject = (subjectId: SubjectId) => {
    setActiveSubject(subjectId);
    setScreen('workspace');
  };

  const handleChooseHeroForSubject = (subjectId: SubjectId) => {
    setActiveSubject(subjectId);
    setScreen('hero-picker');
  };

  const handleSelectHero = (subjectId: SubjectId, heroId: HeroId) => {
    setUserState((prev) => selectHeroForSubject(prev, subjectId, heroId));
  };

  const handleRecordAttempt = (
    skillId: string,
    isCorrect: boolean
  ): AtlasDiscovery | null => {
    let unlocked: AtlasDiscovery | null = null;
    setUserState((prev) => {
      const res = recordExerciseAttempt(prev, skillId, isCorrect);
      unlocked = res.newlyUnlockedDiscovery;
      return res.nextState;
    });
    return unlocked;
  };

  const handleUpdateNote = (skillId: string, note: string) => {
    setUserState((prev) => updateAtlasNote(prev, skillId, note));
  };

  const handleUpdateProfile = (patch: Partial<AppUserState>) => {
    setUserState((prev) => ({ ...prev, ...patch }));
  };

  const navItems: Array<{ id: ActiveScreen; label: string }> = [
    { id: 'subjects', label: 'Предметы' },
    { id: 'hero-picker', label: 'Герои' },
    { id: 'atlas', label: 'Атлас открытий' },
    { id: 'parents', label: 'Родителям' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6EE] text-[#1C2536]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="bg-white border-b-2 border-[#E6DFD3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setScreen('subjects')}
            className="font-display text-lg font-extrabold tracking-tight text-[#1C2536] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Атлас Знаний
          </button>

          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            {navItems.map((item) => {
              const isCurrent =
                screen === item.id ||
                (screen === 'workspace' && item.id === 'subjects');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScreen(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#1C2536] font-bold underline decoration-2 underline-offset-8 decoration-[#0284C7]'
                      : 'hover:text-[#1C2536]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setScreen('homework')}
              className={`tactile-btn px-4 py-2 rounded-xl text-xs font-bold border-2 border-b-4 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                screen === 'homework'
                  ? 'bg-[#0284C7] border-[#075985] text-white'
                  : 'bg-[#1C2536] border-[#0F172A] text-white hover:bg-slate-800'
              }`}
            >
              Помощь с ДЗ
            </button>
          </div>
        </div>

        <nav
          aria-label="Мобильная навигация"
          className="md:hidden border-t border-[#E6DFD3] px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-semibold text-slate-600"
        >
          {navItems.map((item) => {
            const isCurrent =
              screen === item.id ||
              (screen === 'workspace' && item.id === 'subjects');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScreen(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent ? 'text-[#0284C7] font-bold' : ''
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8">
        {screen === 'subjects' && (
          <SubjectsDashboard
            userState={userState}
            onOpenSubject={handleOpenSubject}
            onChooseHeroForSubject={handleChooseHeroForSubject}
            onOpenHomeworkHelp={() => setScreen('homework')}
            onOpenAtlas={() => setScreen('atlas')}
          />
        )}

        {screen === 'hero-picker' && (
          <HeroPickerView
            activeSubject={activeSubject}
            selectedHeroes={userState.selectedHeroes}
            onChangeSubject={setActiveSubject}
            onSelectHero={handleSelectHero}
            onBackToSubjects={() => setScreen('subjects')}
            onStartSubjectWithHero={handleOpenSubject}
          />
        )}

        {screen === 'workspace' && (
          <InteractiveWorkspace
            subjectId={activeSubject}
            userState={userState}
            onBack={() => setScreen('subjects')}
            onSwitchHero={() => setScreen('hero-picker')}
            onRecordAttempt={handleRecordAttempt}
            onOpenAtlas={() => setScreen('atlas')}
          />
        )}

        {screen === 'homework' && <HomeworkLadderView userState={userState} />}

        {screen === 'atlas' && (
          <AtlasView
            userState={userState}
            onUpdateNote={handleUpdateNote}
            onOpenSubject={handleOpenSubject}
          />
        )}

        {screen === 'parents' && (
          <ParentsArchitectureView
            userState={userState}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>

      <footer className="border-t-2 border-[#E6DFD3] bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            Атлас Знаний · Учебная среда 3 класса РБ (архитектура 1–11 классов)
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setScreen('parents')}
              className="hover:text-[#1C2536] cursor-pointer"
            >
              Закон РБ № 99-З и тарифы
            </button>
            <button
              type="button"
              onClick={() => setScreen('atlas')}
              className="hover:text-[#1C2536] cursor-pointer"
            >
              Атлас открытий
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
```

### `src/domain/types.ts`

```tsx
export type SubjectId = 'math' | 'russian' | 'belarusian' | 'english' | 'world';

export type HeroId = 'gigabyte' | 'kesha' | 'fox' | 'buslik' | 'bear' | 'owl';

export type GradeTier = '1-4' | '5-7' | '8-11';

export type EngineType =
  | 'cpa-blocks'
  | 'cpa-remainder'
  | 'cpa-fractions'
  | 'cpa-paletka'
  | 'two-baskets'
  | 'morpheme-builder'
  | 'checker-trap'
  | 'contrastive-pair'
  | 'phrase-forge'
  | 'phonics-houses'
  | 'poe-simulator';

export interface HeroCharacter {
  id: HeroId;
  name: string;
  genitiveName: string;
  tagline: string;
  bio: string;
  imagePath: string;
  accentHex: string;
  surfaceClass: string;
  subjectTips: Record<SubjectId, string>;
  errorSupportLines: string[];
  successStrategyLines: string[];
}

export interface SubjectMeta {
  id: SubjectId;
  title: string;
  hoursPerYear: number;
  methodology: string;
  shortGoal: string;
  accentColor: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  defaultHero: HeroId;
}

export interface SkillNode {
  id: string;
  subject: SubjectId;
  grade: number;
  title: string;
  ktpCode: string;
  prerequisites: string[];
  engineType: EngineType;
  discoveryTitle: string;
  discoveryRule: string;
  discoveryExample: string;
}

export interface CpaBlocksExercise {
  id: string;
  skillId: string;
  subject: 'math';
  engine: 'cpa-blocks';
  title: string;
  prompt: string;
  targetNumber: number;
  maxHundreds: number;
  strategyHint: string;
  explanation: string;
}

export interface CpaRemainderExercise {
  id: string;
  skillId: string;
  subject: 'math';
  engine: 'cpa-remainder';
  title: string;
  prompt: string;
  totalItems: number;
  divisor: number;
  itemLabel: string;
  strategyHint: string;
  explanation: string;
}

export interface CpaFractionsExercise {
  id: string;
  skillId: string;
  subject: 'math';
  engine: 'cpa-fractions';
  title: string;
  prompt: string;
  wholeValue: number;
  unitLabel: string;
  partsCount: number;
  selectedPartsGoal: number;
  comparisonFraction?: { numerator: number; denominator: number };
  questionMode: 'compare' | 'part-of-whole';
  options: string[];
  correctOptionIndex: number;
  strategyHint: string;
  explanation: string;
}

export interface CpaPaletkaExercise {
  id: string;
  skillId: string;
  subject: 'math';
  engine: 'cpa-paletka';
  title: string;
  prompt: string;
  rows: number;
  cols: number;
  // 1 = full square, 0.5 = half square, 0 = empty
  cells: number[][];
  strategyHint: string;
  explanation: string;
}

export interface TwoBasketsExercise {
  id: string;
  skillId: string;
  subject: 'russian';
  engine: 'two-baskets';
  title: string;
  prompt: string;
  basketA: { id: string; label: string };
  basketB: { id: string; label: string };
  words: Array<{
    id: string;
    text: string;
    targetBasket: 'A' | 'B';
    clue: string;
    separatePreview?: string;
    togetherPreview?: string;
  }>;
  ruleQuestion: string;
  ruleOptions: string[];
  correctRuleIndex: number;
  strategyHint: string;
}

export interface MorphemeBuilderExercise {
  id: string;
  skillId: string;
  subject: 'russian';
  engine: 'morpheme-builder';
  title: string;
  prompt: string;
  wordParts: Array<{
    id: string;
    text: string;
    correctRole: 'prefix' | 'root' | 'suffix' | 'ending';
  }>;
  strategyHint: string;
  explanation: string;
}

export interface CheckerTrapExercise {
  id: string;
  skillId: string;
  subject: 'russian';
  engine: 'checker-trap';
  title: string;
  prompt: string;
  targetWordMasked: string;
  targetWordFull: string;
  options: Array<{
    id: string;
    word: string;
    isCorrect: boolean;
    reason: string;
  }>;
  strategyHint: string;
}

export interface ContrastivePairExercise {
  id: string;
  skillId: string;
  subject: 'belarusian';
  engine: 'contrastive-pair';
  title: string;
  prompt: string;
  ruleTag: string;
  pairs: Array<{
    id: string;
    ruWord: string;
    ruHighlight: string;
    byWord: string;
    byHighlight: string;
    note: string;
  }>;
  challengePrompt: string;
  options: string[];
  correctOptionIndex: number;
  strategyHint: string;
  explanation: string;
}

export interface PhraseForgeExercise {
  id: string;
  skillId: string;
  subject: 'english';
  engine: 'phrase-forge';
  title: string;
  prompt: string;
  mode: 'fix-kesha' | 'build-phrase';
  keshaBrokenSentence?: string;
  targetMeaningRu: string;
  slotGuide: string;
  wordBank: string[];
  correctTokens: string[];
  phoneticHint: string;
  strategyHint: string;
  explanation: string;
}

export interface PhonicsHousesExercise {
  id: string;
  skillId: string;
  subject: 'english';
  engine: 'phonics-houses';
  title: string;
  prompt: string;
  houseA: { label: string; soundTag: string; ruleHint: string };
  houseB: { label: string; soundTag: string; ruleHint: string };
  words: Array<{
    id: string;
    word: string;
    translation: string;
    targetHouse: 'A' | 'B';
    clue: string;
  }>;
  ruleQuestion: string;
  ruleOptions: string[];
  correctRuleIndex: number;
  strategyHint: string;
  explanation: string;
}

export interface PoeSimulatorExercise {
  id: string;
  skillId: string;
  subject: 'world';
  engine: 'poe-simulator';
  title: string;
  prompt: string;
  scenarioType: 'bog-ecosystem' | 'compass-sun' | 'eye-hygiene';
  predictionQuestion: string;
  predictionOptions: string[];
  correctPredictionIndex: number;
  parameterLabel: string;
  parameterUnit: string;
  parameterMin: number;
  parameterMax: number;
  parameterInitial: number;
  targetRange: [number, number];
  states: {
    low: { statusLabel: string; summary: string; detail: string };
    optimal: { statusLabel: string; summary: string; detail: string };
    high: { statusLabel: string; summary: string; detail: string };
  };
  explanationQuestion: string;
  explanationOptions: string[];
  correctExplanationIndex: number;
  strategyHint: string;
}

export type ExerciseSpec =
  | CpaBlocksExercise
  | CpaRemainderExercise
  | CpaFractionsExercise
  | CpaPaletkaExercise
  | TwoBasketsExercise
  | MorphemeBuilderExercise
  | CheckerTrapExercise
  | ContrastivePairExercise
  | PhraseForgeExercise
  | PhonicsHousesExercise
  | PoeSimulatorExercise;

export interface AtlasDiscovery {
  skillId: string;
  subject: SubjectId;
  title: string;
  rule: string;
  example: string;
  unlockedAt: string;
  attemptsTaken: number;
  studentNote?: string;
}

export interface HomeworkLadderResult {
  source: 'deterministic-template' | 'deterministic-rule';
  subject: SubjectId;
  sanitizedProblem: string;
  step1_metacognitive: {
    question: string;
    whyItMatters: string;
    promptChoices: string[];
    correctChoiceIndex: number;
    choiceFeedbacks: string[];
  };
  step2_ruleOrStrategy: {
    ruleTitle: string;
    ruleExplanation: string;
  };
  step3_visualModel: {
    modelTitle: string;
    blocks: Array<{ label: string; value: string }>;
  };
  step4_oneSubstep: {
    substepHint: string;
    substepInputLabel?: string;
    expectedSubstepAnswer?: string;
    whyQuestion: string;
    whyOptions: string[];
    correctWhyIndex: number;
    finalReminder: string;
  };
}

export interface AppUserState {
  parentConsentGiven: boolean;
  parentConsentTimestamp: string | null;
  childNickname: string;
  gradeTier: GradeTier;
  selectedHeroes: Record<SubjectId, HeroId>;
  masteredSkillIds: string[];
  attemptsBySkill: Record<string, number>;
  atlasDiscoveries: AtlasDiscovery[];
  subscriptionPlan: 'free-trial' | 'school-year' | 'family';
}
```

### `src/domain/heroes.ts`

```tsx
import type { HeroCharacter, HeroId, SubjectMeta } from './types';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'math',
    title: 'Математика',
    hoursPerYear: 140,
    methodology: 'Игры с кубиками, долями и палеткой',
    shortGoal: 'Сотни и десятки до 1000, деление печенья с остатком, доли ленты и площадь домика.',
    accentColor: '#0284C7',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200',
    defaultHero: 'gigabyte',
  },
  {
    id: 'russian',
    title: 'Русский язык',
    hoursPerYear: 87,
    methodology: 'Секреты слов, корней и правил',
    shortGoal: 'Когда «не» пишется отдельно от глагола, как разобрать слово-поезд и найти проверочное слово.',
    accentColor: '#4F46E5',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    accentBorder: 'border-indigo-200',
    defaultHero: 'fox',
  },
  {
    id: 'belarusian',
    title: 'Беларуская мова',
    hoursPerYear: 87,
    methodology: 'Параўноўваем беларускую і рускую мовы',
    shortGoal: 'Дзе пісаць «ў», чаму «машына» і «дзень» такія асаблівыя і хто такі «трус».',
    accentColor: '#BE123C',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    accentBorder: 'border-rose-200',
    defaultHero: 'buslik',
  },
  {
    id: 'english',
    title: 'Английский язык',
    hoursPerYear: 105,
    methodology: 'Слова, домики чтения и конструктор фраз',
    shortGoal: 'Исправляем смешные ошибки Кеши, открываем секрет немой буквы «e» и строим фразы.',
    accentColor: '#B45309',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200',
    defaultHero: 'kesha',
  },
  {
    id: 'world',
    title: 'Человек и мир',
    hoursPerYear: 35,
    methodology: 'Мини-опыты про природу и здоровье',
    shortGoal: 'Спасаем верховое болото, находим стороны света по солнцу и бережём зрение при чтении.',
    accentColor: '#047857',
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200',
    defaultHero: 'bear',
  },
];

export const HEROES: Record<HeroId, HeroCharacter> = {
  gigabyte: {
    id: 'gigabyte',
    name: 'Кот Гигибайт',
    genitiveName: 'Кота Гигибайта',
    tagline: 'Чёрный техно-кот и мастер схем',
    bio: 'Любит раскладывать запутанные задачи по полочкам, рисовать аккуратные блоки и проверять закономерности.',
    imagePath: '/src/assets/images/hero_cat_gigabyte_1796285752558.jpg',
    accentHex: '#0284C7',
    surfaceClass: 'bg-sky-50 border-sky-200',
    subjectTips: {
      math: 'Сначала потрогаем задачу руками на картинке, а потом уже выберем ответ!',
      russian: 'Слово устроено как поезд из вагончиков: разберём каждый вагончик по порядку.',
      belarusian: 'Давай поставим рядом русское и белорусское слова — сразу станет видно разницу!',
      english: 'В английском слова любят чёткий порядок: кто → что делает → про кого.',
      world: 'Сначала угадай, что произойдёт, а потом проверь это на картинке.',
    },
    errorSupportLines: [
      'Ничего страшного! Давай ещё раз посмотрим на картинку вместе.',
      'Хорошо, что попробовал! Посмотри внимательно на детали и проверь ещё разок.',
      'Почти получилось! Сверься с рисунком и попробуй другой вариант.',
    ],
    successStrategyLines: [
      'Здорово! Ты не угадывал наугад, а всё проверил на картинке.',
      'Классный ход мысли! Вот так просто запоминается правило.',
      'Ура, всё сошлось! Записываем это открытие в твой Атлас.',
    ],
  },
  kesha: {
    id: 'kesha',
    name: 'Попугай Кеша',
    genitiveName: 'Попугая Кеши',
    tagline: 'Пернатый путешественник и болтун',
    bio: 'Обожает новые слова, но сам иногда смешно их путает — поэтому радуется, когда ты помогаешь навести порядок!',
    imagePath: '/src/assets/images/hero_parrot_kesha_1796285753112.jpg',
    accentHex: '#B45309',
    surfaceClass: 'bg-amber-50 border-amber-200',
    subjectTips: {
      math: 'Я чуть не съел все печеньки, пока раскладывал! Следи, чтобы всем хватило поровну.',
      russian: 'Русские слова умеют удивлять — давай разберём их по кусочкам и правилам!',
      belarusian: 'Пасля галосных пішам «ў» — я ўжо запомніў на прыкладзе слова «настаўнік»!',
      english: 'Английские слова любят чёткий порядок и свои домики — давай разберёмся!',
      world: 'Сначала угадай, что будет, а потом покрути рычажок на картинке!',
    },
    errorSupportLines: [
      'Ха, я сам в первый раз перепутал точно так же! Давай посмотрим подсказку.',
      'Ничего страшного, зато мы заметили хитрую ловушку! Попробуем ещё раз.',
      'Здорово, что попробовал сам! Глянь на картинку и проверь ещё разок.',
    ],
    successStrategyLines: [
      'Ура! Ты заметил секрет и всё правильно объяснил — вот это внимательность!',
      'Отличный ход! Ты разобрался сам, а не просто угадал.',
      'Теперь и я запомнил это правило! Добавляем страничку в Атлас.',
    ],
  },
  fox: {
    id: 'fox',
    name: 'Лисичка-Детектив',
    genitiveName: 'Лисички-Детектива',
    tagline: 'Искательница скрытых правил',
    bio: 'С лупой и блокнотом ищет в словах и задачах главные улики — корни слов, проверочные пары и скрытые условия.',
    imagePath: '/src/assets/images/hero_fox_detective_1796285752540.jpg',
    accentHex: '#4F46E5',
    surfaceClass: 'bg-indigo-50 border-indigo-200',
    subjectTips: {
      math: 'Давай поищем главную подсказку прямо в рисунке задачи!',
      russian: 'В русском языке каждое слово хранит подсказку — давай искать её вместе!',
      belarusian: 'Звярні ўвагу на род слоў: некаторыя словы ў беларускай мове «пераапранаюцца»!',
      english: 'Присмотрись к концу слова: буква «e» в конце работает как волшебный ключик.',
      world: 'Понаблюдай за рисунком: что меняется, когда ты двигаешь ползунок?',
    },
    errorSupportLines: [
      'Любопытная улика, но это ложный след! Давай посмотрим чуть внимательнее.',
      'Отлично, мы проверили одну догадку! Теперь давай посмотрим на другой вариант.',
      'Почти раскрыто! Нажми «Нужна подсказка?», если хочется заглянуть в блокнот.',
    ],
    successStrategyLines: [
      'Дело раскрыто! Помогла твоя внимательность.',
      'Ты не попался в ловушку и всё отлично проверил!',
      'Блестяще! Заносим новое правило в Атлас открытий.',
    ],
  },
  buslik: {
    id: 'buslik',
    name: 'Буслік',
    genitiveName: 'Бусліка',
    tagline: 'Вандроўнік па родным краі',
    bio: 'Знает все реки, болота и пущи Беларуси, свободно перелетает между русским и белорусским языками и читает по компасу.',
    imagePath: '/src/assets/images/hero_stork_buslik_1796285754367.jpg',
    accentHex: '#BE123C',
    surfaceClass: 'bg-rose-50 border-rose-200',
    subjectTips: {
      math: 'Считаем аккуратно шаг за шагом, чтобы всё сошлось точно.',
      russian: 'Прислушайся к звучанию и сравни слово с похожими словами.',
      belarusian: 'Паставім рускае і беларускае словы побач — розніца будзе бачна адразу!',
      english: 'Собираем английские слова, чтобы рассказывать про зверей и природу.',
      world: 'С компасом и знанием родных болот мы не собьёмся с тропы!',
    },
    errorSupportLines: [
      'Вецер крыху збіў з курсу, але гэта не страшна — паглядзі на падказку побач.',
      'Добрая спроба! Параўнай націск і галосную перад тым, як выбраць літару.',
      'Разам разбяромся: паглядзі на ўзор і паспрабуй яшчэ раз.',
    ],
    successStrategyLines: [
      'Выдатна! Ты ўбачыў адрозненне без памылак.',
      'Дакладна, як па компасе! Правіла зразумелае.',
      'Цудоўнае адкрыццё для твайго Атласа!',
    ],
  },
  bear: {
    id: 'bear',
    name: 'Медвежонок-Следопыт',
    genitiveName: 'Медвежонка-Следопыта',
    tagline: 'Спокойный исследователь природы',
    bio: 'Никогда не торопится, ведёт полевой дневник и любит проверять правила на наглядных примерах.',
    imagePath: '/src/assets/images/hero_bear_scout_1796285754995.jpg',
    accentHex: '#047857',
    surfaceClass: 'bg-emerald-50 border-emerald-200',
    subjectTips: {
      math: 'Считаем спокойно: сначала целые части, а потом всё остальное.',
      russian: 'Не спеши с ответом — проверь слово спокойно по шагам.',
      belarusian: 'Чытаем павольна і ўважліва, заўважаючы беларускае «дз» і «ц».',
      english: 'Собираем фразы спокойно, кирпичик за кирпичиком.',
      world: 'Сначала представь и угадай ответ, а потом проверь его в нашем мини-опыте.',
    },
    errorSupportLines: [
      'Спокойно, на тропе всякое бывает. Давай проверим этот шаг ещё раз.',
      'Хорошо, что попробовал сам! Загляни в подсказку, если нужно.',
      'Этот путь не подошёл — значит, верный совсем рядом!',
    ],
    successStrategyLines: [
      'Спокойно и точно! Так правило запоминается само собой.',
      'Ты сам проверил всё на опыте и сделал верный вывод!',
      'Записываем новое открытие в твой Атлас.',
    ],
  },
  owl: {
    id: 'owl',
    name: 'Сова Умница',
    genitiveName: 'Совы Умницы',
    tagline: 'Хранительница Атласа открытий',
    bio: 'Собирает все твои понятые правила в большой Атлас и помогает увидеть связь между предметами без зубрёжки.',
    imagePath: '/src/assets/images/hero_owl_sova_1796285754922.jpg',
    accentHex: '#6D28D9',
    surfaceClass: 'bg-violet-50 border-violet-200',
    subjectTips: {
      math: 'Не нужно зубрить — просто посмотри, как картинка сама показывает ответ.',
      russian: 'Когда сам увидел правило на примерах, оно остаётся в голове надолго.',
      belarusian: 'Заўважай агульныя карані і асаблівыя беларускія літары.',
      english: 'Собирай английскую фразу как понятный конструктор.',
      world: 'В природе всё связано: измени одно условие — и сразу увидишь, что изменится вокруг.',
    },
    errorSupportLines: [
      'Ошибиться и перепроверить — лучший способ всё понять! Попробуй ещё раз.',
      'Давай вернёмся на шажок назад и посмотрим на картинку.',
      'Хорошая попытка! Поправь одну деталь и проверь снова.',
    ],
    successStrategyLines: [
      'Прекрасно! Ты разобрался в самой сути правила.',
      'Это знание уже не забудется, потому что ты открыл его сам.',
      'Страничка Атласа готова — отличная работа!',
    ],
  },
};

export const HERO_LIST: HeroCharacter[] = Object.values(HEROES);

export function getSubjectMeta(id: SubjectMeta['id']): SubjectMeta {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}
```

### `src/domain/knowledgeGraph.ts`

```tsx
import type { SkillNode } from './types';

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
```

### `src/domain/exercises.ts`

```tsx
import type { ExerciseSpec, SubjectId } from './types';

export const EXERCISES: ExerciseSpec[] = [
  // МАТЕМАТИКА
  {
    id: 'ex-math-blocks-342',
    skillId: 'math-place-value-1000',
    subject: 'math',
    engine: 'cpa-blocks',
    title: 'Собери число из коробок мелков',
    prompt:
      'Для выставки купили 3 большие коробки (по 100 мелков), 4 пачки (по 10 мелков) и 2 мелка отдельно. Добавляй их кнопками «+» и нажми «Проверить число».',
    targetNumber: 342,
    maxHundreds: 5,
    strategyHint:
      'Раздели условие по столбцам: большие коробки — это сотни (×100), пачки — десятки (×10), а отдельные мелки — единицы (×1).',
    explanation:
      '3 сотни (300) + 4 десятка (40) + 2 единицы (2) дают число 342. Разряды не смешиваются, каждый живёт в своём столбце!',
  },
  {
    id: 'ex-math-remainder-17',
    skillId: 'math-division-remainder',
    subject: 'math',
    engine: 'cpa-remainder',
    title: 'Разложи печенье поровну на тарелки',
    prompt:
      'В банке 17 печений. Нажимай кнопку, чтобы положить по 1 печенью на каждую из 5 тарелок столько раз, сколько хватит всем. Когда раздать всем уже нельзя — нажми «Готово, проверить!».',
    totalItems: 17,
    divisor: 5,
    itemLabel: 'печений',
    strategyHint:
      'Смотри на банку: если печений ещё хватает на все 5 тарелок, положи ещё по одному! А если на все тарелки уже не хватает — это и есть остаток.',
    explanation:
      '17 : 5 = 3 (ост. 2). На каждой из 5 тарелок лежит по 3 печенья (всего 15), и в банке остаётся 2 печенья. Так как 2 меньше 5, больше поровну не раздать.',
  },
  {
    id: 'ex-math-fractions-tape',
    skillId: 'math-fractions-bars',
    subject: 'math',
    engine: 'cpa-fractions',
    title: 'Закрась кусочек ленты и узнай его длину',
    prompt:
      'У нас есть лента длиной 24 см, разделённая на 4 равных кусочка. Закрась 1 кусочек и выбери, как найти его длину.',
    wholeValue: 24,
    unitLabel: 'см',
    partsCount: 4,
    selectedPartsGoal: 1,
    comparisonFraction: { numerator: 1, denominator: 6 },
    questionMode: 'part-of-whole',
    options: ['4 см (24 − 20)', '6 см (24 : 4)', '8 см (24 : 3)', '12 см (24 : 2)'],
    correctOptionIndex: 1,
    strategyHint:
      'Всю ленту длиной 24 см разрезали поровну на 4 одинаковых кусочка. Какое действие делит целое на равные части?',
    explanation:
      'Чтобы найти одну долю, всю длину делим на количество кусочков: 24 : 4 = 6 см. А если разрезать эту же ленту на 6 частей, каждый кусочек (1/6) станет короче — всего 4 см!',
  },
  {
    id: 'ex-math-paletka-leaf',
    skillId: 'math-area-paletka',
    subject: 'math',
    engine: 'cpa-paletka',
    title: 'Посчитай площадь домика по клеткам',
    prompt:
      'Нажми на все цветные клетки домика, чтобы сосчитать целые и половинки (2 половинки = 1 целая). Потом выбери площадь домика внизу.',
    rows: 4,
    cols: 5,
    cells: [
      [0, 0.5, 1, 0.5, 0],
      [0, 1, 1, 1, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
    ],
    strategyHint:
      'Отметь кликом каждую синюю целую клетку и каждую жёлтую половинку. Счётчик сам их посчитает — сложи целые и половину числа жёлтых половинок!',
    explanation:
      'Внутри крыши и стен 7 целых клеток и 2 треугольные половинки. 7 + (2 : 2) = 8 см².',
  },

  // РУССКИЙ ЯЗЫК
  {
    id: 'ex-rus-two-baskets-ne',
    skillId: 'rus-ne-verbs-baskets',
    subject: 'russian',
    engine: 'two-baskets',
    title: 'Как писать «не» с глаголами: две корзины',
    prompt:
      'Реши для каждого слова, как оно пишется — раздельно или слитно. Потом посмотри на обе корзины и выбери верное правило.',
    basketA: { id: 'separate', label: 'Пишем раздельно' },
    basketB: { id: 'together', label: 'Пишем слитно' },
    words: [
      {
        id: 'w1',
        text: '(не) спешит',
        separatePreview: 'не спешит',
        togetherPreview: 'неспешит',
        targetBasket: 'A',
        clue: 'Глагол «спешит» существует без «не».',
      },
      {
        id: 'w2',
        text: '(не) навидит',
        separatePreview: 'не навидит',
        togetherPreview: 'ненавидит',
        targetBasket: 'B',
        clue: 'Слова «навидит» не существует!',
      },
      {
        id: 'w3',
        text: '(не) прочитал',
        separatePreview: 'не прочитал',
        togetherPreview: 'непрочитал',
        targetBasket: 'A',
        clue: 'Действие глагола «прочитал».',
      },
      {
        id: 'w4',
        text: '(не) годует',
        separatePreview: 'не годует',
        togetherPreview: 'негодует',
        targetBasket: 'B',
        clue: 'Без «не» слово не употребляется.',
      },
      {
        id: 'w5',
        text: '(не) правда',
        separatePreview: 'не правда',
        togetherPreview: 'неправда',
        targetBasket: 'B',
        clue: 'Существительное (= ложь), пишется с приставкой не-.',
      },
      {
        id: 'w6',
        text: '(не) рисует',
        separatePreview: 'не рисует',
        togetherPreview: 'нерисует',
        targetBasket: 'A',
        clue: 'Глагол действия «рисует», работает самостоятельно.',
      },
    ],
    ruleQuestion: 'Какое правило получается из этих двух корзин?',
    ruleOptions: [
      'С глаголами «не» всегда пишется слитно, чтобы слово было короче.',
      'С глаголами «не» пишется раздельно, кроме слов, которые без «не» не существуют.',
      'С любыми словами «не» пишется только через дефис.',
    ],
    correctRuleIndex: 1,
    strategyHint:
      'Закрой «не» ладошкой: если оставшееся слово понятно само по себе (глагол «спешит») — пиши раздельно. Если такого слова нет («навидит») — пиши слитно!',
  },
  {
    id: 'ex-rus-morpheme-prishkolny',
    skillId: 'rus-morpheme-builder',
    subject: 'russian',
    engine: 'morpheme-builder',
    title: 'Разбери слово «пришкольный» по частям',
    prompt:
      'Выбери любую часть слова и нажми кнопку внизу, чтобы подписать: приставка это, корень, суффикс или окончание.',
    wordParts: [
      { id: 'p1', text: 'при', correctRole: 'prefix' },
      { id: 'p2', text: 'школь', correctRole: 'root' },
      { id: 'p3', text: 'н', correctRole: 'suffix' },
      { id: 'p4', text: 'ый', correctRole: 'ending' },
    ],
    strategyHint:
      'Сначала измени слово (пришкольная, пришкольные) — меняющаяся часть в конце это окончание. Потом найди главный смысл слова (школа) — это корень. Перед корнем стоит приставка, а между корнем и окончанием — суффикс.',
    explanation:
      '«ый» — окончание (меняется форма слова), «школь» — корень (родственно «школа»), «при» — приставка перед корнем, «н» — суффикс.',
  },
  {
    id: 'ex-rus-checker-trap',
    skillId: 'rus-unstressed-vowel-trap',
    subject: 'russian',
    engine: 'checker-trap',
    title: 'Найди слово-помощник для «с_сна»',
    prompt:
      'Непонятно, какую букву писать в слове «с_сна» — А или О? Выбери слово-помощник, где эта буква стоит под сильным ударением и слышится чётко!',
    targetWordMasked: 'с_сна',
    targetWordFull: 'сосна',
    options: [
      {
        id: 'opt1',
        word: 'сосновый',
        isCorrect: false,
        reason: 'Ловушка! Ударение падает на второй слог: соснОвый, первый гласный всё ещё безударный.',
      },
      {
        id: 'opt2',
        word: 'сосняк',
        isCorrect: false,
        reason: 'Ловушка! Ударение на Я: соснЯк, корень не под ударением.',
      },
      {
        id: 'opt3',
        word: 'со́сны',
        isCorrect: true,
        reason: 'Верно! Ударение падает прямо на первый слог: со́сны — чётко слышим О.',
      },
      {
        id: 'opt4',
        word: 'сосёнка',
        isCorrect: false,
        reason: 'Ловушка! Ударение падает на Ё (сосёнка), первый гласный снова слабый.',
      },
    ],
    strategyHint:
      'Позови каждое слово так, будто зовёшь друга издалека, и проверь: на какой именно слог тянется ударный звук? Ударение должно упасть прямо на проверяемую гласную в корне!',
  },

  // БЕЛАРУСКАЯ МОВА
  {
    id: 'ex-bel-u-neskladovae',
    skillId: 'bel-u-neskladovae',
    subject: 'belarusian',
    engine: 'contrastive-pair',
    title: 'Сакрэт літары «ў» (у нескладовае)',
    prompt:
      'Паглядзі на прыклады ніжэй (яны падкажуць правіла) і выберы правільнае слова ў сказе.',
    ruleTag: 'Гукі і літары · «ў» пасля галоснай',
    pairs: [
      {
        id: 'pair1',
        ruWord: 'волк',
        ruHighlight: 'л',
        byWord: 'воўк',
        byHighlight: 'ў',
        note: 'Пасля галоснай «о» перад зычнай чуецца і пішацца «ў».',
      },
      {
        id: 'pair2',
        ruWord: 'учитель',
        ruHighlight: 'у',
        byWord: 'настаўнік',
        byHighlight: 'ў',
        note: 'Пасля галоснай «а» ставім «ў».',
      },
      {
        id: 'pair3',
        ruWord: 'в школе',
        ruHighlight: 'в',
        byWord: 'у школе',
        byHighlight: 'у',
        note: 'У пачатку сказа або пасля зычнай пішам звычайную «у».',
      },
    ],
    challengePrompt: 'Як правільна напісаць па-беларуску: «Па вуліцы едзе чырвоны ... (автобус)»?',
    options: ['аутобус', 'аўтобус', 'аўтабус'],
    correctOptionIndex: 1,
    strategyHint:
      'Паглядзі на літару перад гукам [у] пасля першага склада: калі перад ім стаіць галосная і далей ідзе зычная — пішам «ў». А ў другім складзе пад націскам гучыць «о».',
    explanation: 'Пасля галоснай «а» перад зычнай «т» пішацца «ў» (у нескладовае): аўтобус.',
  },
  {
    id: 'ex-bel-dzekanne',
    skillId: 'bel-dzekanne-shypiachyja',
    subject: 'belarusian',
    engine: 'contrastive-pair',
    title: 'Чаму «машына» і «дзень» пішуцца так?',
    prompt:
      'Паглядзі на тры беларускія правілы ў картках і знайдзі фразу без памылак.',
    ruleTag: 'Правілы · жы / шы / дз / ц',
    pairs: [
      {
        id: 'p-zh',
        ruWord: 'жизнь',
        ruHighlight: 'жи',
        byWord: 'жыццё',
        byHighlight: 'жы',
        note: 'Шыпячы [ж] заўсёды цвёрды — пасля яго пішам «ы», а не «і»!',
      },
      {
        id: 'p-dz',
        ruWord: 'день',
        ruHighlight: 'д',
        byWord: 'дзень',
        byHighlight: 'дз',
        note: 'Мяккі гук [д’] ператвараецца ў звонкае «дз».',
      },
      {
        id: 'p-ts',
        ruWord: 'тихий',
        ruHighlight: 'ти',
        byWord: 'ціхі',
        byHighlight: 'ці',
        note: 'Мяккі гук [т’] перад галоснай пераходзіць у «ц» (цеканне).',
      },
    ],
    challengePrompt: 'Выберы беларускую фразу, напісаную без памылак:',
    options: ['машина и дзень', 'машына і дзень', 'машына і день'],
    correctOptionIndex: 1,
    strategyHint:
      'Правер два правілы адначасова: пасля цвёрдых шыпячых (ж, ш) у беларускай мове пішам «ы», а мяккі гук [д’] пераходзіць у «дз». І саюз пішацца «і»!',
    explanation: 'Правільна: «машына і дзень» — цвёрды «шы» + беларускае дзеканне «дз».',
  },
  {
    id: 'ex-bel-homonyms',
    skillId: 'bel-gender-homonyms',
    subject: 'belarusian',
    engine: 'contrastive-pair',
    title: 'Хітрыя словы: сабака, качка, трус',
    prompt:
      'Некаторыя беларускія словы маюць іншы род або зусім іншае значэнне! Паглядзі карткі і выберы правільны пераклад.',
    ruleTag: 'Род слоў і словы-сябры',
    pairs: [
      {
        id: 'p-dog',
        ruWord: 'моя собака',
        ruHighlight: 'моя',
        byWord: 'мой сабака',
        byHighlight: 'мой',
        note: 'У беларускай мове «сабака» — мужчынскага роду!',
      },
      {
        id: 'p-duck',
        ruWord: 'утка',
        ruHighlight: 'утка',
        byWord: 'качка',
        byHighlight: 'качка',
        note: '«Качка» па-беларуску — гэта птушка (утка), а не гайданне!',
      },
      {
        id: 'p-rabbit',
        ruWord: 'кролик',
        ruHighlight: 'кролик',
        byWord: 'трус',
        byHighlight: 'трус',
        note: 'Пушысты звярок з доўгімі вушамі па-беларуску — «трус».',
      },
    ],
    challengePrompt: 'Як правільна сказаць па-беларуску «Мой пушистый кролик и большая собака»?',
    options: [
      'Мой пухнаты трус і вялікая сабака',
      'Мой пухнаты трус і вялікі сабака',
      'Мая пухнатая качка і вялікі сабака',
    ],
    correctOptionIndex: 1,
    strategyHint:
      'Звярні ўвагу на першую і другую карткі вышэй: правер, як па-беларуску называецца кролик і якога роду слова «сабака» (ён ці яна?).',
    explanation: 'Правільна: «Мой пухнаты трус і вялікі сабака» — абодва словы мужчынскага роду.',
  },

  // АНГЛИЙСКИЙ ЯЗЫК
  {
    id: 'ex-eng-fix-kesha',
    skillId: 'eng-have-got-fix',
    subject: 'english',
    engine: 'phrase-forge',
    title: 'Поправь ошибку Кеши (have / has got)',
    prompt:
      'Кеша хотел похвастаться своей зелёной лягушкой, но перепутал слова. Нажимай на нужные карточки в правильном порядке, чтобы собрать верное английское предложение (2 лишние карточки оставь внизу).',
    mode: 'fix-kesha',
    keshaBrokenSentence: 'I has got a green frog.',
    targetMeaningRu: 'У меня есть зелёная лягушка.',
    slotGuide: 'Кто? → глагол «имеет» → артикль → цвет → животное',
    wordBank: ['I', 'have', 'has', 'got', 'a', 'an', 'green', 'frog.'],
    correctTokens: ['I', 'have', 'got', 'a', 'green', 'frog.'],
    phoneticHint:
      'С местоимениями I, you, we, they используем have got; с he, she, it — has got. Артикль a ставим перед согласным звуком, а an — перед гласным.',
    strategyHint:
      'Проверь два места в ошибке Кеши: какая форма глагола дружит с местоимением «я» (I), и с какого звука — гласного или согласного — начинается слово перед существительным?',
    explanation: 'Для I, you, we, they используем have got. Для he, she, it — has got. «I have got a green frog.»',
  },
  {
    id: 'ex-eng-phonics-magic-e',
    skillId: 'eng-phonics-a-sounds',
    subject: 'english',
    engine: 'phonics-houses',
    title: 'Волшебная немая «e» (cat → cake)',
    prompt:
      'Разложи 6 слов в два домика чтения: где на конце нет «e» (короткий звук [æ]), а где в конце прячется немая «e» (звук [eɪ]).',
    houseA: {
      label: 'Короткий звук [æ] («э-а»)',
      soundTag: '[æ]',
      ruleHint: 'Закрытый слог: слово заканчивается на согласную, немой «e» в конце нет.',
    },
    houseB: {
      label: 'Алфавитный звук [eɪ] («эй»)',
      soundTag: '[eɪ]',
      ruleHint: 'Открытый слог: в самом конце стоит немая «e» и «открывает» букву a.',
    },
    words: [
      {
        id: 'ph1',
        word: 'cat',
        translation: 'кот',
        targetHouse: 'A',
        clue: 'На конце согласная t — слог закрыт, буква «a» звучит коротко [æ].',
      },
      {
        id: 'ph2',
        word: 'cake',
        translation: 'торт',
        targetHouse: 'B',
        clue: 'На конце немая «e» — она открывает слог, буква «a» читается [eɪ].',
      },
      {
        id: 'ph3',
        word: 'hat',
        translation: 'шляпа',
        targetHouse: 'A',
        clue: 'На конце буква t, немой «e» нет — короткий звук [æ].',
      },
      {
        id: 'ph4',
        word: 'name',
        translation: 'имя',
        targetHouse: 'B',
        clue: 'В конце прячется немая «e» — читаем через алфавитный звук [eɪ].',
      },
      {
        id: 'ph5',
        word: 'bag',
        translation: 'рюкзак',
        targetHouse: 'A',
        clue: 'Слово заканчивается на согласную g — закрытый слог [æ].',
      },
      {
        id: 'ph6',
        word: 'plane',
        translation: 'самолёт',
        targetHouse: 'B',
        clue: 'В конце стоит волшебная «e» — поэтому читаем [pleɪn].',
      },
    ],
    ruleQuestion: 'Что делает немая буква «e» на конце английского слова?',
    ruleOptions: [
      'Она громко читается в самом конце слова как русская «е».',
      'Она сама молчит, но «открывает» слог, и буква «a» начинает читаться как в алфавите — [eɪ].',
      'Она убирает первую букву слова.',
    ],
    correctRuleIndex: 1,
    strategyHint:
      'Смотри на самую последнюю букву слова! Если слово заканчивается на согласную — звук короткий [æ]. Если в конце стоит буква «e» — она работает как ключик для звука [eɪ].',
    explanation:
      'В закрытом слоге (cat, hat, bag) буква «a» читается коротко [æ]. Немая «e» на конце (cake, name, plane) сама не звучит, но открывает слог — и «a» читается как в алфавите [eɪ]!',
  },
  {
    id: 'ex-eng-plural-can',
    skillId: 'eng-plural-can',
    subject: 'english',
    engine: 'phrase-forge',
    title: 'Конструктор фраз: множественное -es и глагол can',
    prompt:
      'Собери из плиток правильное английское предложение, которое соответствует русской фразе в рамке. Помни: две лишние плитки с ошибками нужно оставить внизу!',
    mode: 'build-phrase',
    targetMeaningRu: 'Две лисицы умеют прыгать через три коробки.',
    slotGuide: 'Сколько и кто? → умеют → действие → через → сколько и что?',
    wordBank: ['Two', 'fox', 'foxes', 'can', 'jump', 'jumps', 'over', 'three', 'boxes.'],
    correctTokens: ['Two', 'foxes', 'can', 'jump', 'over', 'three', 'boxes.'],
    phoneticHint:
      'Правило -es: если слово заканчивается на -x, -s, -sh, -ch, во множественном числе добавляем -es. А после слова can действие всегда стоит в начальной форме (без -s на конце).',
    strategyHint:
      'Проверь две ловушки в плитках: 1) когда животных или предметов больше одного и слово оканчивается на -x, выбирай форму с -es; 2) после слова «умеют» глагол никогда не берёт окончание -s.',
    explanation: 'fox → foxes, box → boxes (после шипящего x ставим -es), а после can глагол не меняется: can jump.',
  },

  // ЧЕЛОВЕК И МИР (POE-симулятор)
  {
    id: 'ex-world-bog-poe',
    skillId: 'world-bog-ecosystem',
    subject: 'world',
    engine: 'poe-simulator',
    title: 'Мини-опыт: Верховое болото Беларуси',
    prompt:
      'Проверь, как вода помогает болоту Ельня. 1) Угадай ответ, 2) подвигай ползунок воды, 3) сделай вывод.',
    scenarioType: 'bog-ecosystem',
    predictionQuestion: 'Что произойдёт с мхом сфагнумом и клюквой, если влажность торфа резко упадёт ниже 40%?',
    predictionOptions: [
      'Клюква даст в два раза больше ягод, так как станет суше.',
      'Сфагнум высохнет, торф начнёт разрушаться, а клюква и журавли исчезнут.',
      'Влажность воды никак не влияет на растения болота.',
    ],
    correctPredictionIndex: 1,
    parameterLabel: 'Уровень влажности болота',
    parameterUnit: '%',
    parameterMin: 20,
    parameterMax: 95,
    parameterInitial: 50,
    targetRange: [70, 88],
    states: {
      low: {
        statusLabel: 'Пересыхание и риск пожаров',
        summary: 'При влажности ниже 70% мох сфагнум теряет упругость и высыхает.',
        detail: 'Корневая система клюквы страдает без воды, журавли улетают, а сухой торф становится пожароопасным.',
      },
      optimal: {
        statusLabel: 'Здоровое верховое болото (70–88%)',
        summary: 'Сфагнум впитывает воду как губка и очищает её для рек.',
        detail: 'Клюква плодоносит, болотные сосны растут устойчиво, а серые журавли безопасно выводят птенцов.',
      },
      high: {
        statusLabel: 'Сильное затопление (>88%)',
        summary: 'Вода заливает кочки — кустарнички клюквы не успевают получать воздух.',
        detail: 'При избытке открытой воды болото превращается в озеро, а кочкам сфагнума нужно время для образования.',
      },
    },
    explanationQuestion: 'Какой главный вывод подтвердил наш эксперимент?',
    explanationOptions: [
      'Болота нужно полностью осушать, чтобы там росли дубы.',
      'Болото — хрупкая система-фильтр: мох сфагнум держит воду, сохраняя клюкву и чистые реки.',
      'На болоте влажность всегда должна быть 20%.',
    ],
    correctExplanationIndex: 1,
    strategyHint:
      'После фиксации прогноза подвигай ползунок сначала влево (в засуху), затем в середину и вправо — посмотри, при какой влажности на картинке появляются красные ягоды клюквы и журавли.',
  },
  {
    id: 'ex-world-compass-poe',
    skillId: 'world-compass-orientation',
    subject: 'world',
    engine: 'poe-simulator',
    title: 'Мини-опыт: Компас и полуденное солнце',
    prompt:
      'Представь ясный полдень в лесу. Сначала угадай, куда покажет тень, потом покрути компас и проверь себя.',
    scenarioType: 'compass-sun',
    predictionQuestion: 'Если в полдень в Беларуси встать спиной к солнцу, в какой стороне окажется Север?',
    predictionOptions: [
      'Прямо впереди (куда падает твоя тень).',
      'Позади тебя (где светит солнце).',
      'Всегда строго справа.',
    ],
    correctPredictionIndex: 0,
    parameterLabel: 'Поворот компаса',
    parameterUnit: '°',
    parameterMin: 0,
    parameterMax: 350,
    parameterInitial: 180,
    targetRange: [0, 20],
    states: {
      low: {
        statusLabel: 'Курс на Север (0°–20°)',
        summary: 'Твоя тень от полуденного солнца смотрит прямо вперёд — на Север!',
        detail: 'Восток находится по правую руку (90°), Запад по левую (270°), а Юг с солнцем — за спиной (180°).',
      },
      optimal: {
        statusLabel: 'Курс на Север (0°–20°)',
        summary: 'Твоя тень от полуденного солнца смотрит прямо вперёд — на Север!',
        detail: 'Восток находится по правую руку (90°), Запад по левую (270°), а Юг с солнцем — за спиной (180°).',
      },
      high: {
        statusLabel: 'Курс отклонён от Севера',
        summary: 'Сейчас ты идёшь в сторону Востока, Юга или Запада — сверь направление с тенью.',
        detail: 'Попробуй повернуть ползунок к отметке «С» (Север), чтобы сверить направление.',
      },
    },
    explanationQuestion: 'Почему этот способ работает в Беларуси?',
    explanationOptions: [
      'Потому что в полдень солнце в наших широтах находится на юге, и тень указывает на север.',
      'Потому что ветер всегда дует с запада.',
      'Потому что деревья растут только на юг.',
    ],
    correctExplanationIndex: 0,
    strategyHint:
      'Вспомни: в Беларуси в полдень солнце светит с южной стороны. Значит, куда будет падать тень от предмета, если встать к солнцу спиной?',
  },
  {
    id: 'ex-world-eye-poe',
    skillId: 'world-eye-hygiene',
    subject: 'world',
    engine: 'poe-simulator',
    title: 'Мини-опыт: Как сберечь зрение при чтении',
    prompt:
      'Проверь, как расстояние до книги влияет на глаза. Сначала угадай, потом подвинь книгу ползунком и сделай вывод.',
    scenarioType: 'eye-hygiene',
    predictionQuestion: 'Что происходит с глазами, если читать книгу ближе 20 см от лица?',
    predictionOptions: [
      'Глаза меньше устают, потому что буквы кажутся крупнее.',
      'Мышцы глаза сильно напрягаются, зрение быстро утомляется и может ухудшаться.',
      'Расстояние до книги не влияет на глаза.',
    ],
    correctPredictionIndex: 1,
    parameterLabel: 'Расстояние от глаз до книги',
    parameterUnit: ' см',
    parameterMin: 12,
    parameterMax: 55,
    parameterInitial: 18,
    targetRange: [30, 38],
    states: {
      low: {
        statusLabel: 'Слишком близко (<30 см): перегрузка!',
        summary: 'Глазные мышцы сжаты, чтобы удержать фокус на близких буквах.',
        detail: 'Через 10–15 минут такого чтения появляется усталость и риск близорукости.',
      },
      optimal: {
        statusLabel: 'Безопасная зона (30–38 см)',
        summary: 'Идеальный баланс: буквы чёткие, а мышцы хрусталика работают спокойно.',
        detail: 'При хорошем боковом освещении глаза читают легко и без переутомления.',
      },
      high: {
        statusLabel: 'Слишком далеко (>38 см)',
        summary: 'Приходится щуриться, чтобы разглядеть мелкий шрифт.',
        detail: 'Придвинь учебник на расстояние локтя (примерно 30–35 см).',
      },
    },
    explanationQuestion: 'Как легко измерить безопасную дистанцию до учебника за партой?',
    explanationOptions: [
      'Упереться локтем в стол и коснуться кончиками пальцев виска — это около 30–35 см.',
      'Лечь подбородком прямо на парту.',
      'Читать в полной темноте с экраном на максимуме.',
    ],
    correctExplanationIndex: 0,
    strategyHint:
      'Подвигай ползунок так, чтобы глаз на рисунке стал зелёным и спокойным, а потом подумай, какой частью руки можно легко отмерить такое же расстояние за партой.',
  },
];

export function getExercisesForSubject(subject: SubjectId): ExerciseSpec[] {
  return EXERCISES.filter((e) => e.subject === subject);
}
```

### `src/domain/homeworkTemplates.ts`

```tsx
import type { HomeworkLadderResult, SubjectId } from './types';
import { sanitizeForLLM } from './progress';

export interface HomeworkPreset {
  id: string;
  subject: SubjectId;
  label: string;
  problemText: string;
}

export const HOMEWORK_PRESETS: HomeworkPreset[] = [
  {
    id: 'hw-math-1',
    subject: 'math',
    label: 'Покупка в 2 действия',
    problemText:
      'Маша купила 3 тетради по 4 рубля и пенал за 15 рублей. Сколько всего рублей она заплатила за покупку?',
  },
  {
    id: 'hw-math-2',
    subject: 'math',
    label: 'Деление с остатком',
    problemText: 'Выполни деление с остатком и проверь: 29 : 6.',
  },
  {
    id: 'hw-rus-1',
    subject: 'russian',
    label: 'Безударная гласная',
    problemText: 'Вставь пропущенную букву и подбери проверочное слово: л_сной, тр_пинка.',
  },
  {
    id: 'hw-rus-2',
    subject: 'russian',
    label: 'Разбор слова по составу',
    problemText: 'Разбери по составу (приставка, корень, суффикс, окончание) слово «поездка».',
  },
  {
    id: 'hw-bel-1',
    subject: 'belarusian',
    label: 'Выбар «у» або «ў»',
    problemText: 'Устаў прапушчаную літару: «Наш наста_нік прыйшо_ ... клас».',
  },
  {
    id: 'hw-bel-2',
    subject: 'belarusian',
    label: 'Правапіс жы, шы і дз',
    problemText: 'Выправі памылкі ў словах: «машина, дзень, жиццё».',
  },
  {
    id: 'hw-eng-1',
    subject: 'english',
    label: 'Глагол have got / has got',
    problemText: 'Поставь правильную форму: «My sister ... (have got / has got) a funny cat».',
  },
  {
    id: 'hw-eng-2',
    subject: 'english',
    label: 'Артикль a или an',
    problemText: 'Выбери артикль a или an для слов: «... apple, ... green frog».',
  },
  {
    id: 'hw-world-1',
    subject: 'world',
    label: 'Ориентирование по солнцу',
    problemText: 'Куда показывает твоя тень в полдень в Беларуси и как по ней найти восток?',
  },
  {
    id: 'hw-world-2',
    subject: 'world',
    label: 'Верховое болото и клюква',
    problemText: 'Почему на верховом болоте нельзя резко снижать уровень воды?',
  },
];

/**
 * Понятный пошаговый помощник для ученика 3 класса РБ.
 * Разбирает задание на 4 простых шага с проверкой первого шага и без готового ответа.
 */
export function buildDeterministicHomeworkLadder(
  subject: SubjectId,
  rawProblem: string
): HomeworkLadderResult {
  const sanitizedProblem = sanitizeForLLM(rawProblem);
  const lower = sanitizedProblem.toLowerCase();

  if (subject === 'math') {
    const divMatch = sanitizedProblem.match(/(\d+)\s*[:÷/]\s*(\d+)/);
    if (lower.includes('остат') || divMatch) {
      const dividend = divMatch ? Number(divMatch[1]) : null;
      const divisor = divMatch ? Number(divMatch[2]) : null;
      const expectedQuotient =
        dividend && divisor && divisor > 0 ? String(Math.floor(dividend / divisor)) : undefined;

      return {
        source: 'deterministic-template',
        subject,
        sanitizedProblem,
        step1_metacognitive: {
          question:
            dividend && divisor
              ? `Делится ли ${dividend} на ${divisor} ровно по таблице умножения?`
              : 'Делится ли первое число на второе ровно по таблице умножения?',
          whyItMatters:
            'Если ровно не делится, сначала ищем самое близкое меньшее число из таблицы умножения.',
          promptChoices: [
            'Да, делится без остатка',
            'Нет — нужно взять самое близкое меньшее число из таблицы умножения',
            'Нужно просто сложить эти два числа',
          ],
          correctChoiceIndex: 1,
          choiceFeedbacks: [
            'Проверь по таблице умножения: это число там не встречается ровно.',
            'Точно! Сначала найдём, сколько раз второе число целиком помещается в первом.',
            'При делении с остатком мы раскладываем поровну, а не складываем.',
          ],
        },
        step2_ruleOrStrategy: {
          ruleTitle: 'Как делить с остатком',
          ruleExplanation:
            '1) Подбери самое большое число до делимого, которое делится ровно. 2) Вычти его — это остаток. 3) Проверь: остаток всегда меньше делителя!',
        },
        step3_visualModel: {
          modelTitle: 'Простая схема деления',
          blocks: [
            {
              label: '1. Таблица',
              value:
                dividend && divisor
                  ? `Сколько раз по ${divisor} поместится в ${dividend}?`
                  : 'Сколько раз делитель помещается целиком?',
            },
            {
              label: '2. Остаток',
              value:
                dividend && divisor
                  ? `Сколько останется от ${dividend} после этого?`
                  : 'Делимое − найденное число = остаток',
            },
            {
              label: '3. Проверка',
              value: divisor ? `Остаток должен быть меньше ${divisor}` : 'Остаток < делителя',
            },
          ],
        },
        step4_oneSubstep: {
          substepHint:
            dividend && divisor
              ? `Сделай первый шаг: сколько целых раз по ${divisor} помещается в числе ${dividend}? (напиши только целую часть без остатка)`
              : 'Сделай первый шаг: найди целую часть по таблице умножения.',
          substepInputLabel: 'Сколько получилось целых (без остатка)?',
          expectedSubstepAnswer: expectedQuotient,
          whyQuestion: 'Почему остаток в ответе не может быть больше или равен делителю?',
          whyOptions: [
            'Потому что тогда можно было бы раздать ещё по одному предмету на каждую группу',
            'Потому что так просто договорились в учебнике',
          ],
          correctWhyIndex: 0,
          finalReminder:
            'Отлично! Теперь отними полученное произведение от делимого в тетради — так ты сам найдёшь остаток и запишешь полный ответ.',
        },
      };
    }

    if (lower.includes('площад') || lower.includes('периметр') || lower.includes('см') || lower.includes('сторона')) {
      return {
        source: 'deterministic-rule',
        subject,
        sanitizedProblem,
        step1_metacognitive: {
          question: 'Что просят найти в задаче — длину заборчика вокруг фигуры или место внутри неё?',
          whyItMatters:
            'Заборчик вокруг — это периметр (складываем стороны), а место внутри — это площадь (умножаем длину на ширину).',
          promptChoices: [
            'Периметр — сумма длин всех сторон вокруг фигуры',
            'Площадь — сколько квадратных сантиметров помещается внутри',
            'Вес фигуры в килограммах',
          ],
          correctChoiceIndex: 0,
          choiceFeedbacks: [
            'Отлично, если ищем периметр — будем складывать все стороны фигуры!',
            'Отлично, если ищем площадь — будем умножать длину на ширину!',
            'В сантиметрах измеряют длину или площадь, а не вес.',
          ],
        },
        step2_ruleOrStrategy: {
          ruleTitle: 'Запоминаем формулу',
          ruleExplanation:
            'Периметр прямоугольника: (длина + ширина) × 2. Площадь прямоугольника: длина × ширина (получаются см²).',
        },
        step3_visualModel: {
          modelTitle: 'Схема прямоугольника',
          blocks: [
            { label: 'Дано', value: 'Длина (a) и ширина (b) из условия' },
            { label: 'Если периметр', value: 'Сложи длину и ширину, потом умножь на 2' },
            { label: 'Если площадь', value: 'Умножь длину на ширину' },
          ],
        },
        step4_oneSubstep: {
          substepHint:
            'Выпиши в тетради длину и ширину фигуры. Если одна из сторон неизвестна («на сколько-то больше/меньше»), найди сначала её в 1-м действии.',
          whyQuestion: 'Чем отличается запись ответа для периметра и площади?',
          whyOptions: [
            'Периметр пишут в см, а площадь — в квадратных сантиметрах (см²)',
            'Они записываются абсолютно одинаково',
          ],
          correctWhyIndex: 0,
          finalReminder:
            'Супер! Теперь подставь числа в нужную формулу и запиши итоговый ответ в тетрадь.',
        },
      };
    }

    // Двухшаговая задача на покупку (извлекаем конкретные числа, если есть «N ... по M ... и ... за K»)
    const buyMatch = sanitizedProblem.match(/(\d+)\s+([а-яё]+)\s+по\s+(\d+)/i);
    const extraMatch = sanitizedProblem.match(/за\s+(\d+)/i);
    const qty = buyMatch ? Number(buyMatch[1]) : null;
    const itemWord = buyMatch ? buyMatch[2] : 'предметов';
    const priceEach = buyMatch ? Number(buyMatch[3]) : null;
    const extraPrice = extraMatch ? Number(extraMatch[1]) : null;
    const expectedFirstProduct = qty && priceEach ? String(qty * priceEach) : undefined;

    return {
      source: 'deterministic-template',
      subject,
      sanitizedProblem,
      step1_metacognitive: {
        question: 'Можно ли сразу в одно действие ответить на главный вопрос задачи?',
        whyItMatters:
          'Если одна из покупок дана в виде «несколько штук по одной цене», сначала узнаём её цену целиком.',
        promptChoices: [
          'Можно сразу сложить все числа из текста задачи',
          qty && priceEach
            ? `Нет — сначала нужно узнать, сколько стоят ${qty} ${itemWord} по ${priceEach} руб.`
            : 'Нет — сначала нужно узнать стоимость одинаковых предметов',
          'Нужно просто выбрать самое большое число',
        ],
        correctChoiceIndex: 1,
        choiceFeedbacks: [
          `Осторожно: ${qty ?? 'количество'} штук и ${priceEach ?? 'цена'} рублей — это разные величины, их нельзя просто сложить!`,
          'Верно! Сначала посчитаем стоимость первой покупки, а уже потом объединим со второй.',
          'В задаче нужно посчитать всю покупку, а не просто выбрать число.',
        ],
      },
      step2_ruleOrStrategy: {
        ruleTitle: 'Правило «Сначала одинаковые покупки»',
        ruleExplanation:
          'Когда покупают несколько одинаковых вещей по одной цене, их общую стоимость находят умножением. Потом к результату прибавляют цену остальной покупки.',
      },
      step3_visualModel: {
        modelTitle: 'Понятная схема покупки',
        blocks: [
          {
            label: '1-я покупка',
            value:
              qty && priceEach
                ? `${qty} шт. по ${priceEach} руб. (нужно посчитать)`
                : 'Цена × количество одинаковых вещей',
          },
          {
            label: '2-я покупка',
            value: extraPrice ? `Ещё ${extraPrice} руб. (уже известно)` : 'Вторая сумма из условия',
          },
          {
            label: 'Итог задачи',
            value: 'Первая покупка + вторая покупка = ?',
          },
        ],
      },
      step4_oneSubstep: {
        substepHint:
          qty && priceEach
            ? `Посчитай только первую покупку: сколько стоят ${qty} ${itemWord} по ${priceEach} руб.?`
            : 'Посчитай сначала стоимость одинаковых предметов.',
        substepInputLabel: 'Впиши ответ (только одно число):',
        expectedSubstepAnswer: expectedFirstProduct,
        whyQuestion: 'Почему мы здесь умножаем, а не складываем эти два числа?',
        whyOptions: [
          'Потому что одна и та же цена повторяется несколько раз',
          'Потому что умножение всегда идёт первым во всех задачах',
        ],
        correctWhyIndex: 0,
        finalReminder:
          extraPrice
            ? `Начало готово! Теперь в тетради прибавь к этому числу ${extraPrice} руб. — и ты сам получишь итоговый ответ!`
            : 'Начало готово! Теперь в тетради добавь вторую часть из условия — и итоговый ответ готов!',
      },
    };
  }

  if (subject === 'russian') {
    if (lower.includes('пристав') || lower.includes('корен') || lower.includes('суффикс') || lower.includes('оконч')) {
      return {
        source: 'deterministic-rule',
        subject,
        sanitizedProblem,
        step1_metacognitive: {
          question: 'С какой части слова всегда начинают разбор по составу?',
          whyItMatters:
            'Если сразу не отделить изменяемое окончание в конце слова, его легко перепутать с суффиксом.',
          promptChoices: [
            'С окончания — для этого меняем форму слова (один — много)',
            'С первой буквы слова наугад',
            'С середины слова',
          ],
          correctChoiceIndex: 0,
          choiceFeedbacks: [
            'Точно! Сначала меняем форму слова (нет чего? много чего?), и меняющаяся концовка покажет окончание.',
            'Нет, в начале слова обычно стоит приставка или сразу корень.',
            'Без окончания можно ошибиться с границей суффикса.',
          ],
        },
        step2_ruleOrStrategy: {
          ruleTitle: 'Порядок разбора слова по шагам',
          ruleExplanation:
            '1) Измени слово → найди окончание и основу. 2) Подбери 2–3 родственных слова → найди общий корень. 3) Посмотри, что стоит перед корнем (приставка) и после корня (суффикс).',
        },
        step3_visualModel: {
          modelTitle: 'Вагончики слова',
          blocks: [
            { label: '¬ Приставка', value: 'Стоит перед корнем (по-, при-, за-)' },
            { label: '⌒ Корень', value: 'Общая часть родственных слов' },
            { label: '∧ Суффикс + □ Окончание', value: 'Стоят после корня в конце слова' },
          ],
        },
        step4_oneSubstep: {
          substepHint:
            'Сделай 1-й шаг: измени своё слово по вопросу (например, «нет чего?») и посмотри, какие буквы в конце изменились — это и есть окончание.',
          whyQuestion: 'Зачем подбирать родственные слова для поиска корня?',
          whyOptions: [
            'Чтобы увидеть общую часть, в которой хранится главный смысл слова',
            'Чтобы сделать слово длиннее',
          ],
          correctWhyIndex: 0,
          finalReminder:
            'Отлично! Отдели окончание квадратом в тетради, а затем выдели корень, приставку и суффикс.',
        },
      };
    }

    return {
      source: 'deterministic-template',
      subject,
      sanitizedProblem,
      step1_metacognitive: {
        question: 'Почему в пропущенном месте легко ошибиться без проверки?',
        whyItMatters:
          'Без ударения гласный звук слышится слабо (а вместо о, и вместо е). Его нужно поставить под сильное ударение!',
        promptChoices: [
          'Потому что этот гласный безударный — нужно подобрать родственное слово с ударением на него',
          'Потому что в русском языке все гласные пишутся одинаково',
          'Нужно просто пересчитать буквы в слове',
        ],
        correctChoiceIndex: 0,
        choiceFeedbacks: [
          'Верно! Нам нужно слово-фонарик, где спорная буква окажется под ударением.',
          'Нет, под ударением и без ударения гласные звучат по-разному.',
          'Количество букв не подскажет, какую гласную писать.',
        ],
      },
      step2_ruleOrStrategy: {
        ruleTitle: 'Правило проверочного слова-фонарика',
        ruleExplanation:
          'Измени слово или подбери однокоренное так, чтобы проверяемый гласный звук звучал отчётливо — прямо под ударением.',
      },
      step3_visualModel: {
        modelTitle: 'Как проверить слово в 3 действия',
        blocks: [
          { label: '1. Найди слабый слог', value: 'Позови слово и найди, где звук неясный' },
          { label: '2. Подбери пару', value: 'Чтобы ударение упало прямо на спорную букву' },
          { label: '3. Проверь ловушки', value: 'Если ударение на другом слоге — слово не проверяет!' },
        ],
      },
      step4_oneSubstep: {
        substepHint:
          'Попробуй подобрать к первому слову из задания короткое родственное слово (или изменить число: один / много), чтобы ударение упало на корень.',
        whyQuestion: 'Почему слово «сосновый» не подходит для проверки слова «сосна»?',
        whyOptions: [
          'Потому что в «сосновый» ударение падает на второй слог, а первый всё равно не слышен чётко',
          'Потому что это слово слишком длинное',
        ],
        correctWhyIndex: 0,
        finalReminder:
          'Молодец! Теперь запиши рядом проверочное слово в тетрадь и уверенно вставь нужную букву.',
      },
    };
  }

  if (subject === 'belarusian') {
    return {
      source: 'deterministic-template',
      subject,
      sanitizedProblem,
      step1_metacognitive: {
        question: 'На што трэба паглядзець у першую чаргу перад выбарам «у» або «ў»?',
        whyItMatters:
          'Выбар «у» ці «ў» залежыць не ад сэнсу, а ад таго, якая літара стаіць прама перад гэтым гукам.',
        promptChoices: [
          'На літару перад пропускам: галосная яна ці зычная',
          'На апошнюю літару ў канцы сказа',
          'На колькасць складоў у слове',
        ],
        correctChoiceIndex: 0,
        choiceFeedbacks: [
          'Дакладна! Галосная перад гукам [у] патрабуе «ў», а зычная ці паўза — звычайную «у».',
          'Не, важная менавіта літара-сусед перад прапушчаным гукам.',
          'Колькасць складоў не ўплывае на выбар «у / ў».',
        ],
      },
      step2_ruleOrStrategy: {
        ruleTitle: 'Правіла беларускай мовы',
        ruleExplanation:
          'Пасля галоснай перад зычнай пішам «ў» (воўк, прыйшоў). Пасля зычнай або ў пачатку сказа — звычайную «у» (у клас). Пасля цвёрдых шыпячых ж, ш заўсёды пішам «ы» (жы, шы).',
      },
      step3_visualModel: {
        modelTitle: 'Простая падказка-схема',
        blocks: [
          { label: 'Галосная + [у]', value: 'Пішам «ў» (напрыклад: дадому → дамоў)' },
          { label: 'Зычная / паўза + [у]', value: 'Пішам «у» (у лесе)' },
          { label: 'Ж, Ш + галосны', value: 'Заўсёды пішам «ы» (машына, жыццё)' },
        ],
      },
      step4_oneSubstep: {
        substepHint:
          'Паглядзі на першы пропуск у сваім заданні: якая літара стаіць непасрэдна перад ім — галосная ці зычная?',
        whyQuestion: 'Чаму ў адным слове пасля галоснай пішам «ў», а пасля паўзы перад новым словам — «у»?',
        whyOptions: [
          'Таму што пасля галоснай гук [у] скарачаецца і ператвараецца ў нескладовае «ў»',
          'Таму што літара «ў» не можа стаяць у сказе двойчы',
        ],
        correctWhyIndex: 0,
        finalReminder:
          'Цудоўна! Цяпер правер кожны пропуск па гэтай схеме і акуратна запішы сказ у сшытак.',
      },
    };
  }

  if (subject === 'english') {
    return {
      source: 'deterministic-rule',
      subject,
      sanitizedProblem,
      step1_metacognitive: {
        question: 'Про кого говорится в предложении — про «я / мы / они» или про «он / она / оно»?',
        whyItMatters:
          'От главного героя зависит выбор английского глагола (have got или has got) и окончания.',
        promptChoices: [
          'Нужно сначала определить, кто выполняет действие (местоимение)',
          'В английском языке слова можно ставить в любом порядке',
          'Всегда выбираем самое длинное слово',
        ],
        correctChoiceIndex: 0,
        choiceFeedbacks: [
          'Точно! Например, «my sister» (моя сестра) — это «она» (she), а значит нужна форма для одного человека.',
          'В английском строгий порядок слов и точный выбор формы для he/she/it.',
          'Длина слова не влияет на правило.',
        ],
      },
      step2_ruleOrStrategy: {
        ruleTitle: 'Простое правило выбора',
        ruleExplanation:
          'Для I, you, we, they берём «have got», а для he, she, it (и для одного имени или животного) — «has got». Артикль «a» ставим перед согласным звуком, «an» — перед гласным.',
      },
      step3_visualModel: {
        modelTitle: 'Таблица-помощник',
        blocks: [
          { label: 'I / you / we / they', value: 'have got · are · can jump' },
          { label: 'he / she / it (1 герой)', value: 'has got · is · can jump' },
          { label: 'Артикль a / an', value: 'a frog (согл.) · an apple (гласн.)' },
        ],
      },
      step4_oneSubstep: {
        substepHint:
          'Замени главного героя в задании на местоимение: если это «она» (she) или «он» (he) — бери форму для единственного числа.',
        whyQuestion: 'Почему в фразе «My sister ... a cat» мы проверяем, кто такая «my sister»?',
        whyOptions: [
          'Потому что «my sister» можно заменить на «she», а с «she» дружит особая форма глагола',
          'Потому что слово «cat» всегда меняет глагол',
        ],
        correctWhyIndex: 0,
        finalReminder:
          'Отлично! Теперь выбери нужную форму по табличке выше и запиши готовое английское предложение в тетрадь.',
      },
    };
  }

  // Человек и мир
  return {
    source: 'deterministic-rule',
    subject,
    sanitizedProblem,
    step1_metacognitive: {
      question: 'Какая связь есть между условием (солнцем или водой) и тем, что происходит в природе?',
      whyItMatters:
        'В предмете «Человек и мир» важно понять причину и следствие, а не заучивать ответ наизусть.',
      promptChoices: [
        'Нужно проследить цепочку: что изменилось первым → что из этого получилось',
        'В природе всё происходит без всякой причины',
        'Достаточно угадать одно любое слово',
      ],
      correctChoiceIndex: 0,
      choiceFeedbacks: [
        'Верно! Когда знаешь причину, сам сразу выводишь правильный ответ.',
        'У каждого явления в природе есть своя понятная причина.',
        'Лучше понять связь, чтобы легко отвечать на любой похожий вопрос.',
      ],
    },
    step2_ruleOrStrategy: {
      ruleTitle: 'Памятка исследователя природы',
      ruleExplanation:
        'В Беларуси в полдень (около 13:00) солнце находится на Юге, поэтому тень смотрит на Север (справа — Восток, слева — Запад). На верховом болоте мох сфагнум удерживает воду для клюквы и журавлей.',
    },
    step3_visualModel: {
      modelTitle: 'Карта ориентиров',
      blocks: [
        { label: 'Полдень (Солнце)', value: 'На Юге (светит в спину)' },
        { label: 'Тень впереди', value: 'Показывает на Север' },
        { label: 'Руки в стороны', value: 'Справа Восток · Слева Запад' },
      ],
    },
    step4_oneSubstep: {
      substepHint:
        'Представь картинку: в полдень солнце светит с Юга тебе в спину, а перед тобой лежит твоя тень.',
      whyQuestion: 'Как, глядя вдоль своей полуденной тени на Север, легко найти Восток?',
      whyOptions: [
        'Вытянуть руки в стороны: правая рука покажет на Восток, а левая — на Запад',
        'Посмотреть прямо вверх на облака',
      ],
      correctWhyIndex: 0,
      finalReminder:
        'Молодец! Теперь запиши ответ своими словами в 1–2 простых предложениях в тетрадь.',
    },
  };
}
```

### `src/domain/progress.ts`

```tsx
import { KNOWLEDGE_GRAPH } from './knowledgeGraph';
import type { AppUserState, AtlasDiscovery, HeroId, SubjectId } from './types';

export const DEFAULT_USER_STATE: AppUserState = {
  parentConsentGiven: true,
  parentConsentTimestamp: null,
  childNickname: 'Исследователь',
  gradeTier: '1-4',
  selectedHeroes: {
    math: 'gigabyte',
    russian: 'fox',
    belarusian: 'buslik',
    english: 'kesha',
    world: 'bear',
  },
  masteredSkillIds: [],
  attemptsBySkill: {},
  atlasDiscoveries: [],
  subscriptionPlan: 'free-trial',
};

export function selectHeroForSubject(
  state: AppUserState,
  subjectId: SubjectId,
  heroId: HeroId
): AppUserState {
  return {
    ...state,
    selectedHeroes: {
      ...state.selectedHeroes,
      [subjectId]: heroId,
    },
  };
}

export function isSkillUnlocked(masteredSkillIds: string[], skillId: string): boolean {
  const node = KNOWLEDGE_GRAPH.find((s) => s.id === skillId);
  if (!node) return false;
  if (node.prerequisites.length === 0) return true;
  return node.prerequisites.every((req) => masteredSkillIds.includes(req));
}

export function getSubjectProgress(
  masteredSkillIds: string[],
  subjectId: SubjectId
): { mastered: number; total: number; percent: number } {
  const nodes = KNOWLEDGE_GRAPH.filter((s) => s.subject === subjectId);
  const total = nodes.length;
  if (total === 0) return { mastered: 0, total: 0, percent: 0 };
  const mastered = nodes.filter((n) => masteredSkillIds.includes(n.id)).length;
  return {
    mastered,
    total,
    percent: Math.round((mastered / total) * 100),
  };
}

/**
 * Фиксирует попытку ученика без штрафов, потери жизней или сброса прогресса (Growth Mindset).
 * При успешном выполнении добавляет понимание правила в «Атлас открытий».
 */
export function recordExerciseAttempt(
  state: AppUserState,
  skillId: string,
  isCorrect: boolean,
  nowIso = new Date().toISOString()
): { nextState: AppUserState; newlyUnlockedDiscovery: AtlasDiscovery | null } {
  const prevAttempts = state.attemptsBySkill[skillId] ?? 0;
  const attemptsBySkill = {
    ...state.attemptsBySkill,
    [skillId]: prevAttempts + 1,
  };

  if (!isCorrect) {
    return {
      nextState: {
        ...state,
        attemptsBySkill,
      },
      newlyUnlockedDiscovery: null,
    };
  }

  const alreadyMastered = state.masteredSkillIds.includes(skillId);
  const masteredSkillIds = alreadyMastered
    ? state.masteredSkillIds
    : [...state.masteredSkillIds, skillId];

  const skillNode = KNOWLEDGE_GRAPH.find((s) => s.id === skillId);
  let newlyUnlockedDiscovery: AtlasDiscovery | null = null;
  let atlasDiscoveries = state.atlasDiscoveries;

  if (skillNode && !state.atlasDiscoveries.some((d) => d.skillId === skillId)) {
    newlyUnlockedDiscovery = {
      skillId,
      subject: skillNode.subject,
      title: skillNode.discoveryTitle,
      rule: skillNode.discoveryRule,
      example: skillNode.discoveryExample,
      unlockedAt: nowIso,
      attemptsTaken: prevAttempts + 1,
    };
    atlasDiscoveries = [newlyUnlockedDiscovery, ...state.atlasDiscoveries];
  }

  return {
    nextState: {
      ...state,
      attemptsBySkill,
      masteredSkillIds,
      atlasDiscoveries,
    },
    newlyUnlockedDiscovery,
  };
}

export function updateAtlasNote(
  state: AppUserState,
  skillId: string,
  note: string
): AppUserState {
  return {
    ...state,
    atlasDiscoveries: state.atlasDiscoveries.map((d) =>
      d.skillId === skillId ? { ...d, studentNote: note } : d
    ),
  };
}

/**
 * Закон РБ № 99-З: очищает текст домашнего задания от любых случайных персональных данных
 * (телефоны, email, пометки «Меня зовут ...») перед отправкой в серверный AI-маршрут.
 */
export function sanitizeForLLM(rawText: string): string {
  return rawText
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '[скрыто]')
    .replace(/(\+?\d[\d\s\-()]{7,}\d)/g, '[номер]')
    .replace(/(меня\s+зовут|я\s+учусь\s+в\s+школе)\s+[^\n,.!?]+/gi, '[ученик 3 класса]')
    .trim();
}
```

### `src/domain/progress.test.ts`

```tsx
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_USER_STATE,
  getSubjectProgress,
  isSkillUnlocked,
  recordExerciseAttempt,
  sanitizeForLLM,
  selectHeroForSubject,
} from './progress';
import { buildDeterministicHomeworkLadder } from './homeworkTemplates';

test('selectHeroForSubject updates hero only for the target subject', () => {
  const updated = selectHeroForSubject(DEFAULT_USER_STATE, 'math', 'kesha');
  assert.equal(updated.selectedHeroes.math, 'kesha');
  assert.equal(updated.selectedHeroes.belarusian, 'buslik');
  assert.equal(updated.selectedHeroes.russian, 'fox');
});

test('recordExerciseAttempt never penalizes on mistake and unlocks Atlas discovery on mastery', () => {
  const wrongRes = recordExerciseAttempt(DEFAULT_USER_STATE, 'math-place-value-1000', false);
  assert.equal(wrongRes.newlyUnlockedDiscovery, null);
  assert.equal(wrongRes.nextState.attemptsBySkill['math-place-value-1000'], 1);
  assert.equal(wrongRes.nextState.masteredSkillIds.length, 0);

  const rightRes = recordExerciseAttempt(
    wrongRes.nextState,
    'math-place-value-1000',
    true,
    '2026-12-03T10:00:00.000Z'
  );
  assert.ok(rightRes.newlyUnlockedDiscovery);
  assert.equal(rightRes.newlyUnlockedDiscovery?.attemptsTaken, 2);
  assert.equal(rightRes.nextState.masteredSkillIds.includes('math-place-value-1000'), true);
  assert.equal(rightRes.nextState.atlasDiscoveries.length, 1);

  const progress = getSubjectProgress(rightRes.nextState.masteredSkillIds, 'math');
  assert.equal(progress.mastered, 1);
  assert.equal(progress.total, 4);
  assert.equal(progress.percent, 25);
});

test('Knowledge Graph prerequisite unlocking checks parent skill mastery', () => {
  assert.equal(isSkillUnlocked([], 'math-place-value-1000'), true);
  assert.equal(isSkillUnlocked([], 'math-division-remainder'), false);
  assert.equal(isSkillUnlocked(['math-place-value-1000'], 'math-division-remainder'), true);
});

test('sanitizeForLLM strips emails, phones, and child names per Law RB 99-Z', () => {
  const raw = 'Меня зовут Иван Петров, мой тел +375 29 123-45-67, почта test@mail.by. Задача: 29 : 6.';
  const clean = sanitizeForLLM(raw);
  assert.equal(clean.includes('Иван Петров'), false);
  assert.equal(clean.includes('123-45-67'), false);
  assert.equal(clean.includes('test@mail.by'), false);
  assert.equal(clean.includes('29 : 6'), true);
});

import { EXERCISES } from './exercises';
import { HERO_LIST } from './heroes';

test('deterministic homework ladder never exposes the final answer (e.g. 27) and returns 4 steps with substep check', () => {
  const ladder = buildDeterministicHomeworkLadder(
    'math',
    'Маша купила 3 тетради по 4 рубля и пенал за 15 рублей. Сколько всего рублей она заплатила?'
  );
  assert.ok(ladder);
  assert.equal(ladder?.step3_visualModel.blocks.length, 3);
  assert.equal(ladder?.step4_oneSubstep.expectedSubstepAnswer, '12');
  assert.equal(ladder?.step4_oneSubstep.whyOptions.length, 2);
  const serialized = JSON.stringify(ladder);
  assert.equal(serialized.includes('27'), false);
});

test('no leftover voice/read-aloud prompts and no answer-leaking strategy hints in exercises', () => {
  const allText = JSON.stringify({ EXERCISES, HERO_LIST }).toLowerCase();
  assert.equal(allText.includes('озвуч'), false);
  assert.equal(allText.includes('прочитать вслух'), false);
  assert.equal(allText.includes('читать вслух'), false);
  assert.equal(allText.includes('послушай'), false);

  for (const ex of EXERCISES) {
    if (ex.engine === 'phrase-forge') {
      assert.ok(ex.targetMeaningRu.length > 5);
      const exactAnswer = ex.correctTokens.join(' ');
      assert.equal(ex.strategyHint.includes(exactAnswer), false);
    }
    if (ex.engine === 'cpa-paletka') {
      assert.equal(ex.strategyHint.includes('их 7'), false);
      assert.equal(ex.strategyHint.includes('8 см'), false);
    }
  }
});
```

### `src/components/HeroAvatar.tsx`

```tsx
import { useState } from 'react';
import type { HeroCharacter } from '../domain/types';

interface HeroAvatarProps {
  hero: HeroCharacter;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<HeroAvatarProps['size']>, string> = {
  sm: 'w-12 h-12 rounded-2xl',
  md: 'w-16 h-16 rounded-2xl',
  lg: 'w-24 h-24 rounded-2xl',
  xl: 'w-28 h-28 rounded-3xl',
};

export function HeroAvatar({ hero, size = 'md', className = '' }: HeroAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#FAF8F4] border-2 border-slate-200 shrink-0 flex items-center justify-center ${SIZE_CLASSES[size]} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={hero.imagePath}
          alt={hero.name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-2 text-center"
          style={{ backgroundColor: `${hero.accentHex}18` }}
        >
          <span
            className="font-display font-bold text-lg"
            style={{ color: hero.accentHex }}
          >
            {hero.name.slice(0, 2)}
          </span>
        </div>
      )}
    </div>
  );
}
```

### `src/components/SubjectsDashboard.tsx`

```tsx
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
```

### `src/components/HeroPickerView.tsx`

```tsx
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
```

### `src/components/InteractiveWorkspace.tsx`

```tsx
import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { EXERCISES } from '../domain/exercises';
import { HEROES, getSubjectMeta } from '../domain/heroes';
import { KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import type { AppUserState, AtlasDiscovery, SubjectId } from '../domain/types';
import { HeroAvatar } from './HeroAvatar';
import {
  CpaBlocksEngine,
  CpaFractionsEngine,
  CpaPaletkaEngine,
  CpaRemainderEngine,
} from './engines/MathEngines';
import {
  CheckerTrapEngine,
  MorphemeBuilderEngine,
  TwoBasketsEngine,
} from './engines/LanguageEngines';
import {
  ContrastivePairEngine,
  PhonicsHousesEngine,
  PhraseForgeEngine,
} from './engines/BelarusianEnglishEngines';
import { PoeSimulatorEngine } from './engines/WorldPoeEngine';

interface InteractiveWorkspaceProps {
  subjectId: SubjectId;
  userState: AppUserState;
  onBack: () => void;
  onSwitchHero: () => void;
  onRecordAttempt: (
    skillId: string,
    isCorrect: boolean
  ) => AtlasDiscovery | null;
  onOpenAtlas: () => void;
}

export function InteractiveWorkspace({
  subjectId,
  userState,
  onBack,
  onSwitchHero,
  onRecordAttempt,
  onOpenAtlas,
}: InteractiveWorkspaceProps) {
  const subjectMeta = getSubjectMeta(subjectId);
  const hero = HEROES[userState.selectedHeroes[subjectId] ?? subjectMeta.defaultHero];
  const skills = KNOWLEDGE_GRAPH.filter((s) => s.subject === subjectId);

  const [activeSkillId, setActiveSkillId] = useState<string>(skills[0]?.id ?? '');
  const [showStrategyHint, setShowStrategyHint] = useState(false);
  const [companionMessage, setCompanionMessage] = useState<string>(
    hero.subjectTips[subjectId]
  );
  const [unlockedToast, setUnlockedToast] = useState<AtlasDiscovery | null>(null);
  const [solvedThisVisit, setSolvedThisVisit] = useState(false);

  const activeIndex = Math.max(
    0,
    skills.findIndex((s) => s.id === activeSkillId)
  );
  const activeSkill = skills[activeIndex] ?? skills[0];
  const nextSkill = skills[activeIndex + 1] ?? null;
  const activeExercise = EXERCISES.find((e) => e.skillId === activeSkill?.id);

  const handleSelectSkill = (skillId: string) => {
    setActiveSkillId(skillId);
    setShowStrategyHint(false);
    setUnlockedToast(null);
    setSolvedThisVisit(false);
    setCompanionMessage(hero.subjectTips[subjectId]);
  };

  const handleAttempt = (isCorrect: boolean, feedbackDetail?: string) => {
    if (!activeSkill) return;
    const attempts = (userState.attemptsBySkill[activeSkill.id] ?? 0) + 1;
    const newlyUnlocked = onRecordAttempt(activeSkill.id, isCorrect);

    if (isCorrect) {
      setSolvedThisVisit(true);
      const praiseLine =
        hero.successStrategyLines[attempts % hero.successStrategyLines.length];
      setCompanionMessage(
        feedbackDetail ? `${praiseLine} ${feedbackDetail}` : praiseLine
      );
      if (newlyUnlocked) {
        setUnlockedToast(newlyUnlocked);
      }
    } else {
      const supportLine =
        hero.errorSupportLines[attempts % hero.errorSupportLines.length];
      setCompanionMessage(
        feedbackDetail ? `${supportLine} ${feedbackDetail}` : supportLine
      );
    }
  };

  if (!activeSkill || !activeExercise) {
    return null;
  }

  const isMastered = userState.masteredSkillIds.includes(activeSkill.id);

  return (
    <div className="space-y-5">
      {/* Top bar: back + subject + switch hero */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-sm font-bold text-[#1C2536] hover:bg-[#FAF8F4] inline-flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Все предметы</span>
          </button>
          <span
            className="font-display text-lg font-extrabold"
            style={{ color: subjectMeta.accentColor }}
          >
            {subjectMeta.title}
          </span>
        </div>

        <button
          type="button"
          onClick={onSwitchHero}
          className="tactile-btn px-3.5 py-2 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-[#1C2536] text-xs font-bold hover:bg-[#FAF8F4] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <Users className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Сменить героя ({hero.name})</span>
        </button>
      </div>

      {/* Playful Topic Trail */}
      <div
        role="tablist"
        aria-label="Задания предмета"
        className="flex flex-wrap gap-2.5"
      >
        {skills.map((skill, index) => {
          const mastered = userState.masteredSkillIds.includes(skill.id);
          const isActive = skill.id === activeSkill.id;

          return (
            <button
              key={skill.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectSkill(skill.id)}
              style={
                isActive
                  ? {
                      backgroundColor: subjectMeta.accentColor,
                      borderColor: subjectMeta.accentColor,
                    }
                  : undefined
              }
              className={`tactile-btn px-4 py-2.5 rounded-2xl border-2 border-b-4 text-left inline-flex items-center gap-2.5 transition-colors cursor-pointer ${
                isActive
                  ? 'text-white shadow-sm'
                  : 'bg-white text-[#1C2536] border-[#E6DFD3] hover:bg-[#FAF8F4]'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${
                  mastered
                    ? isActive
                      ? 'bg-white text-emerald-700'
                      : 'bg-emerald-500 text-white'
                    : isActive
                    ? 'bg-white/25 text-white'
                    : 'bg-[#FAF8F4] text-slate-700 border border-[#E6DFD3]'
                }`}
              >
                {mastered ? <CheckCircle2 className="w-3.5 h-3.5" /> : index + 1}
              </span>
              <span className="text-xs font-bold leading-snug">{skill.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Game Stage */}
      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-5 md:p-8 shadow-sm space-y-6">
        {/* Friendly Story Header + Large Companion Speech Bubble */}
        <div className="space-y-4 pb-5 border-b-2 border-[#F3EFE6]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-bold text-slate-500 flex flex-wrap items-center gap-2">
                <span>
                  Задание {activeIndex + 1} из {skills.length}
                </span>
                {isMastered && !solvedThisVisit && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800">
                    <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                    <span>Пройдено раньше</span>
                  </span>
                )}
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#1C2536]">
                {activeExercise.title}
              </h1>
              <p className="text-sm md:text-base text-slate-700 leading-relaxed">
                {activeExercise.prompt}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowStrategyHint((v) => !v)}
              className={`tactile-btn px-4 py-2.5 rounded-2xl border-2 border-b-4 text-xs font-extrabold inline-flex items-center gap-2 self-start lg:self-center shrink-0 cursor-pointer ${
                showStrategyHint
                  ? 'bg-amber-400 border-amber-700 text-amber-950'
                  : 'bg-[#FFF8EB] border-[#FCD34D] text-amber-950 hover:bg-amber-100'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-amber-800" aria-hidden="true" />
              <span>{showStrategyHint ? 'Скрыть подсказку' : 'Нужна подсказка?'}</span>
            </button>
          </div>

          {/* Expressive Companion Strip */}
          <div className={`p-4 rounded-2xl border-2 flex items-center gap-4 ${hero.surfaceClass}`}>
            <HeroAvatar hero={hero} size="md" className="border-white shadow-xs" />
            <div className="space-y-0.5 min-w-0">
              <span className="block text-xs font-extrabold text-[#1C2536]">
                {hero.name} рядом:
              </span>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">
                «{companionMessage}»
              </p>
            </div>
          </div>

          {showStrategyHint && (
            <div className="p-4 rounded-2xl bg-[#FFF8EB] border-2 border-[#FCD34D] text-sm font-medium text-amber-950 space-y-1">
              <p className="text-xs font-extrabold text-amber-900">
                Подсказка от {hero.genitiveName}:
              </p>
              <p>{activeExercise.strategyHint}</p>
            </div>
          )}
        </div>

        {/* Interactive Game Engine */}
        <div key={activeExercise.id}>
          {activeExercise.engine === 'cpa-blocks' && (
            <CpaBlocksEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'cpa-remainder' && (
            <CpaRemainderEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'cpa-fractions' && (
            <CpaFractionsEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'cpa-paletka' && (
            <CpaPaletkaEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'two-baskets' && (
            <TwoBasketsEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'morpheme-builder' && (
            <MorphemeBuilderEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'checker-trap' && (
            <CheckerTrapEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'contrastive-pair' && (
            <ContrastivePairEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'phrase-forge' && (
            <PhraseForgeEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'phonics-houses' && (
            <PhonicsHousesEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
          {activeExercise.engine === 'poe-simulator' && (
            <PoeSimulatorEngine
              exercise={activeExercise}
              onAttempt={handleAttempt}
              isMastered={isMastered}
            />
          )}
        </div>

        {/* Discovery celebration banner shown ONLY after solving in this visit */}
        {(unlockedToast || solvedThisVisit) && (
          <div className="p-5 rounded-2xl bg-[#ECFDF5] border-2 border-[#6EE7B7] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-extrabold text-emerald-950">
                  {unlockedToast
                    ? `Открыто новое правило: «${unlockedToast.title}»`
                    : `Отлично! Правило закреплено: «${activeSkill.discoveryTitle}»`}
                </p>
                <p className="text-xs text-emerald-900 mt-0.5">
                  {unlockedToast?.rule ?? activeSkill.discoveryRule}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenAtlas}
                className="tactile-btn px-4 py-2.5 rounded-xl bg-white border-2 border-[#A7F3D0] border-b-4 text-emerald-950 text-xs font-bold hover:bg-emerald-50 whitespace-nowrap cursor-pointer"
              >
                Посмотреть в Атласе
              </button>
              {nextSkill && (
                <button
                  type="button"
                  onClick={() => handleSelectSkill(nextSkill.id)}
                  className="tactile-btn px-4 py-2.5 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-xs font-bold hover:bg-[#047857] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>Следующее задание</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
```

### `src/components/HomeworkLadderView.tsx`

```tsx
import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Layers } from 'lucide-react';
import { HEROES, SUBJECTS, getSubjectMeta } from '../domain/heroes';
import { HOMEWORK_PRESETS } from '../domain/homeworkTemplates';
import type { AppUserState, HomeworkLadderResult, SubjectId } from '../domain/types';
import { HeroAvatar } from './HeroAvatar';

interface HomeworkLadderViewProps {
  userState: AppUserState;
}

const STEP_LABELS = [
  { num: 1, title: 'Действие 1 · Понять' },
  { num: 2, title: 'Действие 2 · Правило' },
  { num: 3, title: 'Действие 3 · Схема' },
  { num: 4, title: 'Действие 4 · Начать' },
] as const;

export function HomeworkLadderView({ userState }: HomeworkLadderViewProps) {
  const [subject, setSubject] = useState<SubjectId>('math');
  const [problemText, setProblemText] = useState(HOMEWORK_PRESETS[0].problemText);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [ladder, setLadder] = useState<HomeworkLadderResult | null>(null);
  const [activeAction, setActiveAction] = useState<number>(1);
  const [maxUnlockedAction, setMaxUnlockedAction] = useState<number>(1);
  const [step1Choice, setStep1Choice] = useState<number | null>(null);
  const [substepInput, setSubstepInput] = useState('');
  const [substepStatus, setSubstepStatus] = useState<'idle' | 'ok' | 'retry'>('idle');
  const [whyChoice, setWhyChoice] = useState<number | null>(null);

  const hero = HEROES[userState.selectedHeroes[subject] ?? getSubjectMeta(subject).defaultHero];
  const activeSubjectMeta = getSubjectMeta(subject);
  const subjectPresets = HOMEWORK_PRESETS.filter((p) => p.subject === subject);

  const resetProgress = () => {
    setActiveAction(1);
    setMaxUnlockedAction(1);
    setStep1Choice(null);
    setSubstepInput('');
    setSubstepStatus('idle');
    setWhyChoice(null);
  };

  const handleChangeSubject = (nextSubject: SubjectId) => {
    setSubject(nextSubject);
    setLadder(null);
    setErrorMsg(null);
    resetProgress();
    const isUsingAnyPreset = HOMEWORK_PRESETS.some(
      (p) => p.problemText === problemText.trim()
    );
    if (isUsingAnyPreset || problemText.trim().length === 0) {
      const firstForSubject = HOMEWORK_PRESETS.find((p) => p.subject === nextSubject);
      if (firstForSubject) {
        setProblemText(firstForSubject.problemText);
      }
    }
  };

  const handleSelectPreset = (text: string) => {
    setProblemText(text);
    setLadder(null);
    setErrorMsg(null);
    resetProgress();
  };

  const handleBuildLadder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const trimmed = problemText.trim();
    if (trimmed.length < 6) {
      setErrorMsg('Напиши условие домашнего задания (минимум 6 символов) или выбери готовый пример.');
      return;
    }

    try {
      const response = await fetch('/api/homework-ladder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, problemText: trimmed }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error ?? 'Не удалось разобрать задание по действиям.');
        setLadder(null);
      } else {
        setLadder(data as HomeworkLadderResult);
        resetProgress();
      }
    } catch {
      setErrorMsg('Не удалось связаться с сервером подсказок.');
    }
  };

  const goToAction = (num: number) => {
    setActiveAction(num);
    setMaxUnlockedAction((prev) => Math.max(prev, num));
  };

  const handleCheckSubstep = () => {
    if (!ladder?.step4_oneSubstep.expectedSubstepAnswer) {
      setSubstepStatus('ok');
      return;
    }
    const cleanInput = substepInput.trim().replace(/\s+/g, '');
    if (cleanInput === ladder.step4_oneSubstep.expectedSubstepAnswer) {
      setSubstepStatus('ok');
    } else {
      setSubstepStatus('retry');
    }
  };

  const isStep4Done =
    whyChoice === ladder?.step4_oneSubstep.correctWhyIndex &&
    (!ladder?.step4_oneSubstep.expectedSubstepAnswer || substepStatus === 'ok');

  return (
    <div className="space-y-6">
      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 md:p-8 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#1C2536]">
              Помощь с домашкой по действиям
            </h1>
            <p className="text-sm text-slate-600">
              Выбери предмет и впиши задание. {hero.name} разберёт его в 4 спокойных действия —
              одно за другим, чтобы ты понял решение сам.
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] shrink-0">
            <HeroAvatar hero={hero} size="sm" />
            <div className="text-xs">
              <span className="block font-extrabold text-[#1C2536]">{hero.name}</span>
              <span className="text-slate-500">Твой помощник</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-xs font-bold text-slate-600">
            1. По какому предмету задание?
          </span>
          <div
            role="tablist"
            aria-label="Предмет домашнего задания"
            className="flex flex-wrap gap-1.5 p-1.5 bg-[#FAF8F4] border border-[#E6DFD3] rounded-2xl w-fit"
          >
            {SUBJECTS.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={subject === s.id}
                onClick={() => handleChangeSubject(s.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  subject === s.id
                    ? 'bg-white text-[#1C2536] border border-[#E6DFD3] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <span className="block text-xs font-bold text-slate-600">
            Или нажми готовый пример для «{activeSubjectMeta.title}»:
          </span>
          <div className="flex flex-wrap gap-2">
            {subjectPresets.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.problemText)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                  problemText.trim() === preset.problemText
                    ? 'border-[#0284C7] bg-[#EFF8FF] text-sky-950'
                    : 'border-[#E6DFD3] bg-[#FAF8F4] text-slate-700 hover:bg-white'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleBuildLadder} className="space-y-3">
          <label
            htmlFor="homework-problem-input"
            className="block text-xs font-bold text-slate-600"
          >
            2. Твоё задание по предмету «{activeSubjectMeta.title}»:
          </label>
          <textarea
            id="homework-problem-input"
            rows={3}
            value={problemText}
            onChange={(e) => setProblemText(e.target.value)}
            placeholder="Впиши сюда текст задачи или упражнения из учебника..."
            className="w-full p-4 rounded-2xl border-2 border-[#E6DFD3] bg-[#FAF8F4] text-sm text-[#1C2536] focus:bg-white focus:outline-2 focus:outline-sky-600"
          />

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-200 text-xs font-semibold text-rose-900">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              Готового ответа для списывания не будет — только понятная помощь!
            </span>
            <button
              type="submit"
              className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] border-2 border-[#075985] border-b-4 text-white text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Разобрать задание по действиям</span>
            </button>
          </div>
        </form>
      </section>

      {ladder && (
        <section
          aria-label="4 действия разбора домашнего задания"
          className="bg-white border-2 border-[#BAE6FD] rounded-3xl p-6 md:p-8 shadow-sm space-y-6"
        >
          {/* Task Reminder + 4-Action Horizontal Stepper */}
          <div className="space-y-4 pb-5 border-b-2 border-[#F3EFE6]">
            <div className="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] text-xs font-semibold text-slate-700">
              <span className="text-slate-500">Разбираем: </span>
              <span className="text-[#1C2536]">«{ladder.sanitizedProblem}»</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              {STEP_LABELS.map((step) => {
                const isCurrent = activeAction === step.num;
                const isUnlocked = step.num <= maxUnlockedAction;
                const isPast = step.num < activeAction;
                return (
                  <button
                    key={step.num}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => isUnlocked && setActiveAction(step.num)}
                    className={`px-3.5 py-2.5 rounded-2xl border-2 text-left text-xs font-bold flex items-center gap-2 transition-colors ${
                      isCurrent
                        ? 'bg-[#0284C7] border-[#075985] text-white'
                        : isUnlocked
                        ? 'bg-[#EFF8FF] border-[#BAE6FD] text-sky-950 hover:bg-sky-100 cursor-pointer'
                        : 'bg-[#FAF8F4] border-[#E6DFD3] text-slate-400 cursor-default'
                    }`}
                  >
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <span
                        className={`w-5 h-5 rounded-full text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                          isCurrent
                            ? 'bg-white text-[#0284C7]'
                            : isUnlocked
                            ? 'bg-[#0284C7] text-white'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {step.num}
                      </span>
                    )}
                    <span className="truncate">{step.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Single Focused Active Action Card */}
          <div className="max-w-3xl space-y-5">
            {activeAction === 1 && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold text-[#0284C7]">
                    Действие 1 · Разбираемся, с чего начать
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#1C2536]">
                    {ladder.step1_metacognitive.question}
                  </h2>
                  <p className="text-sm text-slate-600">{ladder.step1_metacognitive.whyItMatters}</p>
                </div>

                <div className="space-y-2.5">
                  {ladder.step1_metacognitive.promptChoices.map((choice, idx) => {
                    const isSelected = step1Choice === idx;
                    const isCorrect = idx === ladder.step1_metacognitive.correctChoiceIndex;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => setStep1Choice(idx)}
                        className={`tactile-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm transition-colors cursor-pointer ${
                          isSelected
                            ? isCorrect
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                              : 'bg-amber-50 border-amber-500 text-amber-950 font-bold'
                            : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
                        }`}
                      >
                        {choice}
                      </button>
                    );
                  })}
                </div>

                {step1Choice !== null && (
                  <div
                    className={`p-4 rounded-2xl border-2 text-sm font-semibold ${
                      step1Choice === ladder.step1_metacognitive.correctChoiceIndex
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    {ladder.step1_metacognitive.choiceFeedbacks[step1Choice]}
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => goToAction(2)}
                    className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Дальше → Действие 2: правило</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeAction === 2 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <span className="text-xs font-extrabold text-[#4F46E5]">
                    Действие 2 · Какое правило поможет
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#1C2536]">
                    {ladder.step2_ruleOrStrategy.ruleTitle}
                  </h2>
                </div>

                <div className="p-5 rounded-2xl bg-[#F1F2FF] border-2 border-[#C7D2FE] text-base text-[#1C2536] leading-relaxed font-medium">
                  {ladder.step2_ruleOrStrategy.ruleExplanation}
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveAction(1)}
                    className="px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] text-xs font-bold text-slate-600 hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Назад</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToAction(3)}
                    className="tactile-btn px-5 py-3 rounded-2xl bg-[#4F46E5] border-2 border-[#3730A3] border-b-4 text-white text-sm font-bold hover:bg-[#4338CA] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Понятно! Дальше → Действие 3: схема</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeAction === 3 && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold text-[#059669]">
                    Действие 3 · Наглядная схема задания
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#1C2536]">
                    {ladder.step3_visualModel.modelTitle}
                  </h2>
                </div>

                <div className="space-y-2.5">
                  {ladder.step3_visualModel.blocks.map((block) => (
                    <div
                      key={block.label}
                      className="p-4 rounded-2xl bg-[#ECFDF5] border-2 border-[#A7F3D0] flex flex-wrap items-center justify-between gap-2 text-sm"
                    >
                      <span className="font-extrabold text-emerald-950 flex items-center gap-2">
                        <Layers className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                        {block.label}
                      </span>
                      <span className="font-mono font-bold text-[#1C2536]">{block.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveAction(2)}
                    className="px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] text-xs font-bold text-slate-600 hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Назад</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToAction(4)}
                    className="tactile-btn px-5 py-3 rounded-2xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-sm font-bold hover:bg-[#047857] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Дальше → Действие 4: попробуй сам</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {activeAction === 4 && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold text-[#B45309]">
                    Действие 4 · Сделай начало сам и дорешай в тетради
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#1C2536]">
                    {ladder.step4_oneSubstep.substepHint}
                  </h2>
                </div>

                {ladder.step4_oneSubstep.expectedSubstepAnswer && (
                  <div className="p-4 rounded-2xl bg-[#FFF8EB] border-2 border-[#FDE68A] space-y-3">
                    <label
                      htmlFor="substep-answer-input"
                      className="block text-sm font-bold text-amber-950"
                    >
                      {ladder.step4_oneSubstep.substepInputLabel}
                    </label>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <input
                        id="substep-answer-input"
                        type="text"
                        inputMode="numeric"
                        value={substepInput}
                        onChange={(e) => {
                          setSubstepInput(e.target.value);
                          setSubstepStatus('idle');
                        }}
                        placeholder="Число..."
                        className="w-36 px-4 py-2.5 rounded-xl border-2 border-[#FCD34D] bg-white text-base font-mono font-bold text-[#1C2536]"
                      />
                      <button
                        type="button"
                        disabled={substepInput.trim().length === 0}
                        onClick={handleCheckSubstep}
                        className="tactile-btn px-5 py-2.5 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] disabled:opacity-45 cursor-pointer"
                      >
                        Проверить ответ
                      </button>
                    </div>
                    {substepStatus === 'ok' && (
                      <p className="text-sm font-bold text-emerald-800">
                        Верно! Получилось {ladder.step4_oneSubstep.expectedSubstepAnswer}.
                      </p>
                    )}
                    {substepStatus === 'retry' && (
                      <p className="text-sm font-semibold text-amber-900">
                        Пока не сошлось — нажми на «Действие 3 · Схема» сверху и пересчитай ещё
                        раз!
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-2.5">
                  <p className="text-sm font-extrabold text-[#1C2536]">
                    Проверь себя — почему так? {ladder.step4_oneSubstep.whyQuestion}
                  </p>
                  {ladder.step4_oneSubstep.whyOptions.map((opt, idx) => {
                    const picked = whyChoice === idx;
                    const ok = idx === ladder.step4_oneSubstep.correctWhyIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setWhyChoice(idx)}
                        className={`tactile-btn w-full text-left px-4 py-3 rounded-2xl border-2 border-b-4 text-sm transition-colors cursor-pointer ${
                          picked
                            ? ok
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                              : 'bg-amber-50 border-amber-500 text-amber-950 font-bold'
                            : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                  {whyChoice !== null && whyChoice !== ladder.step4_oneSubstep.correctWhyIndex && (
                    <p className="text-xs font-semibold text-amber-900">
                      Подумай ещё разок: загляни в Действие 2, чтобы вспомнить правило!
                    </p>
                  )}
                </div>

                {isStep4Done ? (
                  <div className="p-5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 space-y-2">
                    <p className="text-sm font-extrabold text-emerald-900">
                      Отлично, теперь дело за тобой!
                    </p>
                    <p className="text-sm text-emerald-950 leading-relaxed">
                      {ladder.step4_oneSubstep.finalReminder}
                    </p>
                  </div>
                ) : (
                  <p className="text-xs font-medium text-slate-500">
                    {ladder.step4_oneSubstep.expectedSubstepAnswer
                      ? 'Впиши число и выбери ответ «почему так», чтобы получить подсказку для тетради.'
                      : 'Выбери ответ «почему так» выше — и можно смело записывать решение в тетрадь!'}
                  </p>
                )}

                <div className="flex justify-start pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveAction(3)}
                    className="px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] text-xs font-bold text-slate-600 hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Назад к схеме</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
```

### `src/components/AtlasView.tsx`

```tsx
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
```

### `src/components/ParentsArchitectureView.tsx`

```tsx
import { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Download,
  FileText,
  GitBranch,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react';
import { FUTURE_GRADES_ROADMAP, KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import type { AppUserState, GradeTier } from '../domain/types';

interface ParentsArchitectureViewProps {
  userState: AppUserState;
  onUpdateProfile: (patch: Partial<AppUserState>) => void;
}

export function ParentsArchitectureView({
  userState,
  onUpdateProfile,
}: ParentsArchitectureViewProps) {
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  const handleSelectPlan = (plan: AppUserState['subscriptionPlan'], label: string) => {
    onUpdateProfile({ subscriptionPlan: plan });
    setCheckoutNotice(
      `Выбран тариф «${label}». Подготовлен счёт для оплаты через ЕРИП (АИС «Расчёт») или банковской картой через bePaid (тестовый режим прототипа).`
    );
  };

  return (
    <div className="space-y-8">
      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 md:p-8 space-y-4">
        <div className="text-xs font-semibold text-slate-500 flex flex-wrap items-center gap-2">
          <span>Архитектура масштабирования 1–11 классы</span>
          <span aria-hidden="true">·</span>
          <span>Закон РБ № 99-З</span>
          <span aria-hidden="true">·</span>
          <span>B2C подписка и партнёрка для учителей</span>
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#1C2536]">
          Кабинет родителя, архитектура и тарифы
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          Платформа работает полностью детерминированно по методическим сценариям и разделена на
          3 слоя: Граф знаний (КТП РБ и будущий ФГОС/ГОСО), декларативные JSON-движки упражнений
          и возрастно-адаптивный интерфейс. Ребёнок занимается под псевдонимом без сбора ФИО и
          фотографий.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            <span>Приватность по Закону РБ № 99-З</span>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Регистрация и управление настройками только через родителя (согласие на
                обработку данных несовершеннолетнего до 16 лет).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                В детском профиле хранится только игровой псевдоним, выбранный герой и
                освоенные темы — никаких ФИО, фото или номера школы.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                Все задания и подсказки работают локально и детерминированно без передачи данных
                на сторонние сервисы.
              </span>
            </li>
          </ul>

          <div className="pt-3 border-t border-[#E6DFD3] space-y-3">
            <div>
              <label
                htmlFor="child-nickname-input"
                className="block text-xs font-bold text-slate-600 mb-1"
              >
                Псевдоним ученика в приложении (без ФИО):
              </label>
              <input
                id="child-nickname-input"
                type="text"
                maxLength={24}
                value={userState.childNickname}
                onChange={(e) =>
                  onUpdateProfile({ childNickname: e.target.value || 'Исследователь' })
                }
                className="w-full px-3.5 py-2 rounded-xl border-2 border-[#E6DFD3] bg-[#FAF8F4] text-sm text-[#1C2536]"
              />
            </div>
            <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={userState.parentConsentGiven}
                onChange={(e) =>
                  onUpdateProfile({
                    parentConsentGiven: e.target.checked,
                    parentConsentTimestamp: e.target.checked
                      ? new Date().toISOString()
                      : null,
                  })
                }
                className="w-4 h-4 accent-[#0284C7]"
              />
              <span>
                Подтверждаю согласие родителя (законного представителя) на использование
                учебного профиля без передачи персональных данных ребёнка.
              </span>
            </label>
          </div>
        </div>

        <div className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0284C7] font-bold text-sm">
            <GitBranch className="w-5 h-5" aria-hidden="true" />
            <span>Возрастная адаптация интерфейса (1–11 классы)</span>
          </div>
          <p className="text-xs text-slate-600">
            Переключение возрастного слоя меняет плотность интерфейса и подачу материала на
            одной платформе:
          </p>

          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#FAF8F4] border border-[#E6DFD3] rounded-2xl w-fit">
            {(['1-4', '5-7', '8-11'] as GradeTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => onUpdateProfile({ gradeTier: tier })}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  userState.gradeTier === tier
                    ? 'bg-white text-[#1C2536] border border-[#E6DFD3]'
                    : 'text-slate-600 hover:text-[#1C2536]'
                }`}
              >
                {tier} классы
              </button>
            ))}
          </div>

          <div className="space-y-2.5 pt-1">
            {FUTURE_GRADES_ROADMAP.map((row) => (
              <div
                key={row.tier}
                className="p-3.5 rounded-2xl bg-[#FAF8F4] border border-[#E6DFD3] space-y-1"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#1C2536]">
                  <span>{row.tier}</span>
                  <span className="font-semibold text-[#0284C7]">{row.status}</span>
                </div>
                <p className="text-xs text-slate-600">{row.uiProfile}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#1C2536]">
              Граф знаний 3 класса РБ и декларативные JSON-движки
            </h2>
            <p className="text-xs text-slate-500">
              Новые темы и классы (1–11) добавляются декларативными JSON-схемами без изменения
              кода интерфейса.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-600 tabular-nums">
            {KNOWLEDGE_GRAPH.length} узлов · 10 типов движков
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E6DFD3] text-slate-500">
                <th className="py-2.5 pr-4 font-bold">Узел навыка</th>
                <th className="py-2.5 pr-4 font-bold">КТП РБ</th>
                <th className="py-2.5 pr-4 font-bold">JSON-движок</th>
                <th className="py-2.5 font-bold">Зависимости</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6DFD3]">
              {KNOWLEDGE_GRAPH.slice(0, 8).map((node) => (
                <tr key={node.id}>
                  <td className="py-2.5 pr-4 font-semibold text-[#1C2536]">{node.title}</td>
                  <td className="py-2.5 pr-4 text-slate-600">{node.ktpCode}</td>
                  <td className="py-2.5 pr-4 font-mono text-[#0284C7]">{node.engineType}</td>
                  <td className="py-2.5 font-mono text-slate-500">
                    {node.prerequisites.length > 0 ? node.prerequisites.join(', ') : 'базовый'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#1C2536]">
              Подписка для семей и партнёрка для учителей / репетиторов (ЕРИП · bePaid)
            </h2>
            <p className="text-xs text-slate-500">
              100% детерминированные задания работают без внешних подписок и токенов.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
            <LockKeyhole className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            <span>Оплата картой (bePaid) или через ЕРИП</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border-2 border-[#E6DFD3] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-500">Пробный доступ</span>
              <h3 className="font-display text-lg font-extrabold text-[#1C2536]">
                Старт 14 дней
              </h3>
              <p className="font-mono text-xl font-bold text-[#1C2536] tabular-nums">0 BYN</p>
              <p className="text-xs text-slate-600">
                Полный доступ к 5 предметам 3 класса, героям и Атласу открытий.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan('free-trial', 'Старт 14 дней')}
              className={`tactile-btn w-full py-2.5 px-4 rounded-xl text-xs font-bold cursor-pointer ${
                userState.subscriptionPlan === 'free-trial'
                  ? 'bg-[#1C2536] text-white'
                  : 'bg-[#FAF8F4] border border-[#E6DFD3] text-[#1C2536]'
              }`}
            >
              {userState.subscriptionPlan === 'free-trial' ? 'Активен сейчас' : 'Выбрать Старт'}
            </button>
          </div>

          <div className="p-5 rounded-2xl border-2 border-[#BAE6FD] bg-[#EFF8FF] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[#0284C7]">Основной B2C</span>
              <h3 className="font-display text-lg font-extrabold text-[#1C2536]">
                Учебный год
              </h3>
              <p className="font-mono text-xl font-bold text-[#1C2536] tabular-nums">
                149 BYN / год
              </p>
              <p className="text-xs text-slate-700">
                Все 5 предметов, лестница помощи с ДЗ и переход в следующий класс.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan('school-year', 'Учебный год')}
              className="tactile-btn w-full py-2.5 px-4 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-xs font-bold hover:bg-[#0369A1] inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {userState.subscriptionPlan === 'school-year'
                  ? 'Тариф выбран'
                  : 'Оформить (ЕРИП / bePaid)'}
              </span>
            </button>
          </div>

          <div className="p-5 rounded-2xl border-2 border-[#E6DFD3] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-500">Для семьи и учителей</span>
              <h3 className="font-display text-lg font-extrabold text-[#1C2536]">
                Семейный + Партнёрка
              </h3>
              <p className="font-mono text-xl font-bold text-[#1C2536] tabular-nums">
                219 BYN / год
              </p>
              <p className="text-xs text-slate-600">
                До 3 детских профилей + 25% комиссия репетиторам и учителям по реферальной
                ссылке.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan('family', 'Семейный + Партнёрка')}
              className={`tactile-btn w-full py-2.5 px-4 rounded-xl text-xs font-bold cursor-pointer ${
                userState.subscriptionPlan === 'family'
                  ? 'bg-[#1C2536] text-white'
                  : 'bg-[#FAF8F4] border border-[#E6DFD3] text-[#1C2536]'
              }`}
            >
              {userState.subscriptionPlan === 'family' ? 'Тариф выбран' : 'Выбрать Семейный'}
            </button>
          </div>
        </div>

        {checkoutNotice && (
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-xs font-semibold text-emerald-950">
            {checkoutNotice}
          </div>
        )}
      </section>

      <section className="bg-white border-2 border-[#E6DFD3] rounded-3xl p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-extrabold text-[#1C2536]">
            Экспорт проекта и промпта для нового диалога
          </h2>
          <p className="text-xs text-slate-600">
            Скачай единый документ (промпт + весь исходный код) или готовый ZIP-архив с файлами и
            картинками героев.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="/export/atlas_znaniy_prompt_and_code.md"
            download="atlas_znaniy_prompt_and_code.md"
            className="tactile-btn px-4 py-2.5 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-xs font-bold hover:bg-[#0369A1] inline-flex items-center gap-2"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Скачать единый документ (.md)</span>
          </a>
          <a
            href="/export/atlas_znaniy_project.zip"
            download="atlas_znaniy_project.zip"
            className="tactile-btn px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-[#FAF8F4] text-[#1C2536] text-xs font-bold hover:bg-[#F3EFE6] inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
            <span>Скачать ZIP-архив проекта</span>
          </a>
        </div>
      </section>
    </div>
  );
}
```

### `src/components/engines/MathEngines.tsx`

```tsx
import { useState } from 'react';
import { Minus, Plus, CheckCircle2, RotateCcw, Scissors } from 'lucide-react';
import type {
  CpaBlocksExercise,
  CpaFractionsExercise,
  CpaPaletkaExercise,
  CpaRemainderExercise,
} from '../../domain/types';

interface EngineCallbacks {
  onAttempt: (isCorrect: boolean, feedbackDetail?: string) => void;
  isMastered: boolean;
}

function ChalkBoxSvg() {
  return (
    <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0" aria-hidden="true">
      <rect x="4" y="8" width="36" height="30" rx="6" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
      <rect x="9" y="13" width="26" height="20" rx="3" fill="#E0F2FE" />
      <text x="22" y="27" textAnchor="middle" fontSize="11" fontWeight="800" fill="#075985">
        100
      </text>
    </svg>
  );
}

function ChalkPackSvg() {
  return (
    <svg viewBox="0 0 28 44" className="w-6 h-11 shrink-0" aria-hidden="true">
      <rect x="3" y="4" width="22" height="36" rx="4" fill="#059669" stroke="#065F46" strokeWidth="2.5" />
      <rect x="6" y="12" width="16" height="18" rx="2" fill="#D1FAE5" />
      <text x="14" y="25" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#065F46">
        10
      </text>
    </svg>
  );
}

function ChalkStickSvg() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="3" fill="#FEF3C7" />
    </svg>
  );
}

function CookieBiscuitSvg({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      className="shrink-0 drop-shadow-xs"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="15" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
      <circle cx="18" cy="18" r="11.5" fill="#F59E0B" opacity="0.35" />
      <circle cx="13" cy="13" r="2.2" fill="#78350F" />
      <circle cx="22" cy="12" r="2" fill="#78350F" />
      <circle cx="16" cy="21" r="2.3" fill="#78350F" />
      <circle cx="24" cy="21" r="1.9" fill="#78350F" />
      <circle cx="11" cy="23" r="1.7" fill="#78350F" />
    </svg>
  );
}

export function CpaBlocksEngine({
  exercise,
  onAttempt,
}: { exercise: CpaBlocksExercise } & EngineCallbacks) {
  const [hundreds, setHundreds] = useState(0);
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);
  const [checked, setChecked] = useState<boolean | null>(null);

  const goalHundreds = Math.floor(exercise.targetNumber / 100);
  const goalTens = Math.floor((exercise.targetNumber % 100) / 10);
  const goalOnes = exercise.targetNumber % 10;
  const currentTotal = hundreds * 100 + tens * 10 + ones;

  const handleCheck = () => {
    const ok = currentTotal === exercise.targetNumber;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : `Сейчас у тебя получилось ${currentTotal}. Сравни коробки, пачки и мелки с условием!`
    );
  };

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-2xl bg-[#FAF8F4] border-2 border-[#E6DFD3] flex flex-wrap items-center gap-3 text-xs font-bold text-[#1C2536]">
        <span className="text-slate-500">Нужно выложить на стол:</span>
        <span className="px-3 py-1.5 rounded-xl bg-[#EFF8FF] border border-[#BAE6FD] text-sky-950 inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#0284C7]" />
          {goalHundreds} коробки (по 100)
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-emerald-950 inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#059669]" />
          {goalTens} пачки (по 10)
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-[#FFF8EB] border border-[#FDE68A] text-amber-950 inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-[#D97706]" />
          {goalOnes} мелка (по 1)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Сотни */}
        <div className="p-5 rounded-3xl border-2 border-[#BAE6FD] bg-[#EFF8FF] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-sky-950">Коробки (×100)</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#BAE6FD] font-mono text-lg font-extrabold text-[#0284C7] tabular-nums">
              {hundreds}
            </span>
          </div>
          <div className="min-h-24 p-3 rounded-2xl bg-white/80 border border-[#BAE6FD] flex flex-wrap gap-2 items-center content-start">
            {Array.from({ length: hundreds }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label="Убрать коробку сотни"
                onClick={() => {
                  setHundreds((v) => Math.max(0, v - 1));
                  setChecked(null);
                }}
                className="cursor-pointer hover:scale-95 transition-transform"
              >
                <ChalkBoxSvg />
              </button>
            ))}
            {hundreds === 0 && (
              <span className="text-xs font-medium text-sky-800/70">
                Нажми «+», чтобы положить коробки по 100
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Убрать сотню"
              onClick={() => {
                setHundreds((v) => Math.max(0, v - 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl border-2 border-[#BAE6FD] border-b-4 bg-white hover:bg-sky-50 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-4 h-4 text-sky-900" />
            </button>
            <button
              type="button"
              aria-label="Добавить сотню"
              onClick={() => {
                setHundreds((v) => Math.min(exercise.maxHundreds, v + 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white hover:bg-[#0369A1] flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Десятки */}
        <div className="p-5 rounded-3xl border-2 border-[#A7F3D0] bg-[#ECFDF5] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-emerald-950">Пачки (×10)</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#A7F3D0] font-mono text-lg font-extrabold text-[#059669] tabular-nums">
              {tens}
            </span>
          </div>
          <div className="min-h-24 p-3 rounded-2xl bg-white/80 border border-[#A7F3D0] flex flex-wrap gap-2 items-center content-start">
            {Array.from({ length: tens }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label="Убрать пачку десятков"
                onClick={() => {
                  setTens((v) => Math.max(0, v - 1));
                  setChecked(null);
                }}
                className="cursor-pointer hover:scale-95 transition-transform"
              >
                <ChalkPackSvg />
              </button>
            ))}
            {tens === 0 && (
              <span className="text-xs font-medium text-emerald-800/70">
                Нажми «+», чтобы положить пачки по 10
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Убрать десяток"
              onClick={() => {
                setTens((v) => Math.max(0, v - 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl border-2 border-[#A7F3D0] border-b-4 bg-white hover:bg-emerald-50 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-4 h-4 text-emerald-900" />
            </button>
            <button
              type="button"
              aria-label="Добавить десяток"
              onClick={() => {
                setTens((v) => Math.min(9, v + 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white hover:bg-[#047857] flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Единицы */}
        <div className="p-5 rounded-3xl border-2 border-[#FDE68A] bg-[#FFF8EB] flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-amber-950">Мелки (×1)</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#FDE68A] font-mono text-lg font-extrabold text-[#D97706] tabular-nums">
              {ones}
            </span>
          </div>
          <div className="min-h-24 p-3 rounded-2xl bg-white/80 border border-[#FDE68A] flex flex-wrap gap-2 items-center content-start">
            {Array.from({ length: ones }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label="Убрать мелок"
                onClick={() => {
                  setOnes((v) => Math.max(0, v - 1));
                  setChecked(null);
                }}
                className="cursor-pointer hover:scale-95 transition-transform"
              >
                <ChalkStickSvg />
              </button>
            ))}
            {ones === 0 && (
              <span className="text-xs font-medium text-amber-800/70">
                Нажми «+», чтобы положить отдельные мелки
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Убрать единицу"
              onClick={() => {
                setOnes((v) => Math.max(0, v - 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl border-2 border-[#FDE68A] border-b-4 bg-white hover:bg-amber-50 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-4 h-4 text-amber-900" />
            </button>
            <button
              type="button"
              aria-label="Добавить единицу"
              onClick={() => {
                setOnes((v) => Math.min(9, v + 1));
                setChecked(null);
              }}
              className="tactile-btn flex-1 py-2.5 px-3 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white hover:bg-[#B45309] flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-[#F3EFE6]">
        <div className="px-4 py-2.5 rounded-2xl bg-[#FAF8F4] border-2 border-[#E6DFD3] font-mono text-base text-slate-700 tabular-nums">
          Получилось: <strong className="text-sky-700">{hundreds * 100}</strong> +{' '}
          <strong className="text-emerald-700">{tens * 10}</strong> +{' '}
          <strong className="text-amber-700">{ones}</strong> ={' '}
          <span className="text-xl font-extrabold text-[#1C2536]">{currentTotal}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setHundreds(0);
              setTens(0);
              setOnes(0);
              setChecked(null);
            }}
            className="tactile-btn px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-slate-700 text-sm font-bold hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Сбросить</span>
          </button>
          <button
            type="button"
            onClick={handleCheck}
            className="tactile-btn px-5 py-2.5 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] inline-flex items-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Проверить число</span>
          </button>
        </div>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Точно собрано!' : 'Почти! Давай сверим разряды'}
          </p>
          <p className="mt-1">
            {checked
              ? exercise.explanation
              : `У тебя получилось ${currentTotal}. Проверь количество коробок (×100), пачек (×10) и отдельных мелков (×1).`}
          </p>
        </div>
      )}
    </div>
  );
}

const PLATE_COLORS = [
  'border-sky-300 bg-sky-50',
  'border-rose-300 bg-rose-50',
  'border-emerald-300 bg-emerald-50',
  'border-violet-300 bg-violet-50',
  'border-amber-300 bg-amber-50',
];

export function CpaRemainderEngine({
  exercise,
  onAttempt,
}: { exercise: CpaRemainderExercise } & EngineCallbacks) {
  const [perPlate, setPerPlate] = useState(0);
  const [checked, setChecked] = useState<boolean | null>(null);

  const used = perPlate * exercise.divisor;
  const remainder = exercise.totalItems - used;
  const maxPerPlate = Math.floor(exercise.totalItems / exercise.divisor) + 1;

  const expectedQuotient = Math.floor(exercise.totalItems / exercise.divisor);
  const expectedRemainder = exercise.totalItems % exercise.divisor;

  const handleCheck = () => {
    const ok = perPlate === expectedQuotient && remainder === expectedRemainder;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : remainder < 0
        ? `Не хватает ${Math.abs(remainder)} печений! Нажми «Убрать по 1», чтобы вернуть лишнее.`
        : `Посмотри на банку: там ещё ${remainder} печений, а тарелок ${exercise.divisor}. Хватит ли положить всем ещё по одному?`
    );
  };

  return (
    <div className="space-y-6">
      {/* Уютный стол с банкой печенья и кнопками раздачи */}
      <div className="p-5 rounded-3xl bg-[#FFF8EB] border-2 border-[#FDE68A] flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          {/* Иллюстрированная банка */}
          <div className="w-16 h-20 rounded-2xl border-2 border-amber-400 bg-white/90 flex flex-col items-center justify-between p-1.5 shrink-0 shadow-xs">
            <div className="w-10 h-2 rounded-full bg-amber-700" />
            <span className="font-mono text-lg font-extrabold text-[#1C2536] tabular-nums">
              {Math.max(0, remainder)}
            </span>
            <span className="text-[10px] font-bold text-slate-500">в банке</span>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-extrabold text-[#1C2536] block">
              Печенье в банке (всего было {exercise.totalItems} шт.)
            </span>
            <div className="flex flex-wrap items-center gap-1.5 min-h-8">
              {remainder > 0 ? (
                Array.from({ length: remainder }).map((_, idx) => (
                  <CookieBiscuitSvg key={idx} size={28} />
                ))
              ) : (
                <span
                  className={`text-xs font-bold ${
                    remainder < 0 ? 'text-rose-700' : 'text-slate-600'
                  }`}
                >
                  {remainder < 0
                    ? `Ой! Не хватает ${Math.abs(remainder)} шт. — нажми «Убрать по 1»`
                    : 'В банке не осталось печений'}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={perPlate <= 0}
            onClick={() => {
              setPerPlate((v) => Math.max(0, v - 1));
              setChecked(null);
            }}
            className="tactile-btn px-3.5 py-2.5 rounded-xl border-2 border-[#FCD34D] border-b-4 bg-white text-amber-950 text-xs font-bold disabled:opacity-40 cursor-pointer"
          >
            Убрать по 1
          </button>
          <button
            type="button"
            disabled={perPlate >= maxPerPlate}
            onClick={() => {
              setPerPlate((v) => Math.min(maxPerPlate, v + 1));
              setChecked(null);
            }}
            className="tactile-btn px-4 py-2.5 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-xs font-bold hover:bg-[#B45309] disabled:opacity-40 cursor-pointer"
          >
            Положить по 1 на все тарелки
          </button>
        </div>
      </div>

      {/* 5 цветных керамических тарелок на скатерти */}
      <div className="p-4 rounded-3xl bg-[#FAF8F4] border-2 border-[#E6DFD3]">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {Array.from({ length: exercise.divisor }).map((_, plateIdx) => (
            <div
              key={plateIdx}
              className="p-3.5 rounded-2xl bg-white border border-[#E6DFD3] flex flex-col items-center gap-2.5"
            >
              <span className="text-xs font-bold text-slate-600">Тарелка {plateIdx + 1}</span>
              <div
                className={`w-24 h-24 rounded-full border-4 flex flex-wrap items-center justify-center gap-1 p-2 shadow-inner ${
                  remainder < 0
                    ? 'border-rose-300 bg-rose-50'
                    : PLATE_COLORS[plateIdx % PLATE_COLORS.length]
                }`}
              >
                {perPlate === 0 ? (
                  <span className="text-[11px] font-semibold text-slate-400">пусто</span>
                ) : (
                  Array.from({ length: perPlate }).map((__, itemIdx) => (
                    <CookieBiscuitSvg key={itemIdx} size={22} />
                  ))
                )}
              </div>
              <span className="font-mono text-xs font-extrabold text-[#1C2536] tabular-nums">
                {perPlate} шт.
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Нейтральный счётчик без подсказок цветом до проверки */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="px-4 py-2.5 rounded-2xl bg-[#FAF8F4] border-2 border-[#E6DFD3] font-mono text-sm font-bold text-[#1C2536] tabular-nums">
          <span>
            На тарелках: {perPlate} × {exercise.divisor} = {used}
          </span>
          <span className="mx-2 text-slate-300" aria-hidden="true">
            |
          </span>
          <span className={remainder < 0 ? 'text-rose-700' : 'text-[#1C2536]'}>
            {remainder < 0 ? `Не хватает: ${Math.abs(remainder)}` : `В банке осталось: ${remainder}`}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCheck}
          className="tactile-btn px-5 py-3 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Готово, проверить!</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked
              ? `Верно! ${exercise.totalItems} : ${exercise.divisor} = ${expectedQuotient} (ост. ${expectedRemainder})`
              : 'Посмотри на банку'}
          </p>
          <p className="mt-1">
            {checked
              ? exercise.explanation
              : remainder < 0
              ? 'Ты положил на тарелки больше печений, чем было в банке. Нажми «Убрать по 1»!'
              : `В банке осталось ${remainder} печений, а тарелок ${exercise.divisor}. Если каждому ещё хватает по 1 печенью — нажми «Положить по 1 на все тарелки»!`}
          </p>
        </div>
      )}
    </div>
  );
}

export function CpaFractionsEngine({
  exercise,
  onAttempt,
}: { exercise: CpaFractionsExercise } & EngineCallbacks) {
  const [shadedIndices, setShadedIndices] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const togglePart = (idx: number) => {
    setShadedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
    setChecked(null);
  };

  const shadedOk = shadedIndices.length === exercise.selectedPartsGoal;
  const readyToCheck = shadedOk && selectedOption !== null;

  const handleCheck = () => {
    const optionOk = selectedOption === exercise.correctOptionIndex;
    const ok = shadedOk && optionOk;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : !shadedOk
        ? `На ленте должно быть закрашено ровно ${exercise.selectedPartsGoal} кусочек из ${exercise.partsCount}.`
        : 'Кусочек закрашен верно! Теперь подумай: как разделить всю длину ленты на 4 равных куска?'
    );
  };

  return (
    <div className="space-y-6">
      {/* Шаг 1: Иллюстрированная лента 24 см с линейкой */}
      <div className="p-5 rounded-3xl bg-[#EFF8FF] border-2 border-[#BAE6FD] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold text-sky-950">
          <span>
            Шаг 1. Нажми на {exercise.selectedPartsGoal} кусочек ленты, чтобы закрасить его:
          </span>
          <span className="font-mono text-xs px-3 py-1 rounded-xl bg-white border border-[#BAE6FD] text-[#0284C7] tabular-nums">
            Закрашено: {shadedIndices.length} из {exercise.partsCount}
          </span>
        </div>

        {/* Общая длина сверху */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-extrabold text-sky-900 px-1">
            <span>|←</span>
            <span className="px-3 py-0.5 rounded-lg bg-white border border-[#BAE6FD]">
              Вся лента = {exercise.wholeValue} {exercise.unitLabel}
            </span>
            <span>→|</span>
          </div>

          {/* Сама лента: 4 соединённых кусочка с пунктиром разреза */}
          <div className="flex rounded-2xl overflow-hidden border-3 border-[#075985] bg-white shadow-sm">
            {Array.from({ length: exercise.partsCount }).map((_, idx) => {
              const active = shadedIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => togglePart(idx)}
                  aria-label={`Кусочек ленты ${idx + 1} из ${exercise.partsCount}`}
                  aria-pressed={active}
                  className={`relative flex-1 h-20 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                    idx < exercise.partsCount - 1 ? 'border-r-2 border-dashed border-[#7DD3FC]' : ''
                  } ${
                    active
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-sky-50/70 text-sky-950 hover:bg-sky-100'
                  }`}
                >
                  <span className="font-mono text-base font-extrabold">
                    1/{exercise.partsCount}
                  </span>
                  <span
                    className={`text-[11px] font-bold ${
                      active ? 'text-sky-100' : 'text-slate-500'
                    }`}
                  >
                    {active ? (checked ? '6 см' : '? см') : 'нажми'}
                  </span>
                  {idx < exercise.partsCount - 1 && (
                    <Scissors
                      className="w-3.5 h-3.5 text-sky-400 absolute -right-2 top-1.5 bg-white rounded-full p-0.5"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Деревянная линейка снизу */}
          <div className="h-6 rounded-xl bg-[#FDE68A] border-2 border-[#D97706] px-3 flex items-center justify-between font-mono text-[11px] font-extrabold text-amber-950 tabular-nums">
            <span>0 см</span>
            <span className="text-amber-700">|</span>
            <span className="text-amber-700">|</span>
            <span className="text-amber-700">|</span>
            <span>
              {exercise.wholeValue} {exercise.unitLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Шаг 2: Выбор ответа */}
      <div className="space-y-3">
        <p className="text-sm font-extrabold text-[#1C2536]">
          Шаг 2. Сколько сантиметров в этом 1 закрашенном кусочке?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {exercise.options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setSelectedOption(idx);
                setChecked(null);
              }}
              className={`tactile-btn text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm font-bold transition-colors cursor-pointer ${
                selectedOption === idx
                  ? 'bg-[#EFF8FF] border-[#0284C7] text-sky-950'
                  : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <span className="text-xs font-semibold text-slate-500">
          {!shadedOk
            ? `Закрась ровно ${exercise.selectedPartsGoal} кусочек на ленте в Шаге 1`
            : selectedOption === null
            ? 'Теперь выбери длину кусочка в Шаге 2'
            : 'Оба шага готовы — можно проверять!'}
        </span>

        <button
          type="button"
          disabled={!readyToCheck}
          onClick={handleCheck}
          className="tactile-btn px-5 py-3 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить ответ</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium space-y-3 ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <div>
            <p className="font-bold">
              {checked ? 'Точно! Кусочек равен 6 см!' : 'Подумаем ещё разок'}
            </p>
            <p className="mt-1">
              {checked
                ? exercise.explanation
                : `Вся лента равна ${exercise.wholeValue} см, и её разделили на ${exercise.partsCount} равных кусочка. Какое действие нужно выбрать?`}
            </p>
          </div>

          {checked && exercise.comparisonFraction && (
            <div className="p-3 rounded-xl bg-white/80 border border-emerald-200 space-y-1.5">
              <p className="text-xs font-bold text-emerald-900">
                Сравни на ленте: чем больше частей, тем короче каждый кусочек!
              </p>
              <div className="grid grid-cols-6 gap-1">
                {Array.from({ length: exercise.comparisonFraction.denominator }).map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-6 rounded-lg border text-[10px] font-mono font-bold flex items-center justify-center ${
                      idx === 0
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-white text-slate-500 border-emerald-200'
                    }`}
                  >
                    1/{exercise.comparisonFraction!.denominator} (4 см)
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CpaPaletkaEngine({
  exercise,
  onAttempt,
}: { exercise: CpaPaletkaExercise } & EngineCallbacks) {
  const [markedKeys, setMarkedKeys] = useState<string[]>([]);
  const [selectedArea, setSelectedArea] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const flat = exercise.cells.flat();
  const actualFull = flat.filter((c) => c === 1).length;
  const actualHalf = flat.filter((c) => c === 0.5).length;
  const actualArea = actualFull + actualHalf / 2;

  const markedFull = markedKeys.filter((k) => {
    const [r, c] = k.split('-').map(Number);
    return exercise.cells[r]?.[c] === 1;
  }).length;
  const markedHalf = markedKeys.filter((k) => {
    const [r, c] = k.split('-').map(Number);
    return exercise.cells[r]?.[c] === 0.5;
  }).length;

  const toggleCell = (r: number, c: number) => {
    if (exercise.cells[r][c] === 0) return;
    const key = `${r}-${c}`;
    setMarkedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
    setChecked(null);
  };

  const areaChoices = [actualArea - 1, actualArea, actualArea + 1, actualArea + 2];

  const handleCheck = () => {
    if (selectedArea === null) return;
    const ok = selectedArea === actualArea;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : `Посмотри на счётчик под домиком: целых синих клеток ${actualFull}, а половинок крыши ${actualHalf} (вместе они дают ещё ${
            actualHalf / 2
          } целую).`
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Интерактивная палетка с домиком */}
        <div className="p-5 rounded-3xl bg-[#EFF8FF] border-2 border-[#BAE6FD] flex flex-col items-center gap-3">
          <span className="text-xs font-extrabold text-sky-950 text-center">
            1. Покликай по всем цветным клеткам домика, чтобы посчитать их:
          </span>
          <div
            className="grid gap-1.5 bg-sky-200/70 p-2 rounded-2xl border-2 border-[#7DD3FC]"
            style={{ gridTemplateColumns: `repeat(${exercise.cols}, 54px)` }}
            aria-label="Интерактивная палетка"
          >
            {exercise.cells.flatMap((row, rIdx) =>
              row.map((val, cIdx) => {
                const key = `${rIdx}-${cIdx}`;
                const isMarked = markedKeys.includes(key);
                const markNumber = markedKeys.indexOf(key) + 1;
                const cellLabel =
                  val === 1
                    ? `Клетка ${rIdx + 1}-${cIdx + 1}: целая`
                    : val === 0.5
                    ? `Клетка ${rIdx + 1}-${cIdx + 1}: половинка`
                    : `Клетка ${rIdx + 1}-${cIdx + 1}: небо или трава`;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-label={cellLabel}
                    aria-pressed={isMarked}
                    disabled={val === 0}
                    onClick={() => toggleCell(rIdx, cIdx)}
                    className={`w-[54px] h-[54px] relative flex items-center justify-center rounded-lg overflow-hidden ${
                      rIdx === exercise.rows - 1 ? 'bg-emerald-200/70' : 'bg-white'
                    } ${
                      val > 0 ? 'cursor-pointer hover:ring-2 hover:ring-sky-600' : 'cursor-default'
                    }`}
                  >
                    {val === 1 && (
                      <div
                        className={`w-full h-full transition-colors ${
                          isMarked
                            ? 'bg-[#0284C7]'
                            : rIdx === 0
                            ? 'bg-amber-400'
                            : 'bg-sky-400/80'
                        }`}
                      />
                    )}
                    {val === 0.5 && (
                      <div
                        className={`w-full h-full transition-colors ${
                          isMarked ? 'bg-[#D97706]' : 'bg-amber-300'
                        }`}
                        style={{
                          clipPath:
                            cIdx < exercise.cols / 2
                              ? 'polygon(100% 0, 100% 100%, 0 100%)'
                              : 'polygon(0 0, 100% 100%, 0 100%)',
                        }}
                      />
                    )}
                    {isMarked && (
                      <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-extrabold text-white drop-shadow">
                        {val === 1 ? markNumber : '½'}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-white border border-[#BAE6FD] text-xs font-mono font-bold text-[#1C2536] tabular-nums">
            Отмечено: {markedFull} целых + {markedHalf} половинок
          </div>
        </div>

        {/* Выбор итоговой площади карточками */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#FFF8EB] border-2 border-[#FDE68A] text-xs font-bold text-amber-950 space-y-1">
            <p>Подсказка: 2 жёлтые половинки крыши = 1 целая клетка!</p>
            <p className="font-mono text-amber-900">
              Площадь = Целые + (Половинки : 2)
            </p>
          </div>

          <p className="text-sm font-extrabold text-[#1C2536]">
            2. Какая площадь у всего домика? Выбери карточку:
          </p>
          <div className="grid grid-cols-2 gap-3">
            {areaChoices.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => {
                  setSelectedArea(area);
                  setChecked(null);
                }}
                className={`tactile-btn py-4 px-4 rounded-2xl border-2 border-b-4 font-mono text-lg font-extrabold cursor-pointer transition-colors ${
                  selectedArea === area
                    ? 'bg-[#0284C7] text-white border-[#075985]'
                    : 'bg-white text-[#1C2536] border-[#E6DFD3] hover:bg-[#FAF8F4]'
                }`}
              >
                {area} см²
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={selectedArea === null}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить площадь</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Точный расчёт!' : 'Пересчитаем половинки вместе'}
          </p>
          <p className="mt-1">
            {checked
              ? exercise.explanation
              : 'Покликай по всем клеткам домика: 2 жёлтые половинки складываются в 1 целую клетку!'}
          </p>
        </div>
      )}
    </div>
  );
}
```

### `src/components/engines/LanguageEngines.tsx`

```tsx
import { useState } from 'react';
import { CheckCircle2, RotateCcw, Search } from 'lucide-react';
import type {
  CheckerTrapExercise,
  MorphemeBuilderExercise,
  TwoBasketsExercise,
} from '../../domain/types';

interface EngineCallbacks {
  onAttempt: (isCorrect: boolean, feedbackDetail?: string) => void;
  isMastered: boolean;
}

export function TwoBasketsEngine({
  exercise,
  onAttempt,
}: { exercise: TwoBasketsExercise } & EngineCallbacks) {
  const [assignments, setAssignments] = useState<Record<string, 'A' | 'B'>>({});
  const [selectedRule, setSelectedRule] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const remainingWords = exercise.words.filter((w) => !assignments[w.id]);
  const currentCard = remainingWords[0] ?? null;

  const dropIntoBasket = (basket: 'A' | 'B') => {
    if (!currentCard) return;
    setAssignments((prev) => ({ ...prev, [currentCard.id]: basket }));
    setChecked(null);
  };

  const removeFromBasket = (wordId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[wordId];
      return next;
    });
    setChecked(null);
  };

  const allAssigned = remainingWords.length === 0;

  const handleCheck = () => {
    const misplaced = exercise.words.filter((w) => assignments[w.id] !== w.targetBasket);
    const ruleOk = selectedRule === exercise.correctRuleIndex;
    const ok = misplaced.length === 0 && ruleOk;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? 'Ты сам сравнил примеры в двух корзинах и точно вывел правило!'
        : misplaced.length > 0
        ? `Слово «${misplaced[0].text}» просится в другую корзину: ${misplaced[0].clue}`
        : 'Слова разложены верно! Теперь перечитай оба столбика и выбери точный вывод.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Текущая карточка слова */}
      <div className="p-6 rounded-2xl bg-[#F1F2FF] border-2 border-[#C7D2FE] text-center space-y-4">
        {currentCard ? (
          <>
            <span className="text-xs font-extrabold text-indigo-800 block">
              Слово {exercise.words.length - remainingWords.length + 1} из {exercise.words.length}{' '}
              · Как напишем правильно?
            </span>
            <div className="inline-block px-6 py-3.5 rounded-2xl bg-white border-2 border-[#C7D2FE] font-display text-2xl font-extrabold text-[#1C2536]">
              {currentCard.text}
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => dropIntoBasket('A')}
                className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] cursor-pointer"
              >
                Раздельно: «{currentCard.separatePreview ?? currentCard.text}»
              </button>
              <button
                type="button"
                onClick={() => dropIntoBasket('B')}
                className="tactile-btn px-5 py-3 rounded-2xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] cursor-pointer"
              >
                Слитно: «{currentCard.togetherPreview ?? currentCard.text}»
              </button>
            </div>
          </>
        ) : (
          <p className="text-sm font-extrabold text-indigo-950">
            Все {exercise.words.length} слов разложены! Нажми на любое слово ниже, если хочешь
            переложить его, и выбери правило внизу.
          </p>
        )}
      </div>

      {/* Две корзины */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-[#EFF8FF] border-2 border-[#BAE6FD]">
          <h4 className="text-xs font-extrabold text-sky-950 mb-3">
            Корзина 1 · {exercise.basketA.label}
          </h4>
          <div className="flex flex-wrap gap-2 min-h-10">
            {exercise.words
              .filter((w) => assignments[w.id] === 'A')
              .map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => removeFromBasket(w.id)}
                  title="Нажми, чтобы вернуть слово"
                  className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#BAE6FD] text-xs font-bold text-[#1C2536] hover:bg-sky-50 cursor-pointer"
                >
                  {w.separatePreview ?? w.text}
                </button>
              ))}
          </div>
        </div>
        <div className="p-5 rounded-2xl bg-[#FFF8EB] border-2 border-[#FDE68A]">
          <h4 className="text-xs font-extrabold text-amber-950 mb-3">
            Корзина 2 · {exercise.basketB.label}
          </h4>
          <div className="flex flex-wrap gap-2 min-h-10">
            {exercise.words
              .filter((w) => assignments[w.id] === 'B')
              .map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => removeFromBasket(w.id)}
                  title="Нажми, чтобы вернуть слово"
                  className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#FDE68A] text-xs font-bold text-[#1C2536] hover:bg-amber-50 cursor-pointer"
                >
                  {w.togetherPreview ?? w.text}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Шаг 2: вывод */}
      <div
        className={`space-y-2.5 pt-3 border-t-2 border-[#F3EFE6] transition-opacity ${
          allAssigned ? 'opacity-100' : 'opacity-45'
        }`}
      >
        <p className="text-sm font-extrabold text-[#1C2536]">
          {allAssigned
            ? `2. ${exercise.ruleQuestion}`
            : `2. Сначала разложи все ${exercise.words.length} слов, а потом выбери правило:`}
        </p>
        <div className="space-y-2">
          {exercise.ruleOptions.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={!allAssigned}
              onClick={() => {
                setSelectedRule(idx);
                setChecked(null);
              }}
              className={`tactile-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm transition-colors ${
                !allAssigned ? 'cursor-default' : 'cursor-pointer'
              } ${
                selectedRule === idx
                  ? 'bg-[#F1F2FF] border-[#4F46E5] text-indigo-950 font-bold'
                  : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={!allAssigned || selectedRule === null}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#4F46E5] border-2 border-[#3730A3] border-b-4 text-white text-sm font-bold hover:bg-[#4338CA] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить правило</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Правило открыто точно!' : 'Проверим одну деталь в корзинах'}
          </p>
          <p className="mt-1">
            {checked
              ? 'Ты сравнил примеры и сам сформулировал правило — так оно запоминается надолго.'
              : exercise.strategyHint}
          </p>
        </div>
      )}
    </div>
  );
}

const ROLE_META: Record<
  'prefix' | 'root' | 'suffix' | 'ending',
  { label: string; symbol: string; helper: string; activeBg: string; chipBg: string }
> = {
  prefix: {
    label: 'Приставка',
    symbol: '¬',
    helper: 'стоит перед корнем',
    activeBg: 'bg-sky-600 border-sky-800 text-white',
    chipBg: 'bg-[#EFF8FF] border-[#BAE6FD] text-sky-900',
  },
  root: {
    label: 'Корень',
    symbol: '⌒',
    helper: 'главный смысл слова',
    activeBg: 'bg-emerald-600 border-emerald-800 text-white',
    chipBg: 'bg-[#ECFDF5] border-[#A7F3D0] text-emerald-900',
  },
  suffix: {
    label: 'Суффикс',
    symbol: '∧',
    helper: 'после корня',
    activeBg: 'bg-amber-600 border-amber-800 text-white',
    chipBg: 'bg-[#FFF8EB] border-[#FDE68A] text-amber-900',
  },
  ending: {
    label: 'Окончание',
    symbol: '□',
    helper: 'меняется: -ый / -ая / -ые',
    activeBg: 'bg-indigo-600 border-indigo-800 text-white',
    chipBg: 'bg-[#F1F2FF] border-[#C7D2FE] text-indigo-900',
  },
};

export function MorphemeBuilderEngine({
  exercise,
  onAttempt,
}: { exercise: MorphemeBuilderExercise } & EngineCallbacks) {
  const [roles, setRoles] = useState<
    Record<string, 'prefix' | 'root' | 'suffix' | 'ending' | null>
  >({});
  const [selectedPartId, setSelectedPartId] = useState<string>(
    exercise.wordParts[0]?.id ?? ''
  );
  const [checked, setChecked] = useState<boolean | null>(null);

  const allAssigned = exercise.wordParts.every((p) => roles[p.id]);
  const selectedPart =
    exercise.wordParts.find((p) => p.id === selectedPartId) ?? exercise.wordParts[0];

  const handleAssignRole = (role: 'prefix' | 'root' | 'suffix' | 'ending') => {
    if (!selectedPart) return;
    const nextRoles = { ...roles, [selectedPart.id]: role };
    setRoles(nextRoles);
    setChecked(null);

    const nextEmpty = exercise.wordParts.find(
      (p) => p.id !== selectedPart.id && !nextRoles[p.id]
    );
    if (nextEmpty) {
      setSelectedPartId(nextEmpty.id);
    }
  };

  const handleCheck = () => {
    const wrong = exercise.wordParts.find((p) => roles[p.id] !== p.correctRole);
    const ok = !wrong;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : `Проверь кусочек «${wrong.text}»: измени слово или подбери родственное.`
    );
  };

  return (
    <div className="space-y-6">
      {/* Слово-поезд: 4 вагончика в ряд с колёсами */}
      <div className="p-5 rounded-3xl bg-[#F1F2FF] border-2 border-[#C7D2FE] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-indigo-950">
            1. Нажми на любой вагончик слова, чтобы выбрать его:
          </span>
          <span className="text-xs font-bold text-indigo-700">
            Поезд «{exercise.wordParts.map((p) => p.text).join('')}»
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {exercise.wordParts.map((part) => {
            const current = roles[part.id];
            const meta = current ? ROLE_META[current] : null;
            const isSelected = part.id === selectedPart?.id;
            return (
              <div key={part.id} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setSelectedPartId(part.id)}
                  className={`tactile-btn w-full p-4 rounded-2xl border-2 border-b-4 text-center space-y-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#4F46E5] ring-2 ring-[#4F46E5]/25 -translate-y-0.5'
                      : 'bg-white/90 border-[#C7D2FE] hover:bg-white'
                  }`}
                >
                  <span className="block font-mono text-lg font-extrabold text-[#4F46E5]">
                    {meta ? meta.symbol : '?'}
                  </span>
                  <span className="block font-display text-2xl font-extrabold text-[#1C2536]">
                    {part.text}
                  </span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-lg border text-[11px] font-bold ${
                      meta ? meta.chipBg : 'bg-[#FAF8F4] border-[#E6DFD3] text-slate-500'
                    }`}
                  >
                    {meta ? meta.label : 'Нажми'}
                  </span>
                </button>
                {/* Колёсики вагончика */}
                <div className="flex items-center justify-center gap-6 -mt-1">
                  <span className="w-4 h-4 rounded-full bg-[#312E81] border-2 border-white shadow-xs" />
                  <span className="w-4 h-4 rounded-full bg-[#312E81] border-2 border-white shadow-xs" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4 крупные кнопки выбора роли для выбранной части */}
      {selectedPart && (
        <div className="space-y-3">
          <p className="text-sm font-extrabold text-[#1C2536]">
            2. Чем является кусочек «{selectedPart.text}»?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(['prefix', 'root', 'suffix', 'ending'] as const).map((r) => {
              const isCurrent = roles[selectedPart.id] === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleAssignRole(r)}
                  className={`tactile-btn p-3.5 rounded-2xl border-2 border-b-4 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isCurrent
                      ? ROLE_META[r].activeBg
                      : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
                  }`}
                >
                  <div>
                    <span className="block text-sm font-extrabold">
                      {ROLE_META[r].symbol} {ROLE_META[r].label}
                    </span>
                    <span
                      className={`block text-xs ${
                        isCurrent ? 'text-white/90' : 'text-slate-500'
                      }`}
                    >
                      {ROLE_META[r].helper}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            setRoles({});
            setSelectedPartId(exercise.wordParts[0]?.id ?? '');
            setChecked(null);
          }}
          className="tactile-btn px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-slate-700 text-sm font-bold hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Очистить</span>
        </button>

        <button
          type="button"
          disabled={!allAssigned}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#4F46E5] border-2 border-[#3730A3] border-b-4 text-white text-sm font-bold hover:bg-[#4338CA] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить слово</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Слово разобрано безупречно!' : 'Давай проверим кусочки по порядку'}
          </p>
          <p className="mt-1">{checked ? exercise.explanation : exercise.strategyHint}</p>
        </div>
      )}
    </div>
  );
}

export function CheckerTrapEngine({
  exercise,
  onAttempt,
}: { exercise: CheckerTrapExercise } & EngineCallbacks) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checkedOption, setCheckedOption] = useState<
    CheckerTrapExercise['options'][number] | null
  >(null);

  const handlePickAndCheck = (opt: CheckerTrapExercise['options'][number]) => {
    setSelectedId(opt.id);
    setCheckedOption(opt);
    onAttempt(opt.isCorrect, opt.reason);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-[#F1F2FF] border-2 border-[#C7D2FE] text-center">
        <span className="text-xs font-extrabold text-indigo-800 block mb-1">
          Нажми на слово, где спорная буква слышится чётко под ударением:
        </span>
        <span className="font-display text-4xl font-extrabold tracking-wide text-[#1C2536]">
          {checkedOption?.isCorrect ? exercise.targetWordFull : exercise.targetWordMasked}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {exercise.options.map((opt) => {
          const isPicked = selectedId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handlePickAndCheck(opt)}
              className={`tactile-btn px-5 py-4 rounded-2xl border-2 border-b-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                isPicked
                  ? opt.isCorrect
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                    : 'bg-amber-50 border-amber-500 text-amber-950'
                  : 'bg-white border-[#E6DFD3] text-[#1C2536] hover:bg-[#FAF8F4]'
              }`}
            >
              <span className="font-display text-lg font-bold">{opt.word}</span>
              <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {checkedOption && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checkedOption.isCorrect
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checkedOption.isCorrect
              ? 'Верно! Настоящее проверочное слово найдено!'
              : 'Попалась ловушка — давай послушаем ударение'}
          </p>
          <p className="mt-1">{checkedOption.reason}</p>
        </div>
      )}
    </div>
  );
}
```

### `src/components/engines/BelarusianEnglishEngines.tsx`

```tsx
import { useState } from 'react';
import { CheckCircle2, RotateCcw, ArrowLeftRight } from 'lucide-react';
import { HEROES } from '../../domain/heroes';
import type {
  ContrastivePairExercise,
  PhonicsHousesExercise,
  PhraseForgeExercise,
} from '../../domain/types';
import { HeroAvatar } from '../HeroAvatar';

interface EngineCallbacks {
  onAttempt: (isCorrect: boolean, feedbackDetail?: string) => void;
  isMastered: boolean;
}

function highlightSegment(word: string, segment: string, accentClass: string) {
  const idx = word.toLowerCase().indexOf(segment.toLowerCase());
  if (idx === -1) return <span>{word}</span>;
  const before = word.slice(0, idx);
  const match = word.slice(idx, idx + segment.length);
  const after = word.slice(idx + segment.length);
  return (
    <span>
      {before}
      <mark className={`px-1.5 py-0.5 rounded-lg font-extrabold ${accentClass}`}>{match}</mark>
      {after}
    </span>
  );
}

export function ContrastivePairEngine({
  exercise,
  onAttempt,
}: { exercise: ContrastivePairExercise } & EngineCallbacks) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const handleCheck = () => {
    if (selectedOption === null) return;
    const ok = selectedOption === exercise.correctOptionIndex;
    setChecked(ok);
    onAttempt(ok, ok ? exercise.explanation : exercise.strategyHint);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <span className="text-xs font-extrabold text-rose-800 block">
          1. Падказкі ў парах (параўнай рускае і беларускае слова):
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {exercise.pairs.map((pair) => (
            <div
              key={pair.id}
              className="p-4 rounded-2xl border-2 border-[#FECDD3] bg-[#FFF1F3] space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-[#1C2536]">
                  {highlightSegment(pair.ruWord, pair.ruHighlight, 'bg-slate-200 text-slate-900')}
                </div>
                <ArrowLeftRight
                  className="w-4 h-4 text-[#BE123C] shrink-0"
                  aria-hidden="true"
                />
                <div className="px-2.5 py-1.5 rounded-xl bg-white border-2 border-[#FECDD3] text-sm font-extrabold text-rose-950">
                  {highlightSegment(pair.byWord, pair.byHighlight, 'bg-rose-200 text-rose-950')}
                </div>
              </div>
              <p className="text-xs font-semibold text-rose-950 leading-relaxed">{pair.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 pt-2 border-t-2 border-[#F3EFE6]">
        <p className="text-sm font-extrabold text-[#1C2536]">{exercise.challengePrompt}</p>
        <div className="grid grid-cols-1 gap-2.5">
          {exercise.options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setSelectedOption(idx);
                setChecked(null);
              }}
              className={`tactile-btn text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm font-bold transition-colors cursor-pointer ${
                selectedOption === idx
                  ? 'bg-[#FFF1F3] border-[#BE123C] text-rose-950'
                  : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={selectedOption === null}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#BE123C] border-2 border-[#881337] border-b-4 text-white text-sm font-bold hover:bg-[#9F1239] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Праверыць адказ</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Выдатна! Адрозненне заўважана дакладна.' : 'Параўнай яшчэ раз пары вышэй'}
          </p>
          <p className="mt-1">{checked ? exercise.explanation : exercise.strategyHint}</p>
        </div>
      )}
    </div>
  );
}

export function PhraseForgeEngine({
  exercise,
  onAttempt,
}: { exercise: PhraseForgeExercise } & EngineCallbacks) {
  const [chosenIndices, setChosenIndices] = useState<number[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);

  const builtSentence = chosenIndices.map((idx) => exercise.wordBank[idx]).join(' ');

  const toggleToken = (idx: number) => {
    if (chosenIndices.includes(idx)) {
      setChosenIndices((prev) => prev.filter((i) => i !== idx));
    } else {
      setChosenIndices((prev) => [...prev, idx]);
    }
    setChecked(null);
  };

  const handleCheck = () => {
    const builtTokens = chosenIndices.map((idx) => exercise.wordBank[idx]);
    const ok =
      builtTokens.length === exercise.correctTokens.length &&
      builtTokens.every((t, i) => t === exercise.correctTokens[i]);
    setChecked(ok);
    onAttempt(ok, ok ? exercise.explanation : exercise.phoneticHint);
  };

  return (
    <div className="space-y-6">
      {/* Цель фразы на русском + ошибка Кеши (если есть) */}
      <div className="p-4 rounded-2xl bg-[#FFF8EB] border-2 border-[#FDE68A] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="text-xs font-extrabold text-amber-900 block">
              Что нужно сказать по-английски:
            </span>
            <p className="font-display text-lg font-extrabold text-[#1C2536]">
              «{exercise.targetMeaningRu}»
            </p>
          </div>
          <span className="text-xs font-semibold text-amber-900 bg-white px-3 py-1.5 rounded-xl border border-[#FDE68A]">
            Порядок: {exercise.slotGuide}
          </span>
        </div>

        {exercise.keshaBrokenSentence && (
          <div className="pt-3 border-t border-[#FDE68A] flex items-center gap-3">
            <HeroAvatar hero={HEROES.kesha} size="sm" />
            <div>
              <span className="text-xs font-bold text-rose-800 block">
                Вот так ошибся Кеша (исправь эту фразу):
              </span>
              <p className="font-mono text-sm font-bold text-rose-800 line-through decoration-rose-500">
                {exercise.keshaBrokenSentence}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="p-5 rounded-2xl bg-[#FAF8F4] border-2 border-[#E6DFD3] space-y-4">
        <span className="text-xs font-extrabold text-slate-700 block">
          Нажимай на слова по порядку (2 лишние карточки с ошибками оставь внизу!):
        </span>

        <div className="min-h-16 p-3.5 rounded-2xl bg-white border-2 border-[#FDE68A] flex flex-wrap gap-2 items-center">
          {exercise.correctTokens.map((_, slotIdx) => {
            const tokenIdx = chosenIndices[slotIdx];
            if (tokenIdx !== undefined) {
              return (
                <button
                  key={`${tokenIdx}-${slotIdx}`}
                  type="button"
                  onClick={() => toggleToken(tokenIdx)}
                  className="tactile-btn px-3.5 py-2 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] cursor-pointer"
                >
                  {exercise.wordBank[tokenIdx]}
                </button>
              );
            }
            return (
              <span
                key={`empty-${slotIdx}`}
                className="px-3.5 py-2 rounded-xl border-2 border-dashed border-[#FCD34D] bg-[#FFFBEB] text-xs font-mono font-bold text-amber-700"
              >
                {slotIdx + 1}
              </span>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {exercise.wordBank.map((token, idx) => {
            const used = chosenIndices.includes(idx);
            return (
              <button
                key={`${token}-${idx}`}
                type="button"
                disabled={used}
                onClick={() => toggleToken(idx)}
                className={`tactile-btn px-4 py-2.5 rounded-xl border-2 border-b-4 text-sm font-bold transition-colors ${
                  used
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-default'
                    : 'bg-white text-[#1C2536] border-[#E6DFD3] hover:border-[#D97706] hover:bg-[#FFF8EB] cursor-pointer'
                }`}
              >
                {token}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-[#FFF8EB] border border-[#FDE68A] text-xs font-medium text-amber-950">
        <strong className="font-extrabold">Памятка по правилу: </strong>
        {exercise.phoneticHint}
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            setChosenIndices([]);
            setChecked(null);
          }}
          className="tactile-btn px-4 py-2.5 rounded-xl border-2 border-[#E6DFD3] border-b-4 bg-white text-slate-700 text-sm font-bold hover:bg-[#FAF8F4] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Сбросить</span>
        </button>

        <button
          type="button"
          disabled={chosenIndices.length === 0}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить фразу</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? `Отлично! «${builtSentence}»` : 'Попробуй переставить или заменить плитки'}
          </p>
          <p className="mt-1">
            {checked
              ? exercise.explanation
              : 'Сверь свою фразу с русским заданием сверху и проверь памятку по правилу. Помни: среди плиток есть 2 лишние с ошибками!'}
          </p>
        </div>
      )}
    </div>
  );
}

export function PhonicsHousesEngine({
  exercise,
  onAttempt,
}: { exercise: PhonicsHousesExercise } & EngineCallbacks) {
  const [assignments, setAssignments] = useState<Record<string, 'A' | 'B'>>({});
  const [selectedRule, setSelectedRule] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const remainingWords = exercise.words.filter((w) => !assignments[w.id]);
  const currentCard = remainingWords[0] ?? null;
  const allAssigned = remainingWords.length === 0;

  const dropIntoHouse = (house: 'A' | 'B') => {
    if (!currentCard) return;
    setAssignments((prev) => ({ ...prev, [currentCard.id]: house }));
    setChecked(null);
  };

  const removeFromHouse = (wordId: string) => {
    setAssignments((prev) => {
      const next = { ...prev };
      delete next[wordId];
      return next;
    });
    setChecked(null);
  };

  const handleCheck = () => {
    const misplaced = exercise.words.filter((w) => assignments[w.id] !== w.targetHouse);
    const ruleOk = selectedRule === exercise.correctRuleIndex;
    const ok = misplaced.length === 0 && ruleOk;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? exercise.explanation
        : misplaced.length > 0
        ? `Проверь слово «${misplaced[0].word}»: ${misplaced[0].clue}`
        : 'Все слова в верных домиках! Теперь выбери точный вывод о букве «e».'
    );
  };

  return (
    <div className="space-y-6">
      {/* Активная карточка слова для сортировки */}
      <div className="p-6 rounded-2xl bg-[#FFF8EB] border-2 border-[#FDE68A] text-center space-y-4">
        {currentCard ? (
          <>
            <span className="text-xs font-extrabold text-amber-900 block">
              Слово {exercise.words.length - remainingWords.length + 1} из{' '}
              {exercise.words.length} · В какой домик поселим?
            </span>
            <div className="inline-flex flex-col items-center px-8 py-4 rounded-2xl bg-white border-2 border-[#FDE68A]">
              <span className="font-display text-3xl font-extrabold text-[#1C2536] tracking-wider">
                {currentCard.word.split('').map((ch, i) => {
                  const isSilentE = ch === 'e' && i === currentCard.word.length - 1;
                  const isCenterA = ch === 'a';
                  return (
                    <span
                      key={i}
                      className={
                        isSilentE
                          ? 'text-[#D97706] underline decoration-2 underline-offset-4'
                          : isCenterA
                          ? 'text-[#0284C7]'
                          : ''
                      }
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
              <span className="text-xs font-semibold text-slate-500 mt-1">
                ({currentCard.translation})
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => dropIntoHouse('A')}
                className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-bold hover:bg-[#0369A1] cursor-pointer"
              >
                Домик {exercise.houseA.soundTag} · без «e»
              </button>
              <button
                type="button"
                onClick={() => dropIntoHouse('B')}
                className="tactile-btn px-5 py-3 rounded-2xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] cursor-pointer"
              >
                Домик {exercise.houseB.soundTag} · с немой «e»
              </button>
            </div>
          </>
        ) : (
          <p className="text-sm font-extrabold text-amber-950">
            Все {exercise.words.length} слов расселены по домикам! Нажми на любое слово в домике,
            если хочешь переселить его.
          </p>
        )}
      </div>

      {/* Два домика чтения с иллюстрациями */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-3xl bg-[#EFF8FF] border-2 border-[#BAE6FD] space-y-3">
          <div className="flex items-start gap-3">
            <svg viewBox="0 0 56 56" className="w-12 h-12 shrink-0" aria-hidden="true">
              <polygon points="6,26 28,8 50,26" fill="#0284C7" />
              <rect x="11" y="26" width="34" height="24" rx="4" fill="#FFFFFF" stroke="#075985" strokeWidth="2.5" />
              <rect x="22" y="33" width="12" height="17" rx="2" fill="#0284C7" />
              <circle cx="31" cy="42" r="1.5" fill="#FFFFFF" />
            </svg>
            <div>
              <h4 className="text-sm font-extrabold text-sky-950">{exercise.houseA.label}</h4>
              <p className="text-xs text-sky-800 mt-0.5">{exercise.houseA.ruleHint}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-h-10 pt-1">
            {exercise.words
              .filter((w) => assignments[w.id] === 'A')
              .map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => removeFromHouse(w.id)}
                  title="Нажми, чтобы вернуть слово"
                  className="px-3.5 py-1.5 rounded-xl bg-white border-2 border-[#BAE6FD] text-sm font-bold text-[#1C2536] hover:bg-sky-50 cursor-pointer"
                >
                  {w.word}
                </button>
              ))}
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-[#FFF8EB] border-2 border-[#FDE68A] space-y-3">
          <div className="flex items-start gap-3">
            <svg viewBox="0 0 56 56" className="w-12 h-12 shrink-0" aria-hidden="true">
              <polygon points="6,26 28,8 50,26" fill="#D97706" />
              <rect x="11" y="26" width="34" height="24" rx="4" fill="#FFFFFF" stroke="#92400E" strokeWidth="2.5" />
              <rect x="22" y="33" width="12" height="17" rx="2" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
              <text x="28" y="45" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400E">
                e
              </text>
            </svg>
            <div>
              <h4 className="text-sm font-extrabold text-amber-950">{exercise.houseB.label}</h4>
              <p className="text-xs text-amber-900 mt-0.5">{exercise.houseB.ruleHint}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-h-10 pt-1">
            {exercise.words
              .filter((w) => assignments[w.id] === 'B')
              .map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => removeFromHouse(w.id)}
                  title="Нажми, чтобы вернуть слово"
                  className="px-3.5 py-1.5 rounded-xl bg-white border-2 border-[#FDE68A] text-sm font-bold text-[#1C2536] hover:bg-amber-50 cursor-pointer"
                >
                  {w.word}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Шаг 2: вывод */}
      <div className="space-y-2.5 pt-2 border-t-2 border-[#F3EFE6]">
        <p className="text-sm font-extrabold text-[#1C2536]">
          Шаг 2. {exercise.ruleQuestion}
        </p>
        <div className="space-y-2">
          {exercise.ruleOptions.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setSelectedRule(idx);
                setChecked(null);
              }}
              className={`tactile-btn w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 text-sm transition-colors cursor-pointer ${
                selectedRule === idx
                  ? 'bg-[#FFF8EB] border-[#D97706] text-amber-950 font-bold'
                  : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          disabled={!allAssigned || selectedRule === null}
          onClick={handleCheck}
          className="tactile-btn px-5 py-2.5 rounded-xl bg-[#D97706] border-2 border-[#92400E] border-b-4 text-white text-sm font-bold hover:bg-[#B45309] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Проверить правило чтения</span>
        </button>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Секрет немой «e» раскрыт!' : 'Проверь последнюю букву в словах'}
          </p>
          <p className="mt-1">{checked ? exercise.explanation : exercise.strategyHint}</p>
        </div>
      )}
    </div>
  );
}
```

### `src/components/engines/WorldPoeEngine.tsx`

```tsx
import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { PoeSimulatorExercise } from '../../domain/types';

interface EngineCallbacks {
  onAttempt: (isCorrect: boolean, feedbackDetail?: string) => void;
  isMastered: boolean;
}

export function PoeSimulatorEngine({
  exercise,
  onAttempt,
}: { exercise: PoeSimulatorExercise } & EngineCallbacks) {
  const [predictionIndex, setPredictionIndex] = useState<number | null>(null);
  const [predictionLocked, setPredictionLocked] = useState(false);
  const [paramValue, setParamValue] = useState(exercise.parameterInitial);
  const [explanationIndex, setExplanationIndex] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);

  const [minOpt, maxOpt] = exercise.targetRange;
  const simZone: 'low' | 'optimal' | 'high' =
    paramValue < minOpt ? 'low' : paramValue > maxOpt ? 'high' : 'optimal';
  const currentState = exercise.states[simZone];

  const handleLockPrediction = () => {
    if (predictionIndex === null) return;
    setPredictionLocked(true);
  };

  const handleCompletePoe = () => {
    if (explanationIndex === null) return;
    const ok = explanationIndex === exercise.correctExplanationIndex;
    setChecked(ok);
    onAttempt(
      ok,
      ok
        ? 'Отличный опыт: Предсказал → Проверил на модели → Объяснил причину!'
        : 'Посмотри на иллюстрацию при оптимальном значении и перепроверь вывод.'
    );
  };

  return (
    <div className="space-y-6">
      {/* ФАЗА 1: ПРЕДСКАЖИ */}
      <div className="p-5 rounded-2xl bg-[#ECFDF5] border-2 border-[#A7F3D0] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-emerald-900">
            1. Сначала угадай, что будет!
          </span>
          {predictionLocked && (
            <span className="text-xs font-bold text-emerald-700">
              Ответ сохранён — теперь покрути картинку ниже
            </span>
          )}
        </div>
        <p className="text-sm font-extrabold text-[#1C2536]">{exercise.predictionQuestion}</p>
        <div className="space-y-2">
          {exercise.predictionOptions.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={predictionLocked}
              onClick={() => setPredictionIndex(idx)}
              className={`tactile-btn w-full text-left px-4 py-3 rounded-2xl border-2 text-sm transition-colors ${
                predictionIndex === idx
                  ? 'bg-white border-[#059669] text-emerald-950 font-bold'
                  : 'bg-white/70 border-[#A7F3D0] text-[#1C2536] hover:bg-white'
              } ${predictionLocked ? 'cursor-default opacity-85' : 'cursor-pointer'}`}
            >
              {opt}
            </button>
          ))}
        </div>
        {!predictionLocked && (
          <div className="flex justify-end pt-1">
            <button
              type="button"
              disabled={predictionIndex === null}
              onClick={handleLockPrediction}
              className="tactile-btn px-5 py-2.5 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-xs font-bold hover:bg-[#047857] disabled:opacity-45 cursor-pointer"
            >
              Проверить свою догадку
            </button>
          </div>
        )}
      </div>

      {/* ФАЗА 2: ПРОВЕРЬ НА ИЛЛЮСТРИРОВАННОЙ СЦЕНЕ */}
      <div
        className={`p-5 rounded-2xl border-2 transition-opacity ${
          predictionLocked
            ? 'bg-white border-[#E6DFD3] opacity-100'
            : 'bg-slate-100/70 border-[#E6DFD3] opacity-45 pointer-events-none select-none'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-extrabold text-[#059669]">
            2. Покрути рычажок и посмотри, как меняется рисунок
          </span>
          <span className="font-mono text-xs font-bold text-[#1C2536] tabular-nums">
            {exercise.parameterLabel}: {paramValue}
            {exercise.parameterUnit}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-5 items-center mb-5">
          {/* Illustrated SVG Stage */}
          <div className="h-48 rounded-2xl border-2 border-[#E6DFD3] bg-[#FAF8F4] overflow-hidden flex items-center justify-center">
            {exercise.scenarioType === 'bog-ecosystem' && (
              <svg viewBox="0 0 260 180" className="w-full h-full" aria-label="Модель болота">
                <rect width="260" height="180" fill={simZone === 'low' ? '#FEF3C7' : '#E0F2FE'} />
                {/* Дальний лес */}
                <polygon points="20,105 40,55 60,105" fill="#166534" opacity="0.7" />
                <polygon points="50,105 68,62 86,105" fill="#15803D" opacity="0.75" />
                <polygon points="195,105 215,58 235,105" fill="#166534" opacity="0.7" />
                {/* Вода на болоте */}
                <rect
                  x="0"
                  y={165 - paramValue * 0.75}
                  width="260"
                  height={paramValue * 0.75 + 20}
                  fill="#0EA5E9"
                  opacity="0.45"
                />
                {/* Торф и кочки сфагнума */}
                <path
                  d="M0,130 Q65,105 130,126 T260,122 L260,180 L0,180 Z"
                  fill={simZone === 'low' ? '#B45309' : '#15803D'}
                />
                {/* Ягоды клюквы в оптимуме */}
                {simZone === 'optimal' && (
                  <g fill="#DC2626">
                    <circle cx="52" cy="126" r="4" />
                    <circle cx="64" cy="129" r="3.5" />
                    <circle cx="155" cy="124" r="4" />
                    <circle cx="170" cy="128" r="3.5" />
                    <circle cx="205" cy="125" r="4" />
                  </g>
                )}
                {/* Силуэт журавля при здоровом болоте */}
                {simZone === 'optimal' && (
                  <path
                    d="M120,46 Q130,38 140,46 Q150,38 160,46"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            )}

            {exercise.scenarioType === 'compass-sun' && (
              <svg viewBox="0 0 260 180" className="w-full h-full" aria-label="Модель компаса и солнца">
                <rect width="260" height="180" fill="#EFF8FF" />
                <circle cx="215" cy="34" r="18" fill="#F59E0B" />
                <rect x="0" y="128" width="260" height="52" fill="#86EFAC" />
                <circle cx="130" cy="95" r="52" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="4" />
                <text x="125" y="56" fontSize="12" fontWeight="bold" fill="#BE123C">С</text>
                <text x="125" y="142" fontSize="12" fontWeight="bold" fill="#475569">Ю</text>
                <text x="86" y="99" fontSize="12" fontWeight="bold" fill="#475569">З</text>
                <text x="165" y="99" fontSize="12" fontWeight="bold" fill="#475569">В</text>
                <g transform={`rotate(${paramValue} 130 95)`}>
                  <polygon points="130,58 124,95 136,95" fill="#BE123C" />
                  <polygon points="130,132 124,95 136,95" fill="#334155" />
                </g>
                <circle cx="130" cy="95" r="5" fill="#1C2536" />
              </svg>
            )}

            {exercise.scenarioType === 'eye-hygiene' && (
              <svg viewBox="0 0 260 180" className="w-full h-full" aria-label="Модель зрения и книги">
                <rect width="260" height="180" fill="#FFFBEB" />
                <rect x="18" y="135" width="224" height="14" rx="4" fill="#B45309" />
                {/* Глаз */}
                <ellipse
                  cx="55"
                  cy="75"
                  rx="22"
                  ry="14"
                  fill="#FFFFFF"
                  stroke={simZone === 'optimal' ? '#059669' : '#DC2626'}
                  strokeWidth="3"
                />
                <circle cx="62" cy="75" r="6" fill="#0284C7" />
                {/* Линия дистанции */}
                <line
                  x1="82"
                  y1="75"
                  x2={95 + (paramValue - 12) * 2.5}
                  y2="75"
                  stroke={simZone === 'optimal' ? '#059669' : '#D97706'}
                  strokeWidth="3"
                  strokeDasharray="5 4"
                />
                {/* Книга */}
                <rect
                  x={98 + (paramValue - 12) * 2.5}
                  y="56"
                  width="38"
                  height="52"
                  rx="4"
                  fill="#FFFFFF"
                  stroke="#1C2536"
                  strokeWidth="3"
                />
                <line
                  x1={106 + (paramValue - 12) * 2.5}
                  y1="70"
                  x2={128 + (paramValue - 12) * 2.5}
                  y2="70"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
                <line
                  x1={106 + (paramValue - 12) * 2.5}
                  y1="82"
                  x2={128 + (paramValue - 12) * 2.5}
                  y2="82"
                  stroke="#94A3B8"
                  strokeWidth="2.5"
                />
              </svg>
            )}
          </div>

          <div className="space-y-3">
            <label htmlFor="poe-slider" className="block text-sm font-bold text-[#1C2536]">
              {exercise.parameterLabel}:{' '}
              <strong className="font-mono text-[#059669] tabular-nums">
                {paramValue}
                {exercise.parameterUnit}
              </strong>
            </label>
            <input
              id="poe-slider"
              type="range"
              min={exercise.parameterMin}
              max={exercise.parameterMax}
              value={paramValue}
              onChange={(e) => setParamValue(Number(e.target.value))}
              className="w-full accent-[#059669] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono font-semibold text-slate-500 tabular-nums">
              <span>
                {exercise.parameterMin}
                {exercise.parameterUnit}
              </span>
              <span>
                Зона баланса: {minOpt}–{maxOpt}
                {exercise.parameterUnit}
              </span>
              <span>
                {exercise.parameterMax}
                {exercise.parameterUnit}
              </span>
            </div>

            <div
              className={`p-3.5 rounded-2xl border-2 text-sm ${
                simZone === 'optimal'
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-emerald-950'
                  : 'bg-[#FFF8EB] border-[#FDE68A] text-amber-950'
              }`}
            >
              <p className="font-extrabold">{currentState.statusLabel}</p>
              <p className="mt-1 text-xs font-medium">{currentState.summary}</p>
              <p className="mt-1 text-xs text-slate-600">{currentState.detail}</p>
            </div>
          </div>
        </div>

        {/* ФАЗА 3: ОБЪЯСНИ */}
        <div className="pt-4 border-t-2 border-[#F3EFE6] space-y-3">
          <span className="text-xs font-extrabold text-[#059669] block">
            3. Сделай вывод по картинке
          </span>
          <p className="text-sm font-extrabold text-[#1C2536]">{exercise.explanationQuestion}</p>
          <div className="space-y-2">
            {exercise.explanationOptions.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setExplanationIndex(idx);
                  setChecked(null);
                }}
                className={`tactile-btn w-full text-left px-4 py-3 rounded-2xl border-2 border-b-4 text-sm transition-colors cursor-pointer ${
                  explanationIndex === idx
                    ? 'bg-[#ECFDF5] border-[#059669] text-emerald-950 font-bold'
                    : 'bg-[#FAF8F4] border-[#E6DFD3] text-[#1C2536] hover:bg-white'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              disabled={explanationIndex === null}
              onClick={handleCompletePoe}
              className="tactile-btn px-5 py-2.5 rounded-xl bg-[#059669] border-2 border-[#065F46] border-b-4 text-white text-sm font-bold hover:bg-[#047857] disabled:opacity-45 inline-flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Записать открытие в Атлас</span>
            </button>
          </div>
        </div>
      </div>

      {checked !== null && (
        <div
          className={`p-4 rounded-2xl border-2 text-sm font-medium ${
            checked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <p className="font-bold">
            {checked ? 'Эксперимент завершён с точным выводом!' : 'Сверь вывод с картинкой выше'}
          </p>
          <p className="mt-1">
            {checked
              ? 'Твоё объяснение связывает причину и следствие. Открытие сохранено в Атласе!'
              : exercise.strategyHint}
          </p>
        </div>
      )}
    </div>
  );
}
```

