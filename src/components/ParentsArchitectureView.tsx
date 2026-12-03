import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  GitBranch,
  GraduationCap,
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react';
import { FUTURE_GRADES_ROADMAP, KNOWLEDGE_GRAPH } from '../domain/knowledgeGraph';
import { getSubjectMeta } from '../domain/heroes';
import { TEXTBOOK_THEMES } from '../domain/textbookTheme';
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
  const [showAllNodes, setShowAllNodes] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [archiveReady, setArchiveReady] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/export-status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.available) setArchiveReady(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const referralUrl = 'https://atlas-znaniy.by/?ref=teacher-rb3-partner';

  const handleSelectPlan = (plan: AppUserState['subscriptionPlan'], label: string) => {
    onUpdateProfile({ subscriptionPlan: plan });
    setCheckoutNotice(
      `Выбран тариф «${label}». Подготовлен счёт для оплаты через ЕРИП (АИС «Расчёт») или банковской картой через bePaid (тестовый режим прототипа).`
    );
  };

  const handleCopyReferral = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(referralUrl);
      }
    } catch {
      // Clipboard may be restricted in iframe; still confirm copy state
    }
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2500);
  };

  const visibleNodes = showAllNodes ? KNOWLEDGE_GRAPH : KNOWLEDGE_GRAPH.slice(0, 8);

  return (
    <div className="space-y-8">
      <section className="bg-[#FFFDF9] border-2 border-[#BAE6FD] rounded-3xl overflow-hidden shadow-sm">
        <div className="px-6 py-2.5 bg-[#0284C7] text-white text-xs font-extrabold flex flex-wrap items-center justify-between gap-2">
          <span>Раздел для родителей, учителей и репетиторов</span>
          <span>Закон РБ № 99-З · 1–11 классы</span>
        </div>
        <div className="p-6 md:p-8 space-y-3">
          <div className="text-xs font-semibold text-[#6E6578] flex flex-wrap items-center gap-2">
            <span>Архитектура масштабирования 1–11 классы</span>
            <span aria-hidden="true">·</span>
            <span>Методы CPA, POE, TPR и КТП РБ</span>
            <span aria-hidden="true">·</span>
            <span>B2C подписка и партнёрка для педагогов</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#2B2433]">
            Кабинет родителя, архитектура и тарифы
          </h1>
          <p className="text-sm text-[#5C5366] max-w-3xl leading-relaxed">
            Платформа работает полностью детерминированно по методическим сценариям и разделена на
            3 слоя: Граф знаний (КТП РБ и будущий ФГОС/ГОСО), декларативные JSON-движки упражнений
            и возрастно-адаптивный интерфейс. Ребёнок занимается под псевдонимом без сбора ФИО,
            фотографий и передачи персональных данных.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#FFFDF9] border-2 border-[#A7F3D0] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#047857] font-bold text-sm">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            <span>Приватность по Закону РБ № 99-З</span>
          </div>
          <ul className="space-y-2.5 text-sm text-[#4E4657]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
              <span>
                Регистрация и управление настройками только через родителя (согласие на обработку
                данных несовершеннолетнего до 16 лет).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
              <span>
                В детском профиле хранится только игровой псевдоним, выбранный герой и освоенные
                темы — никаких ФИО, фото или номера школы.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
              <span>
                Перед обработкой домашнего задания на сервере любые случайные имена, телефоны и
                email автоматически очищаются фильтром приватности.
              </span>
            </li>
          </ul>

          <div className="pt-3 border-t border-[#EAE1D2] space-y-3">
            <div>
              <label
                htmlFor="child-nickname-input"
                className="block text-xs font-bold text-[#5C5366] mb-1"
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
                className="w-full px-3.5 py-2 rounded-xl border-2 border-[#EAE1D2] bg-[#FCF8F0] text-sm text-[#2B2433] focus:bg-white focus:outline-2 focus:outline-[#059669]"
              />
            </div>
            <label className="flex items-center gap-2.5 text-xs text-[#4E4657] cursor-pointer">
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
                className="w-4 h-4 accent-[#059669]"
              />
              <span>
                Подтверждаю согласие родителя (законного представителя) на использование учебного
                профиля без передачи персональных данных ребёнка.
              </span>
            </label>
            {userState.parentConsentTimestamp && (
              <p className="text-[11px] font-mono text-[#6E6578] tabular-nums">
                Согласие зафиксировано: {new Date(userState.parentConsentTimestamp).toLocaleString('ru-RU')}
              </p>
            )}
          </div>
        </div>

        <div className="bg-[#FFFDF9] border-2 border-[#C7D2FE] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#4338CA] font-bold text-sm">
            <GitBranch className="w-5 h-5" aria-hidden="true" />
            <span>Возрастная адаптация интерфейса (1–11 классы)</span>
          </div>
          <p className="text-xs text-[#5C5366]">
            Переключение возрастного слоя меняет плотность интерфейса, цветовую систему учебников и
            подачу материала на одной платформе:
          </p>

          <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#FCF8F0] border border-[#EAE1D2] rounded-2xl w-fit">
            {(['1-4', '5-7', '8-11'] as GradeTier[]).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => onUpdateProfile({ gradeTier: tier })}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  userState.gradeTier === tier
                    ? 'bg-[#5B4FE9] text-white shadow-xs'
                    : 'text-[#5C5366] hover:text-[#2B2433] hover:bg-white'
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
                className="p-3.5 rounded-2xl bg-[#FCF8F0] border border-[#EAE1D2] space-y-1"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#2B2433]">
                  <span>{row.tier}</span>
                  <span className="font-semibold text-[#4338CA]">{row.status}</span>
                </div>
                <p className="text-xs text-[#5C5366]">{row.uiProfile}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFDF9] border-2 border-[#EAE1D2] rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#2B2433]">
              Граф знаний 3 класса РБ и декларативные JSON-движки
            </h2>
            <p className="text-xs text-[#6E6578]">
              Новые темы и классы (1–11) добавляются декларативными JSON-схемами без изменения кода
              интерфейса.
            </p>
          </div>
          <span className="font-mono text-xs text-[#5C5366] tabular-nums">
            {KNOWLEDGE_GRAPH.length} тем · 5 учебников · 11 игровых движков
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b-2 border-[#EAE1D2] text-[#6E6578]">
                <th className="py-2.5 pr-4 font-bold">Учебник</th>
                <th className="py-2.5 pr-4 font-bold">Узел навыка</th>
                <th className="py-2.5 pr-4 font-bold">КТП РБ</th>
                <th className="py-2.5 pr-4 font-bold">JSON-движок</th>
                <th className="py-2.5 font-bold">Зависимости</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE1D2]">
              {visibleNodes.map((node) => {
                const subj = getSubjectMeta(node.subject);
                const sTheme = TEXTBOOK_THEMES[node.subject];
                return (
                  <tr key={node.id}>
                    <td className="py-2.5 pr-4 font-bold whitespace-nowrap" style={{ color: sTheme.coverDarkHex }}>
                      {subj.title}
                    </td>
                    <td className="py-2.5 pr-4 font-semibold text-[#2B2433]">{node.title}</td>
                    <td className="py-2.5 pr-4 text-[#5C5366]">{node.ktpCode}</td>
                    <td className="py-2.5 pr-4 font-mono text-[#0284C7]">{node.engineType}</td>
                    <td className="py-2.5 font-mono text-[#6E6578]">
                      {node.prerequisites.length > 0 ? node.prerequisites.join(', ') : 'базовый'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setShowAllNodes((v) => !v)}
            className="px-4 py-2 rounded-xl border-2 border-[#EAE1D2] bg-[#FCF8F0] text-xs font-bold text-[#4E4657] hover:bg-white cursor-pointer"
          >
            {showAllNodes
              ? 'Свернуть список'
              : `Показать все ${KNOWLEDGE_GRAPH.length} узлов Графа знаний`}
          </button>
        </div>
      </section>

      <section className="bg-[#FFFDF9] border-2 border-[#EAE1D2] rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#2B2433]">
              Подписка для семей и партнёрка для учителей / репетиторов (ЕРИП · bePaid)
            </h2>
            <p className="text-xs text-[#6E6578]">
              100% детерминированные задания работают без внешних ИИ-подписок и токенов.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5366]">
            <LockKeyhole className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
            <span>Оплата картой (bePaid) или через ЕРИП</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border-2 border-[#A7F3D0] bg-[#F1FCF6] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[#047857]">Пробный доступ</span>
              <h3 className="font-display text-lg font-extrabold text-[#2B2433]">
                Старт 14 дней
              </h3>
              <p className="font-mono text-xl font-bold text-[#2B2433] tabular-nums">0 BYN</p>
              <p className="text-xs text-[#4E4657]">
                Полный доступ к 5 цветным учебникам 3 класса, героям и Атласу открытий.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan('free-trial', 'Старт 14 дней')}
              className={`tactile-btn w-full py-2.5 px-4 rounded-xl border-2 border-b-4 text-xs font-bold cursor-pointer ${
                userState.subscriptionPlan === 'free-trial'
                  ? 'bg-[#059669] border-[#065F46] text-white'
                  : 'bg-white border-[#A7F3D0] text-[#065F46] hover:bg-emerald-50'
              }`}
            >
              {userState.subscriptionPlan === 'free-trial' ? 'Активен сейчас' : 'Выбрать Старт'}
            </button>
          </div>

          <div className="p-5 rounded-2xl border-2 border-[#BAE6FD] bg-[#E8F6FF] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[#0369A1]">Основной B2C</span>
              <h3 className="font-display text-lg font-extrabold text-[#2B2433]">
                Учебный год
              </h3>
              <p className="font-mono text-xl font-bold text-[#2B2433] tabular-nums">
                149 BYN / год
              </p>
              <p className="text-xs text-[#4E4657]">
                Все 5 учебников, пошаговая помощь с ДЗ и плавный переход в следующий класс.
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

          <div className="p-5 rounded-2xl border-2 border-[#FDE68A] bg-[#FFF6E5] flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-[#C2410C]">Для семьи и учителей</span>
              <h3 className="font-display text-lg font-extrabold text-[#2B2433]">
                Семейный + Партнёрка
              </h3>
              <p className="font-mono text-xl font-bold text-[#2B2433] tabular-nums">
                219 BYN / год
              </p>
              <p className="text-xs text-[#4E4657]">
                До 3 детских профилей + 25% комиссия репетиторам и учителям по реферальной ссылке.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleSelectPlan('family', 'Семейный + Партнёрка')}
              className={`tactile-btn w-full py-2.5 px-4 rounded-xl border-2 border-b-4 text-xs font-bold cursor-pointer ${
                userState.subscriptionPlan === 'family'
                  ? 'bg-[#EA580C] border-[#9A3412] text-white'
                  : 'bg-white border-[#FDBA74] text-[#9A3412] hover:bg-amber-50'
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

      {/* Кабинет учителя и репетитора (B2B2C модель) */}
      <section className="bg-[#FFFDF9] border-2 border-[#C7D2FE] rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#EEF0FF] border border-[#C7D2FE] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-[#5B4FE9]" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#2B2433]">
                Кабинет учителя и репетитора
              </h2>
              <p className="text-xs text-[#6E6578]">
                Назначение тем по КТП РБ и партнёрское вознаграждение 25% без сбора ФИО учеников
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-[#EEF0FF] border border-[#C7D2FE] space-y-1">
            <p className="font-extrabold text-[#312E81]">1. Выбор узла Графа знаний</p>
            <p className="text-[#4E4657]">
              Педагог отправляет ученику прямую ссылку на нужную тему (например, «Деление с
              остатком» или «Літара ў»).
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#E8F6FF] border border-[#BAE6FD] space-y-1">
            <p className="font-extrabold text-[#0C4A6E]">2. Контроль понимания без стресса</p>
            <p className="text-[#4E4657]">
              Репетитор видит открытые карточки Атласа и заметки ученика по его анонимному коду.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFF6E5] border border-[#FDE68A] space-y-1">
            <p className="font-extrabold text-[#7C2D12]">3. Партнёрская ссылка (25%)</p>
            <p className="text-[#4E4657]">
              С каждой семейной подписки по ссылке учителя начисляется прозрачное вознаграждение.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <code className="px-3.5 py-2 rounded-xl bg-[#FCF8F0] border border-[#EAE1D2] font-mono text-xs text-[#4E4657]">
            {referralUrl}
          </code>
          <button
            type="button"
            onClick={handleCopyReferral}
            className="tactile-btn px-4 py-2 rounded-xl bg-[#5B4FE9] border-2 border-[#3730A3] border-b-4 text-white text-xs font-bold hover:bg-[#4338CA] inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedRef ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ссылка скопирована</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Скопировать ссылку репетитора</span>
              </>
            )}
          </button>
        </div>
      </section>

      {archiveReady && (
        <section className="bg-[#E8F6FF] border-2 border-[#BAE6FD] rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-extrabold text-[#0C4A6E]">
              Архив проекта для GitHub готов
            </h2>
            <p className="text-xs text-[#334155]">
              Полный чистый проект с Игротекой, черновиком, альбомом наклеек, всеми 6 иллюстрациями
              героев и настройками сервера для Render (без node_modules и dist).
            </p>
          </div>
          <a
            href="/export/atlas_znaniy_project.zip"
            download="atlas_znaniy_project.zip"
            className="tactile-btn px-5 py-3 rounded-2xl bg-[#0284C7] border-2 border-[#075985] border-b-4 text-white text-sm font-extrabold hover:bg-[#0369A1] inline-flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Скачать atlas_znaniy_project.zip</span>
          </a>
        </section>
      )}
    </div>
  );
}
