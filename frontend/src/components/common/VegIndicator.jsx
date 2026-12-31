export default function VegIndicator({ veg = true, size = 14 }) {
  const color = veg ? 'var(--color-bg-dark)' : 'var(--color-accent)';

  return (
    <span
      title={veg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={veg ? 'Vegetarian' : 'Non-Vegetarian'}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${size}px`,
        height: `${size}px`,
        border: `1.5px solid ${color}`,
        borderRadius: 'var(--radius-md)',
        backgroundColor: 'var(--color-surface)',
        flexShrink: 0,
      }}
    >
      {veg ? (
        <span
          style={{
            width: `${Math.round(size * 0.48)}px`,
            height: `${Math.round(size * 0.48)}px`,
            borderRadius: 'var(--radius-circle)',
            backgroundColor: color,
          }}
        />
      ) : (
        <span
          style={{
            width: 0,
            height: 0,
            borderLeft: `${Math.round(size * 0.28)}px solid transparent`,
            borderRight: `${Math.round(size * 0.28)}px solid transparent`,
            borderBottom: `${Math.round(size * 0.5)}px solid ${color}`,
          }}
        />
      )}
    </span>
  );
}
