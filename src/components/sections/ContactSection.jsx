import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import Reveal from '../animations/Reveal';
import SectionHeader from '../ui/SectionHeader';
import SpotlightCard from '../ui/SpotlightCard';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) setStatusMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage('Please review the highlighted fields before continuing.');
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    const subject = `Portfolio inquiry from ${name}`;
    const body = `${message}\n\n---\nSender: ${name}\nEmail: ${email}`;

    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatusMessage(
      'Opening your default email application with your message pre-filled. You can also copy my email directly.'
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusMessage(`Email address: ${PROFILE.email}`);
    }
  };

  return (
    <section id="contact" className="border-t border-[#eef4f2]/8 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Contact"
          title="Let's Build Something Meaningful."
          subtitle="Open to full-stack development roles, AI integration projects, software internships, and engineering collaborations."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details & Quick Actions */}
          <Reveal className="lg:col-span-5 space-y-4">
            <SpotlightCard className="p-6 sm:p-7 space-y-5">
              <div>
                <span className="block text-xs font-display font-semibold uppercase tracking-wider text-[#8a9f9c]">
                  Email
                </span>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#ff8a42] hover:underline break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address to clipboard"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#35c9b3]/30 bg-[#122428] px-3 py-1.5 text-xs font-medium text-[#35c9b3] transition-colors hover:bg-[#35c9b3]/15"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-[#eef4f2]/8 pt-4">
                <span className="block text-xs font-display font-semibold uppercase tracking-wider text-[#8a9f9c]">
                  Location
                </span>
                <p className="mt-1.5 flex items-center gap-2 text-sm sm:text-base text-[#eef4f2]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#35c9b3]" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>

              <div className="border-t border-[#eef4f2]/8 pt-4 space-y-2.5">
                <span className="block text-xs font-display font-semibold uppercase tracking-wider text-[#8a9f9c]">
                  Profiles &amp; Resume
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-[#eef4f2]/12 bg-[#0a1416]/80 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#eef4f2] transition-colors hover:border-[#35c9b3]/45 hover:text-[#35c9b3]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#8a9f9c]" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-xl border border-[#eef4f2]/12 bg-[#0a1416]/80 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#eef4f2] transition-colors hover:border-[#35c9b3]/45 hover:text-[#35c9b3]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      LinkedIn
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#8a9f9c]" aria-hidden="true" />
                  </a>
                </div>

                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFileName}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#ff8a42]/35 bg-[#ff8a42]/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#ff8a42] transition-colors hover:bg-[#ff8a42]/20"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Latest Resume (PDF)</span>
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Accessible Mailto Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-display font-semibold uppercase tracking-wider text-[#93a8a5] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Recruiter or collaborator name"
                      className={`w-full rounded-xl border bg-[#0a1416]/90 px-4 py-3 text-sm text-[#eef4f2] placeholder-[#8a9f9c] transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-[#ff8a42] focus:border-[#ff8a42]'
                          : 'border-[#eef4f2]/12 focus:border-[#35c9b3]'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-[#ff8a42]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-display font-semibold uppercase tracking-wider text-[#93a8a5] mb-2"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className={`w-full rounded-xl border bg-[#0a1416]/90 px-4 py-3 text-sm text-[#eef4f2] placeholder-[#8a9f9c] transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-[#ff8a42] focus:border-[#ff8a42]'
                          : 'border-[#eef4f2]/12 focus:border-[#35c9b3]'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-[#ff8a42]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-display font-semibold uppercase tracking-wider text-[#93a8a5] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details about a role, internship, or engineering project..."
                    className={`w-full resize-y rounded-xl border bg-[#0a1416]/90 px-4 py-3 text-sm text-[#eef4f2] placeholder-[#8a9f9c] transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-[#ff8a42] focus:border-[#ff8a42]'
                        : 'border-[#eef4f2]/12 focus:border-[#35c9b3]'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-[#ff8a42]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#ff8a42] px-6 py-3 text-sm font-semibold text-[#0a1416] shadow-[0_10px_24px_rgba(255,138,66,0.2)] transition-all hover:bg-[#ffa066]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Compose in Email App</span>
                  </button>

                  <p className="text-xs text-[#93a8a5]">
                    Opens your email client with the subject and message pre-filled.
                  </p>
                </div>

                {statusMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-[#35c9b3]/30 bg-[#122428] px-4 py-3 text-xs sm:text-sm text-[#eef4f2]"
                  >
                    {statusMessage}
                  </p>
                )}
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
