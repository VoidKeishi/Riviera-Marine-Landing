import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ivory' | 'outline-light';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}

type ButtonAsLink = ButtonBaseProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, 'href' | 'className'>;
type ButtonAsButton = ButtonBaseProps & { href?: never } & Omit<ComponentPropsWithoutRef<'button'>, 'className'>;

type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-navy text-ivory font-semibold',
    'shadow-[0_4px_14px_-3px_rgba(7,26,43,0.35)]',
    'hover:bg-navy-soft hover:shadow-[0_6px_20px_-3px_rgba(7,26,43,0.45)]',
    'active:scale-[0.98]',
  ].join(' '),
  secondary: [
    'border border-navy text-navy',
    'hover:bg-navy/5',
  ].join(' '),
  // Warm-white fill — the primary CTA on navy bands and the photo hero.
  // (Replaces the old brass fill: a brass *field* blew the 3–5% accent budget.)
  ivory: [
    'bg-ivory text-navy font-semibold',
    'hover:bg-white',
    'active:scale-[0.98]',
  ].join(' '),
  // Ivory outline — secondary CTA on navy bands / the photo hero
  'outline-light': [
    'border border-ivory/60 text-ivory',
    'hover:border-ivory hover:bg-ivory/10',
    'focus-visible:ring-ivory focus-visible:ring-offset-0',
  ].join(' '),
};

const baseStyles = [
  'inline-flex items-center justify-center',
  'rounded-none px-8 py-3.5',
  'text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.12em]',
  'transition-all duration-[var(--duration-base)]',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2',
].join(' ');

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if ('href' in props && props.href) {
    const { href, ...linkProps } = props as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
