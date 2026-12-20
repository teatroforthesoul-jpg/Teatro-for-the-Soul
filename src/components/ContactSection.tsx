import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Globe, Mail, Phone, Send } from 'lucide-react';
import {
  OFFICIAL_INFO,
  type InterestOptionValue,
  type SiteContent,
} from '../data/content';

interface ContactSectionProps {
  content: SiteContent['contact'];
  selectedInterest: InterestOptionValue | '';
  onInterestChange: (value: InterestOptionValue | '') => void;
}

interface FormState {
  name: string;
  institution: string;
  email: string;
  phone: string;
  interest: InterestOptionValue | '';
  message: string;
}

export function ContactSection({
  content,
  selectedInterest,
  onInterestChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    institution: '',
    email: '',
    phone: '',
    interest: selectedInterest,
    message: '',
  });
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (selectedInterest) {
      setForm((prev) => ({ ...prev, interest: selectedInterest }));
      setSubmittedData(null);
      setErrorMessage('');
    }
  }, [selectedInterest]);

  const handleFieldChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'interest') {
      onInterestChange(value as InterestOptionValue | '');
    }
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !form.interest || !trimmedMessage) {
      setErrorMessage(content.validation.required);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage(content.validation.invalidEmail);
      return;
    }

    setErrorMessage('');
    setSubmittedData({
      ...form,
      name: trimmedName,
      institution: form.institution.trim(),
      email: trimmedEmail,
      phone: form.phone.trim(),
      message: trimmedMessage,
    });
  };

  const getInterestLabel = (value: InterestOptionValue | '') => {
    return (
      content.interestOptions.find((opt) => opt.value === value)?.label ?? ''
    );
  };

  const buildMailtoHref = (data: FormState) => {
    const interestLabel = getInterestLabel(data.interest);
    const subject = encodeURIComponent(
      `Solicitud: ${interestLabel} — ${data.institution || data.name}`
    );
    const body = encodeURIComponent(
      `${content.fields.name}: ${data.name}\n` +
        `${content.fields.institution}: ${data.institution || '—'}\n` +
        `${content.fields.email}: ${data.email}\n` +
        `${content.fields.phone}: ${data.phone || '—'}\n` +
        `${content.fields.interest}: ${interestLabel}\n\n` +
        `${content.fields.message}:\n${data.message}`
    );
    return `mailto:${OFFICIAL_INFO.emails[0]}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contacto"
      className="border-t border-slate-200 bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-8 bg-[#991B1B]" />
            <p className="text-xs font-semibold tracking-widest text-[#991B1B] uppercase">
              {content.kicker}
            </p>
          </div>
          <h2
            className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {content.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#0F172A]/75">
            {content.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Official Information Column */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-[#D4AF37]/40 bg-[#FAF9F6] p-6 sm:p-8">
              <div className="mb-6 flex h-24 w-48 items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-[#FFFFFF] px-3">
                <img
                  src="/assets/aistudio/IMG_1145_f06455b5.jpeg"
                  alt={content.orgName}
                  className="h-44 w-44 max-w-none object-contain mix-blend-multiply"
                />
              </div>

              <h3 className="font-serif text-xl font-semibold text-[#0F172A]">
                {content.infoTitle}
              </h3>
              <p className="mt-3 text-sm font-semibold text-[#0F172A]">
                {content.orgName}
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-[#991B1B] tabular-nums">
                {content.einLabel}
              </p>

              <dl className="mt-6 space-y-5 border-t border-slate-200 pt-6 text-sm">
                <div>
                  <dt className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0F172A]/60 uppercase">
                    <Phone className="h-3.5 w-3.5 text-[#991B1B]" aria-hidden="true" />
                    <span>{content.phonesLabel}</span>
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-medium text-[#0F172A] tabular-nums">
                    {OFFICIAL_INFO.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/-/g, '')}`}
                        className="hover:text-[#991B1B] hover:underline"
                      >
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0F172A]/60 uppercase">
                    <Mail className="h-3.5 w-3.5 text-[#991B1B]" aria-hidden="true" />
                    <span>{content.emailsLabel}</span>
                  </dt>
                  <dd className="mt-1.5 flex flex-col space-y-1 font-medium text-[#0F172A]">
                    {OFFICIAL_INFO.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="break-all hover:text-[#991B1B] hover:underline"
                      >
                        {email}
                      </a>
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#0F172A]/60 uppercase">
                    <Globe className="h-3.5 w-3.5 text-[#991B1B]" aria-hidden="true" />
                    <span>{content.websiteLabel}</span>
                  </dt>
                  <dd className="mt-1.5 font-medium text-[#0F172A]">
                    <a
                      href={`https://${OFFICIAL_INFO.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#991B1B] hover:underline"
                    >
                      {OFFICIAL_INFO.website}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 border-t border-slate-200 pt-6">
                <h4 className="font-serif text-base font-semibold text-[#0F172A]">
                  {content.fundingNoteTitle}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/75">
                  {content.fundingNoteBody}
                </p>
              </div>
            </div>
          </div>

          {/* Booking / Quote Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#D4AF37]/40 bg-[#FAF9F6] p-6 sm:p-8 lg:p-10">
              <h3 className="font-serif text-2xl font-semibold text-[#0F172A]">
                {content.formTitle}
              </h3>

              {submittedData ? (
                <div className="mt-6 space-y-6 rounded-md border border-slate-200 bg-[#FFFFFF] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#0F172A]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-serif text-xl font-semibold text-[#0F172A]">
                        {content.success.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0F172A]/80">
                        {content.success.body}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold tracking-wider text-[#0F172A]/60 uppercase">
                      {content.success.summaryHeading}
                    </p>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-[#0F172A]/60">{content.fields.name}:</dt>
                        <dd className="font-medium text-[#0F172A]">{submittedData.name}</dd>
                      </div>
                      {submittedData.institution && (
                        <div className="flex flex-wrap justify-between gap-2">
                          <dt className="text-[#0F172A]/60">{content.fields.institution}:</dt>
                          <dd className="font-medium text-[#0F172A]">
                            {submittedData.institution}
                          </dd>
                        </div>
                      )}
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-[#0F172A]/60">{content.fields.email}:</dt>
                        <dd className="font-medium text-[#0F172A]">{submittedData.email}</dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt className="text-[#0F172A]/60">{content.fields.interest}:</dt>
                        <dd className="font-medium text-[#991B1B]">
                          {getInterestLabel(submittedData.interest)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(submittedData)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#991B1B] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#7F1D1D]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{content.success.directEmailCta}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setForm({
                          name: '',
                          institution: '',
                          email: '',
                          phone: '',
                          interest: '',
                          message: '',
                        });
                        onInterestChange('');
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-md border border-slate-300 bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-slate-50 cursor-pointer"
                    >
                      {content.success.resetButton}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-medium text-[#0F172A]"
                      >
                        {content.fields.name} <span className="text-[#991B1B]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder={content.fields.namePlaceholder}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-institution"
                        className="block text-sm font-medium text-[#0F172A]"
                      >
                        {content.fields.institution}
                      </label>
                      <input
                        id="booking-institution"
                        type="text"
                        value={form.institution}
                        onChange={(e) =>
                          handleFieldChange('institution', e.target.value)
                        }
                        placeholder={content.fields.institutionPlaceholder}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-sm font-medium text-[#0F172A]"
                      >
                        {content.fields.email} <span className="text-[#991B1B]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder={content.fields.emailPlaceholder}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-[#0F172A]"
                      >
                        {content.fields.phone}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder={content.fields.phonePlaceholder}
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-interest"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      {content.fields.interest} <span className="text-[#991B1B]">*</span>
                    </label>
                    <select
                      id="booking-interest"
                      required
                      value={form.interest}
                      onChange={(e) => handleFieldChange('interest', e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                    >
                      <option value="">{content.fields.interestPlaceholder}</option>
                      {content.interestOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-medium text-[#0F172A]"
                    >
                      {content.fields.message} <span className="text-[#991B1B]">*</span>
                    </label>
                    <textarea
                      id="booking-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder={content.fields.messagePlaceholder}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="rounded-md border border-[#991B1B]/40 bg-[#991B1B]/10 px-4 py-3 text-sm font-medium text-[#991B1B]"
                    >
                      {errorMessage}
                    </div>
                  )}

                  <div>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#991B1B] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#7F1D1D] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{content.submitButton}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
