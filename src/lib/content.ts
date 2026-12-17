import type { Lang } from '@/lib/i18n';

// Mock data keeps a single (Uzbek) source string. This dictionary translates
// those content strings at render time, so no data restructuring is needed and
// an API can later return already-localised content.
const ru: Record<string, string> = {
  // Cities
  Toshkent: 'Ташкент',
  Samarqand: 'Самарканд',
  Buxoro: 'Бухара',
  Namangan: 'Наманган',
  Andijon: 'Андижан',
  Termiz: 'Термез',

  // Addresses
  'Toshkent, Chilonzor tumani, Bunyodkor shoh koʻchasi 12 (namuna)':
    'Ташкент, Чиланзарский район, проспект Бунёдкор 12 (пример)',
  'Samarqand, Registon koʻchasi 45 (namuna)': 'Самарканд, улица Регистан 45 (пример)',
  'Buxoro, Mustaqillik koʻchasi 7 (namuna)': 'Бухара, улица Мустакиллик 7 (пример)',
  'Namangan, Navoiy koʻchasi 33 (namuna)': 'Наманган, улица Навои 33 (пример)',
  'Andijon, Boburshoh koʻchasi 21 (namuna)': 'Андижан, улица Бобуршох 21 (пример)',
  'Termiz, Alpomish koʻchasi 9 (namuna)': 'Термез, улица Алпомиш 9 (пример)',
  'Toshkent, Amir Temur koʻchasi 108 (namuna)': 'Ташкент, улица Амира Темура 108 (пример)',

  // Firm descriptions
  '12 yillik tajribaga ega, Toshkentdan muntazam umra safarlarini tashkil etuvchi firma. Har bir guruh bilan tajribali guruh rahbari boradi.':
    'Фирма с 12-летним опытом, регулярно организует поездки Умры из Ташкента. С каждой группой едет опытный руководитель.',
  'Samarqand va atrofidagi viloyatlardan ziyorat safarlarini tashkil qiladi. Mehmonxona va transport xizmatlari litsenziyalagan sheriklar orqali.':
    'Организует поездки паломников из Самарканда и соседних областей. Гостиничные и транспортные услуги — через лицензированных партнёров.',
  "Buxorodan eng uzoq tarixga ega firmalardan biri. Har safarda shifokor va qo'shimcha yordam xodimlari bilan boradi.":
    'Одна из старейших фирм Бухары. В каждую поездку отправляются врач и дополнительный персонал поддержки.',
  "Farg'ona vodiysi ziyoratchilari uchun qulay narxdagi safarlar. Katta oilalar uchun alohida sharoitlar mavjud.":
    'Доступные по цене поездки для паломников Ферганской долины. Есть особые условия для больших семей.',
  "To'g'ridan-to'g'ri parvozlar bilan qulay va ishonchli umra safarlari. Har bir guruh bilan domla boradi.":
    'Удобные и надёжные поездки Умры с прямыми рейсами. С каждой группой едет домла.',
  'Surxondaryo ziyoratchilari uchun yangi firma. Litsenziya hujjatlari tasdiqlash bosqichida.':
    'Новая фирма для паломников Сурхандарьи. Лицензионные документы на стадии подтверждения.',

  // Scholar names and bios
  'Domla Abdulloh (namuna)': 'Домла Абдуллоҳ (пример)',
  'Domla Rasul (namuna)': 'Домла Расул (пример)',
  'Domla Ubaydulloh (namuna)': 'Домла Убайдуллоҳ (пример)',
  'Domla Yusuf (namuna)': 'Домла Юсуф (пример)',
  "25 yillik ta'lim tajribasi, arab tili ustasi. Guruhlar bilan Makkada qo'shimcha saboqlar o'tadi.":
    '25 лет преподавательского опыта, знаток арабского языка. Проводит дополнительные занятия с группами в Мекке.',
  "Shariat asoslari bo'yicha ma'ruzachi. Ziyorat joylari tarixi bo'yicha muntazam ma'lumot beradi.":
    'Лектор по основам шариата. Регулярно рассказывает об истории мест паломничества.',
  "Farg'ona vodiysida taniqli ustoz. Yosh ziyoratchilar uchun alohida darslar tashkil qiladi.":
    'Известный наставник Ферганской долины. Организует отдельные занятия для молодых паломников.',
  "Hajj va umra manasiklari bo'yicha mutaxassis. Har bir marosimni bosqichma-bosqich tushuntiradi.":
    'Специалист по обрядам хаджа и умры. Подробно объясняет каждый обряд шаг за шагом.',

  // Reviews
  'Hammasi rasmiy va tushunarli. Mehmonxona Haromasga yaqin edi.':
    'Всё официально и понятно. Отель был рядом с Харамом.',
  'Guruh rahbari doim yordam berdi. Rahmat!':
    'Руководитель группы всегда помогал. Спасибо!',
  'Parvoz va transfer vaqtida. Firmaga ishonch bildiraman.':
    'Рейс и трансфер были вовремя. Доверяю этой фирме.',

  // Tariff levels
  Ekonom: 'Эконом',
  Standart: 'Стандарт',
  Premium: 'Премиум',
  VIP: 'VIP',

  // Tariff content
  'Aviachipta (to‘g‘ri parvoz)': 'Авиабилет (прямой рейс)',
  'Umra vizasi': 'Виза Умры',
  'Sug‘urta': 'Страховка',
  'Transfer (Jidda — Makka — Madina)': 'Трансфер (Джидда — Мекка — Медина)',
  'Gid xizmati': 'Услуги гида',
  'Kechki ovqat': 'Ужин',
  'Qo‘shimcha ekskursiyalar': 'Дополнительные экскурсии',
  'Ziyorat joylariga tashriflar': 'Посещение мест паломничества',
  'Shaxsiy xarajatlar': 'Личные расходы',
  Nonushta: 'Завтрак',
  'Yarim pansion': 'Полупансион',
  'To‘liq pansion': 'Полный пансион',
  '4 kishilik': '4-местный',
  '3 kishilik': '3-местный',
  '2-3 kishilik': '2–3-местный',
  '2 kishilik': '2-местный',

  // Custom package wishes
  'Tekerlekli stul yordami': 'Помощь с инвалидной коляской',
  'Oilaviy xona': 'Семейный номер',
  'Domla bilan borish': 'Поехать с домла',
};

