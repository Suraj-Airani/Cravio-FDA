import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { RESTAURANTS } from '../data/restaurants';
import { useApp } from '../hooks/useApp';
import { useCart } from '../hooks/useCart';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import TabBar from '../components/common/TabBar';
import FilterChip from '../components/common/FilterChip';
import HorizontalCarousel from '../components/common/HorizontalCarousel';
import RestaurantCard from '../components/home/RestaurantCard';
import RestaurantHero from '../components/restaurant/RestaurantHero';
import MenuSidebar from '../components/restaurant/MenuSidebar';
import MenuControls from '../components/restaurant/MenuControls';
import MenuItemCard from '../components/restaurant/MenuItemCard';
import CustomizationModal from '../components/restaurant/CustomizationModal';
import RestaurantOverview from '../components/restaurant/RestaurantOverview';
import RestaurantReviews from '../components/restaurant/RestaurantReviews';
import RestaurantPhotos from '../components/restaurant/RestaurantPhotos';
import EmptyState from '../components/common/EmptyState';

function RestaurantDetailView({ restaurant }) {
  const { userReviews } = useApp();
  const { addItem } = useCart();

  const [activeTab, setActiveTab] = useState('order');
  const [menuQuery, setMenuQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState(
    restaurant.menu?.[0]?.category || ''
  );
  const [customizingItem, setCustomizingItem] = useState(null);

  const categoryRefs = useRef({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [restaurant.id]);

  const filteredCategories = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();

    return restaurant.menu
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((item) => {
          if (vegOnly && !item.veg) return false;
          if (bestsellerOnly && !item.bestseller) return false;
          if (
            q &&
            !item.name.toLowerCase().includes(q) &&
            !item.description.toLowerCase().includes(q)
          ) {
            return false;
          }
          return true;
        }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [bestsellerOnly, menuQuery, restaurant, vegOnly]);

  const similarRestaurants = useMemo(
    () => RESTAURANTS.filter((r) => r.id !== restaurant.id).slice(0, 6),
    [restaurant.id]
  );

  const totalReviewCount =
    (restaurant.reviews?.length || 0) + (userReviews[restaurant.id]?.length || 0);

  const tabs = [
    { id: 'order', label: 'Order Online' },
    { id: 'overview', label: 'Overview' },
    { id: 'reviews', label: `Reviews (${totalReviewCount})` },
    { id: 'photos', label: 'Photos' },
  ];

  const handleSelectCategory = (categoryName) => {
    setActiveCategory(categoryName);
    const el = categoryRefs.current[categoryName];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="pb-12">
      <Breadcrumbs
        trail={[
          { label: 'Home', to: '/' },
          { label: 'India', to: '/' },
          { label: restaurant.city, to: '/' },
          { label: restaurant.locality, to: '/' },
          { label: restaurant.name },
        ]}
      />

      <div className="cravio-container">
        <RestaurantHero
          restaurant={restaurant}
          onOpenPhotos={() => setActiveTab('photos')}
        />

        <TabBar
          tabs={tabs}
          activeTab={activeTab}
          onChange={setActiveTab}
          ariaLabel="Restaurant sections"
          sticky
          className="mb-5"
        />

        {activeTab === 'order' && (
          <div className="flex gap-6 md:gap-8 items-start">
            <MenuSidebar
              categories={filteredCategories}
              activeCategory={activeCategory || filteredCategories[0]?.category}
              onSelectCategory={handleSelectCategory}
            />

            <div className="flex-1 min-w-0">
              <MenuControls
                menuQuery={menuQuery}
                onMenuQueryChange={setMenuQuery}
                vegOnly={vegOnly}
                onToggleVegOnly={setVegOnly}
                bestsellerOnly={bestsellerOnly}
                onToggleBestsellerOnly={setBestsellerOnly}
              />

              {filteredCategories.length > 1 && (
                <div className="md:hidden flex gap-2 overflow-x-auto no-scrollbar pb-3 mb-2">
                  {filteredCategories.map((cat) => (
                    <FilterChip
                      key={cat.category}
                      active={(activeCategory || filteredCategories[0]?.category) === cat.category}
                      onClick={() => handleSelectCategory(cat.category)}
                      className="!px-3 !py-1.5 !text-xs"
                    >
                      {cat.category} ({cat.items.length})
                    </FilterChip>
                  ))}
                </div>
              )}

              {filteredCategories.length === 0 ? (
                <EmptyState
                  title="No dishes match your menu filter"
                  description="Try clearing the Veg Only toggle or searching for another item."
                  actionLabel="Show Full Menu"
                  onAction={() => {
                    setMenuQuery('');
                    setVegOnly(false);
                    setBestsellerOnly(false);
                  }}
                />
              ) : (
                <div className="flex flex-col gap-8">
                  {filteredCategories.map((cat) => (
                    <section
                      key={cat.category}
                      ref={(el) => {
                        categoryRefs.current[cat.category] = el;
                      }}
                      style={{ scrollMarginTop: '72px' }}
                    >
                      <h2
                        className="text-lg sm:text-[20px]"
                        style={{
                          lineHeight: 'var(--lh-title)',
                          fontWeight: 'var(--font-semibold)',
                          color: 'var(--color-text-primary)',
                          marginBottom: 'var(--space-4)',
                        }}
                      >
                        {cat.category} ({cat.items.length})
                      </h2>
                      <div>
                        {cat.items.map((item) => (
                          <MenuItemCard
                            key={item.id}
                            restaurant={restaurant}
                            item={item}
                            onCustomize={(targetItem) => setCustomizingItem(targetItem)}
                          />
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'overview' && (
          <RestaurantOverview
            restaurant={restaurant}
            onSwitchToOrder={() => setActiveTab('order')}
          />
        )}

        {activeTab === 'reviews' && <RestaurantReviews restaurant={restaurant} />}

        {activeTab === 'photos' && <RestaurantPhotos restaurant={restaurant} />}
      </div>

      {/* Reuse RestaurantCard & HorizontalCarousel for nearby recommendations */}
      <HorizontalCarousel
        id="more-restaurants-heading"
        title="More places to explore nearby"
        bgColor="var(--color-bg-subtle)"
        arrowTop="120px"
      >
        {similarRestaurants.map((other) => (
          <div key={other.id} className="shrink-0 w-[285px] sm:w-[330px]">
            <RestaurantCard restaurant={other} />
          </div>
        ))}
      </HorizontalCarousel>

      <CustomizationModal
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onConfirm={(item, addOns) => {
          addItem(restaurant, item, addOns);
          setCustomizingItem(null);
        }}
      />
    </main>
  );
}

export default function RestaurantDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const restaurant = useMemo(
    () => RESTAURANTS.find((r) => r.id === id),
    [id]
  );

  if (!restaurant) {
    return (
      <main className="cravio-container py-12">
        <EmptyState
          title="Restaurant not found"
          description="This kitchen may have moved or is temporarily unavailable."
          actionLabel="Back to Delivery Restaurants"
          onAction={() => navigate('/')}
        />
      </main>
    );
  }

  return <RestaurantDetailView key={restaurant.id} restaurant={restaurant} />;
}
