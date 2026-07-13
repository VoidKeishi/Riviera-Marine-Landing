import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/our-services", label: "Our Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/safe-glo", label: "Safe Glo" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="bg-[var(--color-blue-deep)] text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-block"
              aria-label="Riviera Marine Solutions - Home"
            >
              {/* White wordmark — the logo asset is dark-on-white and unusable on the blue field */}
              <span className="font-display text-2xl font-bold tracking-wide text-white">
                RIVIERA
              </span>
              <span className="block text-[0.65rem] font-sans font-medium tracking-[0.35em] text-[var(--color-text-on-dark-muted)]">
                MARINE SOLUTIONS
              </span>
            </Link>
            <p className="mt-4 text-sm font-semibold text-white">
              Reliability, Reactivity, and Responsiveness.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-on-dark-muted)] max-w-sm">
              A niche advisory and sourcing house specialised in the Energy
              sector, headquartered in Singapore with a strong presence across
              Asia and Europe.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-sans font-bold tracking-wide uppercase text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-text-on-dark-muted)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-periwinkle)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-sans font-bold tracking-wide uppercase text-white">
              Contact
            </h3>
            <address className="mt-4 space-y-3 text-sm not-italic leading-relaxed text-[var(--color-text-on-dark-muted)]">
              <p>
                The Gateway East, 152 Beach Road, #10-07
                <br />
                Singapore 189720
              </p>
              <p>
                <a
                  href="tel:+6588302558"
                  className="transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-periwinkle)]"
                >
                  +65 8830 2558
                </a>
              </p>
              <p>
                <a
                  href="mailto:sales@riviera-marine.com"
                  className="transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-periwinkle)]"
                >
                  sales@riviera-marine.com
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 sm:mt-16 border-t border-white/10 pt-8">
          <p className="text-xs text-center md:text-left text-[var(--color-text-on-dark-muted)]">
            &copy; {new Date().getFullYear()} Riviera Marine Solutions. All
            rights reserved. &middot; Registration No. 201928134Z
          </p>
        </div>
      </div>
    </footer>
  );
}
