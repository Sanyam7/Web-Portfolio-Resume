import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EducationTimeline } from './EducationTimeline';
import { CertificationGrid } from '@/components/certifications/CertificationGrid';
import { Highlights } from '@/components/achievements/Highlights';

/**
 * Combined credentials section: education, certifications, and career
 * highlights, mapped to the single `education` nav anchor.
 */
export function Education() {
  return (
    <Section id="education" aria-label="Education, certifications and achievements">
      <SectionHeading
        eyebrow="06 — Credentials"
        title="Education, certifications & career highlights"
        description="The academic foundation, verified certifications, and the wins that summarize my impact."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div className="space-y-10">
          <div>
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-content-subtle">
              Education
            </h3>
            <EducationTimeline />
          </div>
          <div>
            <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-content-subtle">
              Certifications
            </h3>
            <CertificationGrid />
          </div>
        </div>

        <div>
          <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-content-subtle">
            Career Highlights
          </h3>
          <Highlights />
        </div>
      </div>
    </Section>
  );
}
