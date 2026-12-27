/**
 * Калькулятор вероятности поступления абитуриента (грант / платное отделение).
 */
export function evaluateAdmissionChance({ gpa, baseClass, form, bonusPoints = 0, specialty }) {
  const effectiveScore = Math.min(5.0, Number(gpa) + Number(bonusPoints) * 0.15);
  const diff = effectiveScore - specialty.passingScore;

  // Проверка доступности формы обучения
  const formAvailable = specialty.forms.includes(form);

  let grantChance = 0;
  if (specialty.hasGrant && form === 'Очная') {
    if (diff >= 0.4) grantChance = 95;
    else if (diff >= 0.15) grantChance = 84;
    else if (diff >= 0) grantChance = 70;
    else if (diff >= -0.2) grantChance = 48;
    else if (diff >= -0.45) grantChance = 24;
    else grantChance = 8;
  }

  let paidChance = 0;
  if (formAvailable) {
    if (effectiveScore >= 3.8) paidChance = 98;
    else if (effectiveScore >= 3.3) paidChance = 90;
    else if (effectiveScore >= 2.8) paidChance = 75;
    else paidChance = 55;
  }

  let verdict = 'Низкий шанс на грант — рекомендуем платное отделение или смежное направление';
  let status = 'low';

  if (!formAvailable) {
    verdict = `Форма обучения «${form}» для данной специальности не предусмотрена (доступна: ${specialty.forms.join(', ')})`;
    status = 'unavailable';
  } else if (grantChance >= 70) {
    verdict = 'Высокая вероятность поступления на государственный грант!';
    status = 'high';
  } else if (grantChance >= 40) {
    verdict = 'Хорошие шансы на грант — участвуйте в конкурсе и укажите запасной вариант';
    status = 'medium';
  } else if (!specialty.hasGrant) {
    verdict = 'Обучение ведётся на платной основе — ваши шансы на зачисление очень высоки';
    status = 'paid';
  }

  const duration = baseClass === '9' ? specialty.duration9 : specialty.duration11;

  return {
    effectiveScore: Number(effectiveScore.toFixed(2)),
    grantChance,
    paidChance,
    verdict,
    status,
    duration,
    formAvailable,
  };
}

export function formatMoney(amount) {
  return `${Number(amount || 0).toLocaleString('ru-RU')} ₸`;
}
