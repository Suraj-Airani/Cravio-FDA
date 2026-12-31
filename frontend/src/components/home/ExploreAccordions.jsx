import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EXPLORE_ACCORDIONS, TOP_BRANDS } from '../../data/categories';
import { CITIES } from '../../data/locations';
import { useApp } from '../../hooks/useApp';
import SectionHeader from '../common/SectionHeader';
import AccordionItem from '../common/AccordionItem';

export default function ExploreAccordions({ onFilterJump }) {
  const [openIds, setOpenIds] = useState(['cuisines']);
  const { toggleCuisineFilter, updateFilter, selectLocation, showToast } = useApp();
  const navigate = useNavigate();

  const toggleSection = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleChipClick = (sectionType, itemLabel) => {
    if (sectionType === 'cuisine') {
      const clean = itemLabel.replace(' near me', '').replace(' food', '').trim();
      toggleCuisineFilter(clean);
      if (onFilterJump) onFilterJump();
      return;
    }
    if (sectionType === 'brand') {
      const matched = TOP_BRANDS.find(
        (b) => b.name.toLowerCase() === itemLabel.toLowerCase()
      );
      if (matched) {
        navigate(`/restaurant/${matched.restaurantId}`);
        return;
      }
      showToast(`Showing spots matching ${itemLabel}`);
      return;
    }
    if (sectionType === 'city') {
      const city = CITIES.find((c) => c.name.toLowerCase() === itemLabel.toLowerCase());
      if (city) {
        selectLocation(city.id, city.defaultLocality);
        if (onFilterJump) onFilterJump();
      } else {
        showToast(`${itemLabel} delivery launching soon!`);
      }
      return;
    }
    if (itemLabel.includes('Pure Veg')) {
      updateFilter('pureVeg', true);
    } else if (itemLabel.includes('Late Night')) {
      updateFilter('fastDelivery', true);
    } else {
      showToast(`Filtered by ${itemLabel}`);
    }
    if (onFilterJump) onFilterJump();
  };

  return (
    <section
      aria-labelledby="explore-options-heading"
      className="pt-6 pb-3 sm:pt-9 sm:pb-4"
    >
      <div className="cravio-container">
        <SectionHeader id="explore-options-heading" title="Explore options near me" />

        <div className="flex flex-col gap-3">
          {EXPLORE_ACCORDIONS.map((section) => (
            <AccordionItem
              key={section.id}
              title={section.title}
              isOpen={openIds.includes(section.id)}
              onToggle={() => toggleSection(section.id)}
            >
              <div className="px-4 pb-4 sm:px-5 sm:pb-5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
                {section.items.map((item, idx) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => handleChipClick(section.type, item)}
                      className="text-sm sm:text-base text-left"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        padding: 'var(--space-2) var(--space-3)',
                        color: 'var(--color-text-secondary)',
                        lineHeight: 'var(--lh-card)',
                        cursor: 'pointer',
                      }}
                    >
                      {item}
                    </button>
                    {idx < section.items.length - 1 && (
                      <span
                        aria-hidden="true"
                        style={{
                          width: '3px',
                          height: '3px',
                          borderRadius: 'var(--radius-circle)',
                          backgroundColor: 'var(--color-text-secondary)',
                        }}
                      />
                    )}
                  </span>
                ))}
              </div>
            </AccordionItem>
          ))}
        </div>
      </div>
    </section>
  );
}
