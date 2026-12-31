import { CheckCircle2, MapPin, ShieldCheck, Wallet } from 'lucide-react';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function RestaurantOverview({ restaurant, onSwitchToOrder }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
      <div className="md:col-span-2 flex flex-col gap-6">
        <section>
          <h2
            style={{
              fontSize: 'var(--text-title)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-8)',
            }}
          >
            About this place
          </h2>

          <div
            className="p-4 flex items-center justify-between flex-wrap gap-3"
            style={{
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--color-border)',
              backgroundColor: 'var(--color-bg-subtle)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={24} color="var(--color-bg-dark)" className="shrink-0" />
              <div>
                <div style={{ fontWeight: 'var(--font-medium)', color: 'var(--color-text-primary)' }}>
                  Cravio Verified Hygiene & Packaging
                </div>
                <div style={{ fontSize: 'var(--text-caption)', color: 'var(--color-text-secondary)' }}>
                  {restaurant.recentOrdersText}
                </div>
              </div>
            </div>
            <Button onClick={onSwitchToOrder}>Order Online</Button>
          </div>
        </section>

        <section>
          <h3
            style={{
              fontSize: 'var(--text-card)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-7)',
            }}
          >
            Cuisines
          </h3>
          <div className="flex flex-wrap gap-2">
            {restaurant.cuisines.map((c) => (
              <Badge key={c} variant="cuisine" className="px-3 py-1.5 text-sm font-normal">
                {c}
              </Badge>
            ))}
          </div>
        </section>

        <section>
          <h3
            style={{
              fontSize: 'var(--text-card)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-7)',
            }}
          >
            More Info & Highlights
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(restaurant.highlights || []).map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm"
                style={{ color: 'var(--color-text-body)' }}
              >
                <CheckCircle2 size={16} color="var(--color-bg-dark)" className="shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3
            style={{
              fontSize: 'var(--text-card)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-4)',
            }}
          >
            Average Cost
          </h3>
          <p
            className="inline-flex items-center gap-2 text-base"
            style={{ color: 'var(--color-text-body)' }}
          >
            <Wallet size={16} color="var(--color-text-secondary)" className="shrink-0" />
            ₹{restaurant.costForTwo} for two people (approx.)
          </p>
        </section>
      </div>

      <aside>
        <div
          className="p-4"
          style={{
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-pill)',
            boxShadow: 'var(--shadow-xl)',
            backgroundColor: 'var(--color-surface)',
          }}
        >
          <h3
            style={{
              fontSize: 'var(--text-card)',
              fontWeight: 'var(--font-medium)',
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-8)',
            }}
          >
            Direction & Address
          </h3>
          <div
            className="h-[140px] flex flex-col items-center justify-center gap-1.5 mb-3"
            style={{
              borderRadius: 'var(--radius-pill)',
              backgroundColor: 'var(--color-bg-subtle)',
              border: '1px solid var(--color-border)',
            }}
          >
            <MapPin size={26} color="var(--color-accent)" />
            <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
              {restaurant.distance} from your location
            </span>
          </div>
          <p className="text-sm" style={{ lineHeight: 'var(--lh-body)', color: 'var(--color-text-body)' }}>
            {restaurant.address}
          </p>
        </div>
      </aside>
    </div>
  );
}
