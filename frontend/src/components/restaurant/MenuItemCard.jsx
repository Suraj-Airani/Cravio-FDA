import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Star } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import SafeImage from '../common/SafeImage';
import VegIndicator from '../common/VegIndicator';
import Badge from '../common/Badge';
import QuantityStepper from '../common/QuantityStepper';

export default function MenuItemCard({
  restaurant,
  item,
  onCustomize,
  showRestaurantLink = false,
  compact = false,
}) {
  const { getItemQuantity, incrementMenuItem, decrementMenuItem } = useCart();
  const [expanded, setExpanded] = useState(false);

  const qty = getItemQuantity(restaurant.id, item.id);

  const handleAddClick = () => {
    if (item.customizable && item.addOns?.length && qty === 0 && onCustomize) {
      onCustomize(item, restaurant);
      return;
    }
    incrementMenuItem(restaurant, item);
  };

  return (
    <div
      className={`flex justify-between gap-3 sm:gap-5 ${
        compact ? 'p-3.5 rounded-[15px] border' : 'pt-4 pb-5 border-b'
      }`}
      style={{
        borderColor: 'var(--color-border)',
        backgroundColor: compact ? 'var(--color-surface)' : 'transparent',
      }}
    >
      <div className="flex-1 min-w-0">
        {showRestaurantLink && (
          <Link
            to={`/restaurant/${restaurant.id}`}
            className="text-xs font-medium inline-block mb-1 truncate max-w-full"
            style={{
              color: 'var(--color-text-secondary)',
              textDecoration: 'none',
            }}
          >
            From {restaurant.name} • {restaurant.deliveryTime} mins →
          </Link>
        )}

        <div className="flex items-center gap-1.5 mb-1 flex-wrap">
          <VegIndicator veg={item.veg} size={15} />
          {item.bestseller && (
            <Badge variant="warm">
              <Star size={10} fill="var(--color-accent-warm)" color="var(--color-accent-warm)" />
              Bestseller
            </Badge>
          )}
          {item.spicy && (
            <span
              className="inline-flex items-center gap-0.5 text-xs font-medium"
              style={{ color: 'var(--color-accent)' }}
            >
              <Flame size={12} aria-hidden="true" />
              Spicy
            </span>
          )}
        </div>

        <h3
          className="text-base sm:text-[18px] leading-snug"
          style={{
            fontWeight: 'var(--font-medium)',
            color: 'var(--color-text-primary)',
          }}
        >
          {item.name}
        </h3>

        <div
          style={{
            fontSize: 'var(--text-subhead)',
            fontWeight: 'var(--font-medium)',
            color: 'var(--color-text-primary)',
            marginTop: 'var(--space-2)',
          }}
        >
          ₹{item.price}
        </div>

        {item.rating && (
          <div
            className="inline-flex items-center gap-1 mt-1 text-xs"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <span
              className="inline-flex items-center gap-0.5 font-semibold"
              style={{ color: 'var(--color-bg-dark)' }}
            >
              <Star size={11} fill="var(--color-bg-dark)" strokeWidth={0} aria-hidden="true" />
              {item.rating}
            </span>
            <span>({item.votes} votes)</span>
          </div>
        )}

        {!compact && (
          <p
            className="text-xs sm:text-sm leading-relaxed mt-2 max-w-[520px]"
            style={{ color: 'var(--color-text-body)' }}
          >
            {expanded || item.description.length <= 105
              ? item.description
              : `${item.description.slice(0, 105)}... `}
            {item.description.length > 105 && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-primary)',
                  fontWeight: 'var(--font-semibold)',
                  cursor: 'pointer',
                  padding: 0,
                  fontSize: 'inherit',
                }}
              >
                {expanded ? ' read less' : 'read more'}
              </button>
            )}
          </p>
        )}
      </div>

      <div className="relative w-[104px] sm:w-[124px] shrink-0 flex flex-col items-center">
        <div
          className="w-[104px] h-[104px] sm:w-[124px] sm:h-[124px]"
          style={{
            borderRadius: 'var(--radius-pill)',
            overflow: 'hidden',
            backgroundColor: 'var(--color-bg-subtle)',
            border: '1px solid var(--color-border)',
          }}
        >
          <SafeImage
            src={item.image}
            alt={item.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div style={{ marginTop: '-18px', zIndex: 2 }}>
          <QuantityStepper
            quantity={qty}
            itemName={item.name}
            onAdd={handleAddClick}
            onIncrement={() => incrementMenuItem(restaurant, item)}
            onDecrement={() => decrementMenuItem(item.id)}
          />
        </div>

        {item.customizable && item.addOns?.length > 0 && (
          <button
            type="button"
            onClick={() => onCustomize && onCustomize(item, restaurant)}
            style={{
              background: 'transparent',
              border: 'none',
              marginTop: 'var(--space-3)',
              fontSize: 'var(--text-caption)',
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
            }}
          >
            Customisable
          </button>
        )}
      </div>
    </div>
  );
}
