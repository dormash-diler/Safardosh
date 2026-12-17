import type { PlanFields } from '@/store/planStore';

/** Compact, URL-safe plan payload used for sharing and tariff hand-off. */
export function encodePlan(plan: Partial<PlanFields>): string {
  const json = JSON.stringify(plan);
  return btoa(encodeURIComponent(json)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodePlan(value: string): Partial<PlanFields> | null {
  try {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(atob(normalized));
    const parsed = JSON.parse(json) as Partial<PlanFields>;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function planShareUrl(plan: Partial<PlanFields>): string {
  return `${window.location.origin}/oz-tarifim?plan=${encodePlan(plan)}`;
}
