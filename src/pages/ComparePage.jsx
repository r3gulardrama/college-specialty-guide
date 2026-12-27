import React from 'react';
import { Scale, Trash2, Plus, Trophy, ArrowRight, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatMoney } from '../utils/calculator';

export default function ComparePage() {
  const { specialties, compareIds, toggleCompare, clearCompare, setActiveTab, setSelectedSpecialty } = useApp();

  const items = compareIds
    .map((id) => specialties.find((s) => s.id === id))
    .filter(Boolean);

  const availableToAdd = specialties.filter((s) => !compareIds.includes(s.id));

  // Вычисление лучших показателей для подсветки
  const bestSalary = items.length > 1 ? Math.max(...items.map((i) => i.salaryAvg)) : null;
  const bestDemand = items.length > 1 ? Math.max(...items.map((i) => i.demandScore)) : null;
  const bestScore = items.length > 1 ? Math.min(...items.map((i) => i.passingScore)) : null;
  const bestTuition = items.length > 1 ? Math.min(...items.map((i) => i.tuitionPerYear)) : null;
  const bestDuration = items.length > 1 ? Math.min(...items.map((i) => i.duration9Months)) : null;

  const highlightCls =
    'bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Сравнение специальностей
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Сравните до 3 выбранных специальностей по ключевым параметрам. Лучшие показатели подсвечиваются зелёным.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {items.length < 3 && availableToAdd.length > 0 && (
            <select
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) {
                  toggleCompare(e.target.value);
                  e.target.value = '';
                }
              }}
              className="input-field !w-auto"
            >
              <option value="" disabled>
                + Добавить специальность...
              </option>
              {availableToAdd.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} — {s.name}
                </option>
              ))}
            </select>
          )}
          {items.length > 0 && (
            <button onClick={clearCompare} className="btn-secondary">
              <Trash2 className="w-4 h-4" />
              Очистить
            </button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="glass-card p-12 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-accent-50 dark:bg-accent-950/60 text-accent-600 dark:text-accent-400 flex items-center justify-center">
            <Scale className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold">Список сравнения пуст</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Добавьте 2 или 3 специальности из каталога или через выпадающий список выше, чтобы наглядно сравнить сроки, зарплаты и требования.
            </p>
          </div>
          <button onClick={() => setActiveTab('catalog')} className="btn-primary">
            <Plus className="w-4 h-4" />
            Перейти в каталог
          </button>
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40">
                  <th className="p-4 w-52 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Параметр
                  </th>
                  {items.map((item) => (
                    <th key={item.id} className="p-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-xs font-mono text-accent-600 dark:text-accent-400 font-semibold">
                            {item.code}
                          </span>
                          <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-0.5 leading-snug">
                            {item.name}
                          </div>
                        </div>
                        <button
                          onClick={() => toggleCompare(item.id)}
                          className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700"
                          title="Убрать"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70 text-sm">
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Квалификация</td>
                  {items.map((i) => (
                    <td key={i.id} className="p-4 font-medium">{i.qualification}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Профиль</td>
                  {items.map((i) => (
                    <td key={i.id} className="p-4">{i.profile}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Срок (база 9 кл.)</td>
                  {items.map((i) => (
                    <td
                      key={i.id}
                      className={`p-4 ${bestDuration === i.duration9Months ? highlightCls : ''}`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {i.duration9}
                        {bestDuration === i.duration9Months && <Trophy className="w-3.5 h-3.5 text-emerald-600" />}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Срок (база 11 кл.)</td>
                  {items.map((i) => (
                    <td key={i.id} className="p-4">{i.duration11}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Формы обучения</td>
                  {items.map((i) => (
                    <td key={i.id} className="p-4">{i.forms.join(', ')}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Государственный грант</td>
                  {items.map((i) => (
                    <td key={i.id} className={`p-4 ${i.hasGrant ? highlightCls : ''}`}>
                      {i.hasGrant ? `Да (${i.grantPlaces} мест)` : 'Нет (платно)'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Стоимость в год</td>
                  {items.map((i) => (
                    <td
                      key={i.id}
                      className={`p-4 ${bestTuition === i.tuitionPerYear ? highlightCls : ''}`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {formatMoney(i.tuitionPerYear)}
                        {bestTuition === i.tuitionPerYear && <Trophy className="w-3.5 h-3.5 text-emerald-600" />}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Проходной балл</td>
                  {items.map((i) => (
                    <td
                      key={i.id}
                      className={`p-4 ${bestScore === i.passingScore ? highlightCls : ''}`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {i.passingScore} из 5.0
                        {bestScore === i.passingScore && <Trophy className="w-3.5 h-3.5 text-emerald-600" />}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Стартовая зарплата</td>
                  {items.map((i) => (
                    <td key={i.id} className="p-4">{formatMoney(i.salaryStart)}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Средняя зарплата</td>
                  {items.map((i) => (
                    <td
                      key={i.id}
                      className={`p-4 ${bestSalary === i.salaryAvg ? highlightCls : ''}`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {formatMoney(i.salaryAvg)}
                        {bestSalary === i.salaryAvg && <Trophy className="w-3.5 h-3.5 text-emerald-600" />}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Востребованность</td>
                  {items.map((i) => (
                    <td
                      key={i.id}
                      className={`p-4 ${bestDemand === i.demandScore ? highlightCls : ''}`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {i.demandScore}%
                        {bestDemand === i.demandScore && <Trophy className="w-3.5 h-3.5 text-emerald-600" />}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400 align-top">Изучаемые навыки</td>
                  {items.map((i) => (
                    <td key={i.id} className="p-4 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {i.skills.slice(0, 5).map((sk) => (
                          <span
                            key={sk}
                            className="px-2 py-0.5 rounded-md text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-600 dark:text-slate-400">Действия</td>
                  {items.map((i) => (
                    <td key={i.id} className="p-4">
                      <button
                        onClick={() => setSelectedSpecialty(i)}
                        className="btn-primary !py-2 !px-3.5 !text-xs"
                      >
                        Подробнее
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
