export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  disabled = false,
  className = '',
  style = {},
  ...props
}) {
  const variantStyles = {
    primary: {
      backgroundColor: disabled ? 'var(--color-border-strong)' : 'var(--color-accent)',
      color: 'var(--color-text-inverse)',
      border: 'none',
    },
    outline: {
      backgroundColor: 'var(--color-surface)',
      color: 'var(--color-text-primary)',
      border: '1px solid var(--color-border-strong)',
    },
    'outline-accent': {
      backgroundColor: 'var(--color-accent-tint)',
      color: 'var(--color-accent)',
      border: '1px solid var(--color-accent)',
    },
    dark: {
      backgroundColor: 'var(--color-text-primary)',
      color: 'var(--color-text-inverse)',
      border: 'none',
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--color-accent)',
      border: 'none',
    },
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-1.5 font-medium transition-all ${
        sizeClasses[size] || sizeClasses.md
      } ${fullWidth ? 'w-full' : ''} ${className}`}
      style={{
        borderRadius: 'var(--radius-pill)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...(variantStyles[variant] || variantStyles.primary),
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
