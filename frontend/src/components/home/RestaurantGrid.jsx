import RestaurantCard from './RestaurantCard';
import RestaurantCardSkeleton from './RestaurantCardSkeleton';
import EmptyState from '../common/EmptyState';
import SectionHeader from '../common/SectionHeader';

export default function RestaurantGrid({
  restaurants = [],
  title,
  headingAs = 'h2',
  isLoading = false,
  topSlot = null,
  emptyProps,
  sectionRef,
}) {
  return (
    <section
      ref={sectionRef}
      aria-labelledby="restaurants-grid-heading"
      className="py-5 sm:py-8"
    >
      <div className="cravio-container">
        {title && (
          <SectionHeader
            id="restaurants-grid-heading"
            as={headingAs}
            title={title}
            rightContent={`${restaurants.length} place${restaurants.length === 1 ? '' : 's'}`}
          />
        )}

        {topSlot}

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {Array.from({ length: 6 }).map((_, index) => (
              <RestaurantCardSkeleton key={index} />
            ))}
          </div>
        ) : restaurants.length === 0 ? (
          <EmptyState {...emptyProps} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {restaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
