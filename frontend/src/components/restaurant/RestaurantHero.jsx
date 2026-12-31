import { Bookmark, Clock, MapPin, Navigation, Share2 } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import SafeImage from '../common/SafeImage';
import Badge from '../common/Badge';
import Button from '../common/Button';
import RatingBadge from '../common/RatingBadge';

export default function RestaurantHero({ restaurant, onOpenPhotos }) {
  const { favorites, toggleFavorite, showToast } = useApp();
  const isFavorite = favorites.includes(restaurant.id);
  const gallery = restaurant.gallery?.length ? restaurant.gallery : [restaurant.image];

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast(`Link copied for ${restaurant.name}`, 'success');
  };

  return (
    <section className="pt-2 pb-4 sm:pt-3 sm:pb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-4 sm:mb-5">
        <div
          onClick={onOpenPhotos}
          className="relative md:col-span-2 h-[200px] sm:h-[260px] md:h-[320px] cursor-pointer overflow-hidden"
          style={{
            borderRadius: 'var(--radius-pill)',
            backgroundColor: 'var(--color-bg-subtle)',
          }}
        >
          <SafeImage
            src={gallery[0]}
            alt={restaurant.name}
            loading="eager"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenPhotos();
            }}
            className="md:hidden absolute bottom-2.5 right-2.5 px-2.5 py-1 text-xs font-medium"
            style={{
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              backgroundColor: 'var(--color-overlay)',
              color: 'var(--color-text-inverse)',
              cursor: 'pointer',
            }}
          >
            {gallery.length} Photos
          </button>
        </div>

        <div
          className="hidden md:grid"
          style={{
            gridTemplateRows: '1fr 1fr',
            gap: 'var(--space-7)',
            height: '320px',
          }}
        >
          <div
            onClick={onOpenPhotos}
            style={{
              borderRadius: 'var(--radius-pill)',
              overflow: 'hidden',
              cursor: 'pointer',
              backgroundColor: 'var(--color-bg-subtle)',
            }}
          >
            <SafeImage
              src={gallery[1] || gallery[0]}
              alt={`${restaurant.name} dish`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <button
            type="button"
            onClick={onOpenPhotos}
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-pill)',
              overflow: 'hidden',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              backgroundColor: 'var(--color-bg-subtle)',
            }}
          >
            <SafeImage
              src={gallery[2] || gallery[0]}
              alt={`${restaurant.name} gallery`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <span
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'var(--color-overlay)',
                color: 'var(--color-text-inverse)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'var(--text-body)',
                fontWeight: 'var(--font-medium)',
              }}
            >
              View Gallery ({gallery.length} photos)
            </span>
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 sm:gap-5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="cravio-section-heading">{restaurant.name}</h1>
            {restaurant.pureVeg && <Badge variant="green-soft">Pure Veg</Badge>}
          </div>

          <p
            className="text-sm sm:text-base mt-1"
            style={{ lineHeight: 'var(--lh-card)', color: 'var(--color-text-body)' }}
          >
            {restaurant.cuisines.join(', ')}
          </p>

          <p
            className="flex items-center gap-1 text-sm mt-1"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <MapPin size={14} className="shrink-0" aria-hidden="true" />
            <span>
              {restaurant.locality}, {restaurant.city}
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-2.5 text-xs sm:text-sm">
            <span style={{ color: 'var(--color-bg-dark)', fontWeight: 'var(--font-medium)' }}>
              Open now
            </span>
            <span style={{ color: 'var(--color-text-secondary)' }}>{restaurant.timings}</span>
            <span
              className="inline-flex items-center gap-1 font-medium"
              style={{ color: 'var(--color-text-primary)' }}
            >
              <Clock size={14} color="var(--color-accent)" aria-hidden="true" />
              {restaurant.deliveryTime} mins delivery
            </span>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mt-3.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => showToast(`Opening directions to ${restaurant.locality}`)}
              className="font-normal"
            >
              <Navigation size={15} color="var(--color-accent)" aria-hidden="true" />
              <span>Direction</span>
            </Button>

            <Button
              variant={isFavorite ? 'outline-accent' : 'outline'}
              size="sm"
              aria-pressed={isFavorite}
              onClick={() => toggleFavorite(restaurant.id, restaurant.name)}
              className="font-normal"
            >
              <Bookmark
                size={15}
                fill={isFavorite ? 'var(--color-accent)' : 'none'}
                color="var(--color-accent)"
                aria-hidden="true"
              />
              <span>{isFavorite ? 'Bookmarked' : 'Bookmark'}</span>
            </Button>

            <Button variant="outline" size="sm" onClick={handleShare} className="font-normal">
              <Share2 size={15} color="var(--color-accent)" aria-hidden="true" />
              <span>Share</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-5 sm:gap-6 shrink-0">
          {[
            {
              label: 'Dining Ratings',
              rating: restaurant.diningRating || restaurant.rating,
              count: restaurant.diningReviewCount || restaurant.reviewCount,
            },
            {
              label: 'Delivery Ratings',
              rating: restaurant.rating,
              count: restaurant.reviewCount,
            },
          ].map((box) => (
            <div key={box.label} className="flex items-center gap-2">
              <RatingBadge rating={box.rating} size="lg" />
              <div>
                <div
                  style={{
                    fontSize: 'var(--text-body)',
                    fontWeight: 'var(--font-semibold)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {box.count}
                </div>
                <div
                  style={{
                    fontSize: 'var(--text-caption)',
                    color: 'var(--color-text-secondary)',
                    borderBottom: '1px dashed var(--color-border-muted)',
                  }}
                >
                  {box.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
