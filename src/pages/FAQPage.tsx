import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { siteConfig } from '../config/siteConfig';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEOHead } from '../components/SEOHead';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

export function FAQPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <SEOHead
        title={`Frequently Asked Questions | ${siteConfig.brandName}`}
        description="Answers to common questions about car booking, one-way travel, outstation rates, tolls, parking, temple tour packages, and WhatsApp enquiries."
        path="/faq"
        structuredData={faqSchema}
      />

      <section className="bg-[#102A43] py-12 text-white lg:py-16">
        <div className="container-page">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
            Help &amp; Clarity
          </span>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[42px]">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-slate-200">
            Clear, straightforward answers about vehicle selection, indicative pricing, outstation
            travel, temple packages, and confirming your journey.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page max-w-3xl space-y-10">
          <FAQAccordion items={FAQS} defaultOpenId="faq-1" />

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs sm:p-8">
            <h2 className="text-xl font-bold text-[#102A43] sm:text-2xl">
              Still Have Questions? Contact Us.
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#64748B]">
              Have a special route, elderly travel request, or multi-city pilgrimage plan? Reach out
              directly and we will gladly guide you.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#102A43] px-6 text-sm font-semibold text-white hover:bg-[#1B3E60]"
              >
                Go to Contact Page <ArrowRight className="h-4 w-4" />
              </Link>
              <WhatsAppButton
                message={buildGeneralWhatsAppMessage('I have a quick question about car rental bookings.')}
                label="Ask on WhatsApp"
                variant="solid"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
