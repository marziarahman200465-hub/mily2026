import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import type { Language, SiteContactInfo } from '../types/portfolio';
import type { TranslationContent } from '../i18n/translations';

interface ContactSectionProps {
  t: TranslationContent;
  lang: Language;
  contactInfo: SiteContactInfo;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ t, lang, contactInfo }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const locationValue = lang === 'bn' ? contactInfo.locationBn : contactInfo.locationEn;
  const availabilityValue =
    lang === 'bn' ? contactInfo.availabilityBn : contactInfo.availabilityEn;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setStatus({ type: 'error', text: t.contact.validationRequired });
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus({ type: 'error', text: t.contact.validationEmail });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });
      const data = (await response.json()) as { error?: string; success?: boolean };
      if (!response.ok || !data.success) {
        throw new Error(data.error || t.contact.errorGeneric);
      }
      setStatus({ type: 'success', text: t.contact.successBody });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error ? err.message : t.contact.errorGeneric,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-[#122541] border-t border-[#284775] text-[#F8F6F5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F2D396] mb-2">{t.contact.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#F8F6F5] headline-balance">
              {t.contact.title}
            </h2>
            <p className="mt-3 text-base text-[#C8D4E6] leading-relaxed">{t.contact.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Direct Links & Socials */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="font-display text-xl font-medium text-[#F8F6F5] mb-4">
                  {t.contact.directTitle}
                </h3>
                <div className="divide-y divide-[#284775] border-y border-[#284775]">
                  <div className="py-4 flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#E9BC82] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-[#C8D4E6]">{t.contact.locationLabel}</div>
                      <div className="text-sm font-medium text-[#F8F6F5] mt-0.5">
                        {locationValue}
                      </div>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#E9BC82] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-[#C8D4E6]">{t.contact.emailLabel}</div>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-sm font-semibold text-[#F2D396] hover:text-[#FDECBE] hover:underline mt-0.5 inline-block break-all"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>
                  <div className="py-4 flex items-start gap-3">
                    <MessageSquare className="w-4 h-4 text-[#E9BC82] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs text-[#C8D4E6]">{t.contact.availabilityLabel}</div>
                      <div className="text-sm font-medium text-[#F8F6F5] mt-0.5">
                        {availabilityValue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={`mailto:${contactInfo.email}?subject=Portfolio%20Inquiry`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] text-[#0D1E37] text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.contact.quickEmailBtn}</span>
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={contactInfo.whatsappUrl || '#contact-form'}
                  target={contactInfo.whatsappUrl.startsWith('http') ? '_blank' : undefined}
                  rel={contactInfo.whatsappUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#172F54] border border-[#284775] hover:border-[#E9BC82] text-[#F8F6F5] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#E9BC82]" />
                  <span>{t.contact.quickWhatsappBtn}</span>
                </motion.a>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-xs font-semibold text-[#C8D4E6] mb-3">
                  {t.contact.socialsTitle}
                </h4>
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                  <a
                    href={contactInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F8F6F5] hover:text-[#F2D396] transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#E9BC82]" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <span aria-hidden="true" className="text-[#3C5E91]">
                    ·
                  </span>
                  <a
                    href={contactInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F8F6F5] hover:text-[#F2D396] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#E9BC82]" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <span aria-hidden="true" className="text-[#3C5E91]">
                    ·
                  </span>
                  <a
                    href={contactInfo.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F8F6F5] hover:text-[#F2D396] transition-colors"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                id="contact-form"
                onSubmit={handleSubmit}
                noValidate
                className="bg-[#172F54] border border-[#284775] rounded-2xl p-6 sm:p-8"
              >
                <h3 className="font-display text-2xl font-medium text-[#F8F6F5] mb-6">
                  {t.contact.formTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#F8F6F5] mb-1.5"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      required
                      maxLength={120}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#284775] bg-[#0D1E37] text-sm text-[#F8F6F5] placeholder:text-[#849BBF] focus:outline-none focus:border-[#E9BC82] focus:ring-2 focus:ring-[#E9BC82]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#F8F6F5] mb-1.5"
                    >
                      {t.contact.emailFieldLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.emailPlaceholder}
                      required
                      maxLength={160}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#284775] bg-[#0D1E37] text-sm text-[#F8F6F5] placeholder:text-[#849BBF] focus:outline-none focus:border-[#E9BC82] focus:ring-2 focus:ring-[#E9BC82]/20"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#F8F6F5] mb-1.5"
                  >
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={t.contact.subjectPlaceholder}
                    required
                    maxLength={200}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#284775] bg-[#0D1E37] text-sm text-[#F8F6F5] placeholder:text-[#849BBF] focus:outline-none focus:border-[#E9BC82] focus:ring-2 focus:ring-[#E9BC82]/20"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#F8F6F5] mb-1.5"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    required
                    maxLength={5000}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#284775] bg-[#0D1E37] text-sm text-[#F8F6F5] placeholder:text-[#849BBF] focus:outline-none focus:border-[#E9BC82] focus:ring-2 focus:ring-[#E9BC82]/20"
                  />
                </div>

                {status && (
                  <div
                    role="status"
                    className={`mt-4 p-3.5 rounded-xl border flex items-start gap-2.5 text-sm ${
                      status.type === 'success'
                        ? 'bg-[#122B4E] border-[#E9BC82]/55 text-[#F8F6F5]'
                        : 'bg-red-950/60 border-red-700/60 text-red-100'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#E9BC82] mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                    )}
                    <div>
                      {status.type === 'success' && (
                        <div className="font-semibold text-xs text-[#F2D396] mb-0.5">
                          {t.contact.successTitle}
                        </div>
                      )}
                      <div>{status.text}</div>
                    </div>
                  </div>
                )}

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submitting}
                  className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E9BC82] hover:bg-[#F2D396] disabled:opacity-60 text-[#0D1E37] text-sm font-bold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? t.contact.submittingBtn : t.contact.submitBtn}</span>
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
