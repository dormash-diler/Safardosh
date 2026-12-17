import { tr } from "@/lib/tr";
import { Info } from 'lucide-react';
import { PRICE_UPDATED_AT } from '@/data/umrah';
import { formatDateDots } from '@/lib/pricing/config';
export function PriceNote({
  className = '',
  tone = 'light',
  compact = false
}: {
  className?: string;
  tone?: 'light' | 'dark';
  compact?: boolean;
}) {
  return <p className={`flex items-center gap-1 text-[10px] leading-tight ${tone === 'dark' ? 'text-sand-200/60' : 'text-ink-400'} ${className}`}>
      <Info className="h-3 w-3 shrink-0" />{tr("Narxlar yangilangan:")}{formatDateDots(PRICE_UPDATED_AT)}
      {compact ? null : tr(" · narxlar taxminiy")}
    </p>;
}