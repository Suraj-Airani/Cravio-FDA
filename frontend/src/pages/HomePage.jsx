import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bike, UtensilsCrossed, Sparkles } from 'lucide-react';
import { COLLECTIONS, INSPIRATION_ITEMS, TOP_BRANDS } from '../data/categories';
import { RESTAURANTS } from '../data/restaurants';
import { useApp } from '../hooks/useApp';
import { useCart } from '../hooks/useCart';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import TabBar from '../components/common/TabBar';
import HorizontalCarousel from '../components/common/HorizontalCarousel';
import CircularCard from '../components/common/CircularCard';
import SectionHeader from '../components/common/SectionHeader';
import FilterChip from '../components/common/FilterChip';
import FilterBar from '../components/home/FilterBar';
import CollectionCard from '../components/home/CollectionCard';
import RestaurantGrid from '../components/home/RestaurantGrid';
import MenuItemCard from '../components/restaurant/MenuItemCard';
import CustomizationModal from '../components/restaurant/CustomizationModal';
import LocalitiesSection from '../components/home/LocalitiesSection';
import AppDownloadBanner from '../components/home/AppDownloadBanner';
import ExploreAccordions from '../components/home/ExploreAccordions';

const MODE_TABS = [
  { id: 'delivery', label: 'Delivery', Icon: Bike },
  { id: 'dining', label: 'Dining Out', Icon: UtensilsCrossed },
  { id: 'nightlife', label: 'Nightlife', Icon: Sparkles },
];

