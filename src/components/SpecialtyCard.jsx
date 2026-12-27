import React from 'react';
import { motion } from 'framer-motion';
import {
  Heart,
  Scale,
  ArrowUpRight,
  Clock,
  Award,
  TrendingUp,
  BadgeCheck,
  Pencil,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatMoney } from '../utils/calculator';

const PROFILE_BADGE = {
  IT: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
  Экономика: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
  Техника: 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
  Дизайн: 'bg-pink-100 text-pink-700 dark:bg-pink-950/70 dark:text-pink-300',
  Сервис: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300',
};

export default function SpecialtyCard({ specialty, viewMode = 'grid', onEdit, onDelete }) {
  const { favorites, compareIds, toggleFavorite, toggleCompare, setSelectedSpecialty, settings } = useApp();

  const isFav = favorites.includes(specialty.id);
  const isCompared = compareIds.includes(specialty.id);
  const profileStyle = PROFILE_BADGE[specialty.profile] || 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300';

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-accent-400/70 transition-all"
      >
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {specialty.code}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-lg ${profileStyle}`}>
              {specialty.profile}
            </span>
            {specialty.hasGrant && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <BadgeCheck className="w-3.5 h-3.5" />
                Грант ({specialty.grantPlaces} мест)
              </span>
            )}
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
            {specialty.name}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Квалификация: <span className="text-slate-700 dark:text-slate-300 font-medium">{specialty.qualification}</span>
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-accent-500" />
              9 кл.: {specialty.duration9}
            </span>
            <span className="inline-flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-accent-500" />
              Балл: {specialty.passingScore}
            </span>
            <span className="inline-flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
              Ср. ЗП: {formatMoney(specialty.salaryAvg)}
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {formatMoney(specialty.tuitionPerYear)} / год
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {settings.adminMode && onEdit && (
            <>
              <button
                onClick={() => onEdit(specialty)}
                className="p-2.5 rounded-xl bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300 transition-colors"
                title="Редактировать"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(specialty.id)}
                className="p-2.5 rounded-xl bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950/60 dark:text-rose-300 transition-colors"
                title="Удалить"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          )}
          <button
            onClick={() => toggleCompare(specialty.id)}
            className={`p-2.5 rounded-xl border transition-all ${
              isCompared
                ? 'bg-accent-600 border-accent-600 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-accent-400'
            }`}
            title="В сравнение"
          >
            <Scale className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleFavorite(specialty.id)}
            className={`p-2.5 rounded-xl border transition-all ${
              isFav
                ? 'bg-rose-500 border-rose-500 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-400'
            }`}
            title="В избранное"
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
          </button>
          <button onClick={() => setSelectedSpecialty(specialty)} className="btn-primary">
            Подробнее
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-card p-5 flex flex-col justify-between h-full hover:border-accent-400/70 transition-colors"
    >
      <div>
        {/* Top Row */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {specialty.code}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${profileStyle}`}>
              {specialty.profile}
            </span>
          </div>
          {specialty.hasGrant ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 shrink-0">
              <BadgeCheck className="w-3.5 h-3.5" />
              Грант
            </span>
          ) : (
            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 shrink-0">
              Платно
            </span>
          )}
        </div>

        {/* Title & Qualification */}
        <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug mb-1.5 line-clamp-2">
          {specialty.name}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
          {specialty.qualification}
        </p>

        {/* Description */}
        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-4">
          {specialty.description}
        </p>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-slate-50/90 dark:bg-slate-800/60 mb-4 text-xs">
          <div>
            <div className="text-slate-400 mb-0.5">Срок (9 / 11 кл.)</div>
            <div className="font-semibold text-slate-800 dark:text-slate-100">
              {specialty.duration9.replace(' года ', ' г. ').replace(' месяцев', ' м.')}
            </div>
          </div>
          <div>
            <div className="text-slate-400 mb-0.5">Проходной балл</div>
            <div className="font-semibold text-slate-800 dark:text-slate-100">
              {specialty.passingScore} из 5.0
            </div>
          </div>
          <div>
            <div className="text-slate-400 mb-0.5">Стоимость / год</div>
            <div className="font-semibold text-slate-800 dark:text-slate-100">
              {formatMoney(specialty.tuitionPerYear)}
            </div>
          </div>
          <div>
            <div className="text-slate-400 mb-0.5">Ср. зарплата</div>
            <div className="font-semibold text-emerald-600 dark:text-emerald-400">
              {formatMoney(specialty.salaryAvg)}
            </div>
          </div>
        </div>

        {/* Skills preview */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {specialty.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              {skill}
            </span>
          ))}
          {specialty.skills.length > 3 && (
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md text-slate-400">
              +{specialty.skills.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2 pt-3 border-t border-slate-200/70 dark:border-slate-800/70">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedSpecialty(specialty)}
            className="btn-primary flex-1 py-2"
          >
            Подробнее
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleCompare(specialty.id)}
            className={`p-2.5 rounded-xl border transition-all ${
              isCompared
                ? 'bg-accent-600 border-accent-600 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-accent-400'
            }`}
            title={isCompared ? 'Убрать из сравнения' : 'В сравнение'}
          >
            <Scale className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleFavorite(specialty.id)}
            className={`p-2.5 rounded-xl border transition-all ${
              isFav
                ? 'bg-rose-500 border-rose-500 text-white'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-rose-400'
            }`}
            title={isFav ? 'Убрать из избранного' : 'В избранное'}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>

        {settings.adminMode && onEdit && (
          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => onEdit(specialty)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300"
            >
              <Pencil className="w-3.5 h-3.5" />
              Редактировать
            </button>
            <button
              onClick={() => onDelete(specialty.id)}
              className="inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950/60 dark:text-rose-300"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Удалить
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
