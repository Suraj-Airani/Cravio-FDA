export default function RestaurantCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="p-2 sm:p-2.5"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-card)',
      }}
    >
      <div
        className="cravio-skeleton h-[195px] sm:h-[224px] md:h-[248px] mb-2"
        style={{
          borderRadius: 'var(--radius-card)',
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 'var(--space-8)',
          marginBottom: 'var(--space-6)',
        }}
      >
        <div
          className="cravio-skeleton"
          style={{ height: '20px', width: '65%', borderRadius: 'var(--radius-lg)' }}
        />
        <div
          className="cravio-skeleton"
          style={{ height: '20px', width: '44px', borderRadius: 'var(--radius-xl)' }}
        />
      </div>
      <div
        className="cravio-skeleton"
        style={{
          height: '16px',
          width: '85%',
          borderRadius: 'var(--radius-lg)',
          marginBottom: 'var(--space-6)',
        }}
      />
      <div
        className="cravio-skeleton"
        style={{ height: '14px', width: '55%', borderRadius: 'var(--radius-lg)' }}
      />
    </div>
  );
}
