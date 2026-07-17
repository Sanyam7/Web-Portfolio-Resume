import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { useContactForm } from '@/hooks/useContactForm';
import { cn } from '@/utils/cn';

const fieldBase =
  'w-full rounded-xl border bg-bg-secondary/50 px-4 py-3 text-sm text-content placeholder:text-content-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50';

/** Accessible, client-validated contact form. */
export function ContactForm() {
  const { fields, errors, status, setField, submit } = useContactForm();
  const submitting = status === 'submitting';

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-content">
          Name
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          value={fields.name}
          onChange={(e) => setField('name', e.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={cn(fieldBase, errors.name ? 'border-red-400/60' : 'border-border')}
          placeholder="Jane Doe"
        />
        {errors.name && (
          <p id="name-error" className="mt-1.5 text-xs text-red-400">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-content">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={fields.email}
          onChange={(e) => setField('email', e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={cn(fieldBase, errors.email ? 'border-red-400/60' : 'border-border')}
          placeholder="jane@company.com"
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-xs text-red-400">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-content">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          value={fields.message}
          onChange={(e) => setField('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={cn(fieldBase, 'resize-none', errors.message ? 'border-red-400/60' : 'border-border')}
          placeholder="Tell me about the role or project you have in mind…"
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent-gradient px-6 text-sm font-medium text-white shadow-glow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow disabled:pointer-events-none disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send size={18} /> Send message
          </>
        )}
      </button>

      {status === 'success' && (
        <p className="flex items-center gap-2 text-sm text-green-400" role="status">
          <CheckCircle2 size={16} /> Thanks — your message is on its way. I&apos;ll reply soon.
        </p>
      )}
      {status === 'error' && (
        <p className="flex items-center gap-2 text-sm text-red-400" role="alert">
          <AlertCircle size={16} /> Something went wrong. Please email me directly instead.
        </p>
      )}
    </form>
  );
}
