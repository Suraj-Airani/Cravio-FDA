import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  titlePrefix,
  maxWidth = '480px',
  variant = 'center',
  footer,
  ariaLabelledBy = 'cravio-modal-title',
  children,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isSheet = variant === 'sheet';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? ariaLabelledBy : undefined}
      className={`cravio-fade-in fixed inset-0 z-[75] flex justify-center ${
        isSheet ? 'items-end sm:items-center sm:p-4' : 'items-center p-3 sm:p-4'
      }`}
      onClick={onClose}
      style={{
        backgroundColor: 'var(--color-overlay)',
      }}
    >
      <div
        className={`cravio-slide-up w-full flex flex-col max-h-[88vh] overflow-hidden ${
          isSheet ? 'rounded-t-[15px] sm:rounded-[15px]' : 'rounded-[15px]'
        }`}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth,
          backgroundColor: 'var(--color-surface)',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        {title && (
          <div
            className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5"
            style={{
              borderBottom: '1px solid var(--color-border)',
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {titlePrefix}
              <div className="min-w-0">
                <h2
                  id={ariaLabelledBy}
                  className="text-lg sm:text-[20px] truncate"
                  style={{
                    fontWeight: 'var(--font-semibold)',
                    color: 'var(--color-text-primary)',
                  }}
                >
                  {title}
                </h2>
                {subtitle && (
                  <div className="text-xs truncate" style={{ color: 'var(--color-text-secondary)' }}>
                    {subtitle}
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${title}`}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-circle)',
                display: 'inline-flex',
                flexShrink: 0,
              }}
            >
              <X size={20} />
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto">{children}</div>

        {footer && (
          <div
            className="px-4 py-3 sm:px-5"
            style={{
              borderTop: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-bg-subtle)',
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
