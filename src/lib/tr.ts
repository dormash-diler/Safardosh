import type { Lang } from '@/lib/i18n';
import { RU, EN } from '@/lib/trDict';

let currentLang: Lang = 'uz';

export function setTrLang(lang: Lang) {
  currentLang = lang;
}

export function getTrLang(): Lang {
  return currentLang;
}

/**
 * Translate an Uzbek source string.
 * `tr()` is called during render; the app re-renders the tree when the
 * language changes, so the result follows the selected language.
 */
export function tr(text: string): string {
  if (currentLang === 'uz' || !text) return text;
  const dict = currentLang === 'ru' ? RU : EN;
  const hit = dict[text] ?? dict[text.trim()];
  if (hit !== undefined) return hit;
  // Sample data marks fictional items with "(namuna)".
  return text.replace(/\(namuna\)/g, currentLang === 'ru' ? '(пример)' : '(sample)');
}

/**
 * Turn the listed text fields of a data object into getters that translate on
 * read. Keeps mock data in one language while the UI switches language live.
 */
export function trItem<T extends object>(item: T, keys: readonly (keyof T)[]): T {
  for (const key of keys) {
    const raw = item[key];
    if (typeof raw !== 'string') continue;
    Object.defineProperty(item, key, {
      enumerable: true,
      configurable: true,
      get: () => tr(raw as string),
    });
  }
  return item;
}

export function trList<T extends object>(list: T[], keys: readonly (keyof T)[]): T[] {
  return list.map((item) => trItem(item, keys));
}
