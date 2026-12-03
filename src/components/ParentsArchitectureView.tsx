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
