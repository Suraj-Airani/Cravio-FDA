import { Link } from 'react-router-dom';
import { CheckCircle2, ChefHat, Bike, Package, PhoneCall, RotateCcw } from 'lucide-react';
import SafeImage from '../common/SafeImage';
import VegIndicator from '../common/VegIndicator';
import Badge from '../common/Badge';
import Button from '../common/Button';

const ORDER_STAGES = [
  { label: 'Order Placed', Icon: Package },
  { label: 'Preparing Food', Icon: ChefHat },
  { label: 'Out for Delivery', Icon: Bike },
  { label: 'Delivered', Icon: CheckCircle2 },
];

export default function OrderCard({ order, onReorder }) {
  const isLive = order.statusIndex < 3;

  return (
    <article
      style={{
        border: `1px solid ${isLive ? 'var(--color-accent)' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius-card)',
        backgroundColor: 'var(--color-surface)',
        boxShadow: isLive ? 'var(--shadow-xl)' : 'var(--shadow-md)',
        overflow: 'hidden',
      }}
    >
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:px-5"
        style={{
          backgroundColor: isLive ? 'var(--color-accent-tint)' : 'var(--color-bg-subtle)',
          borderBottom: '1px solid var(--color-border)',
        }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <SafeImage
            src={order.restaurantImage}
            alt={order.restaurantName}
            className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
            style={{ borderRadius: 'var(--radius-pill)', objectFit: 'cover' }}
          />
          <div className="min-w-0">
            <Link
              to={`/restaurant/${order.restaurantId}`}
              className="text-base sm:text-[18px] block truncate"
              style={{
                textDecoration: 'none',
                color: 'var(--color-text-primary)',
                fontWeight: 'var(--font-semibold)',
              }}
            >
              {order.restaurantName}
            </Link>
            <div className="text-xs truncate" style={{ color: 'var(--color-text-secondary)' }}>
              {order.restaurantLocality} • Order #{order.id}
            </div>
            <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
              {order.placedAt} • {order.paymentMethod}
            </div>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
          <Badge variant={isLive ? 'accent' : 'green'}>
            {isLive
              ? `${ORDER_STAGES[order.statusIndex].label} • ${order.etaMinutes} mins`
              : 'Delivered'}
          </Badge>
          <div
            style={{
              fontSize: 'var(--text-subhead)',
              fontWeight: 'var(--font-semibold)',
              color: 'var(--color-text-primary)',
            }}
          >
            ₹{order.total}
          </div>
        </div>
      </div>

      {isLive && (
        <div
          className="p-4 sm:px-5"
          style={{
            borderBottom: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-surface)',
          }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {ORDER_STAGES.map((stage, idx) => {
              const completed = idx <= order.statusIndex;
              const Icon = stage.Icon;
              return (
                <div
                  key={stage.label}
                  className="flex items-center gap-2 text-xs"
                  style={{
                    color: completed ? 'var(--color-bg-dark)' : 'var(--color-text-muted)',
                    fontWeight: completed ? 'var(--font-semibold)' : 'var(--font-regular)',
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: 'var(--radius-circle)',
                      backgroundColor: completed
                        ? 'var(--color-dark-tint)'
                        : 'var(--color-bg-subtle)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={14} />
                  </span>
                  <span>{stage.label}</span>
                </div>
              );
            })}
          </div>

          {order.deliveryPartner && (
            <div
              className="mt-3 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
              style={{
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--color-bg-subtle)',
              }}
            >
              <span className="inline-flex items-center gap-2">
                <img
                  src="/cravio-icon.png"
                  alt=""
                  className="w-5 h-5 object-contain rounded"
                />
                <span>
                  Delivery Partner: <strong>{order.deliveryPartner.name}</strong> (★{' '}
                  {order.deliveryPartner.rating})
                </span>
              </span>
              <span
                className="inline-flex items-center gap-1 font-medium"
                style={{ color: 'var(--color-accent)' }}
              >
                <PhoneCall size={13} />
                {order.deliveryPartner.phone}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="p-4 sm:px-5">
        <div className="flex flex-col gap-1.5 mb-3.5">
          {order.items.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between text-sm"
              style={{ color: 'var(--color-text-body)' }}
            >
              <span className="inline-flex items-center gap-2">
                <VegIndicator veg={item.veg} size={13} />
                <span>
                  {item.quantity} × {item.name}
                </span>
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 pt-3"
          style={{ borderTop: '1px solid var(--color-border)' }}
        >
          <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            Delivered to {order.address?.label || 'Home'}: {order.address?.line1}
          </span>

          <Button variant="outline-accent" size="sm" onClick={() => onReorder(order)}>
            <RotateCcw size={14} />
            Reorder
          </Button>
        </div>
      </div>
    </article>
  );
}
