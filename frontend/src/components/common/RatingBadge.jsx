import { Star } from 'lucide-react';

export default function RatingBadge({ rating, size = 'sm' }) {
  const numericRating = Number(rating || 0);
  const isHighRated = numericRating >= 4.0;
  const bg = isHighRated ? 'var(--color-bg-dark)' : 'var(--color-accent-warm)';

  return (
    <span
      aria-label={`Rated ${numericRating.toFixed(1)} out of 5`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
        backgroundColor: bg,
        color: 'var(--color-text-inverse)',
        borderRadius: 'var(--radius-xl)',
        padding: size === 'lg' ? 'var(--space-4) var(--space-7)' : 'var(--space-2) var(--space-6)',
        fontSize: size === 'lg' ? 'var(--text-body)' : 'var(--text-caption)',
        fontWeight: 'var(--font-semibold)',
        lineHeight: 'var(--lh-md)',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      <span>{numericRating.toFixed(1)}</span>
      <Star size={size === 'lg' ? 12 : 10} fill="currentColor" strokeWidth={0} aria-hidden="true" />
    </span>
  );
}
