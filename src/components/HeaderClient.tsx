'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Wordmark } from '@/components/ui/Wordmark';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/our-services', label: 'Our Services' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/safe-glo', label: 'Safe Glo' },
  { href: '/contact', label: 'Contact' },
] as const;

export function HeaderClient() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // On the homepage the header floats transparent over the dark water hero
  // until the page scrolls; everywhere else it is solid ivory from the top.
  const overHero = pathname === '/' && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-navy focus:px-4 focus:py-2 focus:text-ivory focus:text-sm focus:font-semibold focus:outline-none"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 z-50 w-full transition-all duration-[var(--duration-base)] ${
          overHero
            ? 'bg-transparent border-b border-transparent'
            : 'bg-ivory shadow-sm border-b border-hairline'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
          {/* Brand */}
          <Link
            href="/"
            aria-label="Riviera Marine Solutions - Home"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-light"
          >
            <Wordmark tone={overHero ? 'light' : 'dark'} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`relative text-sm font-sans font-medium transition-colors duration-[var(--duration-fast)] focus-visible:outline-none focus-visible:ring-2 rounded-sm ${
                  overHero
                    ? `focus-visible:ring-brass-light hover:text-white ${
                        isActive(link.href) ? 'text-white font-semibold' : 'text-white/85'
                      }`
                    : `focus-visible:ring-navy focus-visible:ring-offset-2 hover:text-navy ${
                        isActive(link.href)
                          ? 'text-navy font-semibold'
                          : 'text-[var(--color-text-body)]'
                      }`
                } ${
                  isActive(link.href)
                    ? 'after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:bg-brass'
                    : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className={`inline-flex items-center px-5 py-2.5 text-xs font-sans font-semibold uppercase tracking-[0.12em] transition-all duration-[var(--duration-base)] focus-visible:outline-none focus-visible:ring-2 ${
                overHero
                  ? 'bg-brass text-navy hover:bg-brass-light focus-visible:ring-brass-light'
                  : 'bg-navy text-ivory shadow-[0_4px_14px_-3px_rgba(7,26,43,0.35)] hover:bg-navy-soft hover:shadow-[0_6px_20px_-3px_rgba(7,26,43,0.45)] focus-visible:ring-navy focus-visible:ring-offset-2'
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden p-2 transition-colors duration-[var(--duration-fast)] focus-visible:outline-none focus-visible:ring-2 rounded-sm ${
              overHero
                ? 'text-white focus-visible:ring-brass-light'
                : 'text-[var(--color-text-body)] focus-visible:ring-navy'
            }`}
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-drawer"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-[var(--duration-base)] lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-navy/50"
          onClick={closeDrawer}
        />

        {/* Drawer */}
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={`absolute right-0 top-0 h-full w-full max-w-xs bg-ivory border-l border-hairline transition-transform duration-[var(--duration-base)] ease-[var(--ease-flow)] ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Close button */}
          <div className="flex items-center justify-between px-6 h-18 border-b border-hairline">
            <Wordmark />
            <button
              onClick={closeDrawer}
              className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors duration-[var(--duration-fast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy rounded-sm"
              aria-label="Close menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </svg>
            </button>
          </div>

          {/* Drawer nav */}
          <nav className="px-6 py-8" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeDrawer}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={`block py-3 text-base font-sans font-medium transition-colors duration-[var(--duration-fast)] hover:text-navy ${
                      isActive(link.href)
                        ? 'text-navy font-semibold border-l-2 border-brass pl-3'
                        : 'text-[var(--color-text-body)]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile CTA */}
            <div className="mt-8 pt-8 border-t border-hairline">
              <Link
                href="/contact"
                onClick={closeDrawer}
                className="flex items-center justify-center w-full px-6 py-3.5 text-xs font-sans font-semibold uppercase tracking-[0.12em] text-ivory bg-navy shadow-[0_4px_14px_-3px_rgba(7,26,43,0.35)]"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
