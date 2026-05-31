import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { 
  Truck, Wallet, CheckCircle2, Navigation, MapPin, 
  Map, Sparkles, RefreshCw, Send, Check 
} from 'lucide-react';

export const DeliveryDashboard = () => {
  const { user, isOfflineMode } = useAuth();
  const [orders, setOrders] = useState([]);
  const [earnings, setEarnings] = useState(120); // standard mock base
  const [deliveriesCount, setDeliveriesCount] = useState(3);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDeliveryQueue();
  }, [user]);

  const loadDeliveryQueue = async () => {
    setLoading(true);
    try {
      if (isOfflineMode) {
        // Load globally updated sandbox orders
        const globalSandboxOrders = localStorage.getItem('quickkart_sandbox_orders') || '[]';
        const parsed = JSON.parse(globalSandboxOrders);
        
        // Show open orders that need delivery claim, or assigned to this driver
        const queue = parsed.filter(o => 
          o.orderStatus === 'accepted' || 
          o.orderStatus === 'preparing' ||
          (o.orderStatus === 'picked_up' && o.deliveryPartnerId === user._id) ||
          (o.orderStatus === 'out_for_delivery' && o.deliveryPartnerId === user._id)
        );
        setOrders(queue);
      } else {
        const res = await api.get('/orders/delivery');
        if (res.data.success) {
          setOrders(res.data.data);
        }
      }
    } catch (err) {
      console.warn('Backend unavailable, preloading sandbox rider delivery queues');
    } finally {
      setLoading(false);
    }
  };

  const handleClaimOrder = async (orderId) => {
    try {
      if (isOfflineMode) {
        const globalSandboxOrders = localStorage.getItem('quickkart_sandbox_orders') || '[]';
        const parsed = JSON.parse(globalSandboxOrders);
        const match = parsed.find(o => o._id === orderId);
        
        if (match) {
          match.orderStatus = 'preparing';
          match.deliveryPartnerId = user._id;
          match.timeline.push({ status: 'preparing', timestamp: new Date() });
          
          const updated = parsed.map(o => o._id === orderId ? match : o);
          localStorage.setItem('quickkart_sandbox_orders', JSON.stringify(updated));
          
          // Sync client orders as well!
          const custOrders = localStorage.getItem(`quickkart_orders_${match.customerId._id}`);
          if (custOrders) {
            const cParsed = JSON.parse(custOrders);
            const cUpdated = cParsed.map(o => o._id === orderId ? match : o);
            localStorage.setItem(`quickkart_orders_${match.customerId._id}`, JSON.stringify(cUpdated));
          }

          alert('Order claimed successfully! Start pickup.');
          await loadDeliveryQueue();
        }
      } else {
        const res = await api.put(`/orders/${orderId}/status`, { status: 'preparing' });
        if (res.data.success) {
          alert('Order claimed! Head to shop.');
          await loadDeliveryQueue();
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleUpdateStatus = async (orderId, nextStatus) => {
    try {
      if (isOfflineMode) {
        const globalSandboxOrders = localStorage.getItem('quickkart_sandbox_orders') || '[]';
        const parsed = JSON.parse(globalSandboxOrders);
        const match = parsed.find(o => o._id === orderId);
        
        if (match) {
          match.orderStatus = nextStatus;
          match.timeline.push({ status: nextStatus, timestamp: new Date() });

          if (nextStatus === 'delivered') {
            setEarnings(prev => prev + 40); // 40 Rs delivery bonus
            setDeliveriesCount(prev => prev + 1);
            match.paymentStatus = 'paid';
          }

          const updated = parsed.map(o => o._id === orderId ? match : o);
          localStorage.setItem('quickkart_sandbox_orders', JSON.stringify(updated));
          
          // Sync client orders as well!
          const custOrders = localStorage.getItem(`quickkart_orders_${match.customerId._id}`);
          if (custOrders) {
            const cParsed = JSON.parse(custOrders);
            const cUpdated = cParsed.map(o => o._id === orderId ? match : o);
            localStorage.setItem(`quickkart_orders_${match.customerId._id}`, JSON.stringify(cUpdated));
          }

          alert(`Order updated to: ${nextStatus}`);
          await loadDeliveryQueue();
        }
      } else {
        const res = await api.put(`/orders/${orderId}/status`, { status: nextStatus });
        if (res.data.success) {
          if (nextStatus === 'delivered') {
            setEarnings(prev => prev + 40);
            setDeliveriesCount(prev => prev + 1);
          }
          alert(`Order status updated to ${nextStatus}`);
          await loadDeliveryQueue();
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="text-center py-10 font-bold">Checking rider dispatch board...</div>;

  return (
    <div className="flex flex-col gap-6">
      {/* Rider Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-850 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white flex items-center gap-2">
            <Truck className="h-6 w-6 text-brand animate-bounce-slow" />
            <span>Rider Dispatch Board</span>
          </h2>
          <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Driver status: Available Online</span>
        </div>
        <button onClick={loadDeliveryQueue} className="p-2.5 rounded-xl border dark:border-slate-850 hover:bg-gray-55 dark:hover:bg-slate-900 cursor-pointer">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Driver earnings metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-4 rounded-xl flex items-center gap-3">
          <div className="h-10 w-10 bg-brand/10 text-brand flex items-center justify-center rounded-xl">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Total Earnings</span>
            <span className="font-extrabold text-sm sm:text-base dark:text-white">{earnings} Rs</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-4 rounded-xl flex items-center gap-3">
          <div className="h-10 w-10 bg-amber-500/10 text-amber-600 flex items-center justify-center rounded-xl">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Completed Shifts</span>
            <span className="font-extrabold text-sm sm:text-base dark:text-white">{deliveriesCount} trips</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-4 rounded-xl flex items-center gap-3">
          <div className="h-10 w-10 bg-rose-500/10 text-red-500 flex items-center justify-center rounded-xl">
            <MapPin className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Assigned Tasks</span>
            <span className="font-extrabold text-sm sm:text-base dark:text-white">{orders.length} active</span>
          </div>
        </div>
      </div>

      {/* Dispatch queue list */}
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
        <h3 className="font-bold text-lg font-outfit border-b dark:border-slate-850 pb-2 dark:text-white">Active Dispatch Tasks</h3>

        {orders.length === 0 ? (
          <p className="text-xs text-gray-400 py-6 text-center">No active deliveries pending in this zone.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((ord) => (
              <div key={ord._id} className="border dark:border-slate-850 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-xs sm:text-sm dark:text-white">Order ID: #{ord._id.substring(ord._id.length - 8).toUpperCase()}</span>
                    <span className="bg-brand/10 text-brand font-extrabold text-[9px] px-2 py-0.5 rounded uppercase">{ord.orderStatus}</span>
                  </div>
                  <div className="text-xs font-semibold text-gray-500 dark:text-slate-400 flex flex-col gap-1 mt-1">
                    <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-amber-500" /> **Pick Up**: Kirana Store (HSR Layout)</span>
                    <span className="flex items-center gap-1"><Navigation className="h-3.5 w-3.5 text-brand" /> **Deliver**: {ord.deliveryAddress.street}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end justify-between gap-2.5">
                  <span className="font-extrabold text-xs sm:text-sm text-brand">40 Rs payout</span>
                  <div className="flex items-center gap-2">
                    {/* Status workflow triggers */}
                    {ord.orderStatus === 'accepted' && (
                      <button 
                        onClick={() => handleClaimOrder(ord._id)}
                        className="bg-brand hover:bg-brand-dark text-white text-[10px] font-bold px-3.5 py-2 rounded-lg cursor-pointer"
                      >
                        Claim Order Delivery
                      </button>
                    )}

                    {ord.orderStatus === 'preparing' && (
                      <button 
                        onClick={() => handleUpdateStatus(ord._id, 'picked_up')}
                        className="bg-amber-500 text-white text-[10px] font-bold px-3.5 py-2 rounded-lg cursor-pointer"
                      >
                        Confirm Pick Up
                      </button>
                    )}

                    {ord.orderStatus === 'picked_up' && (
                      <button 
                        onClick={() => handleUpdateStatus(ord._id, 'out_for_delivery')}
                        className="bg-blue-500 text-white text-[10px] font-bold px-3.5 py-2 rounded-lg cursor-pointer"
                      >
                        Depart Delivery Location
                      </button>
                    )}

                    {ord.orderStatus === 'out_for_delivery' && (
                      <button 
                        onClick={() => handleUpdateStatus(ord._id, 'delivered')}
                        className="bg-brand text-white text-[10px] font-bold px-3.5 py-2 rounded-lg cursor-pointer flex items-center gap-1"
                      >
                        <Check className="h-4 w-4" /> Confirm Delivered
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
