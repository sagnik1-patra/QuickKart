import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, isOfflineMode, updateWalletBalance } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [activeCoupon, setActiveCoupon] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Sync cart from backend when user login changes
  useEffect(() => {
    if (user) {
      fetchCart();
      fetchOrders();
    } else {
      setCart({ items: [] });
      setOrders([]);
      setActiveCoupon(null);
    }
  }, [user]);

  const fetchCart = async () => {
    if (!user) return;
    try {
      if (isOfflineMode) {
        const localCart = localStorage.getItem(`quickkart_cart_${user._id}`);
        setCart(localCart ? JSON.parse(localCart) : { items: [] });
      } else {
        const res = await api.get('/cart');
        if (res.data.success) {
          setCart(res.data.data);
        }
      }
    } catch (err) {
      console.warn('Error fetching cart, falling back to cache:', err.message);
      const localCart = localStorage.getItem(`quickkart_cart_${user._id}`);
      setCart(localCart ? JSON.parse(localCart) : { items: [] });
    }
  };

  const fetchOrders = async () => {
    if (!user) return;
    try {
      if (isOfflineMode) {
        const cached = localStorage.getItem(`quickkart_orders_${user._id}`);
        setOrders(cached ? JSON.parse(cached) : []);
      } else {
        const res = await api.get('/orders/user');
        if (res.data.success) {
          setOrders(res.data.data);
        }
      }
    } catch (err) {
      const cached = localStorage.getItem(`quickkart_orders_${user._id}`);
      setOrders(cached ? JSON.parse(cached) : []);
    }
  };

  const saveOfflineCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem(`quickkart_cart_${user._id}`, JSON.stringify(newCart));
  };

  const addToCart = async (product, qty = 1) => {
    if (!user) return alert('Please login first to add items to cart!');
    setLoading(true);
    try {
      if (isOfflineMode) {
        const updatedItems = [...cart.items];
        const existing = updatedItems.findIndex(i => i.productId._id === product._id);

        if (existing > -1) {
          updatedItems[existing].quantity += qty;
        } else {
          updatedItems.push({ productId: product, quantity: qty });
        }

        saveOfflineCart({ items: updatedItems });
      } else {
        const res = await api.post('/cart', { productId: product._id, quantity: qty });
        if (res.data.success) {
          setCart(res.data.data);
        }
      }
    } catch (err) {
      console.error('Error adding to cart:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, qty) => {
    if (qty < 1) return removeFromCart(productId);
    try {
      if (isOfflineMode) {
        const updatedItems = cart.items.map(item => {
          if (item.productId._id === productId) {
            return { ...item, quantity: qty };
          }
          return item;
        });
        saveOfflineCart({ items: updatedItems });
      } else {
        const res = await api.put('/cart', { productId, quantity: qty });
        if (res.data.success) {
          setCart(res.data.data);
        }
      }
    } catch (err) {
      console.error('Error updating quantity:', err.message);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      if (isOfflineMode) {
        const updatedItems = cart.items.filter(i => i.productId._id !== productId);
        saveOfflineCart({ items: updatedItems });
      } else {
        const res = await api.delete(`/cart/${productId}`);
        if (res.data.success) {
          setCart(res.data.data);
        }
      }
    } catch (err) {
      console.error('Error removing from cart:', err.message);
    }
  };

  const clearCart = async () => {
    try {
      if (isOfflineMode) {
        saveOfflineCart({ items: [] });
      } else {
        const res = await api.post('/cart/clear');
        if (res.data.success) {
          setCart(res.data.data);
        }
      }
      setActiveCoupon(null);
    } catch (err) {
      console.error('Error clearing cart:', err.message);
    }
  };

  // Calculations
  const getSubtotal = () => {
    return cart.items.reduce((sum, item) => {
      const price = item.productId.price || 0;
      return sum + (price * item.quantity);
    }, 0);
  };

  const getDiscount = () => {
    if (!activeCoupon) return 0;
    const subtotal = getSubtotal();
    if (subtotal < activeCoupon.minOrderValue) return 0;

    let discount = 0;
    if (activeCoupon.discountType === 'flat') {
      discount = activeCoupon.discountValue;
    } else if (activeCoupon.discountType === 'percentage') {
      discount = subtotal * (activeCoupon.discountValue / 100);
      if (activeCoupon.maxDiscountAmount && discount > activeCoupon.maxDiscountAmount) {
        discount = activeCoupon.maxDiscountAmount;
      }
    }
    return Math.round(discount * 100) / 100;
  };

  const getDeliveryFee = () => {
    return getSubtotal() > 300 ? 0 : 30; // Free delivery above 300 Rs!
  };

  const getTotal = () => {
    const total = getSubtotal() - getDiscount() + getDeliveryFee();
    return Math.max(0, Math.round(total * 100) / 100);
  };

  const applyCouponCode = async (code) => {
    const subtotal = getSubtotal();
    try {
      if (isOfflineMode) {
        // Simulated coupons list matching seed data
        const sandboxCoupons = [
          {
            code: 'QKSTART',
            discountType: 'flat',
            discountValue: 100,
            minOrderValue: 400,
            description: 'Flat 100 Rs discount on orders of 400 Rs or above.'
          },
          {
            code: 'ZEPTO50',
            discountType: 'percentage',
            discountValue: 50,
            minOrderValue: 150,
            maxDiscountAmount: 120,
            description: '50% off up to 120 Rs on checkouts above 150 Rs!'
          },
          {
            code: 'FREE40',
            discountType: 'flat',
            discountValue: 40,
            minOrderValue: 200,
            description: 'Get Flat 40 Rs off when shopping above 200 Rs!'
          }
        ];

        const match = sandboxCoupons.find(c => c.code === code.trim().toUpperCase());
        if (!match) return { success: false, message: 'Invalid coupon code' };
        if (subtotal < match.minOrderValue) {
          return { success: false, message: `Minimum order value for this coupon is ${match.minOrderValue} Rs` };
        }

        setActiveCoupon(match);
        return { success: true, message: 'Coupon applied successfully' };
      } else {
        const res = await api.post('/coupons/apply', { code, orderAmount: subtotal });
        if (res.data.success) {
          setActiveCoupon({
            code: res.data.data.code,
            discountType: code.trim().toUpperCase() === 'ZEPTO50' ? 'percentage' : 'flat',
            discountValue: code.trim().toUpperCase() === 'ZEPTO50' ? 50 : (code.trim().toUpperCase() === 'QKSTART' ? 100 : 40),
            minOrderValue: code.trim().toUpperCase() === 'QKSTART' ? 400 : (code.trim().toUpperCase() === 'ZEPTO50' ? 150 : 200),
            maxDiscountAmount: 120
          });
          return { success: true, message: res.data.message };
        }
      }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
  };

  const checkoutCart = async (paymentMethod, selectedAddress) => {
    if (!user || cart.items.length === 0) return { success: false, message: 'Cart is empty' };
    const payable = getTotal();
    
    setLoading(true);
    try {
      if (isOfflineMode) {
        // Wallet check
        if (paymentMethod === 'wallet' && user.walletBalance < payable) {
          setLoading(false);
          return { success: false, message: 'Insufficient wallet balance' };
        }

        // Subtract wallet if needed
        if (paymentMethod === 'wallet') {
          updateWalletBalance(user.walletBalance - payable);
        }

        // Structure new simulated order
        const firstItem = cart.items[0];
        const shopId = firstItem.productId.shopId || 'mock_shop_123';
        
        const newOrder = {
          _id: 'ord_' + Math.random().toString(36).substring(2, 9),
          customerId: user._id,
          shopId: {
            _id: shopId,
            name: 'FreshMart Kirana Store',
            address: { street: '17th Cross Rd, HSR Layout' },
            bannerUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500'
          },
          items: cart.items.map(item => ({
            productId: item.productId._id,
            name: item.productId.name,
            price: item.productId.price,
            unit: item.productId.unit,
            quantity: item.quantity,
            image: item.productId.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100'
          })),
          totalAmount: getSubtotal(),
          discountAmount: getDiscount(),
          deliveryFee: getDeliveryFee(),
          payableAmount: payable,
          paymentMethod,
          paymentStatus: paymentMethod === 'wallet' ? 'paid' : 'pending',
          orderStatus: 'placed',
          deliveryAddress: selectedAddress,
          timeline: [{ status: 'placed', timestamp: new Date() }],
          createdAt: new Date().toISOString()
        };

        const updatedOrders = [newOrder, ...orders];
        setOrders(updatedOrders);
        localStorage.setItem(`quickkart_orders_${user._id}`, JSON.stringify(updatedOrders));

        // Save active sandbox orders for driver dashboard mapping!
        const globalSandboxOrders = localStorage.getItem('quickkart_sandbox_orders') || '[]';
        const globalParsed = JSON.parse(globalSandboxOrders);
        globalParsed.unshift({ ...newOrder, customerId: user }); // Attach user details
        localStorage.setItem('quickkart_sandbox_orders', JSON.stringify(globalParsed));

        saveOfflineCart({ items: [] });
        setActiveCoupon(null);
        setLoading(false);
        return { success: true, order: newOrder };
      } else {
        const firstItem = cart.items[0];
        const shopId = firstItem.productId.shopId;

        const res = await api.post('/orders', {
          shopId,
          items: cart.items.map(item => ({
            productId: item.productId._id,
            name: item.productId.name,
            price: item.productId.price,
            unit: item.productId.unit,
            quantity: item.quantity,
            image: item.productId.images?.[0]
          })),
          totalAmount: getSubtotal(),
          discountAmount: getDiscount(),
          deliveryFee: getDeliveryFee(),
          payableAmount: payable,
          paymentMethod,
          deliveryAddress: selectedAddress
        });

        if (res.data.success) {
          // Wallet deduction check
          if (paymentMethod === 'wallet') {
            updateWalletBalance(user.walletBalance - payable);
          }
          await fetchCart();
          await fetchOrders();
          setActiveCoupon(null);
          setLoading(false);
          return { success: true, order: res.data.data };
        }
      }
    } catch (err) {
      setLoading(false);
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };

  return (
    <CartContext.Provider value={{
      cart,
      orders,
      activeCoupon,
      loading,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      getSubtotal,
      getDiscount,
      getDeliveryFee,
      getTotal,
      applyCouponCode,
      removeCoupon,
      checkoutCart,
      fetchOrders
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
export default CartContext;
