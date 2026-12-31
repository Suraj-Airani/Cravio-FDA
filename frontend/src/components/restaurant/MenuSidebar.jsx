export default function MenuSidebar({ categories, activeCategory, onSelectCategory }) {
  return (
    <aside
      aria-label="Menu categories"
      className="hidden md:block"
      style={{
        width: '240px',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: '70px',
          borderRight: '1px solid var(--color-border)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {categories.map((cat) => {
          const active = activeCategory === cat.category;
          return (
            <button
              key={cat.category}
              type="button"
              onClick={() => onSelectCategory(cat.category)}
              style={{
                padding: 'var(--space-9) var(--space-10)',
                textAlign: 'left',
                border: 'none',
                borderRight: active
                  ? '3px solid var(--color-accent)'
                  : '3px solid transparent',
                background: active
                  ? 'linear-gradient(90deg, transparent 0%, var(--color-accent-tint) 100%)'
                  : 'transparent',
                color: active ? 'var(--color-accent)' : 'var(--color-text-body)',
                fontSize: 'var(--text-subhead)',
                lineHeight: 'var(--lh-base)',
                fontWeight: active ? 'var(--font-medium)' : 'var(--font-regular)',
                cursor: 'pointer',
              }}
            >
              {cat.category} ({cat.items.length})
            </button>
          );
        })}
      </div>
    </aside>
  );
}