export default function HomePage() {
  const {
    activeMode,
    changeMode,
    selectedLocality,
    currentCity,
    searchQuery,
    filters,
    toggleCuisineFilter,
    updateFilter,
    applyFilterPreset,
    resetFilters,
    isGridLoading,
    showToast,
  } = useApp();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const gridRef = useRef(null);
  const [customizing, setCustomizing] = useState(null);

  const scrollToGrid = () => {
    if (gridRef.current) {
      gridRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    let list = RESTAURANTS.filter((r) => {
      if (activeMode !== 'delivery' && !r.modeTags.includes(activeMode)) return false;
      if (filters.minRating > 0 && r.rating < filters.minRating) return false;
      if (filters.pureVeg && !r.pureVeg) return false;
      if (filters.fastDelivery && r.deliveryTime > 26) return false;
      if (filters.greatOffers && !r.offer) return false;
      if (
        filters.cuisines.length > 0 &&
        !filters.cuisines.some((fc) =>
          r.cuisines.some((rc) => rc.toLowerCase().includes(fc.toLowerCase()))
        )
      ) {
        return false;
      }

      if (q) {
        const matchesMeta =
          r.name.toLowerCase().includes(q) ||
          r.locality.toLowerCase().includes(q) ||
          r.cuisines.some((c) => c.toLowerCase().includes(q));
        const matchesDish = r.menu.some((cat) =>
          cat.items.some((item) => item.name.toLowerCase().includes(q))
        );
        if (!matchesMeta && !matchesDish) return false;
      }

      return true;
    });

    if (filters.sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'deliveryTime') {
      list = [...list].sort((a, b) => a.deliveryTime - b.deliveryTime);
    } else if (filters.sortBy === 'costLow') {
      list = [...list].sort((a, b) => a.costForTwo - b.costForTwo);
    } else if (filters.sortBy === 'costHigh') {
      list = [...list].sort((a, b) => b.costForTwo - a.costForTwo);
    }

    return list;
  }, [activeMode, filters, searchQuery]);

  // Surface matching MenuItemCards directly when the user searches for a dish
  const matchingDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const results = [];
    for (const restaurant of RESTAURANTS) {
      for (const cat of restaurant.menu) {
        for (const item of cat.items) {
          if (item.name.toLowerCase().includes(q)) {
            results.push({ restaurant, item });
          }
          if (results.length >= 4) return results;
        }
      }
    }
    return results;
  }, [searchQuery]);

  const headingPrefix =
    activeMode === 'dining'
      ? 'Trending dining restaurants in'
      : activeMode === 'nightlife'
      ? 'Nightlife & late night bites in'
      : 'Delivery Restaurants in';

  const collectionsSection = (
    <section aria-labelledby="collections-heading" className="py-5 sm:py-7">
      <div className="cravio-container">
        <SectionHeader
          id="collections-heading"
          title="Collections"
          subtitle={`Explore curated lists of top restaurants and food spots in ${currentCity.name}, based on trends`}
        />
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-1">
          {COLLECTIONS.map((col) => (
            <CollectionCard
              key={col.id}
              image={col.image}
              title={col.title}
              subtitle={col.places}
              onClick={() => {
                applyFilterPreset(col.filterPreset);
                showToast(`Showing "${col.title}" places`);
                scrollToGrid();
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );

  const activeTagsSlot =
    filters.cuisines.length > 0 || filters.sortBy !== 'relevance' ? (
      <div className="flex flex-wrap gap-2 mb-4">
        {filters.sortBy !== 'relevance' && (
          <FilterChip
            active
            removable
            onClick={() => updateFilter('sortBy', 'relevance')}
            className="!px-2.5 !py-1 !text-xs"
          >
            Sorted: {filters.sortBy}
          </FilterChip>
        )}
        {filters.cuisines.map((c) => (
          <FilterChip
            key={c}
            active
            removable
            onClick={() => toggleCuisineFilter(c)}
            className="!px-2.5 !py-1 !text-xs"
          >
            {c}
          </FilterChip>
        ))}
      </div>
    ) : null;

  return (
    <main>
      <Breadcrumbs />

      <div style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }}>
        <div className="cravio-container">
          <TabBar
            tabs={MODE_TABS}
            activeTab={activeMode}
            onChange={changeMode}
            variant="icon"
            ariaLabel="Order or explore mode"
            className="!border-b-0"
          />
        </div>
      </div>

      <FilterBar />

      {activeMode === 'delivery' && (
        <>
          <HorizontalCarousel
            id="inspiration-heading"
            title="Inspiration for your first order"
            bgColor="var(--color-bg-subtle)"
          >
            {INSPIRATION_ITEMS.map((item) => (
              <CircularCard
                key={item.id}
                image={item.image}
                title={item.name}
                active={filters.cuisines.includes(item.query)}
                onClick={() => {
                  toggleCuisineFilter(item.query);
                  scrollToGrid();
                }}
              />
            ))}
          </HorizontalCarousel>

          <HorizontalCarousel id="top-brands-heading" title="Top brands for you">
            {TOP_BRANDS.map((brand) => (
              <CircularCard
                key={brand.id}
                image={brand.image}
                title={brand.name}
                subtitle={brand.eta}
                badge={brand.initials}
                onClick={() => navigate(`/restaurant/${brand.restaurantId}`)}
              />
            ))}
          </HorizontalCarousel>
        </>
      )}

      {activeMode !== 'delivery' && collectionsSection}

      {matchingDishes.length > 0 && (
        <section
          aria-labelledby="matching-dishes-heading"
          className="py-5"
          style={{ backgroundColor: 'var(--color-bg-subtle)' }}
        >
          <div className="cravio-container">
            <SectionHeader
              id="matching-dishes-heading"
              title={`Dishes matching "${searchQuery.trim()}"`}
              rightContent="Tap ADD to order right away"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {matchingDishes.map(({ restaurant, item }) => (
                <MenuItemCard
                  key={`${restaurant.id}-${item.id}`}
                  restaurant={restaurant}
                  item={item}
                  showRestaurantLink
                  compact
                  onCustomize={(targetItem, targetRest) =>
                    setCustomizing({ item: targetItem, restaurant: targetRest })
                  }
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <RestaurantGrid
        sectionRef={gridRef}
        restaurants={filteredRestaurants}
        title={`${headingPrefix} ${selectedLocality}, ${currentCity.name}`}
        isLoading={isGridLoading}
        topSlot={activeTagsSlot}
        emptyProps={{ onAction: resetFilters }}
      />

      {activeMode === 'delivery' && collectionsSection}

      <LocalitiesSection onSelectLocality={scrollToGrid} />
      <AppDownloadBanner />
      <ExploreAccordions onFilterJump={scrollToGrid} />

      <CustomizationModal
        item={customizing?.item}
        onClose={() => setCustomizing(null)}
        onConfirm={(item, addOns) => {
          addItem(customizing.restaurant, item, addOns);
          setCustomizing(null);
        }}
      />
    </main>
  );
}
