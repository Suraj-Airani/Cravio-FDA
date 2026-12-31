import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import Button from '../common/Button';

export default function FloatingCartBar() {
  const { cart, totalItems, bill, isCartOpen, openCart } = useCart();

  if (totalItems === 0 || isCartOpen) return null;

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[calc(100%-32px)] sm:max-w-[640px] z-45">
      <div
        className="cravio-slide-up flex items-center justify-between gap-3 px-3.5 py-2.5 sm:px-4 sm:py-3"
        style={{
          borderRadius: 'var(--radius-card)',
          backgroundColor: 'var(--color-accent)',
          color: 'var(--color-text-inverse)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="w-9 h-9 shrink-0 inline-flex items-center justify-center"
            style={{
              borderRadius: 'var(--radius-pill)',
              backgroundColor: 'var(--color-surface)',
              color: 'var(--color-accent)',
            }}
          >
            <ShoppingBag size={18} />
          </span>
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-semibold">
              {totalItems} Item{totalItems === 1 ? '' : 's'} | ₹{bill.grandTotal}
            </div>
            <div className="text-xs truncate" style={{ opacity: 0.92 }}>
              From {cart.restaurantName}
            </div>
          </div>
        </div>

        <Button
          onClick={openCart}
          size="sm"
          className="shrink-0 sm:!px-4 sm:!py-2 sm:!text-sm font-semibold"
          style={{
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-accent)',
          }}
        >
          <span>View Cart</span>
          <ArrowRight size={15} />
        </Button>
      </div>
    </div>
  );
}
