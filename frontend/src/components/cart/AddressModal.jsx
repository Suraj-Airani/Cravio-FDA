import { useState } from 'react';
import { Briefcase, Home, MapPin, Plus } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import Modal from '../common/Modal';
import FilterChip from '../common/FilterChip';
import Button from '../common/Button';

export default function AddressModal() {
  const {
    isAddressModalOpen,
    closeAddressModal,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    addAddress,
  } = useCart();

  const [showForm, setShowForm] = useState(false);
  const [label, setLabel] = useState('Home');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    if (!line1.trim() || !line2.trim()) return;
    addAddress({ label, line1: line1.trim(), line2: line2.trim() });
    setLine1('');
    setLine2('');
    setShowForm(false);
  };

  return (
    <Modal
      isOpen={isAddressModalOpen}
      onClose={closeAddressModal}
      title="Select Delivery Address"
      maxWidth="480px"
      ariaLabelledBy="address-modal-title"
    >
      <div className="p-4 sm:p-5 flex flex-col gap-3">
        {addresses.map((addr) => {
          const active = addr.id === selectedAddressId;
          const Icon = addr.label === 'Home' ? Home : addr.label === 'Work' ? Briefcase : MapPin;
          return (
            <button
              key={addr.id}
              type="button"
              onClick={() => {
                setSelectedAddressId(addr.id);
                closeAddressModal();
              }}
              className="w-full flex items-start gap-3 p-3 text-left"
              style={{
                borderRadius: 'var(--radius-pill)',
                border: `1px solid ${active ? 'var(--color-accent)' : 'var(--color-border)'}`,
                backgroundColor: active ? 'var(--color-accent-tint)' : 'var(--color-surface)',
                cursor: 'pointer',
              }}
            >
              <Icon size={18} color={active ? 'var(--color-accent)' : 'var(--color-text-secondary)'} />
              <div>
                <div className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  {addr.label}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--color-text-body)' }}>
                  {addr.line1}, {addr.line2}
                </div>
              </div>
            </button>
          );
        })}

        {!showForm ? (
          <Button
            variant="outline-accent"
            fullWidth
            onClick={() => setShowForm(true)}
            style={{ borderStyle: 'dashed', backgroundColor: 'transparent' }}
          >
            <Plus size={16} />
            Add New Address
          </Button>
        ) : (
          <form onSubmit={handleSave} className="flex flex-col gap-2.5">
            <div className="flex flex-wrap gap-2">
              {['Home', 'Work', 'Other'].map((tag) => (
                <FilterChip
                  key={tag}
                  active={label === tag}
                  onClick={() => setLabel(tag)}
                  className="!px-3 !py-1 !text-xs"
                >
                  {tag}
                </FilterChip>
              ))}
            </div>
            <input
              type="text"
              required
              value={line1}
              onChange={(e) => setLine1(e.target.value)}
              placeholder="Flat / House No., Building Name"
              className="p-2.5 text-sm"
              style={{
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border-strong)',
              }}
            />
            <input
              type="text"
              required
              value={line2}
              onChange={(e) => setLine2(e.target.value)}
              placeholder="Street, Area, Landmark & PIN"
              className="p-2.5 text-sm"
              style={{
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border-strong)',
              }}
            />
            <Button type="submit" fullWidth>
              Save & Select Address
            </Button>
          </form>
        )}
      </div>
    </Modal>
  );
}
