import { useState } from 'react';
import { ChevronDown, ChevronRight, ChevronUp } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import SectionHeader from '../common/SectionHeader';

export default function LocalitiesSection({ onSelectLocality }) {
  const { currentCity, selectedLocality, selectLocation } = useApp();
  const [showAll, setShowAll] = useState(false);

  const visibleLocalities = showAll
    ? currentCity.localities
    : currentCity.localities.slice(0, 8);

  return (
    <section
      aria-labelledby="localities-heading"
      className="py-6 sm:py-9"
    >
      <div className="cravio-container">
        <SectionHeader
          id="localities-heading"
          title={
            <>
              Popular localities in and around{' '}
              <span style={{ fontWeight: 'var(--font-semibold)' }}>{currentCity.name}</span>
            </>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {visibleLocalities.map((loc) => {
            const active = loc.name === selectedLocality;
            return (
              <button
                key={loc.name}
                type="button"
                onClick={() => {
                  selectLocation(currentCity.id, loc.name);
                  if (onSelectLocality) onSelectLocality();
                }}
                className="flex items-center justify-between px-4 py-3 sm:py-3.5"
                style={{
                  borderRadius: 'var(--radius-pill)',
                  border: `1px solid ${active ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  backgroundColor: active ? 'var(--color-accent-tint)' : 'var(--color-surface)',
                  boxShadow: 'var(--shadow-md)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'box-shadow var(--duration-base) var(--ease-out)',
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    className="text-base sm:text-[20px] leading-snug truncate"
                    style={{
                      fontWeight: 'var(--font-regular)',
                      color: active ? 'var(--color-accent)' : 'var(--color-text-primary)',
                    }}
                  >
                    {loc.name}
                  </div>
                  <div
                    style={{
                      fontSize: 'var(--text-body)',
                      color: 'var(--color-text-body)',
                    }}
                  >
                    {loc.placesCount} places
                  </div>
                </div>
                <ChevronRight
                  size={18}
                  color={active ? 'var(--color-accent)' : 'var(--color-text-primary)'}
                  aria-hidden="true"
                />
              </button>
            );
          })}

          {currentCity.localities.length > 8 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="flex items-center justify-center gap-2 p-3 sm:p-4 text-base sm:text-[18px]"
              style={{
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-surface)',
                boxShadow: 'var(--shadow-md)',
                cursor: 'pointer',
                color: 'var(--color-text-primary)',
              }}
            >
              <span>{showAll ? 'see less' : 'see more'}</span>
              {showAll ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
