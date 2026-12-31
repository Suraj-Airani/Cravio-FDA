import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '../../hooks/useApp';

export default function ToastNotification() {
  const { toasts, dismissToast } = useApp();

  if (!toasts.length) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[78px] sm:bottom-[84px] left-3 right-3 sm:left-auto sm:right-5 sm:max-w-[340px]"
      style={{
        zIndex: 80,
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-7)',
        pointerEvents: 'none',
      }}
    >
      {toasts.map((toast) => {
        const isSuccess = toast.variant === 'success';
        const isWarn = toast.variant === 'warning' || toast.variant === 'error';
        const badgeColor = isSuccess
          ? 'var(--color-bg-dark)'
          : isWarn
          ? 'var(--color-accent)'
          : 'var(--color-text-primary)';

        const Icon = isSuccess ? CheckCircle2 : isWarn ? AlertTriangle : Info;

        return (
          <div
            key={toast.id}
            className="cravio-slide-up"
            style={{
              pointerEvents: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-8)',
              padding: 'var(--space-9) var(--space-11)',
              backgroundColor: 'var(--color-text-primary)',
              color: 'var(--color-text-inverse)',
              borderRadius: 'var(--radius-pill)',
              boxShadow: 'var(--shadow-lg)',
              fontSize: 'var(--text-body)',
              lineHeight: 'var(--lh-md)',
            }}
          >
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: 'var(--radius-circle)',
                backgroundColor: badgeColor,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon size={14} />
            </span>
            <span style={{ flex: 1 }}>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--color-text-light)',
                cursor: 'pointer',
                padding: 'var(--space-2)',
                display: 'inline-flex',
              }}
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
