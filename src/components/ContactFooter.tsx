import { useState, FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolio';

interface ContactFooterProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

export function ContactFooter({ copiedEmail, onCopyEmail }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please enter a short message (at least 10 characters).');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setError(null);
  };

  const mailtoHref = `mailto:${CANDIDATE.contact.email}?subject=${encodeURIComponent(
    `Internship Inquiry from ${name.trim() || 'Recruiter'}`
  )}&body=${encodeURIComponent(
    `Hi Durga,\n\n${message.trim()}\n\nBest regards,\n${name.trim()} (${email.trim()})`
  )}`;

  return (
    <>
      <section id="contact" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
            05 / Connect
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Get in Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Direct Contact Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-5 dark:border-[#27272A] dark:bg-[#111114]">
            <div>
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {CANDIDATE.statusBadge}. Reach out directly via email, phone, or connect on GitHub and LinkedIn.
              </p>

              <div className="mt-6 space-y-3">
                {/* One-click Copy Email card */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-[#27272A] dark:bg-[#09090B]">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Email
                      </p>
                      <a
                        href={`mailto:${CANDIDATE.contact.email}`}
                        className="block truncate font-mono text-xs font-medium text-zinc-900 hover:text-cyan-600 dark:text-zinc-100 dark:hover:text-cyan-400"
                      >
                        {CANDIDATE.contact.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-cyan-500/50 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-[#27272A] dark:bg-[#09090B]">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Phone
                    </p>
                    <a
                      href={`tel:${CANDIDATE.contact.phone.replace(/\s+/g, '')}`}
                      className="font-mono text-xs font-medium text-zinc-900 hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-400"
                    >
                      {CANDIDATE.contact.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-[#27272A] dark:bg-[#09090B]">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-300 bg-white text-zinc-600 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      Location
                    </p>
                    <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100">
                      {CANDIDATE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social quick links */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-zinc-200 pt-4 dark:border-[#27272A]">
              <a
                href={CANDIDATE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-cyan-500/50 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-200"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={CANDIDATE.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 transition-colors hover:border-indigo-500/50 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-200"
              >
                <Linkedin className="h-4 w-4 text-indigo-500" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Client-side Contact Form */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-7 dark:border-[#27272A] dark:bg-[#111114]">
            <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Share an internship opportunity, project collaboration, or technical inquiry.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  <div>
                    <h4 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      Message prepared for {CANDIDATE.name}
                    </h4>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                      Thank you, {name}. Your inquiry has been validated locally. You can launch your email client to send it directly or copy {CANDIDATE.contact.email}.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-cyan-500 dark:text-zinc-950"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-700 dark:border-[#27272A] dark:bg-[#111114] dark:text-zinc-300"
                      >
                        Send Another
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-zinc-600 dark:text-zinc-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Hiring Manager"
                      className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-cyan-500 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:bg-[#09090B]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-zinc-600 dark:text-zinc-400"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-1.5 w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-cyan-500 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:bg-[#09090B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-zinc-600 dark:text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hello Durga, we would like to discuss an internship opportunity..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-cyan-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-cyan-500 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:bg-[#09090B]"
                  />
                </div>

                {error && (
                  <p role="alert" className="font-mono text-xs text-rose-600 dark:text-rose-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-zinc-500">
                    Or email directly at {CANDIDATE.contact.email}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200/80 py-8 dark:border-[#27272A]/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 dark:text-zinc-400">
          <div className="flex items-center gap-2 font-mono">
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">
              {CANDIDATE.brandMark}
            </span>
            <span>·</span>
            <span>{CANDIDATE.name}</span>
            <span>·</span>
            <span>{CANDIDATE.location}</span>
          </div>
          <p className="font-mono text-[11px]">
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </footer>
    </>
  );
}
