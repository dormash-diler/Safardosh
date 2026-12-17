export type Lang = 'uz' | 'ru' | 'en';

type Dict = Record<string, string>;

const uz: Dict = {
  'nav.home': 'Bosh sahifa',
  'nav.plan': 'Reja tuzish',
  'nav.ready': 'Tayyor tariflar',
  'nav.tariffsShort': 'Tariflar',
  'nav.guide': 'Yoʻriqnoma',
  'nav.check': 'Firmani tekshir',
  'nav.firms': 'Litsenziyali firmalar',
  'nav.faq': 'Savol-javob',
  'header.menu': 'Menyu',
  'header.lang': 'Til',
  'brand.tagline': 'Umra rejalashtiruvchisi',
  'empty.title': 'Sahifa topilmadi',
  'faq.title': 'Savol-javob',
  'footer.about':
    'Safardosh — mustaqil umra sayohatchilari uchun bepul yoʻriqnoma va narx solishtirish rejalashtiruvchisi. Biz chipta yoki mehmonxona sotmaymiz — faqat taxminiy narxlarni solishtirishga yordam beramiz.',
  'footer.pages': 'Sahifalar',
  'footer.resources': 'Tekshirish',
  'footer.contacts': 'Aloqa',
  'footer.disclaimer': 'Safardosh davlat organi emas — mustaqil maʼlumot loyihasi.',
  'footer.disclaimerText':
    'Safardosh umra tashkil qilmaydi, chipta yoki mehmonxona sotmaydi va toʻlov qabul qilmaydi. Narxlar taxminiy va oxirgi yangilanish sanasi koʻrsatilgan. Xaridlar rasmiy sotuvchilar orqali amalga oshiriladi. Umra uchun Yagona Haj va Umra portalida roʻyxatdan oʻtish talablarini tekshiring.',
};

const ru: Dict = {
  'nav.home': 'Главная',
  'nav.plan': 'Составить план',
  'nav.ready': 'Готовые тарифы',
  'nav.tariffsShort': 'Тарифы',
  'nav.guide': 'Руководство',
  'nav.check': 'Проверить фирму',
  'nav.firms': 'Лицензированные фирмы',
  'nav.faq': 'Вопрос-ответ',
  'header.menu': 'Меню',
  'header.lang': 'Язык',
  'brand.tagline': 'Планировщик Умры',
  'empty.title': 'Страница не найдена',
  'faq.title': 'Вопрос-ответ',
  'footer.about':
    'Safardosh — бесплатный планировщик и руководство для самостоятельных паломников Умры. Мы не продаём билеты и отели, а только помогаем сравнить примерные цены.',
  'footer.pages': 'Страницы',
  'footer.resources': 'Проверка',
  'footer.contacts': 'Контакты',
  'footer.disclaimer': 'Safardosh — не государственный орган, а независимый информационный проект.',
  'footer.disclaimerText':
    'Safardosh не организует Умру, не продаёт билеты и отели и не принимает платежи. Цены примерные, дата последнего обновления указана. Покупки совершаются только через официальных продавцов. Требования к регистрации для Умры проверяйте на Едином портале хаджа и умры.',
};

const en: Dict = {
  'nav.home': 'Home',
  'nav.plan': 'Build a plan',
  'nav.ready': 'Ready tariffs',
  'nav.tariffsShort': 'Tariffs',
  'nav.guide': 'Guide',
  'nav.check': 'Check a firm',
  'nav.firms': 'Licensed firms',
  'nav.faq': 'FAQ',
  'header.menu': 'Menu',
  'header.lang': 'Language',
  'brand.tagline': 'Umrah planner',
  'empty.title': 'Page not found',
  'faq.title': 'FAQ',
  'footer.about':
    'Safardosh is a free guide and price-comparison planner for independent Umrah travellers. We do not sell tickets or hotel rooms — we only help you compare estimated prices.',
  'footer.pages': 'Pages',
  'footer.resources': 'Check',
  'footer.contacts': 'Contacts',
  'footer.disclaimer': 'Safardosh is not a state body — it is an independent information project.',
  'footer.disclaimerText':
    'Safardosh does not organise Umrah, sell tickets or hotels, and does not accept payments. Prices are estimates with the last update date shown. All purchases are made through official sellers. Check the registration requirements for Umrah on the Unified Hajj and Umrah portal.',
};

const dicts: Record<Lang, Dict> = { uz, ru, en };

export function translator(lang: Lang) {
  return (key: string): string => dicts[lang][key] ?? uz[key] ?? key;
}
