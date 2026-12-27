import React, { useState, useMemo } from 'react';
import {
  Calculator,
  HelpCircle,
  ChevronDown,
  Award,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FAQ_ITEMS } from '../data/specialties';
import { evaluateAdmissionChance, formatMoney } from '../utils/calculator';

export default function CalculatorFaqPage() {
  const { specialties, setSelectedSpecialty } = useApp();

  const [gpa, setGpa] = useState(4.2);
  const [baseClass, setBaseClass] = useState('9');
  const [form, setForm] = useState('Очная');
  const [bonusPoints, setBonusPoints] = useState(0);
  const [selectedId, setSelectedId] = useState(specialties[0]?.id || '');
  const [openFaq, setOpenFaq] = useState(0);

  const selectedSpec = useMemo(
    () => specialties.find((s) => s.id === selectedId) || specialties[0],
    [specialties, selectedId]
  );

  const singleEval = useMemo(() => {
    if (!selectedSpec) return null;
    return evaluateAdmissionChance({ gpa, baseClass, form, bonusPoints, specialty: selectedSpec });
  }, [gpa, baseClass, form, bonusPoints, selectedSpec]);

  const allEvaluations = useMemo(() => {
    return specialties
      .map((s) => ({
        specialty: s,
        eval: evaluateAdmissionChance({ gpa, baseClass, form, bonusPoints, specialty: s }),
      }))
      .sort((a, b) => b.eval.grantChance - a.eval.grantChance || b.eval.paidChance - a.eval.paidChance);
  }, [specialties, gpa, baseClass, form, bonusPoints]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Калькулятор абитуриента и FAQ
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Оцените шансы поступления на государственный грант и платное отделение по среднему баллу аттестата.
        </p>
      </div>

      {/* Calculator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="lg:col-span-5 glass-card p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-accent-600 text-white flex items-center justify-center">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base">Параметры расчёта</h2>
              <p className="text-xs text-slate-500">Введите ваши данные аттестата</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label className="font-semibold">Средний балл аттестата</label>
              <span className="px-2.5 py-0.5 rounded-lg bg-accent-100 dark:bg-accent-950 text-accent-700 dark:text-accent-300 font-extrabold">
                {Number(gpa).toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min="2.5"
              max="5.0"
              step="0.1"
              value={gpa}
              onChange={(e) => setGpa(parseFloat(e.target.value))}
              className="w-full accent-accent-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>2.5</span>
              <span>3.5</span>
              <span>4.0</span>
              <span>4.5</span>
              <span>5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1.5">База обучения</label>
              <div className="grid grid-cols-2 gap-1.5">
                {['9', '11'].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setBaseClass(cls)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      baseClass === cls
                        ? 'bg-accent-600 border-accent-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {cls} классов
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Форма обучения</label>
              <div className="grid grid-cols-2 gap-1.5">
                {['Очная', 'Заочная'].map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setForm(f)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      form === f
                        ? 'bg-accent-600 border-accent-600 text-white'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Дополнительные достижения (олимпиады, квоты, портфолио)
            </label>
            <select
              value={bonusPoints}
              onChange={(e) => setBonusPoints(Number(e.target.value))}
              className="input-field"
            >
              <option value={0}>Нет дополнительных бонусов (+0.0)</option>
              <option value={1}>Грамота / спортивные достижения (+0.15 к рейтингу)</option>
              <option value={2}>Призёр олимпиады / квота (+0.30 к рейтингу)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">Целевая специальность</label>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="input-field"
            >
              {specialties.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} — {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result Card */}
        <div className="lg:col-span-7 glass-card p-6 flex flex-col justify-between gap-5">
          {singleEval && selectedSpec && (
            <>
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono font-semibold text-accent-600 dark:text-accent-400">
                      {selectedSpec.code} · {selectedSpec.profile}
                    </div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {selectedSpec.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Срок обучения: {singleEval.duration} · Проходной балл прошлого года: {selectedSpec.passingScore}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-slate-500">Ваш итоговый балл</div>
                    <div className="text-2xl font-extrabold text-accent-600 dark:text-accent-400">
                      {singleEval.effectiveScore}
                    </div>
                  </div>
                </div>

                {/* Probability Bars */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold">Шанс на грант</span>
                      <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
                        {singleEval.grantChance}%
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                        style={{ width: `${singleEval.grantChance}%` }}
                      />
                    </div>
                    <div className="text-xs text-slate-500">
                      {selectedSpec.hasGrant
                        ? `Выделено грантов: ${selectedSpec.grantPlaces}`
                        : 'По данной специальности гранты не выделены'}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold">Платное отделение</span>
                      <span className="font-extrabold text-accent-600 dark:text-accent-400">
                        {singleEval.paidChance}%
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full bg-accent-600 rounded-full transition-all duration-300"
                        style={{ width: `${singleEval.paidChance}%` }}
                      />
                    </div>
                    <div className="text-xs text-slate-500">
                      Стоимость: {formatMoney(selectedSpec.tuitionPerYear)} / год
                    </div>
                  </div>
                </div>

                {/* Verdict Banner */}
                <div
                  className={`p-4 rounded-2xl flex items-start gap-3 text-sm font-medium ${
                    singleEval.status === 'high'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900'
                      : singleEval.status === 'unavailable'
                      ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-900'
                      : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-900'
                  }`}
                >
                  {singleEval.status === 'high' ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  <span>{singleEval.verdict}</span>
                </div>
              </div>

              {/* Quick Top Matches for this GPA */}
              <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/70">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  <Award className="w-4 h-4 text-accent-500" />
                  Лучшие шансы на грант с вашим баллом ({singleEval.effectiveScore})
                </div>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {allEvaluations
                    .filter((item) => item.specialty.hasGrant && item.eval.formAvailable)
                    .slice(0, 3)
                    .map(({ specialty, eval: ev }) => (
                      <button
                        key={specialty.id}
                        onClick={() => setSelectedSpecialty(specialty)}
                        className="text-left p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:border-accent-500 border border-transparent transition-all"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                            {ev.grantChance}% грант
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2 mt-1">
                          {specialty.name}
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="glass-card p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-50 dark:bg-accent-950/60 text-accent-600 dark:text-accent-400 flex items-center justify-center">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Частые вопросы абитуриентов (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Всё о документах, грантах, стипендии и поступлении без ЕНТ
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden bg-white/60 dark:bg-slate-900/40"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 p-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-accent-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/70 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
