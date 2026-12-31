import { ChevronDown } from 'lucide-react';

export default function AccordionItem({ title, isOpen, onToggle, children }) {
  return (
    <div
      style={{
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-pill)',
        backgroundColor: 'var(--color-surface)',
        overflow: 'hidden',
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-base sm:text-[20px] leading-snug"
        style={{
          border: 'none',
          backgroundColor: 'transparent',
          cursor: 'pointer',
          fontWeight: 'var(--font-regular)',
          color: 'var(--color-text-primary)',
        }}
      >
        <span>{title}</span>
        <ChevronDown
          size={20}
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform var(--duration-base) var(--ease-in-out)',
            flexShrink: 0,
          }}
          aria-hidden="true"
        />
      </button>

      <div className="cravio-accordion-content" data-open={isOpen}>
        <div className="cravio-accordion-inner">{children}</div>
      </div>
    </div>
  );
}
