import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './ui/SpotlightCard';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    mailtoUrl: string;
    senderName: string;
  } | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      next.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (data.message.trim().length < 10) {
      next.message = 'Please write a message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedState) {
      setSubmittedState(null);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedState(null);
      return;
    }

    const bodyText = `Hi Hit,\n\n${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setSubmittedState({
      mailtoUrl,
      senderName: values.name.trim(),
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[340px] w-[340px] rounded-full bg-[var(--glow-1)] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Have a project in mind? Let's connect."
          description="I'm always interested in discussing development opportunities, innovative projects, and collaborations."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <SpotlightCard className="rounded-2xl p-5" spotlightSize={260}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent-bright)]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email"
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightCard>

            {/* Phone Card */}
            <a href={PROFILE.phoneHref} className="block">
              <SpotlightCard className="rounded-2xl p-5" spotlightSize={260}>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[var(--fg)]">{PROFILE.phone}</p>
                  </div>
                </div>
              </SpotlightCard>
            </a>

            {/* Location Card */}
            <SpotlightCard className="rounded-2xl p-5" spotlightSize={260}>
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent-bright)]">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--fg-muted)]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[var(--fg)]">{PROFILE.location}</p>
                </div>
              </div>
            </SpotlightCard>

            {/* Social Profile Buttons */}
            <div className="grid grid-cols-2 gap-3.5 pt-1">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <SpotlightCard className="rounded-2xl px-4 py-3.5" spotlightSize={200}>
                  <div className="flex items-center justify-between text-sm font-medium text-[var(--fg)]">
                    <span className="inline-flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-[var(--accent-bright)]" />
                      LinkedIn
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </SpotlightCard>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <SpotlightCard className="rounded-2xl px-4 py-3.5" spotlightSize={200}>
                  <div className="flex items-center justify-between text-sm font-medium text-[var(--fg)]">
                    <span className="inline-flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-[var(--fg)]" />
                      GitHub
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </SpotlightCard>
              </a>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="rounded-3xl p-6 sm:p-8" spotlightSize={480}>
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="contact-name"
                    label="Name"
                    placeholder="Your full name"
                    value={values.name}
                    error={errors.name}
                    onChange={(v) => handleChange('name', v)}
                  />
                  <Field
                    id="contact-email"
                    label="Email"
                    type="email"
                    placeholder="you@example.com"
                    value={values.email}
                    error={errors.email}
                    onChange={(v) => handleChange('email', v)}
                  />
                </div>

                <Field
                  id="contact-subject"
                  label="Subject"
                  placeholder="Opportunity, collaboration, or project inquiry"
                  value={values.subject}
                  error={errors.subject}
                  onChange={(v) => handleChange('subject', v)}
                />

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[var(--fg-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell me a bit about the role, project, or how we can work together..."
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full resize-y rounded-xl border bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]/75 transition-colors focus:border-[var(--accent-bright)] focus:outline-none ${
                      errors.message ? 'border-rose-500/70' : 'border-[var(--border)]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Honest Backend Configuration Notice after valid submit */}
                {submittedState && (
                  <div
                    role="status"
                    className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-[var(--fg)]"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <div className="space-y-2.5">
                        <p className="font-medium leading-snug">
                          Thanks, {submittedState.senderName} — your message passed validation,
                          but no email backend is configured yet.
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--fg-secondary)]">
                          To send emails directly from this form in production, connect an email
                          service such as Formspree, EmailJS, or Resend. For now, you can open
                          your pre-filled message in your email app below.
                        </p>
                        <div className="flex flex-wrap gap-2.5 pt-0.5">
                          <a
                            href={submittedState.mailtoUrl}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-bright)]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open in Email Client</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setValues(INITIAL_VALUES);
                              setSubmittedState(null);
                            }}
                            className="cursor-pointer rounded-lg border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
                          >
                            Clear Form
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                  <p className="text-xs text-[var(--fg-muted)]">
                    Client-side validated form · Direct email delivery requires service setup.
                  </p>
                  <button
                    type="submit"
                    className="group relative inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 overflow-hidden rounded-xl bg-[var(--accent)] px-6 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-bright)] hover:shadow-indigo-500/35 active:translate-y-0 active:scale-[0.98]"
                  >
                    <span aria-hidden="true" className="shimmer-overlay" />
                    <span className="relative">Send Message</span>
                    <Send className="relative h-4 w-4" />
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  type?: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

function Field({
  id,
  label,
  type = 'text',
  placeholder,
  value,
  error,
  onChange,
}: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium tracking-wide text-[var(--fg-secondary)]"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-11 w-full rounded-xl border bg-[var(--bg-subtle)] px-4 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]/75 transition-colors focus:border-[var(--accent-bright)] focus:outline-none ${
          error ? 'border-rose-500/70' : 'border-[var(--border)]'
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
