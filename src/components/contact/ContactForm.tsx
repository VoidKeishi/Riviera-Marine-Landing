'use client';

import { useState, type FormEvent } from 'react';

// Fields per CONTENT.md (riviera-marine.com — Contact): Name · Email · Message,
// submit "Send". Submission is mocked until a form service is wired
// (Formspree / Resend — see TODO.md).
interface FormData {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const initialFormData: FormData = {
  name: '',
  email: '',
  message: '',
};

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const inputBase = [
  'w-full rounded-none border bg-white px-4 py-3.5',
  'text-base font-sans text-[var(--color-text-body)]',
  'placeholder:text-[var(--color-text-muted)]',
  'focus:outline-none focus:ring-2 focus:ring-navy focus:ring-offset-2',
  'transition-colors duration-200',
].join(' ');

const inputNormal = `${inputBase} border-hairline`;
const inputError = `${inputBase} border-red-500`;

const labelStyles =
  'block text-sm font-sans font-medium text-[var(--color-text-body)] mb-1.5';

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setErrors({});

    // Mock submit — replace with a real form service (see TODO.md).
    setTimeout(() => {
      setStatus('success');
      setFormData(initialFormData);
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="rounded-none border border-emerald-200 bg-emerald-50 p-8 text-center">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-6 w-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="font-sans text-lg font-bold text-emerald-900">
          Thank you for your enquiry
        </h3>
        <p className="mt-2 text-sm font-sans text-emerald-700">
          We&apos;ll be in touch as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 text-sm font-sans font-semibold text-navy underline underline-offset-4 decoration-navy/30 hover:decoration-navy"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {status === 'error' && (
        <div className="rounded-none border border-red-200 bg-red-50 p-4">
          <p className="text-sm font-sans text-red-700">
            Something went wrong. Please try again or email us directly.
          </p>
        </div>
      )}

      <div>
        <label htmlFor="name" className={labelStyles}>
          Name <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          type="text"
          aria-required="true"
          value={formData.name}
          onChange={(e) => updateField('name', e.target.value)}
          placeholder="Your name"
          className={errors.name ? inputError : inputNormal}
        />
        {errors.name && (
          <p className="mt-1.5 text-sm font-sans text-red-500">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelStyles}>
          Email <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          aria-required="true"
          value={formData.email}
          onChange={(e) => updateField('email', e.target.value)}
          placeholder="you@company.com"
          className={errors.email ? inputError : inputNormal}
        />
        {errors.email && (
          <p className="mt-1.5 text-sm font-sans text-red-500">{errors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelStyles}>
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          aria-required="true"
          rows={5}
          value={formData.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder="Tell us about your enquiry..."
          className={`${errors.message ? inputError : inputNormal} resize-none`}
        />
        {errors.message && (
          <p className="mt-1.5 text-sm font-sans text-red-500">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className={[
          'inline-flex items-center justify-center',
          'rounded-none px-8 py-3.5',
          'text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.12em] text-ivory',
          'bg-navy hover:bg-navy-soft',
          'shadow-[0_4px_14px_-3px_rgba(7,26,43,0.35)]',
          'active:scale-[0.98]',
          'transition-all duration-[var(--duration-base)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2',
          'disabled:opacity-60 disabled:cursor-not-allowed',
        ].join(' ')}
      >
        {status === 'submitting' ? (
          <>
            <svg
              className="-ml-1 mr-2 h-4 w-4 animate-spin text-white"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Sending...
          </>
        ) : (
          'Send'
        )}
      </button>
    </form>
  );
}
