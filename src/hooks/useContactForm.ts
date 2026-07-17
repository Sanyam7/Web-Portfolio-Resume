import { useState, type FormEvent } from 'react';
import { CONTACT_ENDPOINT } from '@/constants';
import { profile } from '@/data/profile';

export interface ContactFields {
  name: string;
  email: string;
  message: string;
}

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emptyFields: ContactFields = { name: '', email: '', message: '' };

/**
 * Manages contact-form state, client-side validation, and submission.
 * Posts to `VITE_CONTACT_ENDPOINT` when configured; otherwise opens a mailto:
 * draft so the form always does something useful.
 */
export function useContactForm() {
  const [fields, setFields] = useState<ContactFields>(emptyFields);
  const [errors, setErrors] = useState<Partial<ContactFields>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const setField = (key: keyof ContactFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<ContactFields> = {};
    if (fields.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!EMAIL_RE.test(fields.email)) next.email = 'Please enter a valid email address.';
    if (fields.message.trim().length < 10) next.message = 'Message should be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    try {
      if (CONTACT_ENDPOINT) {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(fields),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      } else {
        // Fallback: open the user's mail client with a prefilled draft.
        const subject = encodeURIComponent(`Portfolio enquiry from ${fields.name}`);
        const body = encodeURIComponent(`${fields.message}\n\n— ${fields.name} (${fields.email})`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      }
      setStatus('success');
      setFields(emptyFields);
    } catch {
      setStatus('error');
    }
  };

  const reset = () => setStatus('idle');

  return { fields, errors, status, setField, submit, reset };
}
