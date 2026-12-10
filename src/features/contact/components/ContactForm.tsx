import { useState, type FormEvent } from 'react';
import { AlertCircle, ExternalLink, Mail, Send } from 'lucide-react';
import { NeonButton } from '../../../components/ui/NeonButton';
import { CONTACT_INFO } from '../data/contactData';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }
  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please enter at least 10 characters.';
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (mailtoHref) {
      setMailtoHref(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMailtoHref(null);
      return;
    }

    const bodyText = [
      `Name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

    const url = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setErrors({});
    setMailtoHref(url);
    window.location.href = url;
  };

  const inputBaseClass =
    'w-full rounded-lg border bg-[#050919]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="font-mono-code mb-1.5 block text-xs tracking-wider text-slate-300 uppercase"
          >
            Full Name <span className="text-pink-400">*</span>
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
            className={`${inputBaseClass} ${
              errors.fullName
                ? 'border-pink-400/70'
                : 'border-cyan-400/25 hover:border-cyan-400/45'
            }`}
          />
          {errors.fullName ? (
            <p
              id="contact-full-name-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs text-pink-300"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="font-mono-code mb-1.5 block text-xs tracking-wider text-slate-300 uppercase"
          >
            Email Address <span className="text-pink-400">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="recruiter@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={`${inputBaseClass} ${
              errors.email
                ? 'border-pink-400/70'
                : 'border-cyan-400/25 hover:border-cyan-400/45'
            }`}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1 text-xs text-pink-300"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="font-mono-code mb-1.5 block text-xs tracking-wider text-slate-300 uppercase"
        >
          Subject <span className="text-pink-400">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          placeholder="Interview opportunity / Project discussion"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          className={`${inputBaseClass} ${
            errors.subject
              ? 'border-pink-400/70'
              : 'border-cyan-400/25 hover:border-cyan-400/45'
          }`}
        />
        {errors.subject ? (
          <p
            id="contact-subject-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1 text-xs text-pink-300"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.subject}</span>
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="font-mono-code mb-1.5 block text-xs tracking-wider text-slate-300 uppercase"
        >
          Message <span className="text-pink-400">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Share role details, timeline, or how we can collaborate..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`${inputBaseClass} resize-y ${
            errors.message
              ? 'border-pink-400/70'
              : 'border-cyan-400/25 hover:border-cyan-400/45'
          }`}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 flex items-center gap-1 text-xs text-pink-300"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <NeonButton type="submit" variant="primary" className="w-full sm:w-auto">
          <Send className="h-4 w-4" />
          <span>Compose in Email App</span>
        </NeonButton>

        <span className="font-mono-code text-[11px] text-slate-400">
          Direct mailto fallback &middot; No backend server required
        </span>
      </div>

      {mailtoHref ? (
        <div
          role="status"
          className="rounded-lg border border-cyan-400/40 bg-cyan-400/10 p-4 text-xs leading-relaxed text-cyan-100"
        >
          <p className="font-semibold text-cyan-200">
            Email draft prepared for {CONTACT_INFO.email}
          </p>
          <p className="mt-1 text-slate-200">
            This portfolio uses a direct <code className="text-cyan-200">mailto:</code> link instead
            of a backend form service. If your mail client did not open automatically, click below:
          </p>
          <a
            href={mailtoHref}
            className="font-mono-code mt-2.5 inline-flex items-center gap-1.5 rounded border border-cyan-400/40 bg-cyan-400/15 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:bg-cyan-400/25"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Open Prefilled Email</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      ) : null}
    </form>
  );
}
