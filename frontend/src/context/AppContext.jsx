import { useCallback, useEffect, useMemo, useState } from 'react';
import { CITIES } from '../data/locations';
import { AppContext } from './contexts';

const INITIAL_FILTERS = {
  sortBy: 'relevance',
  minRating: 0,
  pureVeg: false,
  fastDelivery: false,
  greatOffers: false,
  cuisines: [],
};

const STORAGE_KEYS = {
  FAVORITES: 'cravio_favorites',
  USER: 'cravio_user',
  REVIEWS: 'cravio_user_reviews',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [selectedCityId, setSelectedCityId] = useState('bengaluru');
  const [selectedLocality, setSelectedLocality] = useState('Indiranagar');
  const [activeMode, setActiveMode] = useState('delivery');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [isGridLoading, setIsGridLoading] = useState(false);

  const [favorites, setFavorites] = useState(() =>
    readStorage(STORAGE_KEYS.FAVORITES, ['meghana-foods', 'namma-dosa-house'])
  );
  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.USER, null));
  const [userReviews, setUserReviews] = useState(() => readStorage(STORAGE_KEYS.REVIEWS, {}));

  const [authModalMode, setAuthModalMode] = useState(null);
  const [filterModalState, setFilterModalState] = useState({ open: false, tab: 'sort' });
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch {
      // Ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(userReviews));
    } catch {
      // Ignore storage errors
    }
  }, [userReviews]);

  const currentCity = useMemo(
    () => CITIES.find((c) => c.id === selectedCityId) || CITIES[0],
    [selectedCityId]
  );

  const showToast = useCallback((message, variant = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const triggerLoadingPulse = useCallback(() => {
    setIsGridLoading(true);
    setTimeout(() => setIsGridLoading(false), 280);
  }, []);

  const selectLocation = useCallback(
    (cityId, localityName) => {
      const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
      setSelectedCityId(city.id);
      setSelectedLocality(localityName || city.defaultLocality);
      triggerLoadingPulse();
      showToast(`Delivering to ${localityName || city.defaultLocality}, ${city.name}`, 'success');
    },
    [showToast, triggerLoadingPulse]
  );

  const changeMode = useCallback(
    (mode) => {
      setActiveMode(mode);
      triggerLoadingPulse();
    },
    [triggerLoadingPulse]
  );

  const toggleFavorite = useCallback(
    (restaurantId, restaurantName) => {
      setFavorites((prev) => {
        const exists = prev.includes(restaurantId);
        const next = exists
          ? prev.filter((id) => id !== restaurantId)
          : [...prev, restaurantId];
        showToast(
          exists
            ? `Removed ${restaurantName || 'restaurant'} from bookmarks`
            : `Saved ${restaurantName || 'restaurant'} to bookmarks`,
          exists ? 'info' : 'success'
        );
        return next;
      });
    },
    [showToast]
  );

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const toggleCuisineFilter = useCallback((cuisine) => {
    setFilters((prev) => {
      const exists = prev.cuisines.includes(cuisine);
      return {
        ...prev,
        cuisines: exists
          ? prev.cuisines.filter((c) => c !== cuisine)
          : [...prev.cuisines, cuisine],
      };
    });
  }, []);

  const applyFilterPreset = useCallback((preset) => {
    setFilters({ ...INITIAL_FILTERS, ...preset });
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setSearchQuery('');
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.sortBy !== 'relevance') count += 1;
    if (filters.minRating > 0) count += 1;
    if (filters.pureVeg) count += 1;
    if (filters.fastDelivery) count += 1;
    if (filters.greatOffers) count += 1;
    count += filters.cuisines.length;
    return count;
  }, [filters]);

  const addReview = useCallback(
    (restaurantId, review) => {
      setUserReviews((prev) => {
        const existing = prev[restaurantId] || [];
        return {
          ...prev,
          [restaurantId]: [review, ...existing],
        };
      });
      showToast('Thank you! Your review has been published.', 'success');
    },
    [showToast]
  );

  const loginUser = useCallback(
    (userData) => {
      setUser(userData);
      setAuthModalMode(null);
      showToast(`Welcome back, ${userData.name}!`, 'success');
    },
    [showToast]
  );

  const logoutUser = useCallback(() => {
    setUser(null);
    showToast('You have been logged out.', 'info');
  }, [showToast]);

  const value = {
    currentCity,
    selectedCityId,
    selectedLocality,
    selectLocation,
    activeMode,
    changeMode,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    updateFilter,
    toggleCuisineFilter,
    applyFilterPreset,
    resetFilters,
    activeFilterCount,
    isGridLoading,
    favorites,
    toggleFavorite,
    user,
    loginUser,
    logoutUser,
    authModalMode,
    openAuthModal: (mode = 'login') => setAuthModalMode(mode),
    closeAuthModal: () => setAuthModalMode(null),
    isFilterModalOpen: filterModalState.open,
    filterModalInitialTab: filterModalState.tab,
    openFilterModal: (tab = 'sort') => setFilterModalState({ open: true, tab }),
    closeFilterModal: () => setFilterModalState({ open: false, tab: 'sort' }),
    userReviews,
    addReview,
    toasts,
    showToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
