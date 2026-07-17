import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { BackToTop } from '@/components/layout/BackToTop';
import { CursorGlow } from '@/components/layout/CursorGlow';

/** Shared chrome around every route: nav, footer, and global overlays. */
export function RootLayout() {
  return (
    <>
      {/* Skip link for keyboard + screen-reader users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <CursorGlow />
      <Navbar />

      <main id="main">
        <Outlet />
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
