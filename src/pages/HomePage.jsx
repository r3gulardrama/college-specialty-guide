import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Sparkles,
  ArrowRight,
  GraduationCap,
  Briefcase,
  Award,
  Building2,
  Compass,
  Calculator,
  Scale,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COLLEGE_INFO } from '../data/specialties';
import SpecialtyCard from '../components/SpecialtyCard';

const STAT_ICONS = [GraduationCap, Briefcase, Award, Building2];

export default function HomePage() {
  const { specialties, setActiveTab, setGlobalSearch } = useApp();
  const [heroQuery, setHeroQuery] = useState('');

  const popularSpecialties = [...specialties]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 3);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    setGlobalSearch(heroQuery);
    setActiveTab('catalog');
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-600 via-accent-700 to-slate-900 text-white p-6 sm:p-10 shadow-xl"
      >
        <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-24 w-64 h-64 rounded-full bg-accent-400/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{COLLEGE_INFO.name}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
            Найдите профессию будущего в интерактивном справочнике колледжа
          </h1>

          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            Сравнивайте актуальные специальности ТиПО, оценивайте шансы поступления на государственный грант и пройдите интеллектуальный профориентационный подбор за 2 минуты.
          </p>

          {/* Quick Search */}
          <form onSubmit={handleQuickSearch} className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Поиск: программирование, дизайн, 06130100, бухгалтер..."
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-white/30 shadow-lg"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-2xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-all active:scale-[0.98]"
            >
              Найти в каталоге
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('ai')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-accent-700 hover:bg-slate-50 font-bold text-xs sm:text-sm shadow-md transition-all"
            >
              <Compass className="w-4 h-4" />
              Запустить ИИ-Профориентатор
            </button>
            <button
              onClick={() => setActiveTab('calculator')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm backdrop-blur-md transition-all"
            >
              <Calculator className="w-4 h-4" />
              Калькулятор шансов
            </button>
            <button
              onClick={() => setActiveTab('compare')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs sm:text-sm backdrop-blur-md transition-all"
            >
              <Scale className="w-4 h-4" />
              Сравнить специальности
            </button>
          </div>
        </div>
      </motion.section>

      {/* College Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {COLLEGE_INFO.stats.map((stat, idx) => {
          const Icon = STAT_ICONS[idx % STAT_ICONS.length];
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="glass-card p-5 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent-50 dark:bg-accent-950/60 text-accent-600 dark:text-accent-400 flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                  {stat.id === 'specialties' ? specialties.length : stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {stat.sub}
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Popular Specialties */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Популярные направления
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Самые востребованные специальности среди абитуриентов 2026 года
            </p>
          </div>
          <button
            onClick={() => setActiveTab('catalog')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-accent-600 dark:text-accent-400 hover:underline"
          >
            Все {specialties.length} специальностей
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {popularSpecialties.map((spec) => (
            <SpecialtyCard key={spec.id} specialty={spec} viewMode="grid" />
          ))}
        </div>
      </section>

      {/* CTA Strip */}
      <section className="glass-card p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 bg-gradient-to-r from-accent-50/80 to-white/80 dark:from-accent-950/40 dark:to-slate-900/80">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-600 dark:text-accent-400">
            <Sparkles className="w-3.5 h-3.5" />
            Умный подбор профессии
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            Не уверены, какая специальность подойдёт именно вам?
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            Ответьте на 7 простых вопросов в модуле ИИ-Профориентатора — алгоритм взвешенных коэффициентов рассчитает совместимость и объяснит, почему именно эти направления раскроют ваш потенциал.
          </p>
        </div>
        <button onClick={() => setActiveTab('ai')} className="btn-primary shrink-0 px-6 py-3">
          Пройти тест
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}
