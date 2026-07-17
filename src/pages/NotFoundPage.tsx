import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { Seo } from '@/components/common/Seo';
import { Container } from '@/components/ui/Container';

/** Friendly 404 fallback that keeps the site's visual language. */
export function NotFoundPage() {
  return (
    <>
      <Seo title="Page not found — Sanyam Chandak" description="This page could not be found." path="/404" />
      <Container className="flex min-h-screen flex-col items-center justify-center py-24 text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-accent-soft">Error 404</p>
        <h1 className="mt-4 font-display text-display-lg font-bold text-content">
          This route returned no content
        </h1>
        <p className="mt-4 max-w-md text-content-muted">
          The page you were looking for doesn&apos;t exist or has moved. Let&apos;s get you back to
          the main profile.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-accent-gradient px-7 text-sm font-medium text-white shadow-glow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
        >
          <Home size={18} /> Back to home
        </Link>
      </Container>
    </>
  );
}
