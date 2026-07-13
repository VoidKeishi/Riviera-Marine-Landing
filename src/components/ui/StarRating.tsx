interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  className?: string;
}

export function StarRating({ rating, max = 5, size = 18, className = '' }: StarRatingProps) {
  return (
    <div
      role="img"
      aria-label={`Rated ${rating} out of ${max} stars`}
      className={`flex items-center gap-1 ${className}`}
    >
      {Array.from({ length: max }, (_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          className={i < Math.round(rating) ? 'text-[var(--color-star)]' : 'text-[var(--color-grey-300)]'}
        >
          <path d="M12 2l2.917 6.256 6.855.83-5.057 4.7 1.33 6.774L12 17.187 5.955 20.56l1.33-6.774-5.057-4.7 6.855-.83L12 2z" />
        </svg>
      ))}
    </div>
  );
}
