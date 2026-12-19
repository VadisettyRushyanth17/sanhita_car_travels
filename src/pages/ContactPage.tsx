import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { getSanitizedPhoneHref, siteConfig } from '../config/siteConfig';
import { isValidEmail, isValidIndianPhone } from '../utils/format';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';
import { SEOHead } from '../components/SEOHead';

export function ContactPage() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'fallback' | 'error'>('idle');

  const phoneHref = getSanitizedPhoneHref();

  const composedWhatsAppMessage = buildGeneralWhatsAppMessage(
    [
      name ? `Name: ${name}` : null,
      mobile ? `Mobile: ${mobile}` : null,
      email ? `Email: ${email}` : null,
      subject ? `Subject: ${subject}` : null,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join('\n')
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Please enter your name.';
    if (!mobile.trim()) {
      errs.mobile = 'Please enter your mobile number.';
    } else if (!isValidIndianPhone(mobile)) {
      errs.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!isValidEmail(email)) errs.email = 'Please enter a valid email address.';
    if (!subject.trim()) errs.subject = 'Please add a short subject.';
    if (!message.trim() || message.trim().length < 10) {
      errs.message = 'Please enter a message (at least 10 characters).';
    }

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      if (siteConfig.enquiryApiEndpoint) {
        const res = await fetch(siteConfig.enquiryApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'contact',
            name,
            mobile,
            email,
            subject,
            message,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error('Failed');
        setStatus('success');
      } else {
        await new Promise((r) => setTimeout(r, 350));
        setStatus('fallback');
      }
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEOHead
        title={`Contact Us | ${siteConfig.brandName}`}
        description="Call or WhatsApp Sanhita Car Travels in Vijayawada on +91 89195 87083. Office: 4th Lane, Mogalrajapuram, Siddharth Nagar, Christurajupuram, Vijayawada 520010."
        path="/contact"
      />

      <section className="bg-[#102A43] py-12 text-white lg:py-16">
        <div className="container-page">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
            Get in Touch
          </span>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[42px]">
            Contact {siteConfig.brandName}
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-slate-200">
            Sanhita Car Travels is based in Vijayawada. Call or WhatsApp the same number, or send a
            message for a cab, temple tour, or outstation quotation.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Information Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="card-elevated p-6 sm:p-7 space-y-5">
              <h2 className="text-xl font-bold text-[#102A43]">Direct Contact Information</h2>

              <div className="space-y-4 text-sm text-[#475569]">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1769AA]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="font-semibold text-[#102A43]">Office Address</div>
                    <p className="mt-0.5">
                      {siteConfig.address
                        ? siteConfig.address
                        : `${siteConfig.city}, ${siteConfig.state}, ${siteConfig.country}`}
                    </p>
                  </div>
                </div>

                {phoneHref && (
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1769AA]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-semibold text-[#102A43]">Phone &amp; WhatsApp</div>
                      <a href={phoneHref} className="mt-0.5 block text-[#1769AA] hover:underline">
                        {siteConfig.phoneNumber}
                      </a>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        Use this number to call or message {siteConfig.brandName} on WhatsApp.
                      </p>
                    </div>
                  </div>
                )}

                {siteConfig.email && (
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1769AA]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-semibold text-[#102A43]">Email</div>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="mt-0.5 block text-[#1769AA] hover:underline"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                )}

                {siteConfig.operatingHours && (
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1769AA]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="font-semibold text-[#102A43]">Operating Hours</div>
                      <p className="mt-0.5">{siteConfig.operatingHours}</p>
                    </div>
                  </div>
                )}
              </div>

              {!siteConfig.phoneNumber && !siteConfig.email && !siteConfig.address && (
                <div className="flex items-start gap-2.5 rounded-xl border border-[#1769AA]/20 bg-[#E8F2FA]/60 p-3.5 text-xs leading-relaxed text-[#102A43]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                  <span>
                    Direct phone, WhatsApp, email, and office address can be updated anytime in{' '}
                    <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
                      src/config/siteConfig.ts
                    </code>
                    . Empty fields remain hidden so no placeholder details are ever displayed.
                  </span>
                </div>
              )}

              <div className="pt-2">
                <WhatsAppButton
                  message={buildGeneralWhatsAppMessage()}
                  label="Contact on WhatsApp"
                  variant="solid"
                  className="w-full"
                />
              </div>
            </div>

            {/* Optional Google Maps Embed only when verified URL configured */}
            {siteConfig.googleMapsEmbedUrl && (
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
                <iframe
                  title={`${siteConfig.brandName} location map`}
                  src={siteConfig.googleMapsEmbedUrl}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-[#102A43] sm:text-2xl">Send Us a Message</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Share your question or travel plan and we will help you with a quotation.
              </p>

              {(status === 'success' || status === 'fallback') && (
                <div className="mt-5 rounded-xl border border-[#15803D]/30 bg-[#15803D]/8 p-4 text-sm text-[#102A43] space-y-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
                    <span>
                      {status === 'success'
                        ? 'Thank you! Your message has been sent. Our team will respond shortly.'
                        : 'Your message is ready! Use the button below to send it directly via WhatsApp (or copy the text).'}
                    </span>
                  </div>
                  <WhatsAppButton
                    message={composedWhatsAppMessage}
                    label="Send Message via WhatsApp"
                    variant="solid"
                  />
                </div>
              )}

              {status === 'error' && (
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#DC2626]/30 bg-[#DC2626]/5 p-4 text-sm text-[#DC2626]">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>
                    Unable to send right now. Please try the WhatsApp button below to share your
                    message directly.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-name" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                      Full Name *
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.name && <p className="mt-1 text-xs text-[#DC2626]">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="cf-mobile" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                      Mobile Number (+91) *
                    </label>
                    <input
                      id="cf-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.mobile}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-email" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                      Email (Optional)
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="cf-subject" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                      Subject *
                    </label>
                    <input
                      id="cf-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g., Kanaka Durga half-day cab"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="cf-message" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                    Message *
                  </label>
                  <textarea
                    id="cf-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your travel dates, pickup location, destinations, and number of passengers..."
                    className="w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] p-3.5 text-sm text-[#172B4D]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#DC2626]">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#F28C28] px-6 text-sm font-semibold text-white transition hover:bg-[#DC7B19] disabled:opacity-70 cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                  <WhatsAppButton
                    message={composedWhatsAppMessage}
                    label="Send via WhatsApp"
                    variant="outline"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
