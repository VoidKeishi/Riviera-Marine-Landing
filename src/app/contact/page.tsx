import type { Metadata } from 'next';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { ContactForm } from '@/components/contact/ContactForm';
import { email, offices } from '@/content/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Riviera Marine Solutions — Singapore headquarters at The Gateway East, 152 Beach Road, and our European office in Paris.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact | Riviera Marine Solutions',
    description:
      'Get in touch with Riviera Marine Solutions — Singapore headquarters at The Gateway East, 152 Beach Road, and our European office in Paris.',
    url: '/contact',
  },
};

const headingStyle =
  'font-display font-bold uppercase tracking-[0.02em]';

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="bg-ivory pt-28 pb-12 md:pt-40 md:pb-16">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-12">
          <ScrollReveal>
            <span className="brass-rule mx-auto" aria-hidden="true" />
            <p className="eyebrow mt-5">Contact</p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className={`mt-4 text-4xl md:text-5xl lg:text-6xl ${headingStyle}`}>
              Get in <span className="text-navy">Touch.</span>
            </h1>
            <p className="mt-4 text-lg text-[var(--color-text-body)] md:text-xl">
              We are here to assist you with any inquiries.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Form + office info ───────────────────────────── */}
      <SectionWrapper background="stone">
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,360px)] lg:gap-12">
          <ScrollReveal>
            <div className="border border-hairline bg-ivory p-6 shadow-[0_1px_3px_rgba(7,26,43,0.06)] md:p-8">
              <span className="brass-rule w-6" aria-hidden="true" />
              <h2 className={`mt-4 text-2xl md:text-3xl ${headingStyle}`}>
                Connect with us.
              </h2>
              <p className="mt-2 text-base text-[var(--color-text-body)]">
                We&rsquo;re here to assist you with your inquiries.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div data-surface="navy" className="bg-navy p-6 md:p-8">
              <span className="brass-rule w-6" aria-hidden="true" />
              <h2 className={`mt-4 text-2xl ${headingStyle}`}>Our Offices.</h2>
              <div className="mt-6 space-y-8">
                {offices.map((office) => (
                  <div key={office.id}>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-lg font-bold text-ivory">
                        {office.city}
                      </h3>
                      {office.id === 'singapore' && (
                        <span className="bg-ivory px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-navy">
                          HQ
                        </span>
                      )}
                    </div>
                    <address className="mt-3 space-y-3 text-sm not-italic leading-relaxed text-[var(--color-text-on-dark-muted)]">
                      <p>
                        {office.lines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                      <p>
                        <a
                          href={office.phoneHref}
                          className="font-semibold text-ivory underline underline-offset-4 decoration-ivory/40 transition-colors duration-[var(--duration-fast)] hover:decoration-ivory"
                        >
                          {office.phone}
                        </a>
                      </p>
                    </address>
                  </div>
                ))}
              </div>
              <p className="mt-8 border-t border-white/12 pt-6 text-sm">
                <a
                  href={`mailto:${email}`}
                  className="font-semibold text-ivory underline underline-offset-4 decoration-ivory/40 transition-colors duration-[var(--duration-fast)] hover:decoration-ivory"
                >
                  {email}
                </a>
              </p>
              <p className="mt-4 text-xs text-[var(--color-text-on-dark-muted)]">
                Company Registration No. 201928134Z
              </p>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>
    </>
  );
}
