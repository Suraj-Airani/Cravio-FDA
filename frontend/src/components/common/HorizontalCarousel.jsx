import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function HorizontalCarousel({
  id,
  title,
  subtitle,
  bgColor = 'var(--color-bg-page)',
  arrowTop = '56px',
  children,
}) {
  const scrollRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction * 420,
      behavior: 'smooth',
    });
  };

  return (
    <section
      aria-labelledby={id}
      className="py-6 sm:py-9"
      style={{ backgroundColor: bgColor }}
    >
      <div className="cravio-container relative">
        <SectionHeader id={id} title={title} subtitle={subtitle} />

        <div className="relative">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label={`Scroll ${title} left`}
            className="hidden md:inline-flex"
            style={{
              position: 'absolute',
              left: '-16px',
              top: arrowTop,
              zIndex: 10,
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-circle)',
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-lg)',
              color: 'var(--color-text-primary)',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronLeft size={18} />
          </button>

          <div
            ref={scrollRef}
            className="no-scrollbar flex gap-3.5 sm:gap-6 md:gap-8 overflow-x-auto pb-1"
          >
            {children}
          </div>

          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label={`Scroll ${title} right`}
            className="hidden md:inline-flex"
            style={{
              position: 'absolute',
              right: '-16px',
              top: arrowTop,
              zIndex: 10,
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-circle)',
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-lg)',
              color: 'var(--color-text-primary)',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
