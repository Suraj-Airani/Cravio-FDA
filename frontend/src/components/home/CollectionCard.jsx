import { ArrowRight } from 'lucide-react';
import SafeImage from '../common/SafeImage';

export default function CollectionCard({ image, title, subtitle, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative shrink-0 w-[220px] sm:w-auto h-[230px] sm:h-[265px] lg:h-[300px] overflow-hidden border-0 p-0 cursor-pointer text-left"
      style={{
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-md)',
      }}
    >
      <SafeImage
        src={image}
        alt={title}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--color-scrim-bottom)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: 'var(--space-10)',
          color: 'var(--color-text-inverse)',
        }}
      >
        <div
          className="text-base sm:text-[18px] leading-snug"
          style={{
            fontWeight: 'var(--font-medium)',
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-4)',
              fontSize: 'var(--text-body)',
              marginTop: 'var(--space-3)',
            }}
          >
            <span>{subtitle}</span>
            <ArrowRight size={14} aria-hidden="true" />
          </div>
        )}
      </div>
    </button>
  );
}
