import { trList } from '@/lib/tr';

export interface QA {
  q: string;
  a: string;
}

export const FAQ_ITEMS: QA[] = trList([
  {
    q: 'Safardosh nima qiladi?',
    a: 'Safardosh — mustaqil umra safariga tayyorlanayotganlar uchun bepul yoʻriqnoma va narx solishtirish rejalashtiruvchisi. U reys, mehmonxona va qoʻshimcha xarajatlarning taxminiy narxlarini bir joyda koʻrsatadi va oʻz tarifingizni yigʻishga yordam beradi.',
  },
  {
    q: 'Safardosh chipta yoki mehmonxona sotadimi?',
    a: 'Yoʻq. Safardosh umra tashkil qilmaydi, chipta yoki mehmonxona sotmaydi va hech qanday toʻlov qabul qilmaydi. Barcha xaridlar rasmiy sotuvchilar — aviakompaniyalar, mehmonxonalar va litsenziyali operatorlar orqali amalga oshiriladi.',
  },
  {
    q: 'Narxlar qanchalik aniq?',
    a: 'Narxlar taxminiy va namunaviy maʼlumotlarga asoslangan. Har bir narx bloki yonida oxirgi yangilanish sanasi koʻrsatiladi. Yakuniy narxni har doim rasmiy sotuvchining saytida tekshiring.',
  },
  {
    q: 'Umra uchun rasmiy roʻyxatdan oʻtish shartmi?',
    a: 'Ha. Umra uchun Yagona Haj va Umra portalida roʻyxatdan oʻtish talablarini tekshiring. Yoʻriqnoma boʻlimida bosqichma-bosqich roʻyxat va rasmiy havolalar keltirilgan.',
  },
  {
    q: 'Rejamni keyinroq davom ettirsam boʻladimi?',
    a: 'Ha. Reja tuzish bosqichlari brauzeringizda saqlanadi, shuningdek “Rejani saqlash” tugmasi bilan istalgan vaqtda qoʻlda saqlashingiz mumkin. Rejani PDF sifatida chop etish yoki havola orqali ulashish ham mumkin.',
  },
  {
    q: 'Menga tayyor paket kerak boʻlsa nima qilaman?',
    a: 'Litsenziyali firmalar sahifasida tasdiqlangan operatorlar roʻyxati bor. Firmani tekshir boʻlimida litsenziya raqamini qidirib, holatini koʻrishingiz mumkin. Shartnoma va toʻlov bevosita operator bilan amalga oshiriladi.',
  },
  {
    q: 'Firibgarlikdan qanday saqlanaman?',
    a: 'Faqat litsenziyali operatorlar bilan ishlang, litsenziya raqamini tekshiring, shaxsiy kartaga pul oʻtkazmang va har doim rasmiy shartnoma hamda chek oling. Shubhali holatlar haqida “Firmani tekshir” sahifasidagi shakl orqali xabar bering.',
  },
  {
    q: 'Bolalar uchun narx qanday hisoblanadi?',
    a: 'Reja tuzishda bolalar soni kiritiladi va xona joylari umumiy hisoblanadi. Mehmonxona narxi xona uchun hisoblanadi, shuning uchun bolalar soni xonalar soniga taʼsir qiladi. Aniq shartlar mehmonxona siyosatiga bogʻliq.',
  },
], ['q', 'a']);
