/**
 * Алгоритм взвешенных коэффициентов для ИИ-профориентатора.
 * Рассчитывает косинусное сходство между вектором интересов абитуриента и профилем каждой специальности.
 */
const AXES = ['logic', 'tech', 'creative', 'business', 'communication', 'handsOn'];

const AXIS_LABELS = {
  logic: 'аналитическое и логическое мышление',
  tech: 'интерес к технологиям и цифровым системам',
  creative: 'творческий подход и визуальное мышление',
  business: 'склонность к экономике, управлению и праву',
  communication: 'коммуникабельность и работа с людьми',
  handsOn: 'практическая направленность и прикладные навыки',
};

export function calculateCareerMatches(selectedOptions, specialties) {
  const userVector = {
    logic: 0,
    tech: 0,
    creative: 0,
    business: 0,
    communication: 0,
    handsOn: 0,
  };

  selectedOptions.forEach((opt) => {
    if (!opt || !opt.weights) return;
    Object.entries(opt.weights).forEach(([key, val]) => {
      if (userVector[key] !== undefined) {
        userVector[key] += val;
      }
    });
  });

  const userNorm = Math.sqrt(AXES.reduce((acc, k) => acc + userVector[k] ** 2, 0)) || 1;

  const ranked = specialties.map((spec) => {
    const tags = spec.aiTags || { logic: 3, tech: 3, creative: 3, business: 3, communication: 3, handsOn: 3 };
    const specNorm = Math.sqrt(AXES.reduce((acc, k) => acc + (tags[k] || 0) ** 2, 0)) || 1;
    const dot = AXES.reduce((acc, k) => acc + userVector[k] * (tags[k] || 0), 0);

    const cosine = dot / (userNorm * specNorm);
    // Нормализация к интуитивной шкале 58% – 99%
    const compatibility = Math.min(99, Math.max(58, Math.round(52 + cosine * 47)));

    // Подбираем 2 наиболее сильных совпадающих фактора
    const topFactors = AXES.map((k) => ({
      key: k,
      score: userVector[k] * (tags[k] || 0),
    }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .filter((item) => item.score > 0)
      .map((item) => AXIS_LABELS[item.key]);

    const reason =
      topFactors.length >= 2
        ? `Высокое совпадение по факторам: ${topFactors[0]} и ${topFactors[1]}. Направление «${spec.profile}» позволит раскрыть ваши сильные стороны и выйти на средний доход около ${spec.salaryAvg.toLocaleString('ru-RU')} ₸.`
        : `Специальность гармонично сочетает ваши ответы с востребованностью на рынке труда (${spec.demandScore}%).`;

    return {
      specialty: spec,
      compatibility,
      reason,
    };
  });

  return ranked.sort((a, b) => b.compatibility - a.compatibility);
}

/**
 * Интеллектуальный чат-помощник абитуриента (анализ намерений + поиск по базе специальностей).
 */
export function generateAssistantReply(userText, specialties) {
  const text = userText.toLowerCase().trim();

  if (text.includes('грант') || text.includes('бюджет') || text.includes('бесплат')) {
    const grantSpecs = specialties.filter((s) => s.hasGrant).sort((a, b) => b.grantPlaces - a.grantPlaces);
    const total = grantSpecs.reduce((sum, s) => sum + (s.grantPlaces || 0), 0);
    return {
      text: `В колледже доступно ${total} бюджетных мест (грантов) по ${grantSpecs.length} специальностям. Больше всего грантов выделено на направления IT и технического профиля. Чтобы оценить свои шансы по среднему баллу аттестата, загляните в раздел «Калькулятор и FAQ».`,
      recommended: grantSpecs.slice(0, 3),
    };
  }

  if (
    text.includes('it') ||
    text.includes('програм') ||
    text.includes('код') ||
    text.includes('компьютер') ||
    text.includes('кибер') ||
    text.includes('сет')
  ) {
    const itSpecs = specialties.filter((s) => s.profile === 'IT');
    return {
      text: `IT-направление — самое популярное и высокооплачиваемое в колледже (средняя зарплата выпускников 520 000 – 680 000 ₸). Обучение включает практику в Kaspi.kz Tech, Kolesa Group и АО «Казахтелеком». Вот подходящие специальности:`,
      recommended: itSpecs.slice(0, 3),
    };
  }

  if (text.includes('зарплат') || text.includes('доход') || text.includes('денег') || text.includes('высокооплач')) {
    const topPaid = [...specialties].sort((a, b) => b.salaryAvg - a.salaryAvg).slice(0, 3);
    return {
      text: `По данным мониторинга трудоустройства выпускников, самые высокие средние зарплаты на рынке труда у выпускников следующих 3 специальностей:`,
      recommended: topPaid,
    };
  }

  if (text.includes('дизайн') || text.includes('рисов') || text.includes('творч') || text.includes('figma') || text.includes('3d')) {
    const designSpecs = specialties.filter((s) => s.profile === 'Дизайн');
    return {
      text: `Для творческих абитуриентов у нас есть направления «Дизайн интерьера» и «Графический и мультимедийный дизайн». Обратите внимание: при поступлении проводится небольшой творческий экзамен.`,
      recommended: designSpecs,
    };
  }

  if (text.includes('эконом') || text.includes('бухгалт') || text.includes('банк') || text.includes('юрист') || text.includes('прав') || text.includes('бизнес')) {
    const econSpecs = specialties.filter((s) => s.profile === 'Экономика');
    return {
      text: `Экономико-правовой блок — профильная сильная сторона ЕВКЭБиП. Срок обучения здесь короче: всего 2 года 10 месяцев после 9 класса или 1 год 10 месяцев после 11 класса. Посмотрите эти варианты:`,
      recommended: econSpecs.slice(0, 3),
    };
  }

  if (text.includes('авто') || text.includes('механ') || text.includes('электр') || text.includes('техн')) {
    const techSpecs = specialties.filter((s) => s.profile === 'Техника');
    return {
      text: `Технические специальности отличаются большим количеством государственных грантов и дуальным обучением на базе крупных предприятий и дилерских центров Актобе:`,
      recommended: techSpecs,
    };
  }

  if (text.includes('быстр') || text.includes('коротк') || text.includes('срок')) {
    const fastSpecs = [...specialties].sort((a, b) => a.duration9Months - b.duration9Months).slice(0, 3);
    return {
      text: `Самый короткий срок обучения — 2 года 10 месяцев на базе 9 классов (и 1 год 10 месяцев после 11 класса). Быстрее всего диплом можно получить на этих направлениях:`,
      recommended: fastSpecs,
    };
  }

  if (text.includes('документ') || text.includes('поступ') || text.includes('ент') || text.includes('справк')) {
    return {
      text: `Для поступления ЕНТ сдавать не нужно! Потребуются: аттестат (подлинник), 4 фото 3×4, медсправка 075-У, копия удостоверения личности (или свидетельства о рождении) и заявление. Вы можете прямо сейчас оставить предварительную заявку в разделе «Избранное и Заявка».`,
      recommended: [],
    };
  }

  // Поиск по совпадению слов в названии/навыках
  const matched = specialties.filter(
    (s) =>
      s.name.toLowerCase().includes(text) ||
      s.qualification.toLowerCase().includes(text) ||
      s.skills.some((sk) => sk.toLowerCase().includes(text))
  );

  if (matched.length > 0) {
    return {
      text: `По вашему запросу я нашёл ${matched.length} подходящих направлений в справочнике:`,
      recommended: matched.slice(0, 3),
    };
  }

  return {
    text: `Я могу подобрать специальность по интересам, подсказать про гранты, зарплаты, сроки обучения или документы для поступления. Попробуйте спросить, например: «Где больше всего грантов?», «Какие IT-специальности есть?» или пройдите быстрый тест из 7 вопросов выше!`,
    recommended: specialties.slice(0, 2),
  };
}
