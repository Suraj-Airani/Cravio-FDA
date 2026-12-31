import { Link, useLocation } from 'react-router-dom';
import { Heart, LogOut, ShoppingBag, PackageCheck, User } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { useCart } from '../../hooks/useCart';
import BrandLogo from '../common/BrandLogo';
import SearchBar from './SearchBar';
import LocationSelector from './LocationSelector';

export default function Navbar() {
  const { user, logoutUser, openAuthModal, favorites, resetFilters } = useApp();
  const { totalItems, openCart, orders } = useCart();
  const location = useLocation();

  const liveOrdersCount = orders.filter((o) => o.statusIndex < 3).length;

  return (
    <header
      style={{
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-bg-subtle)',
        position: 'relative',
        zIndex: 40,
      }}
    >
      <div
        className="cravio-container min-h-[60px] sm:min-h-[72px] py-2 sm:py-3"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-8)',
        }}
      >
        {/* Left Brand (renders uploaded cravio-logo.png) */}
        <BrandLogo onClick={resetFilters} />

        {/* Center Unified Search Bar (desktop lg+) */}
        <div className="hidden lg:flex flex-1 justify-center">
          <SearchBar />
        </div>

        {/* Right Nav Actions */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-2 sm:gap-4"
          style={{ flexShrink: 0 }}
        >
          <Link
            to="/favorites"
            aria-label={`Saved restaurants (${favorites.length})`}
            className="inline-flex items-center gap-1 p-1.5 sm:px-2"
            style={{
              textDecoration: 'none',
              color:
                location.pathname === '/favorites'
                  ? 'var(--color-accent)'
                  : 'var(--color-text-body)',
              fontSize: 'var(--text-subhead)',
              fontWeight: 'var(--font-regular)',
              borderRadius: 'var(--radius-pill)',
            }}
          >
            <Heart size={18} aria-hidden="true" />
            <span className="hidden md:inline">Saved</span>
            {favorites.length > 0 && (
              <span
                className="hidden sm:inline"
                style={{
                  fontSize: 'var(--text-caption)',
                  color: 'var(--color-text-secondary)',
                }}
              >
                ({favorites.length})
              </span>
            )}
          </Link>

          <Link
            to="/orders"
            aria-label="Your Orders"
            className="inline-flex items-center gap-1 p-1.5 sm:px-2"
            style={{
              textDecoration: 'none',
              color:
                location.pathname === '/orders'
                  ? 'var(--color-accent)'
                  : 'var(--color-text-body)',
              fontSize: 'var(--text-subhead)',
              fontWeight: 'var(--font-regular)',
              borderRadius: 'var(--radius-pill)',
              position: 'relative',
            }}
          >
            <PackageCheck size={18} aria-hidden="true" />
            <span className="hidden sm:inline">Orders</span>
            {liveOrdersCount > 0 && (
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: 'var(--radius-circle)',
                  backgroundColor: 'var(--color-accent)',
                }}
                title="Live order in progress"
              />
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart with ${totalItems} items`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3"
            style={{
              borderRadius: 'var(--radius-pill)',
              border: `1px solid ${
                totalItems > 0 ? 'var(--color-accent)' : 'var(--color-border-strong)'
              }`,
              backgroundColor:
                totalItems > 0 ? 'var(--color-accent-tint)' : 'var(--color-surface)',
              color:
                totalItems > 0 ? 'var(--color-accent)' : 'var(--color-text-primary)',
              fontSize: 'var(--text-body)',
              fontWeight: 'var(--font-medium)',
              cursor: 'pointer',
              transition: 'all var(--duration-base) var(--ease-out)',
            }}
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">Cart</span>
            {totalItems > 0 && (
              <span
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-text-inverse)',
                  borderRadius: 'var(--radius-circle)',
                  minWidth: '18px',
                  height: '18px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'var(--text-caption)',
                  fontWeight: 'var(--font-semibold)',
                  padding: '0 var(--space-3)',
                }}
              >
                {totalItems}
              </span>
            )}
          </button>

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-6)',
                  color: 'var(--color-text-primary)',
                  fontSize: 'var(--text-body)',
                  fontWeight: 'var(--font-medium)',
                }}
              >
                <span
                  style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: 'var(--radius-circle)',
                    backgroundColor: 'var(--color-accent)',
                    color: 'var(--color-text-inverse)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 'var(--text-body)',
                    fontWeight: 'var(--font-semibold)',
                  }}
                >
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden md:inline">{user.name.split(' ')[0]}</span>
              </div>
              <button
                type="button"
                onClick={logoutUser}
                aria-label="Log out"
                title="Log out"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  padding: 'var(--space-4)',
                  display: 'inline-flex',
                }}
              >
                <LogOut size={17} />
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-4">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-body)',
                  fontSize: 'var(--text-subhead)',
                  fontWeight: 'var(--font-regular)',
                  cursor: 'pointer',
                  padding: 'var(--space-4)',
                }}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('signup')}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-body)',
                  fontSize: 'var(--text-subhead)',
                  fontWeight: 'var(--font-regular)',
                  cursor: 'pointer',
                  padding: 'var(--space-4)',
                }}
              >
                Sign up
              </button>
            </div>
          )}

          {!user && (
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="sm:hidden inline-flex items-center justify-center"
              aria-label="Log in or Sign up"
              style={{
                border: '1px solid var(--color-border-strong)',
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-circle)',
                width: '32px',
                height: '32px',
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
              }}
            >
              <User size={15} />
            </button>
          )}
        </nav>
      </div>

      {/* Mobile / Tablet Location & Search Row */}
      <div
        className="cravio-container lg:hidden flex flex-col gap-2 pb-3"
      >
        <div
          className="sm:hidden"
          style={{
            borderBottom: '1px solid var(--color-border)',
            paddingBottom: '2px',
          }}
        >
          <LocationSelector fullWidth />
        </div>
        <SearchBar compact />
      </div>
    </header>
  );
}
