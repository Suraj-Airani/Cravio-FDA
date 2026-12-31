import { useState } from 'react';
import { Utensils } from 'lucide-react';

export default function SafeImage({
  src,
  alt,
  className = '',
  style = {},
  loading = 'lazy',
}) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || 'Food photo'}
        className={className}
        style={{
          ...style,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--color-bg-subtle)',
          color: 'var(--color-text-muted)',
        }}
      >
        <Utensils size={28} strokeWidth={1.6} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onLoad={() => setLoaded(true)}
      onError={() => setHasError(true)}
      className={className}
      style={{
        ...style,
        opacity: loaded ? 1 : 0.85,
        transition: 'opacity var(--duration-base) var(--ease-out), transform var(--duration-slow) var(--ease-in-out)',
      }}
    />
  );
}
