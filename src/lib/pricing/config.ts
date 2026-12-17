import { tr } from '@/lib/tr';

export type Currency = 'USD' | 'UZS';

/** Placeholder rate — replace with a live rate from the backend later. */
export const USD_TO_UZS = 12650;

export function formatMoney(usd: number, currency: Currency = 'USD'): string {
  if (currency === 'UZS') {
    const value = Math.round((usd * USD_TO_UZS) / 1000) * 1000;
    return `${value.toLocaleString('ru-RU')} ${tr('soʻm')}`;
  }
  return `${Math.round(usd).toLocaleString('ru-RU')} $`;
}

/** 2026-11-20 → 20.11.2026 */
export function formatDateDots(iso: string): string {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-');
  return `${d}.${m}.${y}`;
}

export function isoDate(date: Date): string {
  const d = new Date(date);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function nightsBetween(from: string, to: string): number {
  if (!from || !to) return 0;
  const a = new Date(`${from}T00:00:00`).getTime();
  const b = new Date(`${to}T00:00:00`).getTime();
  return Math.max(0, Math.round((b - a) / 86400000));
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} ${tr('soat')} ${m} ${tr('daq')}`;
}
