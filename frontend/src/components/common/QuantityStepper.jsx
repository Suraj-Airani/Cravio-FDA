import { Minus, Plus } from 'lucide-react';

export default function QuantityStepper({
  quantity = 0,
  onAdd,
  onIncrement,
  onDecrement,
  itemName = 'item',
  variant = 'menu',
}) {
  if (quantity === 0 && onAdd) {
    return (
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Add ${itemName} to cart`}
        className="min-w-[84px] sm:min-w-[94px] h-9 inline-flex items-center justify-center gap-1"
        style={{
          borderRadius: 'var(--radius-pill)',
          border: '1px solid var(--color-accent)',
          backgroundColor: 'var(--color-surface)',
          color: 'var(--color-accent)',
          fontSize: 'var(--text-body)',
          fontWeight: 'var(--font-semibold)',
          boxShadow: 'var(--shadow-xl)',
          cursor: 'pointer',
        }}
      >
        <span>ADD</span>
        <Plus size={14} strokeWidth={2.5} aria-hidden="true" />
      </button>
    );
  }

  const isCompact = variant === 'cart';

  return (
    <div
      className={
        isCompact
          ? 'inline-flex items-center gap-2 px-2 py-0.5'
          : 'min-w-[84px] sm:min-w-[94px] h-9 px-2 inline-flex items-center justify-between'
      }
      style={{
        borderRadius: isCompact ? 'var(--radius-xl)' : 'var(--radius-pill)',
        border: isCompact ? '1px solid var(--color-accent)' : 'none',
        backgroundColor: isCompact ? 'var(--color-accent-tint)' : 'var(--color-accent)',
        color: isCompact ? 'var(--color-accent)' : 'var(--color-text-inverse)',
        boxShadow: isCompact ? 'none' : 'var(--shadow-xl)',
        fontWeight: 'var(--font-semibold)',
        fontSize: 'var(--text-body)',
      }}
    >
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Decrease quantity of ${itemName}`}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          padding: isCompact ? '2px' : 'var(--space-3)',
          display: 'inline-flex',
        }}
      >
        <Minus size={isCompact ? 12 : 14} strokeWidth={2.5} />
      </button>
      <span>{quantity}</span>
      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Increase quantity of ${itemName}`}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          padding: isCompact ? '2px' : 'var(--space-3)',
          display: 'inline-flex',
        }}
      >
        <Plus size={isCompact ? 12 : 14} strokeWidth={2.5} />
      </button>
    </div>
  );
}
