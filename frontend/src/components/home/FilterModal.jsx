import { useState } from 'react';
import { Check } from 'lucide-react';
import { ALL_CUISINES } from '../../data/categories';
import { useApp } from '../../hooks/useApp';
import Modal from '../common/Modal';
import FilterChip from '../common/FilterChip';
import Button from '../common/Button';

const SORT_OPTIONS = [
  { id: 'relevance', label: 'Popularity (Default)' },
  { id: 'rating', label: 'Rating: High to Low' },
  { id: 'deliveryTime', label: 'Delivery Time: Fastest first' },
  { id: 'costLow', label: 'Cost: Low to High' },
  { id: 'costHigh', label: 'Cost: High to Low' },
];

const RATING_OPTIONS = [
  { value: 0, label: 'Any rating' },
  { value: 3.5, label: '3.5+' },
  { value: 4.0, label: '4.0+' },
  { value: 4.5, label: '4.5+' },
];

function FilterModalInner({ initialFilters, initialTab, onApply, onReset }) {
  const [activeTab, setActiveTab] = useState(initialTab || 'sort');
  const [draft, setDraft] = useState(initialFilters);

  const toggleDraftCuisine = (cuisine) => {
    setDraft((prev) => {
      const exists = prev.cuisines.includes(cuisine);
      return {
        ...prev,
        cuisines: exists
          ? prev.cuisines.filter((c) => c !== cuisine)
          : [...prev.cuisines, cuisine],
      };
    });
  };

  const tabs = [
    { id: 'sort', label: 'Sort by' },
    { id: 'cuisines', label: `Cuisines (${draft.cuisines.length})` },
    { id: 'rating', label: 'Rating' },
    { id: 'more', label: 'More filters' },
  ];

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <div className="flex flex-col sm:flex-row flex-1 min-h-[280px] overflow-hidden">
        <div
          className="flex sm:flex-col w-full sm:w-[175px] overflow-x-auto no-scrollbar shrink-0 border-b sm:border-b-0 sm:border-r"
          style={{
            backgroundColor: 'var(--color-bg-subtle)',
            borderColor: 'var(--color-border)',
          }}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="px-3.5 py-3 sm:px-4 sm:py-3.5 whitespace-nowrap sm:text-left border-b-2 sm:border-b-0 sm:border-l-[3px]"
                style={{
                  borderColor: active ? 'var(--color-accent)' : 'transparent',
                  backgroundColor: active ? 'var(--color-surface)' : 'transparent',
                  color: active ? 'var(--color-text-primary)' : 'var(--color-text-body)',
                  fontSize: 'var(--text-body)',
                  fontWeight: active ? 'var(--font-medium)' : 'var(--font-regular)',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex-1 p-4 sm:p-5 overflow-y-auto">
          {activeTab === 'sort' && (
            <div className="flex flex-col gap-3">
              {SORT_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-center gap-2.5 cursor-pointer text-sm"
                  style={{ color: 'var(--color-text-primary)' }}
                >
                  <input
                    type="radio"
                    name="cravio-sort"
                    checked={draft.sortBy === opt.id}
                    onChange={() => setDraft((prev) => ({ ...prev, sortBy: opt.id }))}
                    style={{ accentColor: 'var(--color-accent)', width: '16px', height: '16px' }}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          )}

          {activeTab === 'cuisines' && (
            <div className="grid grid-cols-2 gap-2.5">
              {ALL_CUISINES.map((cuisine) => {
                const checked = draft.cuisines.includes(cuisine);
                return (
                  <FilterChip
                    key={cuisine}
                    active={checked}
                    onClick={() => toggleDraftCuisine(cuisine)}
                    className="justify-between"
                  >
                    <span className="truncate">{cuisine}</span>
                    {checked && <Check size={14} className="shrink-0" />}
                  </FilterChip>
                );
              })}
            </div>
          )}

          {activeTab === 'rating' && (
            <div className="flex flex-wrap gap-2.5">
              {RATING_OPTIONS.map((opt) => (
                <FilterChip
                  key={opt.label}
                  active={draft.minRating === opt.value}
                  onClick={() => setDraft((prev) => ({ ...prev, minRating: opt.value }))}
                >
                  {opt.label}
                </FilterChip>
              ))}
            </div>
          )}

          {activeTab === 'more' && (
            <div className="flex flex-col gap-4">
              {[
                {
                  key: 'pureVeg',
                  title: 'Pure Veg Only',
                  desc: 'Show kitchens serving 100% vegetarian food',
                },
                {
                  key: 'fastDelivery',
                  title: 'Fast Delivery',
                  desc: 'Delivered under 28 minutes to your doorstep',
                },
                {
                  key: 'greatOffers',
                  title: 'Great Offers',
                  desc: 'Restaurants with active percentage or flat discounts',
                },
              ].map((toggle) => (
                <label
                  key={toggle.key}
                  className="flex items-start gap-3 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(draft[toggle.key])}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, [toggle.key]: e.target.checked }))
                    }
                    style={{
                      accentColor: 'var(--color-accent)',
                      width: '17px',
                      height: '17px',
                      marginTop: '2px',
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: 'var(--text-body)',
                        fontWeight: 'var(--font-medium)',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      {toggle.title}
                    </div>
                    <div style={{ fontSize: 'var(--text-caption)', color: 'var(--color-text-secondary)' }}>
                      {toggle.desc}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        className="px-4 py-3 sm:px-5 flex items-center justify-end gap-3"
        style={{ borderTop: '1px solid var(--color-border)' }}
      >
        <Button variant="ghost" onClick={onReset} style={{ color: 'var(--color-text-body)' }}>
          Clear all
        </Button>
        <Button onClick={() => onApply(draft)} className="px-6">
          Apply
        </Button>
      </div>
    </div>
  );
}

export default function FilterModal() {
  const {
    isFilterModalOpen,
    filterModalInitialTab,
    closeFilterModal,
    filters,
    setFilters,
    resetFilters,
  } = useApp();

  return (
    <Modal
      isOpen={isFilterModalOpen}
      onClose={closeFilterModal}
      title="Filters"
      maxWidth="640px"
      variant="sheet"
      ariaLabelledBy="filter-modal-title"
    >
      <FilterModalInner
        key={`${filterModalInitialTab}-${JSON.stringify(filters)}`}
        initialFilters={filters}
        initialTab={filterModalInitialTab}
        onApply={(nextFilters) => {
          setFilters(nextFilters);
          closeFilterModal();
        }}
        onReset={() => {
          resetFilters();
          closeFilterModal();
        }}
      />
    </Modal>
  );
}
