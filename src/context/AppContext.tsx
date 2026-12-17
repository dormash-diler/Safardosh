import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { Lang } from '@/lib/i18n';
import { translator } from '@/lib/i18n';
import { contentTranslator } from '@/lib/content';
import { setTrLang } from '@/lib/tr';

interface AppContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  tc: (text: string) => string;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_KEY = 'safardosh_lang';

function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    if (stored === 'ru' || stored === 'en' || stored === 'uz') return stored;
  } catch {
    // storage can be blocked
  }
  return 'uz';
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  // Keep the module-level translator in sync before children render.
  setTrLang(lang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const t = useMemo(() => translator(lang), [lang]);
  const tc = useMemo(() => contentTranslator(lang), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t, tc }),
    [lang, t, tc],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
