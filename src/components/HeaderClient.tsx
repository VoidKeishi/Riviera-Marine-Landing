'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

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
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-[var(--color-blue-royal)] focus:px-4 focus:py-2 focus:text-white focus:text-sm focus:font-semibold focus:outline-none"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 z-50 w-full bg-white transition-all duration-[var(--duration-base)] ${
          isScrolled
            ? 'shadow-sm border-b border-[var(--color-grey-100)]'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
          {/* Logo */}
          <Link href="/" aria-label="Riviera Marine Solutions - Home">
            <Image
              src="/logo.png"
              alt="Riviera Marine Solutions"
              width={193}
              height={58}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`text-sm font-sans font-medium transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-blue)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-royal)] focus-visible:ring-offset-2 rounded-sm ${
                  isActive(link.href)
                    ? 'text-[var(--color-blue)] font-semibold'
                    : 'text-[var(--color-text-body)]'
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
              className="inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-sans font-semibold text-white bg-[var(--color-blue)] shadow-[0_4px_14px_-3px_rgba(19,3,144,0.35)] transition-all duration-[var(--duration-base)] hover:bg-[var(--color-blue-mid)] hover:shadow-[0_6px_20px_-3px_rgba(19,3,144,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-royal)] focus-visible:ring-offset-2"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-[var(--color-text-body)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-royal)] rounded-sm"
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
          className="absolute inset-0 bg-black/40"
          onClick={closeDrawer}
        />

        {/* Drawer */}
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={`absolute right-0 top-0 h-full w-full max-w-xs bg-white border-l border-[var(--color-grey-100)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-flow)] ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Close button */}
          <div className="flex items-center justify-between px-6 h-18 border-b border-[var(--color-grey-100)]">
            <Image
              src="/logo.png"
              alt="Riviera Marine Solutions"
              width={193}
              height={58}
              className="h-8 w-auto"
            />
            <button
              onClick={closeDrawer}
              className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors duration-[var(--duration-fast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-royal)] rounded-sm"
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
                    className={`block py-3 text-base font-sans font-medium transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-blue)] ${
                      isActive(link.href)
                        ? 'text-[var(--color-blue)] font-semibold'
                        : 'text-[var(--color-text-body)]'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile CTA */}
            <div className="mt-8 pt-8 border-t border-[var(--color-grey-100)]">
              <Link
                href="/contact"
                onClick={closeDrawer}
                className="flex items-center justify-center w-full rounded-lg px-6 py-3.5 text-sm font-sans font-semibold text-white bg-[var(--color-blue)] shadow-[0_4px_14px_-3px_rgba(19,3,144,0.35)]"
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
