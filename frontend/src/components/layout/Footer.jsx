import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, MapPin, Smartphone } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useApp } from '../../hooks/useApp';

const FOOTER_COLUMNS = [
  {
    heading: 'ABOUT CRAVIO',
    links: [
      'Who We Are',
      'Blog',
      'Work With Us',
      'Investor Relations',
      'Report Fraud',
      'Contact Us',
    ],
  },
  {
    heading: 'CRAVIOVERSE',
    links: [
      'Cravio Delivery',
      'Blink Mart',
      'Feeding India',
      'Hyperpure Kitchen',
      'Cravio Live',
    ],
  },
  {
    heading: 'FOR RESTAURANTS',
    links: ['Partner With Us', 'Apps For You', 'Restaurant Dashboard'],
  },
  {
    heading: 'LEARN MORE',
    links: ['Privacy', 'Security', 'Terms', 'Sitemap'],
  },
];

export default function Footer() {
  const { showToast } = useApp();
  const [country, setCountry] = useState('India');
  const [language, setLanguage] = useState('English');

  return (
    <footer
      className="pt-8 pb-6 sm:pt-10 sm:pb-7 mt-8 sm:mt-10"
      style={{
        backgroundColor: 'var(--color-bg-subtle)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="cravio-container">
        {/* Top brand + selectors row */}
        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 sm:mb-9"
        >
          <BrandLogo size="lg" />

          <div className="flex flex-wrap gap-3">
            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-6)',
                padding: 'var(--space-6) var(--space-9)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border-strong)',
                backgroundColor: 'var(--color-surface)',
                fontSize: 'var(--text-body)',
                color: 'var(--color-text-primary)',
              }}
            >
              <MapPin size={15} color="var(--color-accent)" aria-hidden="true" />
              <select
                aria-label="Country"
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value);
                  showToast(`Region set to ${e.target.value}`);
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--color-text-primary)',
                  fontSize: 'var(--text-body)',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <option value="India">India</option>
                <option value="UAE">UAE</option>
                <option value="Singapore">Singapore</option>
              </select>
            </label>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 'var(--space-6)',
                padding: 'var(--space-6) var(--space-9)',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border-strong)',
                backgroundColor: 'var(--color-surface)',
                fontSize: 'var(--text-body)',
                color: 'var(--color-text-primary)',
              }}
            >
              <Globe size={15} color="var(--color-text-body)" aria-hidden="true" />
              <select
                aria-label="Language"
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  showToast(`Language updated to ${e.target.value}`);
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--color-text-primary)',
                  fontSize: 'var(--text-body)',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                <option value="English">English</option>
                <option value="Hindi">हिन्दी</option>
                <option value="Kannada">ಕನ್ನಡ</option>
              </select>
            </label>
          </div>
        </div>

        {/* 5-column responsive directory */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-7 mb-8 sm:mb-9"
        >
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3
                style={{
                  fontSize: 'var(--text-body)',
                  fontWeight: 'var(--font-medium)',
                  letterSpacing: '1.2px',
                  color: 'var(--color-text-primary)',
                  marginBottom: 'var(--space-8)',
                }}
              >
                {col.heading}
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-6)',
                }}
              >
                {col.links.map((label) => (
                  <li key={label}>
                    <Link
                      to="/"
                      onClick={(e) => {
                        e.preventDefault();
                        showToast(`${label} information opened`);
                      }}
                      style={{
                        textDecoration: 'none',
                        color: 'var(--color-text-body)',
                        fontSize: 'var(--text-body)',
                        lineHeight: 'var(--lh-base)',
                      }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 5: Social + Store Downloads */}
          <div className="col-span-2 sm:col-span-1">
            <h3
              style={{
                fontSize: 'var(--text-body)',
                fontWeight: 'var(--font-medium)',
                letterSpacing: '1.2px',
                color: 'var(--color-text-primary)',
                marginBottom: 'var(--space-8)',
              }}
            >
              SOCIAL LINKS
            </h3>

            <div style={{ display: 'flex', gap: 'var(--space-6)', marginBottom: 'var(--space-10)' }}>
              {['in', 'ig', 'x', 'yt'].map((net) => (
                <button
                  key={net}
                  type="button"
                  onClick={() => showToast(`Opening Cravio social (${net.toUpperCase()})`)}
                  aria-label={`Cravio on ${net}`}
                  style={{
                    width: '26px',
                    height: '26px',
                    borderRadius: 'var(--radius-circle)',
                    backgroundColor: 'var(--color-text-primary)',
                    color: 'var(--color-text-inverse)',
                    border: 'none',
                    fontSize: 'var(--text-caption)',
                    fontWeight: 'var(--font-semibold)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {net}
                </button>
              ))}
            </div>

            <div className="flex flex-row sm:flex-col flex-wrap gap-2">
              {['App Store', 'Google Play'].map((store) => (
                <button
                  key={store}
                  type="button"
                  onClick={() => showToast(`Redirecting to ${store} for Cravio App`)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--space-6)',
                    padding: 'var(--space-6) var(--space-9)',
                    borderRadius: 'var(--radius-xl)',
                    backgroundColor: 'var(--color-text-primary)',
                    color: 'var(--color-text-inverse)',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    maxWidth: '150px',
                  }}
                >
                  <Smartphone size={18} aria-hidden="true" />
                  <span>
                    <span
                      style={{
                        display: 'block',
                        fontSize: 'var(--text-caption)',
                        color: 'var(--color-text-light)',
                        lineHeight: 'var(--lh-tight)',
                      }}
                    >
                      Get it on
                    </span>
                    <span style={{ fontSize: 'var(--text-body)', fontWeight: 'var(--font-medium)' }}>
                      {store}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: 'var(--space-11)',
            fontSize: 'var(--text-caption)',
            lineHeight: 'var(--lh-md)',
            color: 'var(--color-text-secondary)',
          }}
        >
          By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy
          Policy and Content Policies. All trademarks are properties of their respective owners.
          2026 © Cravio™ Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
