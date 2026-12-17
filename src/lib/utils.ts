export function todayDate(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function parseDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function diffDays(iso: string): number {
  const target = parseDate(iso);
  const t = target.getTime() - todayDate().getTime();
  return Math.round(t / 86400000);
}

export function monthYearLabel(iso: string, lang: 'uz' | 'ru' | 'en'): string {
  const d = parseDate(iso);
  const locale = lang === 'uz' ? 'uz-UZ' : lang === 'ru' ? 'ru-RU' : 'en-GB';
  try {
    const month = new Intl.DateTimeFormat(locale, { month: 'long' }).format(d);
    return `${month} ${d.getFullYear()}`;
  } catch {
    return String(d.getFullYear());
  }
}

export function dayNumber(iso: string): string {
  return String(parseDate(iso).getDate()).padStart(2, '0');
}

export function formatDateDDMMYYYY(iso: string): string {
  const d = parseDate(iso);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}.${mm}.${d.getFullYear()}`;
}

export type CountdownTone = 'urgent' | 'soon' | 'later';

export interface Countdown {
  label: string;
  tone: CountdownTone;
  days: number;
}

export function countdown(iso: string, lang: 'uz' | 'ru' | 'en'): Countdown {
  const days = diffDays(iso);
  if (days <= 0)
    return {
      label: lang === 'uz' ? 'Bugun' : lang === 'ru' ? 'Сегодня' : 'Today',
      tone: 'urgent',
      days,
    };
  if (days === 1)
    return {
      label: lang === 'uz' ? 'Ertaga' : lang === 'ru' ? 'Завтра' : 'Tomorrow',
      tone: 'urgent',
      days,
    };
  if (days < 7)
    return {
      label:
        lang === 'uz'
          ? `${days} kundan keyin`
          : lang === 'ru'
            ? `Через ${days} дн.`
            : `In ${days} days`,
      tone: 'soon',
      days,
    };
  const weeks = Math.floor(days / 7);
  return {
    label:
      lang === 'uz'
        ? `${weeks} haftadan keyin`
        : lang === 'ru'
          ? `Через ${weeks} нед.`
          : `In ${weeks} week${weeks > 1 ? 's' : ''}`,
    tone: 'later',
    days,
  };
}

export function formatPrice(usd: number): string {
  return `${usd.toLocaleString('ru-RU')} $`;
}

export function initials(name: string): string {
  return name
    .replace(/\(namuna\)/gi, '')
    .replace(/domla/gi, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}
