import { motion } from 'framer-motion';
import { FileDown } from 'lucide-react';
import { profile } from '@/data/profile';
import { fadeUp, staggerContainer, viewportOnce } from '@/animations/variants';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactForm } from './ContactForm';

/** Contact: direct channels, resume download, and a working message form. */
export function Contact() {
  return (
    <Section id="contact" aria-label="Contact" className="bg-bg-secondary/30">
      <SectionHeading
        eyebrow="07 — Contact"
        title="Let's build something reliable together"
        description="Open to backend and full-stack roles. Reach out through any channel below or send a message directly."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Channels */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-3"
        >
          {profile.socials.map(({ label, href, handle, icon: Icon }) => (
            <motion.a
              key={label}
              variants={fadeUp}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
              className="group flex items-center gap-4 rounded-xl border border-border bg-surface/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/25 bg-accent/10 text-accent-soft transition-transform duration-300 group-hover:scale-110">
                <Icon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wider text-content-subtle">
                  {label}
                </span>
                <span className="block truncate text-sm font-medium text-content">{handle}</span>
              </span>
            </motion.a>
          ))}

          <motion.a
            variants={fadeUp}
            href={profile.resumeUrl}
            download
            className="group flex items-center gap-4 rounded-xl border border-accent/30 bg-accent/10 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-gradient text-white transition-transform duration-300 group-hover:scale-110">
              <FileDown size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs uppercase tracking-wider text-content-subtle">
                Resume
              </span>
              <span className="block truncate text-sm font-medium text-content">
                Download PDF résumé
              </span>
            </span>
          </motion.a>
        </motion.div>

        {/* Form */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="card-surface p-6 sm:p-8"
        >
          <ContactForm />
        </motion.div>
      </div>
    </Section>
  );
}
