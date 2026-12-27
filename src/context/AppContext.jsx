import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { INITIAL_SPECIALTIES } from '../data/specialties';

const STORAGE_KEYS = {
  specialties: 'csg_specialties_v1',
  favorites: 'csg_favorites_v1',
  compare: 'csg_compare_v1',
  applications: 'csg_applications_v1',
  settings: 'csg_settings_v1',
};

const DEFAULT_SETTINGS = {
  theme: 'light', // 'light' | 'dark' | 'system'
  accent: 'indigo', // 'indigo' | 'emerald' | 'blue' | 'violet'
  fontSize: 'standard', // 'standard' | 'large'
  viewMode: 'grid', // 'grid' | 'list'
  adminMode: false,
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [specialties, setSpecialties] = useState(() => readStorage(STORAGE_KEYS.specialties, INITIAL_SPECIALTIES));
  const [favorites, setFavorites] = useState(() => readStorage(STORAGE_KEYS.favorites, ['spec-06130100']));
  const [compareIds, setCompareIds] = useState(() => readStorage(STORAGE_KEYS.compare, ['spec-06130100', 'spec-06120100']));
  const [applications, setApplications] = useState(() => readStorage(STORAGE_KEYS.applications, []));
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...readStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS),
  }));

  const [activeTab, setActiveTab] = useState('home');
  const [globalSearch, setGlobalSearch] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState(null);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Сохранение в localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.specialties, JSON.stringify(specialties));
  }, [specialties]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  // Применение темы, акцентного цвета и размера шрифта
  useEffect(() => {
    const root = document.documentElement;
    const applyTheme = () => {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = settings.theme === 'dark' || (settings.theme === 'system' && prefersDark);
      root.classList.toggle('dark', isDark);
    };

    applyTheme();
    root.setAttribute('data-accent', settings.accent || 'indigo');
    root.classList.toggle('font-large', settings.fontSize === 'large');

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      if (settings.theme === 'system') applyTheme();
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [settings.theme, settings.accent, settings.fontSize]);

  const updateSettings = useCallback(
    (patch, toastMessage) => {
      setSettings((prev) => ({ ...prev, ...patch }));
      if (toastMessage) addToast(toastMessage, 'info');
    },
    [addToast]
  );

  const toggleFavorite = useCallback(
    (id) => {
      const spec = specialties.find((s) => s.id === id);
      setFavorites((prev) => {
        const exists = prev.includes(id);
        addToast(
          exists
            ? `Удалено из избранного: ${spec?.name || 'специальность'}`
            : `Добавлено в избранное: ${spec?.name || 'специальность'}`,
          exists ? 'info' : 'success'
        );
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [specialties, addToast]
  );

  const toggleCompare = useCallback(
    (id) => {
      const spec = specialties.find((s) => s.id === id);
      setCompareIds((prev) => {
        if (prev.includes(id)) {
          addToast(`Убрано из сравнения: ${spec?.name || 'специальность'}`, 'info');
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= 3) {
          addToast('Можно сравнивать максимум 3 специальности одновременно', 'warning');
          return prev;
        }
        addToast(`Добавлено в сравнение: ${spec?.name || 'специальность'}`, 'success');
        return [...prev, id];
      });
    },
    [specialties, addToast]
  );

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    addToast('Список сравнения очищен', 'info');
  }, [addToast]);

  const submitApplication = useCallback(
    (payload) => {
      const newApp = {
        id: `APP-${Date.now().toString().slice(-6)}`,
        createdAt: new Date().toLocaleString('ru-RU'),
        status: 'Принята в обработку',
        ...payload,
      };
      setApplications((prev) => [newApp, ...prev]);
      addToast('Заявка успешно отправлена! Приёмная комиссия свяжется с вами.', 'success');
      return newApp;
    },
    [addToast]
  );

  const addSpecialty = useCallback(
    (data) => {
      const newSpec = {
        ...data,
        id: `spec-${Date.now()}`,
      };
      setSpecialties((prev) => [newSpec, ...prev]);
      addToast(`Специальность «${newSpec.name}» добавлена в каталог`, 'success');
    },
    [addToast]
  );

  const updateSpecialty = useCallback(
    (id, data) => {
      setSpecialties((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
      addToast(`Специальность «${data.name}» обновлена`, 'success');
    },
    [addToast]
  );

  const deleteSpecialty = useCallback(
    (id) => {
      const target = specialties.find((s) => s.id === id);
      setSpecialties((prev) => prev.filter((s) => s.id !== id));
      setFavorites((prev) => prev.filter((f) => f !== id));
      setCompareIds((prev) => prev.filter((c) => c !== id));
      addToast(`Специальность «${target?.name || id}» удалена`, 'info');
    },
    [specialties, addToast]
  );

  const resetDatabase = useCallback(() => {
    setSpecialties(INITIAL_SPECIALTIES);
    setFavorites(['spec-06130100']);
    setCompareIds(['spec-06130100', 'spec-06120100']);
    addToast('База данных сброшена к заводским настройкам', 'info');
  }, [addToast]);

  const exportDataJson = useCallback(() => {
    const bundle = {
      exportedAt: new Date().toISOString(),
      version: 1,
      specialties,
      favorites,
      compareIds,
      applications,
      settings,
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `college-guide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    addToast('Резервная копия данных экспортирована в JSON', 'success');
  }, [specialties, favorites, compareIds, applications, settings, addToast]);

  const importDataJson = useCallback(
    (jsonText) => {
      try {
        const parsed = JSON.parse(jsonText);
        if (!Array.isArray(parsed.specialties)) {
          throw new Error('Неверный формат файла');
        }
        setSpecialties(parsed.specialties);
        if (Array.isArray(parsed.favorites)) setFavorites(parsed.favorites);
        if (Array.isArray(parsed.compareIds)) setCompareIds(parsed.compareIds.slice(0, 3));
        if (Array.isArray(parsed.applications)) setApplications(parsed.applications);
        if (parsed.settings && typeof parsed.settings === 'object') {
          setSettings((prev) => ({ ...prev, ...parsed.settings }));
        }
        addToast('Данные успешно импортированы из JSON!', 'success');
        return true;
      } catch {
        addToast('Ошибка импорта: проверьте корректность JSON-файла', 'error');
        return false;
      }
    },
    [addToast]
  );

  return (
    <AppContext.Provider
      value={{
        specialties,
        favorites,
        compareIds,
        applications,
        settings,
        activeTab,
        setActiveTab,
        globalSearch,
        setGlobalSearch,
        selectedSpecialty,
        setSelectedSpecialty,
        toasts,
        addToast,
        removeToast,
        updateSettings,
        toggleFavorite,
        toggleCompare,
        clearCompare,
        submitApplication,
        addSpecialty,
        updateSpecialty,
        deleteSpecialty,
        resetDatabase,
        exportDataJson,
        importDataJson,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
