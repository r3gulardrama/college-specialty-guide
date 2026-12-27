import React from 'react';
import {
  Home,
  LayoutGrid,
  Scale,
  Sparkles,
  Calculator,
  Heart,
  Settings,
  GraduationCap,
  Menu,
  X,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COLLEGE_INFO } from '../data/specialties';

export const NAV_ITEMS = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'catalog', label: 'Каталог', icon: LayoutGrid },
  { id: 'compare', label: 'Сравнение', icon: Scale, badgeKey: 'compare' },
  { id: 'ai', label: 'ИИ-Профориентатор', icon: Sparkles },
  { id: 'calculator', label: 'Калькулятор и FAQ', icon: Calculator },
  { id: 'favorites', label: 'Избранное и Заявка', icon: Heart, badgeKey: 'favorites' },
  { id: 'settings', label: 'Настройки', icon: Settings },
];

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { activeTab, setActiveTab, favorites, compareIds, settings } = useApp();

  const getBadge = (key) => {
    if (key === 'favorites' && favorites.length > 0) return favorites.length;
    if (key === 'compare' && compareIds.length > 0) return compareIds.length;
    return null;
  };

  const handleSelect = (id) => {
    setActiveTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-slate-200/70 dark:border-slate-800/70">
        <button
          onClick={() => handleSelect('home')}
          className="flex items-center gap-3 text-left w-full group"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-700 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="font-extrabold text-sm tracking-tight text-slate-900 dark:text-white truncate">
              {COLLEGE_INFO.shortName} · Справочник
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
              Приёмная кампания 2026
            </div>
          </div>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badge = getBadge(item.badgeKey);

          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-accent-600 text-white shadow-md shadow-accent-600/25'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </span>
              {badge !== null && (
                <span
                  className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-accent-100 text-accent-700 dark:bg-accent-900/50 dark:text-accent-300'
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-200/70 dark:border-slate-800/70 space-y-2.5">
        {settings.adminMode && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Режим администратора</span>
          </div>
        )}
        <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-400">
          <div className="font-semibold text-slate-800 dark:text-slate-200 mb-0.5">
            Приёмная комиссия
          </div>
          <div>{COLLEGE_INFO.phone}</div>
          <div className="truncate">{COLLEGE_INFO.city}</div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80">
        <button onClick={() => handleSelect('home')} className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-500 to-accent-700 text-white flex items-center justify-center">
            <GraduationCap className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-sm text-slate-900 dark:text-white">
            {COLLEGE_INFO.shortName} · Справочник
          </span>
        </button>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          aria-label="Открыть меню"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/80 dark:border-slate-800/80">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white dark:bg-slate-900 h-full shadow-2xl z-50">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
