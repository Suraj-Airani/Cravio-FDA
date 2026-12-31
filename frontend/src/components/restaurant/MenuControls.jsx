import { Search, X } from 'lucide-react';
import FilterChip from '../common/FilterChip';

export default function MenuControls({
  menuQuery,
  onMenuQueryChange,
  vegOnly,
  onToggleVegOnly,
  bestsellerOnly,
  onToggleBestsellerOnly,
}) {
  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5"
      style={{ borderBottom: '1px solid var(--color-border)' }}
    >
      <div
        className="w-full sm:max-w-[340px] flex items-center gap-2 h-10 px-3"
        style={{
          borderRadius: 'var(--radius-pill)',
          border: '1px solid var(--color-border-strong)',
          backgroundColor: 'var(--color-surface)',
        }}
      >
        <Search size={15} color="var(--color-text-secondary)" aria-hidden="true" />
        <input
          type="search"
          value={menuQuery}
          onChange={(e) => onMenuQueryChange(e.target.value)}
          placeholder="Search within menu"
          aria-label="Search within menu"
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            backgroundColor: 'transparent',
            color: 'var(--color-text-primary)',
            fontSize: 'var(--text-body)',
            minWidth: 0,
          }}
        />
        {menuQuery && (
          <button
            type="button"
            onClick={() => onMenuQueryChange('')}
            aria-label="Clear menu search"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              display: 'inline-flex',
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <FilterChip
          active={vegOnly}
          tone="green"
          removable
          onClick={() => onToggleVegOnly(!vegOnly)}
        >
          <span>Veg Only</span>
        </FilterChip>

        <FilterChip
          active={bestsellerOnly}
          tone="warm"
          removable
          onClick={() => onToggleBestsellerOnly(!bestsellerOnly)}
        >
          <span>Bestseller</span>
        </FilterChip>
      </div>
    </div>
  );
}
