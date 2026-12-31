import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import SafeImage from '../common/SafeImage';
import RatingBadge from '../common/RatingBadge';
import Badge from '../common/Badge';

export default function RestaurantCard({ restaurant }) {
  const { favorites, toggleFavorite, activeMode } = useApp();
  const [hovered, setHovered] = useState(false);

  const isFavorite = favorites.includes(restaurant.id);
  const displayRating =
    activeMode === 'dining' || activeMode === 'nightlife'
      ? restaurant.diningRating || restaurant.rating
      : restaurant.rating;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="p-2 sm:p-2.5"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-card)',
        border: `1px solid ${hovered ? 'var(--color-border)' : 'transparent'}`,
        boxShadow: hovered ? 'var(--shadow-card)' : 'none',
        transition:
          'box-shadow var(--duration-base) var(--ease-out), border-color var(--duration-base) var(--ease-out)',
        position: 'relative',
      }}
    >
      <Link
        to={`/restaurant/${restaurant.id}`}
        style={{
          textDecoration: 'none',
          color: 'inherit',
          display: 'block',
        }}
      >
        <div
          className="h-[195px] sm:h-[224px] md:h-[248px] mb-2"
          style={{
            position: 'relative',
            borderRadius: 'var(--radius-card)',
            overflow: 'hidden',
            backgroundColor: 'var(--color-bg-subtle)',
          }}
        >
          <SafeImage
            src={restaurant.image}
            alt={`${restaurant.name} food`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: hovered ? 'scale(1.03)' : 'scale(1)',
            }}
          />

          {restaurant.promoted && (
            <Badge
              variant="overlay"
              className="font-normal"
              style={{
                position: 'absolute',
                top: 'var(--space-8)',
                left: 'var(--space-8)',
              }}
            >
              Promoted
            </Badge>
          )}

          {restaurant.offer && (
            <Badge
              variant="ribbon"
              className="text-sm font-medium"
              style={{
                position: 'absolute',
                bottom: 'var(--space-9)',
                left: 0,
                padding: 'var(--space-3) var(--space-8)',
              }}
            >
              {restaurant.offer}
            </Badge>
          )}

          {restaurant.pureVeg && (
            <Badge
              variant="green"
              className="font-medium"
              style={{
                position: 'absolute',
                bottom: 'var(--space-9)',
                right: 'var(--space-8)',
              }}
            >
              Pure Veg
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 mb-1">
          <h3
            className="text-base sm:text-[18px] leading-snug truncate"
            style={{
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-text-primary)',
            }}
          >
            {restaurant.name}
          </h3>
          <RatingBadge rating={displayRating} />
        </div>

        <div
          className="flex items-center justify-between gap-2 mb-1 text-sm"
          style={{
            lineHeight: 'var(--lh-body)',
            color: 'var(--color-text-body)',
          }}
        >
          <span className="truncate">{restaurant.cuisines.join(', ')}</span>
          <span className="shrink-0">₹{restaurant.costForTwo} for two</span>
        </div>

        <div
          className="flex items-center justify-between gap-2 pb-2 text-xs"
          style={{
            lineHeight: 'var(--lh-md)',
            color: 'var(--color-text-secondary)',
          }}
        >
          <span className="truncate">
            {restaurant.locality} • {restaurant.distance}
          </span>
          <span
            className="shrink-0 font-medium"
            style={{ color: 'var(--color-text-primary)' }}
          >
            {activeMode === 'delivery'
              ? `${restaurant.deliveryTime} min`
              : restaurant.timings.split('–')[0]}
          </span>
        </div>

        <div
          className="flex items-center gap-1.5 pt-2 text-xs"
          style={{
            borderTop: '1px solid var(--color-border)',
            lineHeight: 'var(--lh-md)',
            color: 'var(--color-text-secondary)',
          }}
        >
          <ShieldCheck size={16} color="var(--color-bg-dark)" className="shrink-0" aria-hidden="true" />
          <span className="truncate">{restaurant.recentOrdersText}</span>
        </div>
      </Link>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleFavorite(restaurant.id, restaurant.name);
        }}
        aria-label={
          isFavorite
            ? `Remove ${restaurant.name} from saved restaurants`
            : `Save ${restaurant.name} to bookmarks`
        }
        aria-pressed={isFavorite}
        style={{
          position: 'absolute',
          top: 'var(--space-11)',
          right: 'var(--space-11)',
          width: '34px',
          height: '34px',
          borderRadius: 'var(--radius-circle)',
          border: 'none',
          backgroundColor: 'var(--color-surface)',
          color: isFavorite ? 'var(--color-accent)' : 'var(--color-text-primary)',
          boxShadow: 'var(--shadow-md)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <Heart
          size={17}
          fill={isFavorite ? 'var(--color-accent)' : 'none'}
          aria-hidden="true"
        />
      </button>
    </article>
  );
}
