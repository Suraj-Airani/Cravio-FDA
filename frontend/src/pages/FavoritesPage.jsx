import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../data/restaurants';
import { useApp } from '../hooks/useApp';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import RestaurantGrid from '../components/home/RestaurantGrid';

export default function FavoritesPage() {
  const { favorites } = useApp();
  const navigate = useNavigate();

  const savedRestaurants = useMemo(
    () => RESTAURANTS.filter((r) => favorites.includes(r.id)),
    [favorites]
  );

  return (
    <main className="pb-12">
      <Breadcrumbs
        trail={[
          { label: 'Home', to: '/' },
          { label: 'Saved Restaurants' },
        ]}
      />

      <RestaurantGrid
        restaurants={savedRestaurants}
        headingAs="h1"
        title="Saved Restaurants"
        emptyProps={{
          title: 'No bookmarked restaurants yet',
          description: 'Tap the heart icon on any restaurant card to save your favorite kitchens here.',
          actionLabel: 'Discover Restaurants',
          onAction: () => navigate('/'),
        }}
      />
    </main>
  );
}
