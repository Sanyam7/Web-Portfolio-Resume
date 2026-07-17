import { motion } from 'framer-motion';
import { Layers, ShieldCheck, Gauge, Users } from 'lucide-react';
import { profile } from '@/data/profile';
import { stats } from '@/data/stats';
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';

const strengths = [
  {
    icon: Layers,
    title: 'Clean, layered architecture',
    body: 'Controller–Service–Repository boundaries, DTO-based design, and SOLID principles that keep services easy to reason about and extend.',
  },
  {
    icon: Gauge,
    title: 'Performance-minded',
    body: 'Indexing, query tuning, N+1 resolution, and pagination — repeatedly delivering 18–25% latency reductions on real endpoints.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by default',
    body: 'JWT authentication, Spring Security, and role-based access control designed into services from the start, not bolted on.',
  },
  {
    icon: Users,
    title: 'Collaborative & review-driven',
    body: 'Leading a backend team, enforcing code-review standards through pull requests, and shipping across disciplined Agile sprints.',
  },
];

/** About: professional summary, engineering philosophy, strengths, and metrics. */
export function About() {
  return (
    <Section id="about" aria-label="About">
      <SectionHeading
        eyebrow="01 — About"
        title="Engineering backends that stay fast, secure, and maintainable"
        description="A concise view of how I work and what I bring to a team."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Narrative */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-5 text-base leading-relaxed text-content-muted"
        >
          <motion.p variants={fadeUp}>{profile.summary}</motion.p>
          <motion.p variants={fadeUp}>
            My engineering philosophy is simple: write code that the next developer — including
            future me — can read, test, and change with confidence. I favor explicit boundaries,
            small focused components, and measurable improvements over cleverness.
          </motion.p>
          <motion.p variants={fadeUp}>
            Across enterprise consulting at Accenture and product engineering at ELMA, I have
            shipped, tuned, and led work on production Spring Boot services — and I care as much
            about the review process and the data model as I do about the feature itself.
          </motion.p>
        </motion.div>

        {/* Strength cards */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-4 sm:grid-cols-2"
        >
          {strengths.map(({ icon: Icon, title, body }) => (
            <motion.div key={title} variants={fadeUp}>
              <Card interactive className="h-full p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent-soft">
                  <Icon size={18} />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold text-content">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-content-muted">{body}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Stats band */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface/40 p-6 backdrop-blur-sm lg:grid-cols-4"
      >
        {stats.map(({ value, prefix, suffix, label, icon: Icon }) => (
          <motion.div key={label} variants={fadeUp} className="flex flex-col gap-1">
            <span className="inline-flex items-center gap-2 text-accent-soft">
              <Icon size={18} />
            </span>
            <span className="font-display text-3xl font-bold text-content sm:text-4xl">
              <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
            </span>
            <span className="text-sm leading-snug text-content-muted">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
