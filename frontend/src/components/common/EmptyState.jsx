import { SearchX } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No matching restaurants found',
  description = 'Try clearing a few filters or searching for another dish or cuisine.',
  actionLabel = 'Reset all filters',
  onAction,
}) {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-bg-subtle)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: 'var(--space-17) var(--space-13)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--space-9)',
      }}
    >
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: 'var(--radius-circle)',
          backgroundColor: 'var(--color-accent-tint)',
          color: 'var(--color-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SearchX size={28} />
      </div>

      <h3
        style={{
          fontSize: 'var(--text-title)',
          lineHeight: 'var(--lh-card)',
          fontWeight: 'var(--font-medium)',
          color: 'var(--color-text-primary)',
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: 'var(--text-body)',
          lineHeight: 'var(--lh-body)',
          color: 'var(--color-text-body)',
          maxWidth: '420px',
        }}
      >
        {description}
      </p>

      {onAction && (
        <Button onClick={onAction} size="lg" className="mt-1">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
