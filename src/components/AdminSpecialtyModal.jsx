import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const EMPTY_FORM = {
  code: '',
  name: '',
  qualification: '',
  profile: 'IT',
  duration9: '3 года 10 месяцев',
  duration11: '2 года 10 месяцев',
  duration9Months: 46,
  duration11Months: 34,
  forms: ['Очная'],
  hasGrant: true,
  grantPlaces: 25,
  tuitionPerYear: 380000,
  passingScore: 4.0,
  popularity: 85,
  demandScore: 90,
  salaryStart: 240000,
  salaryAvg: 500000,
  description: '',
  skillsText: 'Навык 1, Навык 2, Навык 3',
  careersText: 'Специалист, Младший инженер',
  partnersText: 'Компания-партнёр 1, Компания-партнёр 2',
};

export default function AdminSpecialtyModal({ open, initialData, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (initialData) {
      setForm({
        ...EMPTY_FORM,
        ...initialData,
        skillsText: (initialData.skills || []).join(', '),
        careersText: (initialData.careers || []).join(', '),
        partnersText: (initialData.partners || []).join(', '),
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initialData, open]);

  if (!open) return null;

  const toggleFormType = (type) => {
    setForm((prev) => {
      const exists = prev.forms.includes(type);
      const next = exists ? prev.forms.filter((f) => f !== type) : [...prev.forms, type];
      return { ...prev, forms: next.length ? next : ['Очная'] };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.code.trim() || !form.name.trim() || !form.qualification.trim()) return;

    const payload = {
      code: form.code.trim(),
      name: form.name.trim(),
      qualification: form.qualification.trim(),
      profile: form.profile,
      duration9: form.duration9,
      duration11: form.duration11,
      duration9Months: Number(form.duration9Months) || 46,
      duration11Months: Number(form.duration11Months) || 34,
      forms: form.forms,
      hasGrant: Boolean(form.hasGrant),
      grantPlaces: form.hasGrant ? Number(form.grantPlaces) || 0 : 0,
      tuitionPerYear: Number(form.tuitionPerYear) || 350000,
      passingScore: Number(form.passingScore) || 3.8,
      popularity: Number(form.popularity) || 85,
      demandScore: Number(form.demandScore) || 88,
      salaryStart: Number(form.salaryStart) || 220000,
      salaryAvg: Number(form.salaryAvg) || 450000,
      description: form.description.trim() || 'Актуальная образовательная программа ТиПО с практикой у партнёров.',
      skills: form.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      careers: form.careersText.split(',').map((s) => s.trim()).filter(Boolean),
      partners: form.partnersText.split(',').map((s) => s.trim()).filter(Boolean),
      curriculum: initialData?.curriculum || [
        { semester: '1–2 курс', subjects: ['Общеобразовательные дисциплины', 'Базовые профессиональные модули'] },
        { semester: '3–4 курс', subjects: ['Профильные модули', 'Производственная практика и дипломный проект'] },
      ],
      aiTags: initialData?.aiTags || { logic: 4, tech: 3, creative: 3, business: 3, communication: 3, handsOn: 3 },
    };

    onSave(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] flex flex-col bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">
            {initialData ? 'Редактировать специальность' : 'Добавить новую специальность'}
          </h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Код специальности *</label>
              <input
                required
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder="06130100"
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Название специальности *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Программное обеспечение"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Квалификация *</label>
              <input
                required
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                placeholder="Разработчик ПО"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Профиль</label>
              <select
                value={form.profile}
                onChange={(e) => setForm({ ...form, profile: e.target.value })}
                className="input-field"
              >
                {['IT', 'Экономика', 'Техника', 'Дизайн', 'Сервис'].map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Проходной балл</label>
              <input
                type="number"
                step="0.1"
                min="2"
                max="5"
                value={form.passingScore}
                onChange={(e) => setForm({ ...form, passingScore: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Стоимость / год (₸)</label>
              <input
                type="number"
                step="10000"
                value={form.tuitionPerYear}
                onChange={(e) => setForm({ ...form, tuitionPerYear: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Ср. зарплата (₸)</label>
              <input
                type="number"
                step="10000"
                value={form.salaryAvg}
                onChange={(e) => setForm({ ...form, salaryAvg: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={form.hasGrant}
                onChange={(e) => setForm({ ...form, hasGrant: e.target.checked })}
                className="rounded text-accent-600"
              />
              Есть гранты
            </label>
            {form.hasGrant && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Мест:</span>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={form.grantPlaces}
                  onChange={(e) => setForm({ ...form, grantPlaces: e.target.value })}
                  className="input-field !w-20 !py-1"
                />
              </div>
            )}
            <div className="flex items-center gap-3 ml-auto">
              {['Очная', 'Заочная'].map((f) => (
                <label key={f} className="inline-flex items-center gap-1.5 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.forms.includes(f)}
                    onChange={() => toggleFormType(f)}
                    className="rounded text-accent-600"
                  />
                  {f}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Описание профессии</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Кратко опишите чему научатся студенты..."
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Ключевые навыки (через запятую)</label>
            <input
              value={form.skillsText}
              onChange={(e) => setForm({ ...form, skillsText: e.target.value })}
              className="input-field"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Профессии (через запятую)</label>
              <input
                value={form.careersText}
                onChange={(e) => setForm({ ...form, careersText: e.target.value })}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Партнёры (через запятую)</label>
              <input
                value={form.partnersText}
                onChange={(e) => setForm({ ...form, partnersText: e.target.value })}
                className="input-field"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            <button type="button" onClick={onClose} className="btn-secondary">
              Отмена
            </button>
            <button type="submit" className="btn-primary">
              <Save className="w-4 h-4" />
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
