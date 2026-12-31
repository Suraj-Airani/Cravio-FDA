import { useEffect, useRef, useState } from 'react';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { ALL_CUISINES } from '../../data/categories';
import { useApp } from '../../hooks/useApp';
import FilterChip from '../common/FilterChip';
import Button from '../common/Button';

export default function FilterBar() {
  const {
    filters,
    updateFilter,
    toggleCuisineFilter,
    resetFilters,
    activeFilterCount,
    openFilterModal,
    searchQuery,
  } = useApp();

  const [cuisineDropdownOpen, setCuisineDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function onOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCuisineDropdownOpen(false);
      }
    }
    function onEscape(e) {
      if (e.key === 'Escape') setCuisineDropdownOpen(false);
    }
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const hasAnyActive = activeFilterCount > 0 || Boolean(searchQuery.trim());

  const handleCuisinesClick = () => {
    if (window.innerWidth < 768) {
      openFilterModal('cuisines');
      return;
    }
    setCuisineDropdownOpen((prev) => !prev);
  };

  return (
    <div
      className="py-2.5 sm:py-3.5"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        backgroundColor: 'var(--color-surface)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <div className="cravio-container flex items-center gap-2 sm:gap-3 flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap md:overflow-visible">
        <FilterChip
          active={activeFilterCount > 0}
          badgeCount={activeFilterCount}
          onClick={() => openFilterModal('sort')}
        >
          {activeFilterCount === 0 && <SlidersHorizontal size={14} aria-hidden="true" />}
          <span>Filters</span>
        </FilterChip>

        <FilterChip
          active={filters.minRating >= 4}
          removable
          onClick={() => updateFilter('minRating', filters.minRating >= 4 ? 0 : 4)}
        >
          <span>Rating: 4.0+</span>
        </FilterChip>

        <FilterChip
          active={filters.pureVeg}
          removable
          onClick={() => updateFilter('pureVeg', !filters.pureVeg)}
        >
          <span>Pure Veg</span>
        </FilterChip>

        <FilterChip
          active={filters.fastDelivery}
          removable
          onClick={() => updateFilter('fastDelivery', !filters.fastDelivery)}
        >
          <span>Fast Delivery</span>
        </FilterChip>

        <FilterChip
          active={filters.greatOffers}
          removable
          onClick={() => updateFilter('greatOffers', !filters.greatOffers)}
        >
          <span>Great Offers</span>
        </FilterChip>

        <div ref={dropdownRef} style={{ position: 'relative', flexShrink: 0 }}>
          <FilterChip
            active={filters.cuisines.length > 0}
            aria-expanded={cuisineDropdownOpen}
            onClick={handleCuisinesClick}
          >
            <span>
              {filters.cuisines.length > 0
                ? `Cuisines (${filters.cuisines.length})`
                : 'Cuisines'}
            </span>
            <ChevronDown
              size={14}
              style={{
                transform: cuisineDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform var(--duration-base) var(--ease-in-out)',
              }}
              aria-hidden="true"
            />
          </FilterChip>

          {cuisineDropdownOpen && (
            <div
              className="cravio-slide-up hidden md:block"
              style={{
                position: 'absolute',
                top: 'calc(100% + var(--space-7))',
                left: 0,
                width: '295px',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-pill)',
                boxShadow: 'var(--shadow-lg)',
                padding: 'var(--space-10)',
                zIndex: 50,
              }}
            >
              <div
                style={{
                  fontSize: 'var(--text-caption)',
                  fontWeight: 'var(--font-semibold)',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-7)',
                }}
              >
                Select cuisines
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ALL_CUISINES.map((cuisine) => (
                  <FilterChip
                    key={cuisine}
                    active={filters.cuisines.includes(cuisine)}
                    onClick={() => toggleCuisineFilter(cuisine)}
                    className="!px-2.5 !py-1 !text-xs"
                  >
                    {cuisine}
                  </FilterChip>
                ))}
              </div>
            </div>
          )}
        </div>

        {hasAnyActive && (
          <Button variant="ghost" size="sm" onClick={resetFilters} className="shrink-0">
            Clear all
          </Button>
        )}
      </div>
    </div>
  );
}
