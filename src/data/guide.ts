import { trList } from '@/lib/tr';

export interface GuideStep {
  id: string;
  title: string;
  summary: string;
  body: string;
  linkLabel: string;
  linkUrl: string;
  tip?: string;
}

/** Official-seller links are placeholders until the backend supplies live URLs. */
export const GUIDE_STEPS: GuideStep[] = trList([
  {
    id: 'portal',
    title: 'Yagona Haj va Umra portalida roʻyxatdan oʻtish',
    summary: 'Umra uchun rasmiy roʻyxat — birinchi va majburiy qadam',
    body:
      'Umra safariga chiqishdan oldin Yagona Haj va Umra portalida shaxsiy kabinet ochib, roʻyxatdan oʻtishingiz kerak. Portal orqali navbat, kvota va rasmiy toʻlovlar koʻrsatiladi. Sayyohlik agentligi sizga faqat yordamchi boʻlishi mumkin, roʻyxat esa sizning nomingizda boʻladi.',
    linkLabel: 'haj-umra.gov.uz',
    linkUrl: 'https://haj-umra.gov.uz',
    tip: 'Roʻyxatdan oʻtishda pasport maʼlumotlari pasportdagi yozuv bilan aynan bir xil boʻlishi shart.',
  },
  {
    id: 'visa',
    title: 'Umra vizasi',
    summary: 'Portal tasdiqlagandan keyin viza rasmiylashtiriladi',
    body:
      'Umra vizasi elektron tarzda rasmiylashtiriladi va pasport amal qilish muddati kamida 6 oy boʻlishi kerak. Viza turi va muddatini rasmiy portal yoki vakolatli operator orqali tekshiring. Safardosh viza bermaydi va viza uchun toʻlov qabul qilmaydi.',
    linkLabel: 'Viza maʼlumotlari (rasmiy)',
    linkUrl: 'https://haj-umra.gov.uz',
  },
  {
    id: 'ticket',
    title: 'Chipta (aviachipta)',
    summary: 'Reysni tanlang va chiptani faqat rasmiy sotuvchidan oling',
    body:
      'Reja tuzish boʻlimida taxminiy narxlarni solishtirib, oʻzingizga mos reysni tanlang. Chiptani aviakompaniya saytida yoki vakolatli agentlikda sotingizda, narx va bagaj shartlarini yakuniy tasdiqlang. Safardosh chipta sotmaydi.',
    linkLabel: 'Aviakompaniya saytlari (namuna)',
    linkUrl: 'https://example.com/avia',
    tip: 'Qaytish sanasi ochiq chipta (open ticket) boʻlsa, viza muddatiga mos kelishini tekshiring.',
  },
  {
    id: 'hotel',
    title: 'Mehmonxona',
    summary: 'Haram va Masjid Nabaviyga masofani tekshiring',
    body:
      'Mehmonxonani tanlashda narx bilan birga Haramgacha masofani va xona turini solishtiring. Bron qilishdan oldin bekor qilish shartlari va toʻlov usulini yozma ravishda tasdiqlang. Safardosh faqat taxminiy narxlarni koʻrsatadi.',
    linkLabel: 'Bronlash saytlari (namuna)',
    linkUrl: 'https://example.com/hotels',
  },
  {
    id: 'insurance',
    title: 'Sugʻurta va tibbiy koʻrik',
    summary: 'Sayohat sugʻurtasi va sogʻliq holati',
    body:
      'Sayohat davri uchun tibbiy sugʻurta olish tavsiya etiladi. Ayrim hollarda viza talab qiladigan tibbiy koʻrikdan oʻtish kerak boʻladi. Sugʻurta polisining amal qilish muddati safar sanalarini qoplashiga ishonch hosil qiling.',
    linkLabel: 'Sugʻurta haqida (rasmiy)',
    linkUrl: 'https://haj-umra.gov.uz',
  },
  {
    id: 'nusuk',
    title: 'Nusuk orqali ruxsatnomalar',
    summary: 'Rawda ziyorati va ayrim joylar uchun ruxsat',
    body:
      'Saudiya Arabistonida Rawda ziyorati va ayrim ziyorat joylariga kirish uchun Nusuk tizimida oldindan ruxsat olinadi. Ruxsatnomalar bepul yoki belgilangan tarifda boʻladi va vaqt boʻyicha cheklanadi. Safar oldidan tizimda roʻyxatdan oʻtib, vaqtni band qiling.',
    linkLabel: 'nusuk.sa',
    linkUrl: 'https://www.nusuk.sa',
  },
  {
    id: 'documents',
    title: 'Hujjatlar (pasport, rasm)',
    summary: 'Asl va nusxalarni oldindan tayyorlang',
    body:
      'Pasport (kamida 6 oy amal qiladigan), rangli foto, viza nusxasi, chipta va mehmonxona broni nusxalarini ham qogʻozda, ham telefonda saqlang. Hujjatlarni alohida papkada olib yurish tekshiruvlarda vaqtni tejaydi.',
    linkLabel: 'Talablar roʻyxati (rasmiy)',
    linkUrl: 'https://haj-umra.gov.uz',
  },
  {
    id: 'return',
    title: 'Qaytish chiptasi va viza muddati',
    summary: 'Safar oxiri ham rejaga kirishi kerak',
    body:
      'Qaytish chiptasi viza amal qilish muddatidan kech boʻlmasligi kerak. Qaytishdan oldin reys vaqtini qayta tekshiring va aeroportga yetib borish uchun zaxira vaqt qoldiring. Viza muddatidan oshib ketish jarima va kirish taqiqiga olib kelishi mumkin.',
    linkLabel: 'Viza muddati (rasmiy)',
    linkUrl: 'https://haj-umra.gov.uz',
  },
], ['title', 'summary', 'body', 'linkLabel', 'tip']);
