import { motion } from 'framer-motion';
import { ArrowDown, FileDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { fadeUp, staggerContainer } from '@/animations/variants';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ArchitectureBackground } from './ArchitectureBackground';
import { RotatingText } from './RotatingText';
import { CodeCard } from './CodeCard';

/** Landing hero: identity, rotating role, CTAs, and a decorative service snippet. */
export function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <ArchitectureBackground />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Copy */}
          <motion.div variants={staggerContainer(0.12)} initial="hidden" animate="visible">
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3 py-1.5 text-xs font-medium text-content-muted backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
              </span>
              Available for backend &amp; full-stack roles
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="mt-6 font-display text-display-xl font-bold text-content"
            >
              {profile.name}
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="mt-3 flex min-h-[2.2rem] items-center font-display text-xl font-medium text-content-muted sm:text-2xl"
            >
              <RotatingText words={profile.roles} className="text-gradient" />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-relaxed text-content-muted sm:text-lg"
            >
              I build scalable Spring Boot REST services over layered and microservice-oriented
              architectures — with a focus on clean code, query optimization, and secure APIs.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-5 flex items-center gap-2 text-sm text-content-subtle">
              <MapPin size={15} />
              {profile.location}
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-3">
              <Button as="a" href={profile.resumeUrl} download icon={<FileDown size={18} />}>
                Download Resume
              </Button>
              <Button variant="secondary" onClick={() => scrollTo('contact')} icon={<Mail size={18} />}>
                Contact Me
              </Button>
            </motion.div>

            {/* Social row */}
            <motion.div variants={fadeUp} className="mt-6 flex items-center gap-2">
              {[
                { label: 'GitHub', href: 'https://github.com/Sanyam7', icon: Github },
                { label: 'LinkedIn', href: 'https://linkedin.com/in/sanyam-chandak', icon: Linkedin },
                { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
              ].map(({ label, href, icon: Icon }) => (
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
            </motion.div>
          </motion.div>

          {/* Visual */}
          <div className="hidden justify-center lg:flex">
            <CodeCard />
          </div>
        </div>
      </Container>

      {/* Scroll cue */}
      <motion.button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-content-subtle transition-colors hover:text-accent-soft sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </motion.button>
    </section>
  );
}
