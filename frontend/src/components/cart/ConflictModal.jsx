import { AlertCircle } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import Modal from '../common/Modal';
import Button from '../common/Button';

export default function ConflictModal() {
  const { cart, conflictPending, confirmReplaceCart, cancelReplaceCart } = useCart();

  return (
    <Modal
      isOpen={Boolean(conflictPending)}
      onClose={cancelReplaceCart}
      title="Replace cart item?"
      titlePrefix={<AlertCircle size={20} color="var(--color-accent)" />}
      maxWidth="420px"
      ariaLabelledBy="conflict-title"
    >
      {conflictPending && (
        <div className="p-4 sm:p-5">
          <p
            className="text-sm mb-5"
            style={{ lineHeight: 'var(--lh-body)', color: 'var(--color-text-body)' }}
          >
            Your cart already contains dishes from <strong>{cart.restaurantName}</strong>. Do you
            want to discard the selection and add dishes from{' '}
            <strong>{conflictPending.restaurant.name}</strong>?
          </p>

          <div className="flex gap-2.5">
            <Button variant="outline" fullWidth onClick={cancelReplaceCart} className="h-[42px]">
              No, keep cart
            </Button>
            <Button fullWidth onClick={confirmReplaceCart} className="h-[42px]">
              Yes, replace
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
