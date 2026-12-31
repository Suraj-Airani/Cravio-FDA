export default function TabBar({
  tabs,
  activeTab,
  onChange,
  ariaLabel = 'Navigation tabs',
  variant = 'text',
  sticky = false,
  className = '',
}) {
  const isIconVariant = variant === 'icon';

  return (
    <div
      className={className}
      style={{
        position: sticky ? 'sticky' : 'relative',
        top: sticky ? 0 : 'auto',
        zIndex: sticky ? 25 : 'auto',
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="no-scrollbar flex items-center gap-4 sm:gap-8 overflow-x-auto"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.Icon;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={`inline-flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0 px-1 ${
                isIconVariant ? 'py-2.5 sm:py-3' : 'py-3'
              }`}
              style={{
                border: 'none',
                borderBottom: isActive
                  ? '2px solid var(--color-accent)'
                  : '2px solid transparent',
                backgroundColor: 'transparent',
                cursor: 'pointer',
                transition:
                  'color var(--duration-base) var(--ease-out), border-color var(--duration-base) var(--ease-out)',
              }}
            >
              {isIconVariant && Icon && (
                <span
                  className="w-9 h-9 sm:w-[52px] sm:h-[52px] inline-flex items-center justify-center shrink-0"
                  style={{
                    borderRadius: 'var(--radius-circle)',
                    backgroundColor: isActive
                      ? 'var(--color-accent-tint-strong)'
                      : 'var(--color-bg-subtle)',
                    color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                    transition: 'all var(--duration-base) var(--ease-out)',
                  }}
                >
                  <Icon
                    className="w-[18px] h-[18px] sm:w-6 sm:h-6"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
              )}

              <span
                className={
                  isIconVariant
                    ? 'text-sm sm:text-[20px] sm:leading-[32px]'
                    : 'text-sm sm:text-[18px] leading-[27px]'
                }
                style={{
                  fontWeight: isActive ? 'var(--font-medium)' : 'var(--font-regular)',
                  color: isActive ? 'var(--color-accent)' : 'var(--color-text-body)',
                }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
