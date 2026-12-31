import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BadgePercent,
  ChevronRight,
  CreditCard,
  MapPin,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import VegIndicator from '../common/VegIndicator';
import QuantityStepper from '../common/QuantityStepper';
import FilterChip from '../common/FilterChip';
import Button from '../common/Button';
import EmptyState from '../common/EmptyState';

const TIP_AMOUNTS = [20, 30, 50];
const PAYMENT_MODES = [
  'UPI • PhonePe / GPay',
  'Credit / Debit Card',
  'Cash on Delivery',
];

export default function CartDrawer() {
  const {
    cart,
    totalItems,
    bill,
    isCartOpen,
    closeCart,
    updateItemQuantity,
    clearCart,
    appliedCoupon,
    removeCoupon,
    openCouponModal,
    deliveryTip,
    setDeliveryTip,
    cookingInstructions,
    setCookingInstructions,
    paymentMethod,
    setPaymentMethod,
    selectedAddress,
    openAddressModal,
    placeOrder,
  } = useCart();

  const navigate = useNavigate();

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape' && isCartOpen) closeCart();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [closeCart, isCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    const created = placeOrder();
    if (created) {
      navigate('/orders');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Cravio Cart"
      className="cravio-fade-in fixed inset-0 z-[65] flex justify-end"
      onClick={closeCart}
      style={{ backgroundColor: 'var(--color-overlay)' }}
    >
      <aside
        className="cravio-slide-left w-full sm:max-w-[460px] h-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--color-bg-subtle)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div
          className="flex items-center justify-between px-4 py-3.5 sm:px-5"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div className="min-w-0">
            <h2
              style={{
                fontSize: 'var(--text-title)',
                fontWeight: 'var(--font-semibold)',
                color: 'var(--color-text-primary)',
              }}
            >
              Your Cart
            </h2>
            {cart.restaurantName && (
              <p className="text-xs truncate" style={{ color: 'var(--color-text-secondary)' }}>
                {cart.restaurantName} • {cart.restaurantLocality}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {totalItems > 0 && (
              <button
                type="button"
                onClick={clearCart}
                aria-label="Clear cart"
                title="Clear cart"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  padding: 'var(--space-4)',
                }}
              >
                <Trash2 size={17} />
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
                padding: 'var(--space-4)',
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {totalItems === 0 ? (
          <div className="flex-1 flex items-center justify-center p-4">
            <EmptyState
              title="Your cart is empty"
              description="Good food is always cooking! Go ahead and explore top-rated dishes near you."
              actionLabel="Browse Restaurants"
              onAction={() => {
                closeCart();
                navigate('/');
              }}
            />
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-3 sm:p-4 flex flex-col gap-3">
              {/* Delivery Address */}
              <div
                className="p-3 flex items-start justify-between gap-2.5"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div className="flex gap-2 min-w-0">
                  <MapPin size={18} color="var(--color-accent)" className="shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                      Delivering to {selectedAddress?.label} • {cart.deliveryTime} mins
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
                      {selectedAddress?.line1}, {selectedAddress?.line2}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={openAddressModal} className="shrink-0 !px-2 !py-1">
                  Change
                </Button>
              </div>

              {/* Items List */}
              <div
                className="p-3 flex flex-col gap-3"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                }}
              >
                {cart.items.map((item) => (
                  <div key={item.key} className="flex items-start justify-between gap-2">
                    <div className="flex gap-2 flex-1 min-w-0">
                      <div className="mt-1">
                        <VegIndicator veg={item.veg} size={13} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                          {item.name}
                        </div>
                        {item.selectedAddOns?.length > 0 && (
                          <div className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                            + {item.selectedAddOns.map((a) => a.name).join(', ')}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <QuantityStepper
                        variant="cart"
                        quantity={item.quantity}
                        itemName={item.name}
                        onIncrement={() => updateItemQuantity(item.key, 1)}
                        onDecrement={() => updateItemQuantity(item.key, -1)}
                      />

                      <span
                        className="min-w-[42px] text-right text-sm font-medium"
                        style={{ color: 'var(--color-text-primary)' }}
                      >
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                ))}

                <input
                  type="text"
                  value={cookingInstructions}
                  onChange={(e) => setCookingInstructions(e.target.value)}
                  placeholder="Add cooking requests (e.g., less spicy, no cutlery)..."
                  aria-label="Cooking requests"
                  className="w-full px-3 py-2 text-xs"
                  style={{
                    borderRadius: 'var(--radius-xl)',
                    border: '1px dashed var(--color-border-strong)',
                    backgroundColor: 'var(--color-bg-subtle)',
                    color: 'var(--color-text-primary)',
                  }}
                />
              </div>

              {/* Coupon Banner */}
              <div
                className="p-3 flex items-center justify-between gap-2"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BadgePercent size={20} color="var(--color-accent)" className="shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                      {appliedCoupon ? `${appliedCoupon.code} applied!` : 'Apply Coupon'}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--color-bg-dark)' }}>
                      {appliedCoupon
                        ? `You saved ₹${bill.discount} on this order`
                        : 'Save up to ₹150 with CRAVIO50 & more'}
                    </div>
                  </div>
                </div>

                {appliedCoupon ? (
                  <Button variant="ghost" size="sm" onClick={removeCoupon} className="shrink-0">
                    Remove
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm" onClick={openCouponModal} className="shrink-0">
                    <span>Offers</span>
                    <ChevronRight size={15} />
                  </Button>
                )}
              </div>

              {/* Delivery Tip */}
              <div
                className="p-3"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div className="text-sm font-medium mb-1" style={{ color: 'var(--color-text-primary)' }}>
                  Tip your delivery partner
                </div>
                <p className="text-xs mb-2.5" style={{ color: 'var(--color-text-secondary)' }}>
                  100% of your tip goes directly to your delivery partner.
                </p>
                <div className="flex flex-wrap gap-2">
                  {TIP_AMOUNTS.map((amt) => (
                    <FilterChip
                      key={amt}
                      active={deliveryTip === amt}
                      onClick={() => setDeliveryTip(deliveryTip === amt ? 0 : amt)}
                      className="!py-1 !px-3"
                    >
                      ₹{amt}
                    </FilterChip>
                  ))}
                </div>
              </div>

              {/* Bill Summary */}
              <div
                className="p-3 flex flex-col gap-1.5 text-sm"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  Bill Summary
                </div>
                <div className="flex justify-between" style={{ color: 'var(--color-text-body)' }}>
                  <span>Item Total</span>
                  <span>₹{bill.itemTotal}</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--color-text-body)' }}>
                  <span>Delivery Partner Fee</span>
                  <span>{bill.deliveryFee === 0 ? 'FREE' : `₹${bill.deliveryFee}`}</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--color-text-body)' }}>
                  <span>Platform Fee</span>
                  <span>₹{bill.platformFee}</span>
                </div>
                <div className="flex justify-between" style={{ color: 'var(--color-text-body)' }}>
                  <span>GST & Restaurant Charges</span>
                  <span>₹{bill.gst}</span>
                </div>
                {bill.discount > 0 && (
                  <div className="flex justify-between font-medium" style={{ color: 'var(--color-bg-dark)' }}>
                    <span>Coupon Savings</span>
                    <span>-₹{bill.discount}</span>
                  </div>
                )}
                {bill.tip > 0 && (
                  <div className="flex justify-between" style={{ color: 'var(--color-text-body)' }}>
                    <span>Delivery Tip</span>
                    <span>₹{bill.tip}</span>
                  </div>
                )}
                <div
                  className="pt-2 flex justify-between text-base font-semibold"
                  style={{
                    borderTop: '1px solid var(--color-border)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  <span>Grand Total</span>
                  <span>₹{bill.grandTotal}</span>
                </div>
              </div>

              {/* Payment Method */}
              <div
                className="p-3"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div
                  className="flex items-center gap-1.5 text-sm font-semibold mb-2"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  <CreditCard size={16} color="var(--color-accent)" />
                  <span>Payment Method</span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {PAYMENT_MODES.map((mode) => (
                    <label
                      key={mode}
                      className="flex items-center gap-2 text-sm cursor-pointer"
                      style={{ color: 'var(--color-text-primary)' }}
                    >
                      <input
                        type="radio"
                        name="cravio-payment"
                        checked={paymentMethod === mode}
                        onChange={() => setPaymentMethod(mode)}
                        style={{ accentColor: 'var(--color-accent)' }}
                      />
                      <span>{mode}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="p-3 sm:p-4"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderTop: '1px solid var(--color-border)',
              }}
            >
              <Button
                fullWidth
                size="lg"
                onClick={handleCheckout}
                className="h-12 !justify-between px-5 text-base font-semibold"
              >
                <span>₹{bill.grandTotal} TOTAL</span>
                <span>Place Order →</span>
              </Button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