const en: Record<string, string> = {
  // Cities
  Toshkent: 'Tashkent',
  Samarqand: 'Samarkand',
  Buxoro: 'Bukhara',
  Namangan: 'Namangan',
  Andijon: 'Andijan',
  Termiz: 'Termez',

  // Addresses
  'Toshkent, Chilonzor tumani, Bunyodkor shoh koʻchasi 12 (namuna)':
    'Tashkent, Chilonzor district, Bunyodkor avenue 12 (sample)',
  'Samarqand, Registon koʻchasi 45 (namuna)': 'Samarkand, Registan street 45 (sample)',
  'Buxoro, Mustaqillik koʻchasi 7 (namuna)': 'Bukhara, Mustaqillik street 7 (sample)',
  'Namangan, Navoiy koʻchasi 33 (namuna)': 'Namangan, Navoiy street 33 (sample)',
  'Andijon, Boburshoh koʻchasi 21 (namuna)': 'Andijan, Boburshoh street 21 (sample)',
  'Termiz, Alpomish koʻchasi 9 (namuna)': 'Termez, Alpomish street 9 (sample)',
  'Toshkent, Amir Temur koʻchasi 108 (namuna)': 'Tashkent, Amir Temur street 108 (sample)',

  // Firm descriptions
  '12 yillik tajribaga ega, Toshkentdan muntazam umra safarlarini tashkil etuvchi firma. Har bir guruh bilan tajribali guruh rahbari boradi.':
    'A firm with 12 years of experience organising regular Umrah trips from Tashkent. Every group travels with an experienced group leader.',
  'Samarqand va atrofidagi viloyatlardan ziyorat safarlarini tashkil qiladi. Mehmonxona va transport xizmatlari litsenziyalagan sheriklar orqali.':
    'Organises pilgrimage trips from Samarkand and nearby regions. Hotel and transport services are provided through licensed partners.',
  "Buxorodan eng uzoq tarixga ega firmalardan biri. Har safarda shifokor va qo'shimcha yordam xodimlari bilan boradi.":
    'One of the oldest firms in Bukhara. A doctor and additional support staff join every trip.',
  "Farg'ona vodiysi ziyoratchilari uchun qulay narxdagi safarlar. Katta oilalar uchun alohida sharoitlar mavjud.":
    'Affordable trips for pilgrims from the Fergana Valley. Special arrangements are available for large families.',
  "To'g'ridan-to'g'ri parvozlar bilan qulay va ishonchli umra safarlari. Har bir guruh bilan domla boradi.":
    'Comfortable and reliable Umrah trips with direct flights. A scholar accompanies every group.',
  'Surxondaryo ziyoratchilari uchun yangi firma. Litsenziya hujjatlari tasdiqlash bosqichida.':
    'A new firm for pilgrims from Surkhandarya. Licence documents are under verification.',

  // Scholar names and bios
  'Domla Abdulloh (namuna)': 'Domla Abdulloh (sample)',
  'Domla Rasul (namuna)': 'Domla Rasul (sample)',
  'Domla Ubaydulloh (namuna)': 'Domla Ubaydulloh (sample)',
  'Domla Yusuf (namuna)': 'Domla Yusuf (sample)',
  "25 yillik ta'lim tajribasi, arab tili ustasi. Guruhlar bilan Makkada qo'shimcha saboqlar o'tadi.":
    '25 years of teaching experience and a master of Arabic. Holds extra lessons with groups in Makkah.',
  "Shariat asoslari bo'yicha ma'ruzachi. Ziyorat joylari tarixi bo'yicha muntazam ma'lumot beradi.":
    'Lecturer on the fundamentals of Sharia. Regularly shares the history of the pilgrimage sites.',
  "Farg'ona vodiysida taniqli ustoz. Yosh ziyoratchilar uchun alohida darslar tashkil qiladi.":
    'A well-known teacher in the Fergana Valley. Organises separate classes for young pilgrims.',
  "Hajj va umra manasiklari bo'yicha mutaxassis. Har bir marosimni bosqichma-bosqich tushuntiradi.":
    'A specialist in Hajj and Umrah rites. Explains each ritual step by step.',

  // Reviews
  'Hammasi rasmiy va tushunarli. Mehmonxona Haromasga yaqin edi.':
    'Everything was official and clear. The hotel was close to the Haram.',
  'Guruh rahbari doim yordam berdi. Rahmat!':
    'The group leader was always helpful. Thank you!',
  'Parvoz va transfer vaqtida. Firmaga ishonch bildiraman.':
    'The flight and transfer were on time. I trust this firm.',

  // Tariff levels
  Ekonom: 'Economy',
  Standart: 'Standard',
  Premium: 'Premium',
  VIP: 'VIP',

  // Tariff content
  'Aviachipta (to‘g‘ri parvoz)': 'Air ticket (direct flight)',
  'Umra vizasi': 'Umrah visa',
  'Sug‘urta': 'Insurance',
  'Transfer (Jidda — Makka — Madina)': 'Transfer (Jeddah — Makkah — Madinah)',
  'Gid xizmati': 'Guide service',
  'Kechki ovqat': 'Dinner',
  'Qo‘shimcha ekskursiyalar': 'Extra excursions',
  'Ziyorat joylariga tashriflar': 'Visits to pilgrimage sites',
  'Shaxsiy xarajatlar': 'Personal expenses',
  Nonushta: 'Breakfast',
  'Yarim pansion': 'Half board',
  'To‘liq pansion': 'Full board',
  '4 kishilik': 'Quad (4 people)',
  '3 kishilik': 'Triple (3 people)',
  '2-3 kishilik': 'Double or triple',
  '2 kishilik': 'Double (2 people)',

  // Custom package wishes
  'Tekerlekli stul yordami': 'Wheelchair assistance',
  'Oilaviy xona': 'Family room',
  'Domla bilan borish': 'Travel with a scholar',
};

const content: Record<Exclude<Lang, 'uz'>, Record<string, string>> = { ru, en };

export function contentTranslator(lang: Lang) {
  return (text: string): string => {
    if (lang === 'uz') return text;
    const translated = content[lang][text];
    if (translated) return translated;
    // Content strings marked "(namuna)" still need a readable suffix.
    return text.replace(/\(namuna\)/g, lang === 'ru' ? '(пример)' : '(sample)');
  };
}
