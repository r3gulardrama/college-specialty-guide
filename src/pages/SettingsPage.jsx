import React, { useRef, useState } from 'react';
import {
  Sun,
  Moon,
  Monitor,
  Palette,
  Type,
  LayoutGrid,
  List,
  ShieldCheck,
  Download,
  Upload,
  RotateCcw,
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import AdminSpecialtyModal from '../components/AdminSpecialtyModal';

const ACCENTS = [
  { id: 'indigo', label: 'Индиго', swatch: 'bg-indigo-600' },
  { id: 'emerald', label: 'Изумрудный', swatch: 'bg-emerald-600' },
  { id: 'blue', label: 'Синий', swatch: 'bg-blue-600' },
  { id: 'violet', label: 'Фиолетовый', swatch: 'bg-violet-600' },
];

export default function SettingsPage() {
  const {
    specialties,
    settings,
    updateSettings,
    addSpecialty,
    updateSpecialty,
    deleteSpecialty,
    resetDatabase,
    exportDataJson,
    importDataJson,
  } = useApp();

  const fileInputRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      importDataJson(String(reader.result || ''));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Настройки и управление системой
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Персонализация интерфейса, резервное копирование данных и панель администратора справочника.
        </p>
      </div>

      {/* Appearance & Accessibility */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme */}
        <div className="glass-card p-6 space-y-4">
          <div className="font-bold text-base flex items-center gap-2">
            <Sun className="w-5 h-5 text-accent-600" />
            Тема оформления
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'light', label: 'Светлая', icon: Sun },
              { id: 'dark', label: 'Тёмная', icon: Moon },
              { id: 'system', label: 'Системная', icon: Monitor },
            ].map((item) => {
              const Icon = item.icon;
              const active = settings.theme === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => updateSettings({ theme: item.id }, `Тема изменена: ${item.label}`)}
                  className={`flex flex-col items-center gap-2 p-3.5 rounded-2xl border text-xs font-bold transition-all ${
                    active
                      ? 'bg-accent-600 border-accent-600 text-white shadow-md'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-accent-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent Color */}
        <div className="glass-card p-6 space-y-4">
          <div className="font-bold text-base flex items-center gap-2">
            <Palette className="w-5 h-5 text-accent-600" />
            Акцентный цвет интерфейса
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {ACCENTS.map((acc) => {
              const active = settings.accent === acc.id;
              return (
                <button
                  key={acc.id}
                  onClick={() => updateSettings({ accent: acc.id }, `Акцентный цвет: ${acc.label}`)}
                  className={`flex items-center gap-2.5 p-3 rounded-2xl border text-xs font-bold transition-all ${
                    active
                      ? 'border-accent-600 bg-accent-50 dark:bg-accent-950/50 text-accent-700 dark:text-accent-300'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full shrink-0 ${acc.swatch}`} />
                  <span>{acc.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Font Size */}
        <div className="glass-card p-6 space-y-4">
          <div className="font-bold text-base flex items-center gap-2">
            <Type className="w-5 h-5 text-accent-600" />
            Размер шрифта (Доступность)
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'standard', label: 'Стандартный (16px)' },
              { id: 'large', label: 'Крупный (18px)' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => updateSettings({ fontSize: item.id }, `Размер шрифта: ${item.label}`)}
                className={`p-3.5 rounded-2xl border text-sm font-bold transition-all ${
                  settings.fontSize === item.id
                    ? 'bg-accent-600 border-accent-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* View Mode */}
        <div className="glass-card p-6 space-y-4">
          <div className="font-bold text-base flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-accent-600" />
            Отображение каталога по умолчанию
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => updateSettings({ viewMode: 'grid' }, 'Режим каталога: Сетка')}
              className={`flex items-center justify-center gap-2 p-3.5 rounded-2xl border text-sm font-bold transition-all ${
                settings.viewMode === 'grid'
                  ? 'bg-accent-600 border-accent-600 text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Сетка карточек
            </button>
            <button
              onClick={() => updateSettings({ viewMode: 'list' }, 'Режим каталога: Список')}
              className={`flex items-center justify-center gap-2 p-3.5 rounded-2xl border text-sm font-bold transition-all ${
                settings.viewMode === 'list'
                  ? 'bg-accent-600 border-accent-600 text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <List className="w-4 h-4" />
              Компактный список
            </button>
          </div>
        </div>
      </div>

      {/* Data Backup (JSON Export / Import) */}
      <section className="glass-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-bold text-base">Синхронизация и резервная копия (JSON)</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Экспортируйте базу специальностей, избранное, заявки и настройки в файл или восстановите из копии.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button onClick={exportDataJson} className="btn-secondary">
            <Download className="w-4 h-4" />
            Экспорт JSON
          </button>
          <button onClick={() => fileInputRef.current?.click()} className="btn-secondary">
            <Upload className="w-4 h-4" />
            Импорт JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </section>

      {/* Admin Mode */}
      <section className="glass-card p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg">Режим администратора</h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Позволяет добавлять, редактировать и удалять специальности в базе данных колледжа.
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              updateSettings(
                { adminMode: !settings.adminMode },
                !settings.adminMode ? 'Режим администратора включён' : 'Режим администратора выключен'
              )
            }
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              settings.adminMode
                ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-md'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
            }`}
          >
            {settings.adminMode ? 'Выключить режим админа' : 'Включить режим админа'}
          </button>
        </div>

        {settings.adminMode && (
          <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-bold">
                Управление базой специальностей ({specialties.length})
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setEditing(null);
                    setModalOpen(true);
                  }}
                  className="btn-primary !py-2 !text-xs"
                >
                  <Plus className="w-4 h-4" />
                  Добавить специальность
                </button>
                <button onClick={resetDatabase} className="btn-secondary !py-2 !text-xs">
                  <RotateCcw className="w-4 h-4" />
                  Сбросить к заводским
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/70 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="p-3">Код</th>
                    <th className="p-3">Название</th>
                    <th className="p-3">Профиль</th>
                    <th className="p-3">Балл</th>
                    <th className="p-3 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {specialties.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-mono text-xs">{s.code}</td>
                      <td className="p-3 font-semibold">{s.name}</td>
                      <td className="p-3">{s.profile}</td>
                      <td className="p-3">{s.passingScore}</td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              setEditing(s);
                              setModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300"
                            title="Редактировать"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteSpecialty(s.id)}
                            className="p-1.5 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950/60 dark:text-rose-300"
                            title="Удалить"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      <AdminSpecialtyModal
        open={modalOpen}
        initialData={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={(payload) => {
          if (editing) updateSpecialty(editing.id, payload);
          else addSpecialty(payload);
        }}
      />
    </div>
  );
}
