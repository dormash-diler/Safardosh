import { ExternalLink } from 'lucide-react';

/** Outbound link to an official seller. Uses placeholder URLs in the mock data. */
export function PersonalLink({
  href,
  label,
  tone = 'light',
}: {
  href: string;
  label: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[36px] items-center gap-1 rounded-full px-2.5 text-[10px] font-extrabold uppercase tracking-wider transition-colors ${
        tone === 'dark'
          ? 'text-gold-150 hover:bg-white/10'
          : 'text-gold-700 hover:bg-gold-50'
      }`}
    >
      {label}
      <ExternalLink className="h-3 w-3" />
    </a>
  );
}
