import { Link } from 'react-router-dom';
import { useApp } from '../../hooks/useApp';

export default function Breadcrumbs({ trail }) {
  const { currentCity, selectedLocality, activeMode, resetFilters } = useApp();

  const modeLabel =
    activeMode === 'dining'
      ? 'Dining Out'
      : activeMode === 'nightlife'
      ? 'Nightlife'
      : 'Delivery Restaurants';

  const items = trail || [
    { label: 'Home', to: '/', onClick: resetFilters },
    { label: 'India', to: '/', onClick: resetFilters },
    { label: currentCity.name, to: '/', onClick: resetFilters },
    { label: `${selectedLocality} ${modeLabel}` },
  ];

  return (
    <nav
      aria-label="Breadcrumb"
      className="cravio-container"
      style={{
        paddingTop: 'var(--space-9)',
        paddingBottom: 'var(--space-8)',
      }}
    >
      <ol
        style={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 'var(--space-5)',
          fontSize: 'var(--text-caption)',
          lineHeight: 'var(--lh-md)',
          color: 'var(--color-text-secondary)',
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-5)' }}>
              {isLast || !item.to ? (
                <span style={{ color: isLast ? 'var(--color-text-muted)' : 'var(--color-text-secondary)' }}>
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  onClick={item.onClick}
                  style={{
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none',
                  }}
                >
                  {item.label}
                </Link>
              )}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
