import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import SectionHeader from '../components/common/SectionHeader';
import OrderCard from '../components/cart/OrderCard';
import EmptyState from '../components/common/EmptyState';

export default function OrdersPage() {
  const { orders, reorderFromPast } = useCart();
  const navigate = useNavigate();

  return (
    <main className="pb-12">
      <Breadcrumbs
        trail={[
          { label: 'Home', to: '/' },
          { label: 'Your Orders' },
        ]}
      />

      <div className="cravio-container" style={{ maxWidth: '880px' }}>
        <SectionHeader
          as="h1"
          title="Your Orders"
          rightContent={
            orders.length > 0
              ? `${orders.length} order${orders.length === 1 ? '' : 's'}`
              : undefined
          }
        />

        {orders.length === 0 ? (
          <EmptyState
            title="No orders placed yet"
            description="Looks like you haven't placed an order yet. Explore top restaurants near you!"
            actionLabel="Explore Restaurants"
            onAction={() => navigate('/')}
          />
        ) : (
          <div className="flex flex-col gap-5">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} onReorder={reorderFromPast} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
