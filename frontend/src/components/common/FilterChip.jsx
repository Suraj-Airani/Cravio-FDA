import { X } from 'lucide-react';

export default function FilterChip({
  children,
  active = false,
  tone = 'accent',
  removable = false,
  badgeCount,
  className = '',
  style = {},
  onClick,
  ...props
}) {
  const activeColor = tone === 'green' ? 'var(--color-bg-dark)' : 'var(--color-accent)';
  const activeBg =
    tone === 'green'
      ? 'var(--color-dark-tint)'
      : tone === 'warm'
      ? 'var(--color-warm-tint)'
      : 'var(--color-accent-tint)';
  const activeBorder = tone === 'warm' ? 'var(--color-accent-warm)' : activeColor;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm whitespace-nowrap shrink-0 ${className}`}
      style={{
        borderRadius: 'var(--radius-pill)',
        border: `1px solid ${active ? activeBorder : 'var(--color-border-strong)'}`,
        backgroundColor: active ? activeBg : 'var(--color-surface)',
        color: active
          ? tone === 'warm'
            ? 'var(--color-text-primary)'
            : activeColor
          : 'var(--color-text-body)',
        fontWeight: active ? 'var(--font-medium)' : 'var(--font-regular)',
        boxShadow: 'var(--shadow-md)',
        cursor: 'pointer',
        transition: 'all var(--duration-base) var(--ease-out)',
        ...style,
      }}
      {...props}
    >
      {badgeCount > 0 && (
        <span
          style={{
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-text-inverse)',
            borderRadius: 'var(--radius-lg)',
            minWidth: '18px',
            height: '18px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 'var(--text-caption)',
            fontWeight: 'var(--font-semibold)',
            padding: '0 var(--space-3)',
          }}
        >
          {badgeCount}
        </span>
      )}
      {children}
      {active && removable && <X size={13} aria-hidden="true" />}
    </button>
  );
}
