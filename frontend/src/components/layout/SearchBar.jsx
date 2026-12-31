import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Clock } from 'lucide-react';
import { RESTAURANTS } from '../../data/restaurants';
import { useApp } from '../../hooks/useApp';
import LocationSelector from './LocationSelector';
import SafeImage from '../common/SafeImage';
import RatingBadge from '../common/RatingBadge';

export default function SearchBar({ compact = false }) {
  const { searchQuery, setSearchQuery } = useApp();
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    }
    function handleEscape(e) {
      if (e.key === 'Escape') setIsFocused(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const matchedRestaurants = RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.cuisines.some((c) => c.toLowerCase().includes(q)) ||
        r.locality.toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((r) => ({
        type: 'restaurant',
        id: r.id,
        title: r.name,
        subtitle: `${r.cuisines.slice(0, 2).join(', ')} • ${r.locality}`,
        rating: r.rating,
        eta: `${r.deliveryTime} min`,
        image: r.image,
      }));

    const matchedDishes = [];
    for (const r of RESTAURANTS) {
      for (const cat of r.menu) {
        for (const item of cat.items) {
          if (item.name.toLowerCase().includes(q)) {
            matchedDishes.push({
              type: 'dish',
              id: `${r.id}-${item.id}`,
              restaurantId: r.id,
              title: item.name,
              subtitle: `Dish at ${r.name} • ₹${item.price}`,
              rating: item.rating,
              eta: `${r.deliveryTime} min`,
              image: item.image,
            });
          }
          if (matchedDishes.length >= 3) break;
        }
        if (matchedDishes.length >= 3) break;
      }
      if (matchedDishes.length >= 3) break;
    }

    return [...matchedRestaurants, ...matchedDishes].slice(0, 6);
  }, [searchQuery]);

  const showDropdown = isFocused && searchQuery.trim().length > 0;

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        flex: 1,
        width: '100%',
        maxWidth: compact ? '100%' : '680px',
      }}
    >
      <div
        className="h-11 sm:h-[52px]"
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'var(--color-surface)',
          border: `1px solid ${isFocused ? 'var(--color-border-muted)' : 'var(--color-border)'}`,
          borderRadius: 'var(--radius-pill)',
          boxShadow: 'var(--shadow-xl)',
          transition: 'border-color var(--duration-base) var(--ease-out)',
        }}
      >
        <div className="hidden sm:flex items-center">
          <LocationSelector />
          <span
            aria-hidden="true"
            style={{
              width: '1px',
              height: '20px',
              backgroundColor: 'var(--color-border-strong)',
              flexShrink: 0,
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flex: 1,
            padding: '0 var(--space-9)',
            gap: 'var(--space-7)',
            minWidth: 0,
          }}
        >
          <Search
            size={17}
            color="var(--color-text-secondary)"
            style={{ flexShrink: 0 }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onFocus={() => setIsFocused(true)}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for restaurant, cuisine or a dish"
            aria-label="Search for restaurant, cuisine or a dish"
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              backgroundColor: 'transparent',
              color: 'var(--color-text-primary)',
              fontSize: 'var(--text-body)',
              lineHeight: 'var(--lh-base)',
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search query"
              style={{
                border: 'none',
                backgroundColor: 'var(--color-bg-subtle)',
                color: 'var(--color-text-secondary)',
                borderRadius: 'var(--radius-circle)',
                width: '22px',
                height: '22px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {showDropdown && (
        <div
          role="listbox"
          aria-label="Search suggestions"
          className="cravio-slide-up"
          style={{
            position: 'absolute',
            top: 'calc(100% + var(--space-7))',
            left: 0,
            right: 0,
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-pill)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 55,
            overflow: 'hidden',
            maxHeight: '65vh',
            overflowY: 'auto',
          }}
        >
          {suggestions.length === 0 ? (
            <div
              style={{
                padding: 'var(--space-13)',
                textAlign: 'center',
                color: 'var(--color-text-secondary)',
                fontSize: 'var(--text-body)',
              }}
            >
              No dishes or restaurants match &ldquo;{searchQuery}&rdquo;
            </div>
          ) : (
            suggestions.map((item) => (
              <button
                key={item.id}
                type="button"
                role="option"
                onClick={() => {
                  setIsFocused(false);
                  navigate(`/restaurant/${item.restaurantId || item.id}`);
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-8)',
                  padding: 'var(--space-8) var(--space-10)',
                  border: 'none',
                  borderBottom: '1px solid var(--color-bg-subtle)',
                  backgroundColor: 'var(--color-surface)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-10 h-10 sm:w-12 sm:h-12"
                  style={{
                    borderRadius: 'var(--radius-pill)',
                    objectFit: 'cover',
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 'var(--text-body)',
                      fontWeight: 'var(--font-medium)',
                      color: 'var(--color-text-primary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 'var(--text-caption)',
                      color: 'var(--color-text-secondary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {item.subtitle}
                  </div>
                </div>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: 'var(--space-3)',
                    flexShrink: 0,
                  }}
                >
                  <RatingBadge rating={item.rating} />
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'var(--space-2)',
                      fontSize: 'var(--text-caption)',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    <Clock size={11} aria-hidden="true" />
                    {item.eta}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
