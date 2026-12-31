import SafeImage from './SafeImage';

export default function CircularCard({
  image,
  title,
  subtitle,
  badge,
  active = false,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active || undefined}
      className="shrink-0 w-[90px] sm:w-[124px] md:w-[150px] flex flex-col items-center gap-1.5 p-1"
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        textAlign: 'center',
      }}
    >
      <div
        className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36"
        style={{
          borderRadius: 'var(--radius-circle)',
          overflow: 'hidden',
          border: active
            ? '3px solid var(--color-accent)'
            : badge
            ? '1px solid var(--color-border)'
            : '2px solid transparent',
          padding: badge ? 'var(--space-4)' : 0,
          backgroundColor: 'var(--color-surface)',
          boxShadow: badge ? 'var(--shadow-xl)' : 'var(--shadow-md)',
          transition: 'transform var(--duration-base) var(--ease-out)',
        }}
      >
        <SafeImage
          src={image}
          alt={title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: 'var(--radius-circle)',
          }}
        />
        {badge && (
          <span
            className="hidden sm:inline-block"
            style={{
              position: 'absolute',
              bottom: '8px',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-accent)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-pill)',
              padding: 'var(--space-2) var(--space-7)',
              fontSize: 'var(--text-caption)',
              fontWeight: 'var(--font-semibold)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {badge}
          </span>
        )}
      </div>

      <span
        className="text-xs sm:text-base md:text-[18px] leading-snug mt-0.5 line-clamp-1"
        style={{
          fontWeight: active ? 'var(--font-semibold)' : 'var(--font-medium)',
          color: active ? 'var(--color-accent)' : 'var(--color-text-primary)',
        }}
      >
        {title}
      </span>

      {subtitle && (
        <span
          style={{
            fontSize: 'var(--text-caption)',
            color: 'var(--color-text-secondary)',
          }}
        >
          {subtitle}
        </span>
      )}
    </button>
  );
}
