import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

type SubmissionState = 'idle' | 'sending' | 'success' | 'error';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', 'e96b07b6-0c47-453c-80e9-276d71f438c8');
    setSubmissionState('sending');
    setStatusMessage('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data: { success?: boolean; message?: string } = await response.json();

      if (!response.ok || !data.success) {
        setSubmissionState('error');
        setStatusMessage(data.message || 'Your message could not be sent. Please try again.');
        return;
      }

      form.reset();
      setSubmissionState('success');
      setStatusMessage("Thanks for reaching out! I'll get back to you soon.");
    } catch {
      setSubmissionState('error');
      setStatusMessage('Unable to send your message right now. Please try again or email me directly.');
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[340px] w-[340px] rounded-full bg-[var(--glow-1)] blur-[120px]"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 inline-flex items-center gap-2.5 text-sm font-medium">
          <span className="font-mono text-xs text-[var(--accent-bright)]">07</span>
          <span className="text-[var(--fg)]">Contact</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-card)]"
        >
          <div className="border-b border-[var(--border)] bg-gradient-to-br from-[var(--accent-soft)] to-transparent px-5 py-5 sm:px-6 sm:py-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl">
              Let&apos;s build something <span className="font-serif italic font-normal">worth using.</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              Have a project, opportunity, or idea? Send me a note and I&apos;ll get back to you.
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[var(--fg-muted)]">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="block truncate text-sm font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent-bright)]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                  title={copied ? 'Copied' : 'Copy email'}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <a
                href={PROFILE.phoneHref}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 p-3 transition-colors hover:border-[var(--border-strong)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)]">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-[var(--fg-muted)]">Phone</span>
                  <span className="block truncate text-sm font-medium text-[var(--fg)]">{PROFILE.phone}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 px-5 py-5 sm:px-6 sm:py-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block space-y-1.5 text-sm font-medium text-[var(--fg)]">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]/70 transition-colors focus:border-[var(--accent-bright)]"
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium text-[var(--fg)]">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]/70 transition-colors focus:border-[var(--accent-bright)]"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-sm font-medium text-[var(--fg)]">
              <span>Message</span>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell me about the role or project..."
                required
                className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--fg)] placeholder:text-[var(--fg-muted)]/70 transition-colors focus:border-[var(--accent-bright)]"
              />
            </label>

            <div className="flex flex-col-reverse items-start justify-between gap-3 sm:flex-row sm:items-center">
              <p
                aria-live="polite"
                className={`min-h-5 text-sm ${
                  submissionState === 'error'
                    ? 'text-red-600'
                    : submissionState === 'success'
                      ? 'text-emerald-600'
                      : 'text-[var(--fg-muted)]'
                }`}
              >
                {statusMessage}
              </p>
              <button
                type="submit"
                disabled={submissionState === 'sending'}
                className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
              >
                {submissionState === 'sending' ? 'Sending...' : 'Send message'}
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
