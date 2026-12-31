export default function Badge({
  children,
  variant = 'accent',
  className = '',
  style = {},
}) {
  const stylesByVariant = {
    accent: {
      backgroundColor: 'var(--color-accent)',
      color: 'var(--color-text-inverse)',
      borderRadius: 'var(--radius-pill)',
    },
    ribbon: {
      backgroundColor: 'var(--color-accent)',
      color: 'var(--color-text-inverse)',
      borderRadius: 'var(--radius-ribbon)',
      boxShadow: 'var(--shadow-md)',
    },
    green: {
      backgroundColor: 'var(--color-bg-dark)',
      color: 'var(--color-text-inverse)',
      borderRadius: 'var(--radius-lg)',
    },
    'green-soft': {
      backgroundColor: 'var(--color-dark-tint)',
      color: 'var(--color-bg-dark)',
      border: '1px solid var(--color-bg-dark)',
      borderRadius: 'var(--radius-xl)',
    },
    warm: {
      backgroundColor: 'var(--color-warm-tint)',
      color: 'var(--color-text-primary)',
      borderRadius: 'var(--radius-lg)',
    },
    overlay: {
      backgroundColor: 'var(--color-overlay)',
      color: 'var(--color-text-light)',
      borderRadius: 'var(--radius-md)',
    },
    dashed: {
      backgroundColor: 'var(--color-accent-tint)',
      color: 'var(--color-accent)',
      border: '1px dashed var(--color-accent)',
      borderRadius: 'var(--radius-lg)',
    },
    cuisine: {
      backgroundColor: 'var(--color-surface)',
      color: 'var(--color-bg-dark)',
      border: '1px solid var(--color-border-strong)',
      borderRadius: 'var(--radius-card)',
    },
  };

  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold ${className}`}
      style={{
        padding: 'var(--space-2) var(--space-7)',
        lineHeight: 'var(--lh-md)',
        ...(stylesByVariant[variant] || stylesByVariant.accent),
        ...style,
      }}
    >
      {children}
    </span>
  );
}
