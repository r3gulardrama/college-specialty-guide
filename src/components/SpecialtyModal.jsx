import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Heart,
  Scale,
  BookOpen,
  Briefcase,
  Building2,
  Clock,
  Award,
  BadgeCheck,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatMoney } from '../utils/calculator';

export default function SpecialtyModal() {
  const {
    selectedSpecialty,
    setSelectedSpecialty,
    favorites,
    compareIds,
    toggleFavorite,
    toggleCompare,
    setActiveTab,
  } = useApp();

  const [tab, setTab] = useState('overview');

  if (!selectedSpecialty) return null;

  const isFav = favorites.includes(selectedSpecialty.id);
  const isCompared = compareIds.includes(selectedSpecialty.id);

  const handleApply = () => {
    setSelectedSpecialty(null);
    setActiveTab('favorites');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedSpecialty(null)}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          className="relative z-10 w-full max-w-3xl max-h-[90vh] flex flex-col bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-accent-600 to-accent-700 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-white/20 text-xs font-mono font-semibold">
                    {selectedSpecialty.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-white/20 text-xs font-semibold">
                    {selectedSpecialty.profile}
                  </span>
                  {selectedSpecialty.hasGrant && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-400/25 text-emerald-100 text-xs font-semibold">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      {selectedSpecialty.grantPlaces} грантов
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
                  {selectedSpecialty.name}
                </h2>
                <p className="text-sm text-white/85 mt-1">
                  Квалификация: {selectedSpecialty.qualification}
                </p>
              </div>
              <button
                onClick={() => setSelectedSpecialty(null)}
                className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0"
                aria-label="Закрыть"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Inner Tabs */}
            <div className="flex items-center gap-2 mt-5">
              {[
                { id: 'overview', label: 'Обзор' },
                { id: 'curriculum', label: 'Учебный план' },
                { id: 'career', label: 'Карьера и партнёры' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    tab === t.id
                      ? 'bg-white text-accent-700 shadow-sm'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {tab === 'overview' && (
              <>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedSpecialty.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Clock className="w-3.5 h-3.5 text-accent-500" />
                      База 9 кл.
                    </div>
                    <div className="font-bold text-sm">{selectedSpecialty.duration9}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Clock className="w-3.5 h-3.5 text-accent-500" />
                      База 11 кл.
                    </div>
                    <div className="font-bold text-sm">{selectedSpecialty.duration11}</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
                      <Award className="w-3.5 h-3.5 text-accent-500" />
                      Проходной балл
                    </div>
                    <div className="font-bold text-sm">{selectedSpecialty.passingScore} / 5.0</div>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70">
                    <div className="text-xs text-slate-500 mb-1">Платное обучение</div>
                    <div className="font-bold text-sm">
                      {formatMoney(selectedSpecialty.tuitionPerYear)} / год
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2.5">
                    Формы обучения
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSpecialty.forms.map((f) => (
                      <span
                        key={f}
                        className="px-3 py-1 rounded-xl text-xs font-semibold bg-accent-50 text-accent-700 dark:bg-accent-950/60 dark:text-accent-300"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2.5">
                    Ключевые навыки и технологии
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSpecialty.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {tab === 'curriculum' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <BookOpen className="w-4 h-4 text-accent-500" />
                  <span>Модульная структура обучения согласно ГОСО ТиПО Республики Казахстан</span>
                </div>
                {(selectedSpecialty.curriculum || []).map((block, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60"
                  >
                    <div className="font-bold text-sm text-accent-600 dark:text-accent-400 mb-2">
                      {block.semester}
                    </div>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {block.subjects.map((subj) => (
                        <li
                          key={subj}
                          className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{subj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {tab === 'career' && (
              <div className="space-y-5">
                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-900/60">
                    <div className="text-xs text-emerald-700 dark:text-emerald-300 mb-1">
                      Стартовая зарплата
                    </div>
                    <div className="text-lg font-extrabold text-emerald-800 dark:text-emerald-200">
                      {formatMoney(selectedSpecialty.salaryStart)}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-accent-50 dark:bg-accent-950/40 border border-accent-200/70 dark:border-accent-900/60">
                    <div className="text-xs text-accent-700 dark:text-accent-300 mb-1">
                      Средняя зарплата
                    </div>
                    <div className="text-lg font-extrabold text-accent-800 dark:text-accent-200">
                      {formatMoney(selectedSpecialty.salaryAvg)}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
                    <div className="text-xs text-slate-500 mb-1">Востребованность</div>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {selectedSpecialty.demandScore}% на рынке
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white mb-2.5">
                    <Briefcase className="w-4 h-4 text-accent-500" />
                    Кем можно работать после выпуска
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSpecialty.careers.map((c) => (
                      <span
                        key={c}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white mb-2.5">
                    <Building2 className="w-4 h-4 text-accent-500" />
                    Компании-партнёры и базы практики
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {selectedSpecialty.partners.map((p) => (
                      <div
                        key={p}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-sm font-medium text-slate-700 dark:text-slate-200"
                      >
                        {p}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-4 sm:px-6 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleFavorite(selectedSpecialty.id)}
                className={`btn-secondary ${isFav ? '!bg-rose-500 !text-white' : ''}`}
              >
                <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                {isFav ? 'В избранном' : 'В избранное'}
              </button>
              <button
                onClick={() => toggleCompare(selectedSpecialty.id)}
                className={`btn-secondary ${isCompared ? '!bg-accent-600 !text-white' : ''}`}
              >
                <Scale className="w-4 h-4" />
                {isCompared ? 'В сравнении' : 'Сравнить'}
              </button>
            </div>
            <button onClick={handleApply} className="btn-primary">
              <Send className="w-4 h-4" />
              Подать заявку
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
