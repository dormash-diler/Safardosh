import type { ReactNode } from 'react';
import { formatDateDots } from '@/lib/pricing/config';

interface DateFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** `dark` matches the glass form on the home hero. */
  variant?: 'light' | 'dark';
  /** Optional icon shown before the date. */
  leading?: ReactNode;
  className?: string;
  /** Extra classes for the visible box (for example `h-14`). */
  fieldClassName?: string;
}

/**
 * Native date picker with a fixed DD.MM.YYYY label.
 * iOS renders the native text in the device language and at a larger size
 * (for example "15 янв. 2027 г."), so the real input stays transparent on
 * top of our own formatted text.
 */
export function DateField({
  id,
  value,
  onChange,
  variant = 'light',
  leading,
  className = '',
  fieldClassName = '',
}: DateFieldProps) {
  const dark = variant === 'dark';
  return (
    <div className={`relative ${className}`}>
      <input
        id={id}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
      />
      <div
        aria-hidden="true"
        className={`${
          dark ? 'field-dark' : 'field'
        } flex items-center focus-within:ring-2 focus-within:ring-gold-400 focus-within:ring-offset-2 ${leading ? 'pl-9' : ''} ${fieldClassName} pointer-events-none`}
      >
        {formatDateDots(value)}
      </div>
      {leading && (
        <span className="pointer-events-none absolute left-3 top-1/2 z-20 -translate-y-1/2">
          {leading}
        </span>
      )}
    </div>
  );
}
