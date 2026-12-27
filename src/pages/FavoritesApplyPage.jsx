import React, { useState } from 'react';
import {
  Heart,
  Send,
  CheckCircle2,
  Clock,
  ArrowRight,
  FileCheck2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SpecialtyCard from '../components/SpecialtyCard';

export default function FavoritesApplyPage() {
  const { specialties, favorites, applications, submitApplication, setActiveTab } = useApp();

  const favoriteItems = specialties.filter((s) => favorites.includes(s.id));

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    baseClass: '9 классов',
    specialtyName: favoriteItems[0]?.name || specialties[0]?.name || '',
    requestType: 'Консультация приёмной комиссии',
    comment: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedId, setSubmittedId] = useState(null);

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 3) next.fullName = 'Укажите ФИО (не менее 3 символов)';
    if (!/^[\d\s+\-()]{10,18}$/.test(form.phone.trim())) next.phone = 'Введите корректный номер телефона';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Некорректный формат электронной почты';
    }
    if (!form.specialtyName) next.specialtyName = 'Выберите специальность';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const created = submitApplication(form);
    setSubmittedId(created.id);
    setForm((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      email: '',
      comment: '',
    }));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Избранное и онлайн-заявка
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Управляйте сохранёнными направлениями и отправьте предварительную заявку на консультацию или День открытых дверей.
        </p>
      </div>

      {/* Favorites Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            Избранные специальности ({favoriteItems.length})
          </h2>
          <button
            onClick={() => setActiveTab('catalog')}
            className="text-sm font-bold text-accent-600 dark:text-accent-400 hover:underline inline-flex items-center gap-1"
          >
            В каталог
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {favoriteItems.length === 0 ? (
          <div className="glass-card p-8 text-center space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Вы ещё не добавили специальности в избранное. Нажмите на значок сердца в каталоге, чтобы сохранить интересные направления.
            </p>
            <button onClick={() => setActiveTab('catalog')} className="btn-primary">
              Открыть каталог
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {favoriteItems.map((spec) => (
              <SpecialtyCard key={spec.id} specialty={spec} viewMode="grid" />
            ))}
          </div>
        )}
      </section>

      {/* Application Form + History */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 glass-card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent-600 text-white flex items-center justify-center">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold">Онлайн-заявка абитуриента</h2>
              <p className="text-xs text-slate-500">
                Запись на консультацию, день открытых дверей или предварительная подача документов
              </p>
            </div>
          </div>

          {submittedId && (
            <div className="mb-5 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 flex items-center gap-3 text-emerald-800 dark:text-emerald-200 text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <div>
                <span className="font-bold">Заявка #{submittedId} зарегистрирована!</span> Она сохранена в истории заявок справа.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">ФИО абитуриента *</label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Например: Ахметов Алияр Серикович"
                className="input-field"
              />
              {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Телефон *</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+7 (700) 123-45-67"
                  className="input-field"
                />
                {errors.phone && <p className="text-xs text-rose-500 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">E-mail (необязательно)</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="student@mail.kz"
                  className="input-field"
                />
                {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">База образования</label>
                <select
                  value={form.baseClass}
                  onChange={(e) => setForm({ ...form, baseClass: e.target.value })}
                  className="input-field"
                >
                  <option value="9 классов">После 9 класса</option>
                  <option value="11 классов">После 11 класса</option>
                  <option value="ТиПО / второе образование">На базе ТиПО</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Цель обращения</label>
                <select
                  value={form.requestType}
                  onChange={(e) => setForm({ ...form, requestType: e.target.value })}
                  className="input-field"
                >
                  <option value="Консультация приёмной комиссии">Консультация приёмной комиссии</option>
                  <option value="Запись на День открытых дверей">Запись на День открытых дверей</option>
                  <option value="Предварительная подача на грант">Предварительная подача на грант</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Интересующая специальность *</label>
              <select
                value={form.specialtyName}
                onChange={(e) => setForm({ ...form, specialtyName: e.target.value })}
                className="input-field"
              >
                {specialties.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.code} — {s.name}
                  </option>
                ))}
              </select>
              {errors.specialtyName && <p className="text-xs text-rose-500 mt-1">{errors.specialtyName}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Комментарий или вопрос</label>
              <textarea
                rows={3}
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                placeholder="Укажите удобное время для звонка или задайте вопрос..."
                className="input-field"
              />
            </div>

            <button type="submit" className="btn-primary w-full py-3">
              <Send className="w-4 h-4" />
              Отправить заявку
            </button>
          </form>
        </div>

        {/* History */}
        <div className="lg:col-span-5 glass-card p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="w-5 h-5 text-accent-600" />
            <h2 className="text-lg font-extrabold">История заявок ({applications.length})</h2>
          </div>

          {applications.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-center text-sm text-slate-500">
              Отправленные заявки будут отображаться здесь и сохраняться в локальном хранилище браузера.
            </div>
          ) : (
            <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-accent-600 dark:text-accent-400">
                      #{app.id}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                      {app.status}
                    </span>
                  </div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {app.fullName}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    {app.specialtyName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {app.requestType} · {app.baseClass}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 pt-1">
                    <Clock className="w-3 h-3" />
                    {app.createdAt}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
