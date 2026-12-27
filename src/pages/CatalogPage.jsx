import React, { useState, useMemo } from 'react';
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  RotateCcw,
  Plus,
  SearchX,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROFILES } from '../data/specialties';
import SpecialtyCard from '../components/SpecialtyCard';
import AdminSpecialtyModal from '../components/AdminSpecialtyModal';

export default function CatalogPage() {
  const {
    specialties,
    globalSearch,
    setGlobalSearch,
    settings,
    updateSettings,
    addSpecialty,
    updateSpecialty,
    deleteSpecialty,
  } = useApp();

  const [profile, setProfile] = useState('Все');
  const [baseClass, setBaseClass] = useState('all'); // all | 9 | 11
  const [studyForm, setStudyForm] = useState('all'); // all | Очная | Заочная
  const [funding, setFunding] = useState('all'); // all | grant | paid
  const [sortBy, setSortBy] = useState('popularity'); // popularity | duration | tuition | score

  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [editingSpec, setEditingSpec] = useState(null);

  const filtered = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return specialties
      .filter((s) => {
        if (q) {
          const inText =
            s.name.toLowerCase().includes(q) ||
            s.code.toLowerCase().includes(q) ||
            s.qualification.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q) ||
            s.skills.some((sk) => sk.toLowerCase().includes(q));
          if (!inText) return false;
        }
        if (profile !== 'Все' && s.profile !== profile) return false;
        if (studyForm !== 'all' && !s.forms.includes(studyForm)) return false;
        if (funding === 'grant' && !s.hasGrant) return false;
        if (funding === 'paid' && s.hasGrant) return false;
        if (baseClass === '9' && !s.duration9) return false;
        if (baseClass === '11' && !s.duration11) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'popularity') return b.popularity - a.popularity;
        if (sortBy === 'duration') {
          return baseClass === '11'
            ? a.duration11Months - b.duration11Months
            : a.duration9Months - b.duration9Months;
        }
        if (sortBy === 'tuition') return a.tuitionPerYear - b.tuitionPerYear;
        if (sortBy === 'score') return a.passingScore - b.passingScore;
        return 0;
      });
  }, [specialties, globalSearch, profile, baseClass, studyForm, funding, sortBy]);

  const resetFilters = () => {
    setGlobalSearch('');
    setProfile('Все');
    setBaseClass('all');
    setStudyForm('all');
    setFunding('all');
    setSortBy('popularity');
  };

  const hasActiveFilters =
    globalSearch.trim() !== '' ||
    profile !== 'Все' ||
    baseClass !== 'all' ||
    studyForm !== 'all' ||
    funding !== 'all';

  const handleSaveAdmin = (payload) => {
    if (editingSpec) {
      updateSpecialty(editingSpec.id, payload);
    } else {
      addSpecialty(payload);
    }
    setEditingSpec(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Каталог специальностей
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Найдено направлений: <span className="font-bold text-slate-800 dark:text-slate-200">{filtered.length}</span> из {specialties.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {settings.adminMode && (
            <button
              onClick={() => {
                setEditingSpec(null);
                setAdminModalOpen(true);
              }}
              className="btn-primary"
            >
              <Plus className="w-4 h-4" />
              Добавить специальность
            </button>
          )}
          <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800">
            <button
              onClick={() => updateSettings({ viewMode: 'grid' })}
              className={`p-2 rounded-lg transition-all ${
                settings.viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-900 text-accent-600 shadow-sm'
                  : 'text-slate-500'
              }`}
              title="Сетка"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => updateSettings({ viewMode: 'list' })}
              className={`p-2 rounded-lg transition-all ${
                settings.viewMode === 'list'
                  ? 'bg-white dark:bg-slate-900 text-accent-600 shadow-sm'
                  : 'text-slate-500'
              }`}
              title="Компактный список"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters Panel */}
      <div className="glass-card p-4 sm:p-5 space-y-4">
        {/* Search & Sort */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Поиск по названию, коду, навыкам (например: React, 1С, дизайн)..."
              className="input-field !pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
              aria-label="Сортировка"
            >
              <option value="popularity">По популярности</option>
              <option value="duration">По сроку обучения (короче)</option>
              <option value="tuition">По стоимости (дешевле)</option>
              <option value="score">По проходному баллу (ниже)</option>
            </select>
          </div>
        </div>

        {/* Profile Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {PROFILES.map((p) => (
            <button
              key={p}
              onClick={() => setProfile(p)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                profile === p
                  ? 'bg-accent-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Secondary Dropdown Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-200/70 dark:border-slate-800/70">
          <select
            value={baseClass}
            onChange={(e) => setBaseClass(e.target.value)}
            className="input-field"
          >
            <option value="all">База: 9 и 11 классов</option>
            <option value="9">На базе 9 классов</option>
            <option value="11">На базе 11 классов</option>
          </select>

          <select
            value={studyForm}
            onChange={(e) => setStudyForm(e.target.value)}
            className="input-field"
          >
            <option value="all">Форма: Любая</option>
            <option value="Очная">Очная форма</option>
            <option value="Заочная">Заочная форма</option>
          </select>

          <select
            value={funding}
            onChange={(e) => setFunding(e.target.value)}
            className="input-field"
          >
            <option value="all">Финансирование: Любое</option>
            <option value="grant">Есть государственный грант</option>
            <option value="paid">Только платное отделение</option>
          </select>

          {hasActiveFilters && (
            <button onClick={resetFilters} className="btn-secondary">
              <RotateCcw className="w-4 h-4" />
              Сбросить фильтры
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
            <SearchX className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Ничего не найдено
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              По заданным параметрам фильтрации специальности не найдены. Попробуйте изменить запрос или сбросить фильтры.
            </p>
          </div>
          <button onClick={resetFilters} className="btn-primary">
            <RotateCcw className="w-4 h-4" />
            Сбросить все фильтры
          </button>
        </div>
      ) : (
        <div
          className={
            settings.viewMode === 'list'
              ? 'space-y-3'
              : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'
          }
        >
          {filtered.map((spec) => (
            <SpecialtyCard
              key={spec.id}
              specialty={spec}
              viewMode={settings.viewMode}
              onEdit={(item) => {
                setEditingSpec(item);
                setAdminModalOpen(true);
              }}
              onDelete={deleteSpecialty}
            />
          ))}
        </div>
      )}

      <AdminSpecialtyModal
        open={adminModalOpen}
        initialData={editingSpec}
        onClose={() => {
          setAdminModalOpen(false);
          setEditingSpec(null);
        }}
        onSave={handleSaveAdmin}
      />
    </div>
  );
}
