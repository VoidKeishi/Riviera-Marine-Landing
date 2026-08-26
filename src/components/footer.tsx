import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { aboutCloser, email, offices } from "@/content/site";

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
    <footer data-surface="navy" className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-block"
              aria-label="Riviera Marine Solutions - Home"
            >
              <Wordmark tone="light" className="h-10 sm:h-11" />
            </Link>
            <p className="mt-5 text-sm font-semibold text-white">
              Mobilising Success, Together.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-on-dark-muted)] max-w-sm">
              {aboutCloser}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <span className="brass-rule w-6" aria-hidden="true" />
            <h3 className="mt-4 text-sm font-sans font-bold tracking-[0.14em] uppercase text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-text-on-dark-muted)] transition-colors duration-[var(--duration-fast)] hover:text-brass-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <span className="brass-rule w-6" aria-hidden="true" />
            <h3 className="mt-4 text-sm font-sans font-bold tracking-[0.14em] uppercase text-white">
              Contact
            </h3>
            <address className="mt-4 space-y-4 text-sm not-italic leading-relaxed text-[var(--color-text-on-dark-muted)]">
              {offices.map((office) => (
                <div key={office.id}>
                  <p className="font-semibold text-white">
                    {office.city}
                    {office.id === "singapore" ? " — HQ" : ""}
                  </p>
                  <p className="mt-1">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <p className="mt-1">
                    <a
                      href={office.phoneHref}
                      className="transition-colors duration-[var(--duration-fast)] hover:text-brass-light"
                    >
                      {office.phone}
                    </a>
                  </p>
                </div>
              ))}
              <p>
                <a
                  href={`mailto:${email}`}
                  className="transition-colors duration-[var(--duration-fast)] hover:text-brass-light"
                >
                  {email}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 sm:mt-16 border-t border-white/12 pt-8">
          <p className="text-xs text-center md:text-left text-[var(--color-text-on-dark-muted)]">
            &copy; {new Date().getFullYear()} Riviera Marine Solutions. All
            rights reserved. &middot; Registration No. 201928134Z
          </p>
        </div>
      </div>
    </footer>
  );
}
