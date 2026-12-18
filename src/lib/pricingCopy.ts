export function getPricingCopy(language: string) {
  return language === 'ru' ? {
    priceOnRequest: 'По расчёту',
    explanation: 'Стоимость рассчитывается с учётом размеров, материалов и проекта.',
    knownSubtotal: 'Сумма по справочным ценам образцов',
    requestQuote: 'Запросить расчёт',
    requestTitle: 'Запрос на расчёт',
    requestSent: 'Запрос принят. Мы свяжемся с вами, чтобы уточнить детали и рассчитать стоимость.',
    addToSelection: 'Выбрать для расчёта',
  } : {
    priceOnRequest: 'Hisob-kitob böyiça',
    explanation: 'Narx ölçam, material va loyiha böyiça hisoblanadi.',
    knownSubtotal: 'Namunalarning maʼlumot uçun körsatilgan narxlari yiğindisi',
    requestQuote: 'Hisob-kitob söraş',
    requestTitle: 'Hisob-kitob uçun sörov',
    requestSent: 'Sörovingiz qabul qilindi. Tafsilotlarni aniqlaş va narxni hisoblaş uçun siz bilan boğlanamiz.',
    addToSelection: 'Hisob-kitob uçun tanlaş',
  };
}
