import { useState } from 'react';
import { BadgePercent } from 'lucide-react';
import { COUPONS } from '../../data/coupons';
import { useCart } from '../../hooks/useCart';
import Modal from '../common/Modal';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function CouponModal() {
  const { isCouponModalOpen, closeCouponModal, applyCoupon, bill } = useCart();
  const [manualCode, setManualCode] = useState('');

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualCode.trim()) return;
    applyCoupon(manualCode);
  };

  return (
    <Modal
      isOpen={isCouponModalOpen}
      onClose={closeCouponModal}
      title="Apply Coupon"
      maxWidth="480px"
      ariaLabelledBy="coupon-modal-title"
    >
      <div className="p-4 sm:p-5">
        <form onSubmit={handleManualSubmit} className="flex flex-col sm:flex-row gap-2 mb-4">
          <input
            type="text"
            value={manualCode}
            onChange={(e) => setManualCode(e.target.value)}
            placeholder="Enter coupon code (e.g. CRAVIO50)"
            aria-label="Coupon code"
            className="w-full sm:flex-1 min-w-0 h-[42px] px-3"
            style={{
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--color-border-strong)',
              fontSize: 'var(--text-body)',
              textTransform: 'uppercase',
            }}
          />
          <Button type="submit" className="h-[42px] px-5 shrink-0">
            Apply
          </Button>
        </form>

        <div className="flex flex-col gap-3">
          {COUPONS.map((c) => {
            const eligible = bill.itemTotal >= c.minOrder;
            return (
              <div
                key={c.code}
                className="p-3"
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-pill)',
                  backgroundColor: eligible ? 'var(--color-surface)' : 'var(--color-bg-subtle)',
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <Badge variant="dashed">
                    <BadgePercent size={13} />
                    {c.code}
                  </Badge>

                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={!eligible}
                    onClick={() => applyCoupon(c.code)}
                    style={{
                      color: eligible ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    }}
                  >
                    APPLY
                  </Button>
                </div>

                <div className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  {c.title}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
                  {c.description}
                </div>
                {!eligible && (
                  <div className="text-xs mt-1" style={{ color: 'var(--color-accent)' }}>
                    Add ₹{c.minOrder - bill.itemTotal} more to unlock this offer
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
