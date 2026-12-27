import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Bot,
  Send,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Compass,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AI_QUIZ_QUESTIONS } from '../data/specialties';
import { calculateCareerMatches, generateAssistantReply } from '../utils/aiEngine';
import { formatMoney } from '../utils/calculator';

const QUICK_PROMPTS = [
  'Где больше всего грантов?',
  'Какие IT-специальности самые перспективные?',
  'Где самые высокие зарплаты выпускников?',
  'Какие документы нужны и нужно ли ЕНТ?',
  'Какую специальность быстрее всего освоить?',
];

export default function AiAdvisorPage() {
  const { specialties, setSelectedSpecialty, toggleFavorite, favorites } = useApp();

  // Quiz state
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [results, setResults] = useState(null);

  // Chat state
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Здравствуйте! Я ИИ-помощник абитуриента ЕВКЭБиП. Задайте вопрос о специальностях, грантах, зарплатах или документах — либо пройдите профориентационный тест выше.',
      recommended: [],
    },
  ]);

  const currentQuestion = AI_QUIZ_QUESTIONS[step];

  const handleAnswer = (option) => {
    const nextAnswers = [...answers, option];
    setAnswers(nextAnswers);

    if (step + 1 < AI_QUIZ_QUESTIONS.length) {
      setStep(step + 1);
    } else {
      const ranked = calculateCareerMatches(nextAnswers, specialties);
      setResults(ranked.slice(0, 3));
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers([]);
    setResults(null);
  };

  const sendChat = (textToSend) => {
    const query = (textToSend ?? chatInput).trim();
    if (!query) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: query };
    const reply = generateAssistantReply(query, specialties);
    const botMsg = {
      id: `b-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      recommended: reply.recommended || [],
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setChatInput('');
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-950/60 text-accent-700 dark:text-accent-300 text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Модуль интеллектуального подбора
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          ИИ-Профориентатор и чат-помощник
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Алгоритм взвешенных коэффициентов сопоставляет ваши интересы с матрицей компетенций всех специальностей колледжа.
        </p>
      </div>

      {/* Part 1: Step-by-Step Quiz */}
      <section className="glass-card p-6 sm:p-8">
        {!results ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-accent-600 text-white flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-base sm:text-lg">
                    Профориентационный квиз
                  </h2>
                  <p className="text-xs text-slate-500">
                    Вопрос {step + 1} из {AI_QUIZ_QUESTIONS.length}
                  </p>
                </div>
              </div>
              {step > 0 && (
                <button onClick={resetQuiz} className="btn-secondary !py-1.5 !px-3 !text-xs">
                  <RotateCcw className="w-3.5 h-3.5" />
                  Сначала
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-accent-500 to-accent-600 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((step + 1) / AI_QUIZ_QUESTIONS.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                {currentQuestion.question}
              </h3>

              <div className="grid gap-3">
                {currentQuestion.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(opt)}
                    className="w-full text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/70 dark:bg-slate-800/50 hover:border-accent-500 hover:bg-accent-50/50 dark:hover:bg-accent-950/30 transition-all flex items-center justify-between gap-3 group"
                  >
                    <span className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100">
                      {opt.label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-accent-600 group-hover:translate-x-1 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    Ваш персональный ТОП-3 специальностей
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Рассчитано методом косинусного сходства по 6 векторам склонностей
                  </p>
                </div>
              </div>
              <button onClick={resetQuiz} className="btn-secondary">
                <RotateCcw className="w-4 h-4" />
                Пройти заново
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {results.map((item, idx) => {
                const { specialty, compatibility, reason } = item;
                const isFav = favorites.includes(specialty.id);
                return (
                  <div
                    key={specialty.id}
                    className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 ${
                      idx === 0
                        ? 'bg-accent-50/70 dark:bg-accent-950/30 border-accent-300 dark:border-accent-700'
                        : 'bg-slate-50/80 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-accent-600 dark:text-accent-400">
                          #{idx + 1} Рекомендация
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-500 text-white">
                          {compatibility}% совпадение
                        </span>
                      </div>

                      <div>
                        <div className="text-xs font-mono text-slate-500">{specialty.code}</div>
                        <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug mt-0.5">
                          {specialty.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">{specialty.qualification}</p>
                      </div>

                      {/* Bar */}
                      <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${compatibility}%` }}
                        />
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {reason}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => setSelectedSpecialty(specialty)}
                        className="btn-primary flex-1 !py-2 !text-xs"
                      >
                        Подробнее
                      </button>
                      <button
                        onClick={() => toggleFavorite(specialty.id)}
                        className="btn-secondary !py-2 !px-3 !text-xs"
                      >
                        {isFav ? 'Сохранено' : 'В избранное'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </section>

      {/* Part 2: Interactive AI Chat Assistant */}
      <section className="glass-card overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center gap-3 bg-slate-50/70 dark:bg-slate-800/40">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-accent-700 text-white flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base flex items-center gap-2">
              Умный чат-консультант абитуриента
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </h2>
            <p className="text-xs text-slate-500">
              Мгновенные ответы по базе специальностей, грантам и поступлению
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="p-5 space-y-4 max-h-[420px] overflow-y-auto">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-3 ${
                  msg.role === 'user'
                    ? 'bg-accent-600 text-white rounded-br-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-md'
                }`}
              >
                <p>{msg.text}</p>
                {msg.recommended && msg.recommended.length > 0 && (
                  <div className="grid gap-2 pt-1">
                    {msg.recommended.map((spec) => (
                      <button
                        key={spec.id}
                        onClick={() => setSelectedSpecialty(spec)}
                        className="text-left p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 hover:border-accent-500 transition-all flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-mono text-accent-600 dark:text-accent-400">
                            {spec.code} · {spec.profile}
                          </div>
                          <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                            {spec.name}
                          </div>
                          <div className="text-xs text-slate-500">
                            Ср. ЗП: {formatMoney(spec.salaryAvg)} · Балл: {spec.passingScore}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-accent-500 shrink-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Prompts */}
        <div className="px-5 py-2.5 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap gap-2 bg-slate-50/50 dark:bg-slate-900/50">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendChat(prompt)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-accent-500 text-slate-700 dark:text-slate-300 transition-all"
            >
              <MessageSquare className="w-3 h-3 text-accent-500" />
              {prompt}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendChat();
          }}
          className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 flex gap-2"
        >
          <input
            type="text"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Задайте вопрос про гранты, IT, дизайн, зарплаты или документы..."
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary px-5">
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Отправить</span>
          </button>
        </form>
      </section>
    </div>
  );
}
