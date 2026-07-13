import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="bg-white pt-28 pb-16 md:pt-40 md:pb-24 min-h-[60vh]">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12 text-center">
        <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl font-bold">
          Page not found
        </h1>
        <p className="mt-6 text-base md:text-lg text-[var(--color-text-muted)]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-10">
          <Button href="/">Back to Home</Button>
        </div>
      </div>
    </section>
  );
}
