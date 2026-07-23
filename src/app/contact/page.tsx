import type { Metadata } from 'next';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Riviera Marine Solutions — The Gateway East, 152 Beach Road, #10-07, Singapore 189720.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact | Riviera Marine Solutions',
    description:
      'Get in touch with Riviera Marine Solutions — The Gateway East, 152 Beach Road, #10-07, Singapore 189720.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="bg-white pt-28 pb-12 md:pt-40 md:pb-16">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-12">
          <ScrollReveal>
            <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
              Contact
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl lg:text-6xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-[var(--color-text-body)] md:text-xl">
              We are here to assist you with any inquiries.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Form + office info ───────────────────────────── */}
      <SectionWrapper background="off-white">
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,360px)] lg:gap-12">
          <ScrollReveal>
            <div className="rounded-xl border border-[var(--color-grey-100)] bg-white p-6 shadow-[0_1px_3px_rgba(11,7,51,0.06)] md:p-8">
              <h2 className="font-display text-2xl font-bold md:text-3xl">
                Connect with us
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
            <div className="space-y-6">
              <div className="rounded-xl border border-[var(--color-grey-100)] bg-white p-6">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-bold">Singapore</h3>
                  <span className="rounded bg-[var(--color-blue)] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
                    HQ
                  </span>
                </div>
                <address className="mt-3 space-y-3 text-sm not-italic leading-relaxed text-[var(--color-text-body)]">
                  <p>
                    The Gateway East, 152 Beach Road, #10-07,
                    <br />
                    Singapore 189720
                  </p>
                  <p>
                    <a
                      href="tel:+6588302558"
                      className="font-semibold text-[var(--color-blue-royal)] hover:underline"
                    >
                      +65 8830 2558
                    </a>
                  </p>
                  <p>
                    <a
                      href="mailto:sales@riviera-marine.com"
                      className="font-semibold text-[var(--color-blue-royal)] hover:underline"
                    >
                      sales@riviera-marine.com
                    </a>
                  </p>
                </address>
                <p className="mt-4 border-t border-[var(--color-grey-100)] pt-4 text-xs text-[var(--color-text-muted)]">
                  Company Registration No. 201928134Z
                </p>
              </div>

              <div className="rounded-xl border border-[var(--color-grey-100)] bg-white p-6">
                <h3 className="font-display text-lg font-bold">Paris</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-body)]">
                  Paris, France
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>
    </>
  );
}
