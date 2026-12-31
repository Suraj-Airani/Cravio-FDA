import { useState } from 'react';
import Modal from '../common/Modal';
import VegIndicator from '../common/VegIndicator';
import Button from '../common/Button';

function CustomizationInner({ item, onConfirm }) {
  const [selectedIds, setSelectedIds] = useState([]);

  const selectedAddOns = (item.addOns || []).filter((a) => selectedIds.includes(a.id));
  const finalPrice = item.price + selectedAddOns.reduce((sum, a) => sum + a.price, 0);

  const toggleAddOn = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <>
      <div className="p-4 sm:p-5">
        <h3
          style={{
            fontSize: 'var(--text-body)',
            fontWeight: 'var(--font-semibold)',
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-8)',
          }}
        >
          Recommended Add-ons (Optional)
        </h3>

        <div className="flex flex-col gap-2.5">
          {(item.addOns || []).map((addOn) => {
            const checked = selectedIds.includes(addOn.id);
            return (
              <label
                key={addOn.id}
                className="flex items-center justify-between px-3.5 py-2.5 cursor-pointer"
                style={{
                  borderRadius: 'var(--radius-pill)',
                  border: `1px solid ${
                    checked ? 'var(--color-accent)' : 'var(--color-border)'
                  }`,
                  backgroundColor: checked
                    ? 'var(--color-accent-tint)'
                    : 'var(--color-surface)',
                }}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAddOn(addOn.id)}
                    style={{ accentColor: 'var(--color-accent)', width: '16px', height: '16px' }}
                  />
                  <span className="text-sm" style={{ color: 'var(--color-text-primary)' }}>
                    {addOn.name}
                  </span>
                </span>
                <span className="text-sm" style={{ color: 'var(--color-text-body)' }}>
                  {addOn.price > 0 ? `+₹${addOn.price}` : 'Free'}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div
        className="flex items-center justify-between px-4 py-3 sm:px-5"
        style={{
          borderTop: '1px solid var(--color-border)',
          backgroundColor: 'var(--color-bg-subtle)',
        }}
      >
        <div>
          <div className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            Item total
          </div>
          <div
            className="text-lg font-semibold"
            style={{ color: 'var(--color-text-primary)' }}
          >
            ₹{finalPrice}
          </div>
        </div>

        <Button onClick={() => onConfirm(item, selectedAddOns)} size="lg">
          Add Item to Cart
        </Button>
      </div>
    </>
  );
}

export default function CustomizationModal({ item, onClose, onConfirm }) {
  return (
    <Modal
      isOpen={Boolean(item)}
      onClose={onClose}
      title={item?.name}
      subtitle={item ? `Customise your dish • Base ₹${item.price}` : undefined}
      titlePrefix={item ? <VegIndicator veg={item.veg} size={15} /> : null}
      maxWidth="460px"
      ariaLabelledBy="customise-modal-title"
    >
      {item && (
        <CustomizationInner key={item.id} item={item} onConfirm={onConfirm} />
      )}
    </Modal>
  );
}
