import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LocateFixed, MapPin } from 'lucide-react';
import { CITIES } from '../../data/locations';
import { useApp } from '../../hooks/useApp';

export default function LocationSelector({ fullWidth = false }) {
  const { currentCity, selectedLocality, selectLocation, showToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleDetectLocation = () => {
    setDetecting(true);
    setTimeout(() => {
      setDetecting(false);
      selectLocation('bengaluru', 'Indiranagar');
      setIsOpen(false);
      showToast('Location detected: Indiranagar, Bengaluru', 'success');
    }, 550);
  };

  return (
    <div
      ref={wrapperRef}
      className={fullWidth ? 'w-full' : ''}
      style={{ position: 'relative', flexShrink: 0 }}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Delivery location: ${selectedLocality}, ${currentCity.name}`}
        className={
          fullWidth
            ? 'w-full flex items-center gap-2 py-2 px-1'
            : 'flex items-center gap-2 py-2 px-3 sm:min-w-[180px] sm:max-w-[235px]'
        }
        style={{
          backgroundColor: 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          color: 'var(--color-text-primary)',
        }}
      >
        <MapPin
          size={18}
          fill="var(--color-accent)"
          color="var(--color-accent)"
          style={{ flexShrink: 0 }}
          aria-hidden="true"
        />
        <span
          style={{
            flex: 1,
            fontSize: 'var(--text-body)',
            lineHeight: 'var(--lh-md)',
            color: 'var(--color-text-body)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {selectedLocality}, {currentCity.name}
        </span>
        <ChevronDown
          size={15}
          color="var(--color-text-primary)"
          style={{
            flexShrink: 0,
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform var(--duration-base) var(--ease-in-out)',
          }}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label="Select delivery city and locality"
          className="cravio-slide-up"
          style={{
            position: 'absolute',
            top: 'calc(100% + var(--space-7))',
            left: 0,
            width: 'min(340px, calc(100vw - 24px))',
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-pill)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 60,
            overflow: 'hidden',
          }}
        >
          <button
            type="button"
            onClick={handleDetectLocation}
            disabled={detecting}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-9)',
              padding: 'var(--space-10) var(--space-11)',
              backgroundColor: 'var(--color-surface)',
              border: 'none',
              borderBottom: '1px solid var(--color-border)',
              cursor: detecting ? 'wait' : 'pointer',
              textAlign: 'left',
              color: 'var(--color-accent)',
            }}
          >
            <LocateFixed size={18} aria-hidden="true" />
            <div>
              <div style={{ fontSize: 'var(--text-body)', fontWeight: 'var(--font-medium)' }}>
                {detecting ? 'Detecting GPS location...' : 'Detect current location'}
              </div>
              <div
                style={{
                  fontSize: 'var(--text-caption)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                Using GPS • Instant neighborhood match
              </div>
            </div>
          </button>

          <div
            style={{
              padding: 'var(--space-9) var(--space-11)',
              borderBottom: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-bg-subtle)',
            }}
          >
            <div
              style={{
                fontSize: 'var(--text-caption)',
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-6)',
                fontWeight: 'var(--font-medium)',
              }}
            >
              Switch city
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-6)' }}>
              {CITIES.map((city) => {
                const isSelected = city.id === currentCity.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => selectLocation(city.id, city.defaultLocality)}
                    style={{
                      padding: 'var(--space-4) var(--space-8)',
                      borderRadius: 'var(--radius-pill)',
                      border: `1px solid ${
                        isSelected ? 'var(--color-accent)' : 'var(--color-border-strong)'
                      }`,
                      backgroundColor: isSelected
                        ? 'var(--color-accent-tint)'
                        : 'var(--color-surface)',
                      color: isSelected
                        ? 'var(--color-accent)'
                        : 'var(--color-text-primary)',
                      fontSize: 'var(--text-caption)',
                      fontWeight: 'var(--font-medium)',
                      cursor: 'pointer',
                    }}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ maxHeight: '220px', overflowY: 'auto', padding: 'var(--space-6) 0' }}>
            <div
              style={{
                padding: 'var(--space-4) var(--space-11)',
                fontSize: 'var(--text-caption)',
                color: 'var(--color-text-muted)',
              }}
            >
              Popular areas in {currentCity.name}
            </div>
            {currentCity.localities.map((loc) => {
              const active = loc.name === selectedLocality;
              return (
                <button
                  key={loc.name}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    selectLocation(currentCity.id, loc.name);
                    setIsOpen(false);
                  }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 'var(--space-7) var(--space-11)',
                    border: 'none',
                    backgroundColor: active
                      ? 'var(--color-accent-tint)'
                      : 'transparent',
                    color: active
                      ? 'var(--color-accent)'
                      : 'var(--color-text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: 'var(--text-body)',
                  }}
                >
                  <span style={{ fontWeight: active ? 'var(--font-medium)' : 'var(--font-regular)' }}>
                    {loc.name}
                  </span>
                  <span style={{ fontSize: 'var(--text-caption)', color: 'var(--color-text-secondary)' }}>
                    {loc.placesCount} places
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
