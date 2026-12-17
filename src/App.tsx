import { lazy, Suspense, useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { RouterProvider, useRouter, Link } from '@/lib/router';
import { AppProvider, useApp } from '@/context/AppContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { PlanPage } from '@/pages/PlanPage';
import { ReadyTariffsPage } from '@/pages/ReadyTariffsPage';
import { GuidePage } from '@/pages/GuidePage';
import { CheckFirmPage } from '@/pages/CheckFirmPage';
import { LicensedFirmsPage } from '@/pages/LicensedFirmsPage';
import { FaqPage } from '@/pages/FaqPage';
import { Lantern } from '@/components/decor';

// The intro pulls in the world atlas + d3, so keep it out of the first chunk.
const IntroFlight = lazy(() =>
  import('@/components/IntroFlight').then((m) => ({ default: m.IntroFlight })),
);

function NotFound() {
  const { t } = useApp();
  return (
    <div className="container-page py-24 text-center">
      <Lantern className="mx-auto h-12 w-12" />
      <p className="mt-4 font-serif text-2xl text-ink-900">{t('empty.title')}</p>
      <Link to="/" className="btn-gold mt-6">
        {t('nav.home')}
      </Link>
    </div>
  );
}

function Routes() {
  const { path } = useRouter();
  if (path === '/') return <HomePage />;
  if (path === '/oz-tarifim') return <PlanPage />;
  if (path === '/tayyor-tariflar') return <ReadyTariffsPage />;
  if (path === '/yoriqnoma') return <GuidePage />;
  if (path === '/firmani-tekshir') return <CheckFirmPage />;
  if (path === '/litsenziyali-firmalar') return <LicensedFirmsPage />;
  if (path === '/savol-javob') return <FaqPage />;
  return <NotFound />;
}

/** Re-mounts the page tree when the language changes so every `tr()` call re-runs. */
function Site({ children, revealed }: { children: ReactNode; revealed: boolean }) {
  const { lang } = useApp();
  return (
    <div
      key={lang}
      className="flex min-h-[100dvh] flex-col"
      style={{ opacity: revealed ? 1 : 0, transition: 'opacity 600ms ease' }}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [intro, setIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('safardosh_intro_seen');
    } catch {
      return false;
    }
  });
  const [revealed, setRevealed] = useState(!intro);

  const finishIntro = useCallback(() => setIntro(false), []);
  const revealSite = useCallback(() => setRevealed(true), []);

  return (
    <RouterProvider>
      <AppProvider>
        <Site revealed={revealed}>
          <Header />
          <main className="main-top flex-1">
            <Routes />
          </main>
          <Footer />
        </Site>
        {intro && (
          <Suspense fallback={null}>
            <IntroFlight onFinish={finishIntro} onExitStart={revealSite} />
          </Suspense>
        )}
      </AppProvider>
    </RouterProvider>
  );
}
