import { profile } from '@/data/profile';
import { navItems } from '@/data/navigation';
import { Container } from '@/components/ui/Container';

/** Minimal, professional footer with navigation, socials, and a copyright line. */
export function Footer() {
  const year = new Date().getFullYear();

  const handleNavClick = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t border-border bg-bg-secondary/50">
      <Container className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-gradient font-display text-sm font-bold text-white">
                SC
              </span>
              <span className="font-display text-base font-semibold text-content">
                {profile.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-content-muted">
              {profile.title} building scalable Spring Boot services. Open to backend and
              full-stack engineering roles.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2 sm:grid-cols-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-left text-sm text-content-muted transition-colors hover:text-accent-soft"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-content-subtle">
              Connect
            </span>
            <div className="flex gap-2">
              {profile.socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-strong bg-surface/60 text-content-muted transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-soft"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-content-subtle sm:flex-row">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.</p>
        </div>
      </Container>
    </footer>
  );
}
