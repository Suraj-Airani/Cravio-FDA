import { Link } from 'react-router-dom';

export default function BrandLogo({ size = 'md', variant = 'full', onClick }) {
  if (variant === 'icon') {
    const iconDimension = size === 'lg' ? '48px' : size === 'sm' ? '32px' : '40px';
    return (
      <Link
        to="/"
        onClick={onClick}
        aria-label="Cravio Home"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          textDecoration: 'none',
          flexShrink: 0,
        }}
      >
        <img
          src="/cravio-icon.png"
          alt="Cravio"
          style={{
            width: iconDimension,
            height: iconDimension,
            objectFit: 'contain',
            borderRadius: 'var(--radius-pill)',
            display: 'block',
          }}
        />
      </Link>
    );
  }

  const heightClass =
    size === 'lg'
      ? 'h-10 sm:h-12'
      : size === 'sm'
      ? 'h-7 sm:h-8'
      : 'h-8 sm:h-10 md:h-11';

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Cravio Home"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        textDecoration: 'none',
        flexShrink: 0,
        userSelect: 'none',
      }}
    >
      <img
        src="/cravio-logo.png"
        alt="Cravio"
        className={`${heightClass} w-auto object-contain`}
        style={{
          display: 'block',
          mixBlendMode: 'multiply',
        }}
      />
    </Link>
  );
}
