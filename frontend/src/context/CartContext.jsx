import { useCallback, useEffect, useMemo, useState } from 'react';
import { COUPONS } from '../data/coupons';
import { DEFAULT_SAVED_ADDRESSES } from '../data/locations';
import { useApp } from '../hooks/useApp';
import { CartContext } from './contexts';

const STORAGE_KEYS = {
  CART: 'cravio_cart',
  ORDERS: 'cravio_orders',
  ADDRESSES: 'cravio_addresses',
};

const EMPTY_CART = {
  restaurantId: null,
  restaurantName: '',
  restaurantLocality: '',
  restaurantImage: '',
  deliveryTime: 25,
  items: [],
};

const SAMPLE_ORDERS = [
  {
    id: 'CRV-849210',
    restaurantId: 'namma-dosa-house',
    restaurantName: 'Namma Dosa House',
    restaurantLocality: '12th Main, Indiranagar',
    restaurantImage: '/images/dosa.jpg',
    placedAt: 'Yesterday, 8:42 PM',
    statusIndex: 3,
    etaMinutes: 0,
    deliveryPartner: {
      name: 'Praveen Kumar',
      rating: 4.9,
      phone: '+91 98450 22194',
    },
    address: DEFAULT_SAVED_ADDRESSES[0],
    paymentMethod: 'UPI • GPay',
    couponCode: 'FREEDEL',
    items: [
      {
        key: 'nd-1',
        itemId: 'nd-1',
        name: 'Ghee Pudi Masala Dosa',
        price: 135,
        veg: true,
        quantity: 2,
        selectedAddOns: [{ id: 'nd-a1', name: 'Extra Coconut Chutney', price: 20 }],
      },
      {
        key: 'nd-3',
        itemId: 'nd-3',
        name: 'Authentic Chikmagalur Filter Coffee',
        price: 55,
        veg: true,
        quantity: 1,
        selectedAddOns: [],
      },
    ],
    bill: {
      itemTotal: 365,
      deliveryFee: 0,
      platformFee: 5,
      gst: 18,
      discount: 25,
      tip: 20,
      grandTotal: 383,
    },
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function buildCartItemKey(itemId, selectedAddOns = []) {
  if (!selectedAddOns.length) return itemId;
  const ids = selectedAddOns
    .map((a) => a.id)
    .sort()
    .join(',');
  return `${itemId}__${ids}`;
}

export function CartProvider({ children }) {
  const { showToast } = useApp();

  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, EMPTY_CART));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, SAMPLE_ORDERS));
  const [addresses, setAddresses] = useState(() =>
    readStorage(STORAGE_KEYS.ADDRESSES, DEFAULT_SAVED_ADDRESSES)
  );
  const [selectedAddressId, setSelectedAddressId] = useState(
    () => readStorage(STORAGE_KEYS.ADDRESSES, DEFAULT_SAVED_ADDRESSES)[0]?.id || 'addr-1'
  );

  const [appliedCouponCode, setAppliedCouponCode] = useState(null);
  const [deliveryTip, setDeliveryTip] = useState(0);
  const [cookingInstructions, setCookingInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI • PhonePe / GPay');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [conflictPending, setConflictPending] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(addresses));
    } catch {
      // Ignore
    }
  }, [addresses]);

  useEffect(() => {
    const activeOrders = orders.filter((o) => o.statusIndex < 3);
    if (!activeOrders.length) return undefined;

    const timer = setInterval(() => {
      setOrders((prev) =>
        prev.map((order) => {
          if (order.statusIndex >= 3) return order;
          return {
            ...order,
            statusIndex: order.statusIndex + 1,
            etaMinutes: Math.max(0, order.etaMinutes - 8),
          };
        })
      );
    }, 10000);

    return () => clearInterval(timer);
  }, [orders]);

  const commitItemToCart = useCallback(
    (restaurant, item, selectedAddOns = [], replaceExisting = false) => {
      const key = buildCartItemKey(item.id, selectedAddOns);
      const addOnTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);

      setCart((prev) => {
        const base =
          replaceExisting || !prev.restaurantId
            ? {
                restaurantId: restaurant.id,
                restaurantName: restaurant.name,
                restaurantLocality: restaurant.locality,
                restaurantImage: restaurant.image,
                deliveryTime: restaurant.deliveryTime || 25,
                items: [],
              }
            : prev;

        const existingIndex = base.items.findIndex((i) => i.key === key);
        const nextItems = [...base.items];

        if (existingIndex >= 0) {
          nextItems[existingIndex] = {
            ...nextItems[existingIndex],
            quantity: nextItems[existingIndex].quantity + 1,
          };
        } else {
          nextItems.push({
            key,
            itemId: item.id,
            name: item.name,
            price: item.price + addOnTotal,
            basePrice: item.price,
            veg: item.veg,
            image: item.image,
            quantity: 1,
            selectedAddOns,
          });
        }

        return { ...base, items: nextItems };
      });

      showToast(`Added ${item.name} to cart`, 'success');
    },
    [showToast]
  );

  const addItem = useCallback(
    (restaurant, item, selectedAddOns = []) => {
      if (cart.restaurantId && cart.restaurantId !== restaurant.id && cart.items.length > 0) {
        setConflictPending({ restaurant, item, selectedAddOns });
        return;
      }
      commitItemToCart(restaurant, item, selectedAddOns, false);
    },
    [cart.restaurantId, cart.items.length, commitItemToCart]
  );

  const confirmReplaceCart = useCallback(() => {
    if (!conflictPending) return;
    const { restaurant, item, selectedAddOns } = conflictPending;
    setAppliedCouponCode(null);
    commitItemToCart(restaurant, item, selectedAddOns, true);
    setConflictPending(null);
  }, [commitItemToCart, conflictPending]);

  const cancelReplaceCart = useCallback(() => {
    setConflictPending(null);
  }, []);

  const updateItemQuantity = useCallback((key, delta) => {
    setCart((prev) => {
      const nextItems = prev.items
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0);

      if (nextItems.length === 0) {
        setAppliedCouponCode(null);
        setDeliveryTip(0);
        return EMPTY_CART;
      }

      return { ...prev, items: nextItems };
    });
  }, []);

  const incrementMenuItem = useCallback(
    (restaurant, item) => {
      if (cart.restaurantId && cart.restaurantId !== restaurant.id && cart.items.length > 0) {
        setConflictPending({ restaurant, item, selectedAddOns: [] });
        return;
      }
      const existing = cart.items.find((i) => i.itemId === item.id);
      if (existing) {
        updateItemQuantity(existing.key, 1);
      } else {
        commitItemToCart(restaurant, item, [], false);
      }
    },
    [cart.items, cart.restaurantId, commitItemToCart, updateItemQuantity]
  );

  const decrementMenuItem = useCallback(
    (itemId) => {
      const matching = [...cart.items].reverse().find((i) => i.itemId === itemId);
      if (matching) {
        updateItemQuantity(matching.key, -1);
      }
    },
    [cart.items, updateItemQuantity]
  );

  const getItemQuantity = useCallback(
    (restaurantId, itemId) => {
      if (cart.restaurantId !== restaurantId) return 0;
      return cart.items
        .filter((i) => i.itemId === itemId)
        .reduce((sum, i) => sum + i.quantity, 0);
    },
    [cart.items, cart.restaurantId]
  );

  const clearCart = useCallback(() => {
    setCart(EMPTY_CART);
    setAppliedCouponCode(null);
    setDeliveryTip(0);
    setCookingInstructions('');
  }, []);

  const totalItems = useMemo(
    () => cart.items.reduce((sum, i) => sum + i.quantity, 0),
    [cart.items]
  );

  const itemTotal = useMemo(
    () => cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cart.items]
  );

  const appliedCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    const found = COUPONS.find((c) => c.code === appliedCouponCode);
    if (!found || itemTotal < found.minOrder) return null;
    return found;
  }, [appliedCouponCode, itemTotal]);

  const bill = useMemo(() => {
    const baseDeliveryFee = itemTotal > 0 ? (itemTotal >= 499 ? 0 : 35) : 0;
    let deliveryFee = baseDeliveryFee;
    let discount = 0;

    if (appliedCoupon) {
      if (appliedCoupon.discountType === 'percent') {
        discount = Math.min(
          Math.round((itemTotal * appliedCoupon.value) / 100),
          appliedCoupon.maxDiscount
        );
      } else if (appliedCoupon.discountType === 'flat') {
        discount = appliedCoupon.value;
      } else if (appliedCoupon.discountType === 'free_delivery_plus') {
        deliveryFee = 0;
        discount = appliedCoupon.value;
      }
    }

    const platformFee = itemTotal > 0 ? 5 : 0;
    const gst = itemTotal > 0 ? Math.round((itemTotal - discount) * 0.05) : 0;
    const grandTotal = Math.max(
      0,
      itemTotal + deliveryFee + platformFee + Math.max(0, gst) - discount + deliveryTip
    );

    return {
      itemTotal,
      deliveryFee,
      baseDeliveryFee,
      platformFee,
      gst: Math.max(0, gst),
      discount,
      tip: deliveryTip,
      grandTotal,
    };
  }, [appliedCoupon, deliveryTip, itemTotal]);

  const applyCoupon = useCallback(
    (code) => {
      const normalized = code.trim().toUpperCase();
      const coupon = COUPONS.find((c) => c.code === normalized);
      if (!coupon) {
        showToast(`Coupon "${normalized}" is invalid.`, 'error');
        return false;
      }
      if (itemTotal < coupon.minOrder) {
        showToast(
          `Add ₹${coupon.minOrder - itemTotal} more to apply ${coupon.code}.`,
          'warning'
        );
        return false;
      }
      setAppliedCouponCode(coupon.code);
      setIsCouponModalOpen(false);
      showToast(`Coupon ${coupon.code} applied!`, 'success');
      return true;
    },
    [itemTotal, showToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCouponCode(null);
    showToast('Coupon removed.', 'info');
  }, [showToast]);

  const selectedAddress = useMemo(
    () => addresses.find((a) => a.id === selectedAddressId) || addresses[0],
    [addresses, selectedAddressId]
  );

  const addAddress = useCallback(
    (newAddr) => {
      const created = {
        ...newAddr,
        id: `addr-${Date.now()}`,
      };
      setAddresses((prev) => [created, ...prev]);
      setSelectedAddressId(created.id);
      setIsAddressModalOpen(false);
      showToast(`${created.label} address saved`, 'success');
    },
    [showToast]
  );

  const placeOrder = useCallback(() => {
    if (!cart.items.length) return null;

    const newOrder = {
      id: `CRV-${Math.floor(100000 + Math.random() * 900000)}`,
      restaurantId: cart.restaurantId,
      restaurantName: cart.restaurantName,
      restaurantLocality: cart.restaurantLocality,
      restaurantImage: cart.restaurantImage,
      placedAt: 'Just now',
      statusIndex: 0,
      etaMinutes: cart.deliveryTime || 25,
      deliveryPartner: {
        name: 'Arjun Verma',
        rating: 4.8,
        phone: '+91 99001 44582',
      },
      address: selectedAddress,
      paymentMethod,
      couponCode: appliedCoupon?.code || null,
      cookingInstructions,
      items: cart.items,
      bill,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setIsCartOpen(false);
    showToast(`Order #${newOrder.id} placed successfully!`, 'success');
    return newOrder;
  }, [
    appliedCoupon,
    bill,
    cart,
    clearCart,
    cookingInstructions,
    paymentMethod,
    selectedAddress,
    showToast,
  ]);

  const reorderFromPast = useCallback(
    (order) => {
      setCart({
        restaurantId: order.restaurantId,
        restaurantName: order.restaurantName,
        restaurantLocality: order.restaurantLocality,
        restaurantImage: order.restaurantImage,
        deliveryTime: 25,
        items: order.items.map((item) => ({ ...item })),
      });
      setIsCartOpen(true);
      showToast(`Loaded items from ${order.restaurantName}`, 'success');
    },
    [showToast]
  );

  const value = {
    cart,
    totalItems,
    bill,
    addItem,
    incrementMenuItem,
    decrementMenuItem,
    updateItemQuantity,
    getItemQuantity,
    clearCart,
    conflictPending,
    confirmReplaceCart,
    cancelReplaceCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    deliveryTip,
    setDeliveryTip,
    cookingInstructions,
    setCookingInstructions,
    paymentMethod,
    setPaymentMethod,
    addresses,
    selectedAddress,
    selectedAddressId,
    setSelectedAddressId,
    addAddress,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    isCouponModalOpen,
    openCouponModal: () => setIsCouponModalOpen(true),
    closeCouponModal: () => setIsCouponModalOpen(false),
    isAddressModalOpen,
    openAddressModal: () => setIsAddressModalOpen(true),
    closeAddressModal: () => setIsAddressModalOpen(false),
    orders,
    placeOrder,
    reorderFromPast,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
