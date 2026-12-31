import { useState } from 'react';
import { CheckCircle2, Clock, MapPin, Smartphone } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import SafeImage from '../common/SafeImage';
import RatingBadge from '../common/RatingBadge';
import Button from '../common/Button';

export default function AppDownloadBanner() {
  const { showToast } = useApp();
  const [channel, setChannel] = useState('email');
  const [contactValue, setContactValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const val = contactValue.trim();

    if (channel === 'email' && (!val.includes('@') || !val.includes('.'))) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (channel === 'phone' && !/^\d{10}$/.test(val.replace(/\D/g, ''))) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }

    setErrorMsg('');
    setSentSuccess(true);
    setContactValue('');
    showToast(`App download link sent via ${channel === 'email' ? 'Email' : 'SMS'}!`, 'success');
    setTimeout(() => setSentSuccess(false), 4000);
  };

  return (
    <section
      aria-labelledby="app-banner-heading"
      className="py-8 sm:py-10"
      style={{ backgroundColor: 'var(--color-bg-subtle)' }}
    >
      <div
        className="cravio-container flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12"
        style={{ maxWidth: '880px' }}
      >
        <div
          aria-hidden="true"
          className="w-[220px] sm:w-[250px] shrink-0"
          style={{
            backgroundColor: 'var(--color-text-primary)',
            borderRadius: '28px',
            padding: '10px',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              borderRadius: '20px',
              overflow: 'hidden',
              padding: 'var(--space-9)',
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <img
                src="/cravio-logo.png"
                alt=""
                style={{
                  height: '24px',
                  width: 'auto',
                  objectFit: 'contain',
                  mixBlendMode: 'multiply',
                }}
              />
              <span
                className="inline-flex items-center gap-0.5 text-xs font-medium"
                style={{ color: 'var(--color-accent)' }}
              >
                <MapPin size={11} />
                Indiranagar
              </span>
            </div>

            <div
              className="p-2 mb-2"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: 'var(--color-text-inverse)',
                borderRadius: 'var(--radius-pill)',
              }}
            >
              <div style={{ fontSize: 'var(--text-caption)', fontWeight: 'var(--font-semibold)' }}>
                50% OFF ON FIRST ORDER
              </div>
              <div style={{ fontSize: 'var(--text-caption)', opacity: 0.92 }}>
                Use code CRAVIO50 at checkout
              </div>
            </div>

            <div
              style={{
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-pill)',
                overflow: 'hidden',
              }}
            >
              <SafeImage
                src="/images/biryani.jpg"
                alt=""
                style={{ width: '100%', height: '100px', objectFit: 'cover' }}
              />
              <div className="p-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                    Meghana Foods
                  </span>
                  <RatingBadge rating={4.5} />
                </div>
                <div
                  className="flex items-center gap-1 text-xs"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  <Clock size={11} />
                  <span>Arriving in 24 mins</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full min-w-0 max-w-[460px]">
          <div className="flex items-center gap-3 mb-2">
            <img
              src="/cravio-icon.png"
              alt="Cravio App Icon"
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0"
              style={{
                borderRadius: 'var(--radius-pill)',
                objectFit: 'contain',
              }}
            />
            <h2 id="app-banner-heading" className="cravio-section-heading">
              Get the Cravio app
            </h2>
          </div>

          <p
            className="text-sm sm:text-base mb-4"
            style={{ lineHeight: 'var(--lh-base)', color: 'var(--color-text-body)' }}
          >
            We will send you a link, open it on your phone to download the app and track live
            deliveries effortlessly.
          </p>

          <div className="flex gap-8 mb-3.5">
            {[
              { id: 'email', label: 'Email' },
              { id: 'phone', label: 'Phone' },
            ].map((opt) => (
              <label
                key={opt.id}
                className="inline-flex items-center gap-2 cursor-pointer text-base"
                style={{ color: 'var(--color-text-primary)' }}
              >
                <input
                  type="radio"
                  name="app-channel"
                  checked={channel === opt.id}
                  onChange={() => {
                    setChannel(opt.id);
                    setErrorMsg('');
                    setContactValue('');
                  }}
                  style={{ accentColor: 'var(--color-accent)', width: '16px', height: '16px' }}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 mb-2.5">
            <input
              type={channel === 'email' ? 'email' : 'tel'}
              value={contactValue}
              onChange={(e) => {
                setContactValue(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder={channel === 'email' ? 'Email' : '10-digit mobile number'}
              aria-label={channel === 'email' ? 'Email address' : 'Phone number'}
              className="w-full sm:flex-1 h-[46px] px-3.5"
              style={{
                borderRadius: 'var(--radius-xl)',
                border: `1px solid ${
                  errorMsg ? 'var(--color-accent)' : 'var(--color-border-strong)'
                }`,
                backgroundColor: 'var(--color-surface)',
                color: 'var(--color-text-primary)',
                fontSize: 'var(--text-body)',
              }}
            />
            <Button type="submit" size="lg" className="w-full sm:w-auto h-[46px] shrink-0">
              Share App Link
            </Button>
          </form>

          {errorMsg && (
            <p role="alert" className="text-xs mb-2" style={{ color: 'var(--color-accent)' }}>
              {errorMsg}
            </p>
          )}

          {sentSuccess && (
            <p
              className="inline-flex items-center gap-1.5 text-xs font-medium mb-2"
              style={{ color: 'var(--color-bg-dark)' }}
            >
              <CheckCircle2 size={14} /> Link dispatched! Check your {channel}.
            </p>
          )}

          <div className="text-sm mt-2 mb-2" style={{ color: 'var(--color-text-muted)' }}>
            Download app from
          </div>

          <div className="flex flex-wrap gap-3">
            {['Google Play', 'App Store'].map((store) => (
              <Button
                key={store}
                variant="dark"
                onClick={() => showToast(`Opening ${store} download page`)}
                className="!justify-start text-left"
              >
                <Smartphone size={18} />
                <span>
                  <span
                    className="block text-[10px]"
                    style={{ color: 'var(--color-text-light)', lineHeight: 'var(--lh-tight)' }}
                  >
                    GET IT ON
                  </span>
                  <span className="text-sm font-medium">{store}</span>
                </span>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
