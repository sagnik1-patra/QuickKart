import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { 
  Store, Plus, ClipboardList, TrendingUp, ShoppingBag, 
  Trash2, AlertTriangle, Edit, Check, X, Bell 
} from 'lucide-react';

/* ==========================================================================
   1. SHOP OWNER DASHBOARD
   ========================================================================== */
export const ShopOwnerDashboard = () => {
  const { user, isOfflineMode } = useAuth();
  const [shop, setShop] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadShopAndOrders();
  }, [user]);

  const loadShopAndOrders = async () => {
    setLoading(true);
    try {
      if (isOfflineMode) {
        // Sandboxed mock details
        const mockSh = {
          _id: 'mock_shop_123',
          name: 'FreshMart Kirana Store',
          description: 'Kirana groceries, fresh dairy, and instant foods.',
          isOpen: true,
          isApproved: true
        };
        setShop(mockSh);

        // Fetch sandbox active checkout orders
        const sandboxOrders = localStorage.getItem('quickkart_sandbox_orders') || '[]';
        setOrders(JSON.parse(sandboxOrders));
      } else {
        const resSh = await api.get('/shops/nearby'); // just search lists
        const firstShop = resSh.data.data.find(s => s.ownerId?._id === user._id);
        if (firstShop) {
          setShop(firstShop);
          const resOrd = await api.get('/orders/shop');
          if (resOrd.data.success) {
            setOrders(resOrd.data.data);
          }
        }
      }
    } catch (err) {
      console.warn('Backend connection failed, loading sandbox Kirana owner preset details');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      if (isOfflineMode) {
        const sandboxOrders = localStorage.getItem('quickkart_sandbox_orders') || '[]';
        const parsed = JSON.parse(sandboxOrders);
        const match = parsed.find(o => o._id === orderId);
        if (match) {
          match.orderStatus = newStatus;
          match.timeline.push({ status: newStatus, timestamp: new Date() });
          
          const updated = parsed.map(o => o._id === orderId ? match : o);
          localStorage.setItem('quickkart_sandbox_orders', JSON.stringify(updated));
          setOrders(updated);
          
          // Sync client orders as well!
          const custOrders = localStorage.getItem(`quickkart_orders_${match.customerId._id}`);
          if (custOrders) {
            const cParsed = JSON.parse(custOrders);
            const cUpdated = cParsed.map(o => o._id === orderId ? match : o);
            localStorage.setItem(`quickkart_orders_${match.customerId._id}`, JSON.stringify(cUpdated));
          }
          alert(`Order status set to ${newStatus}`);
        }
      } else {
        const res = await api.put(`/orders/${orderId}/status`, { status: newStatus });
        if (res.data.success) {
          await loadShopAndOrders();
          alert(`Order status updated to ${newStatus}`);
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="text-center py-10 font-bold">Unlocking shop counter...</div>;

  return (
    <div className="flex flex-col gap-6">
      {/* Shop Owner Hub Headers */}
      <div className="flex items-center justify-between border-b dark:border-slate-850 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white flex items-center gap-2">
            <Store className="h-6 w-6 text-brand" /> 
            <span>{shop ? shop.name : ' Kirana Store Owner Dashboard'}</span>
          </h2>
          <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Store Status: {shop?.isOpen ? 'Active Online' : 'Closed Offline'}</span>
        </div>

        <div className="flex gap-2">
          <Link to="/inventory" className="bg-brand text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow cursor-pointer">
            Inventory Grid
          </Link>
          <Link to="/add-product" className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow cursor-pointer flex items-center gap-1">
            <Plus className="h-4 w-4" /> Add Item
          </Link>
        </div>
      </div>

      {/* Analytics counts row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-4 rounded-xl flex items-center gap-3">
          <div className="h-10 w-10 bg-brand/10 text-brand flex items-center justify-center rounded-xl">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Today's Sales</span>
            <span className="font-extrabold text-sm sm:text-base dark:text-white">
              {orders.filter(o => o.orderStatus !== 'cancelled').reduce((sum, o) => sum + o.payableAmount, 0)} Rs
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-4 rounded-xl flex items-center gap-3">
          <div className="h-10 w-10 bg-amber-500/10 text-amber-600 flex items-center justify-center rounded-xl">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Total Orders</span>
            <span className="font-extrabold text-sm sm:text-base dark:text-white">{orders.length}</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-4 rounded-xl flex items-center gap-3">
          <div className="h-10 w-10 bg-rose-500/10 text-red-500 flex items-center justify-center rounded-xl">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Pending Orders</span>
            <span className="font-extrabold text-sm sm:text-base dark:text-white">
              {orders.filter(o => o.orderStatus === 'placed').length}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-4 rounded-xl flex items-center gap-3">
          <div className="h-10 w-10 bg-blue-500/10 text-blue-600 flex items-center justify-center rounded-xl">
            <Bell className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Stock Alarms</span>
            <span className="font-extrabold text-sm sm:text-base dark:text-white">1 Low stock</span>
          </div>
        </div>
      </div>

      {/* Orders lists */}
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
        <h3 className="font-bold text-lg font-outfit border-b dark:border-slate-850 pb-2 dark:text-white">Incoming Customer Orders</h3>

        {orders.length === 0 ? (
          <p className="text-xs text-gray-400 py-6 text-center">No orders received yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((ord) => (
              <div key={ord._id} className="border dark:border-slate-850 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-xs sm:text-sm dark:text-white">Order ID: #{ord._id.substring(ord._id.length - 8).toUpperCase()}</span>
                    <span className="bg-brand/10 text-brand font-extrabold text-[9px] px-2 py-0.5 rounded uppercase">{ord.orderStatus}</span>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-slate-400">
                    {ord.items.map((it, idx) => <span key={idx} className="block">• {it.name} x {it.quantity}</span>)}
                  </div>
                  <span className="font-bold text-xs text-gray-400 mt-1 uppercase">Customer address: {ord.deliveryAddress.street}</span>
                </div>

                {/* Operations triggers */}
                <div className="flex flex-col sm:items-end justify-between gap-2.5">
                  <span className="font-extrabold text-xs sm:text-sm text-brand">{ord.payableAmount} Rs payable</span>
                  <div className="flex items-center gap-2">
                    {ord.orderStatus === 'placed' && (
                      <>
                        <button 
                          onClick={() => handleUpdateStatus(ord._id, 'accepted')}
                          className="bg-brand text-white text-[10px] font-bold px-3.5 py-2 rounded-lg cursor-pointer shadow-sm"
                        >
                          Accept
                        </button>
                        <button 
                          onClick={() => handleUpdateStatus(ord._id, 'cancelled')}
                          className="bg-red-500 text-white text-[10px] font-bold px-3.5 py-2 rounded-lg cursor-pointer shadow-sm"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {ord.orderStatus === 'accepted' && (
                      <button 
                        onClick={() => handleUpdateStatus(ord._id, 'preparing')}
                        className="bg-amber-500 text-white text-[10px] font-bold px-3.5 py-2 rounded-lg cursor-pointer"
                      >
                        Start Preparing
                      </button>
                    )}

                    {ord.orderStatus === 'preparing' && (
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Looking for rider...</span>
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


/* ==========================================================================
   2. ADD PRODUCT PAGE
   ========================================================================== */
export const AddProductPage = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [originalPrice, setOriginalPrice] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('Fruits & Vegetables');
  const [unit, setUnit] = useState('1 kg');
  const [loading, setLoading] = useState(false);
  const { isOfflineMode } = useAuth();
  const navigate = useNavigate();

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name || !price || !stock) return alert('Name, price, and stock count are required!');

    setLoading(true);
    try {
      if (isOfflineMode) {
        // Add to sandbox storage mock list
        const stored = localStorage.getItem('quickkart_sandbox_inventory') || '[]';
        const parsed = JSON.parse(stored);
        
        const newProduct = {
          _id: 'prod_' + Date.now(),
          shopId: 'mock_shop_123',
          name,
          description,
          price: parseFloat(price),
          originalPrice: parseFloat(originalPrice || price),
          stock: parseInt(stock),
          category,
          unit,
          rating: 4.5,
          reviewsCount: 1,
          images: ['https://images.unsplash.com/photo-1542838132-92c53300491e?w=500']
        };

        parsed.push(newProduct);
        localStorage.setItem('quickkart_sandbox_inventory', JSON.stringify(parsed));
        alert('Product added successfully!');
        navigate('/inventory');
      } else {
        const res = await api.post('/products', {
          name, description, price, originalPrice, stock, category, unit
        });
        if (res.data.success) {
          alert('Product created on store catalog successfully');
          navigate('/inventory');
        }
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-6 sm:p-8 rounded-2xl shadow-sm flex flex-col gap-5">
      <h3 className="font-bold text-lg border-b dark:border-slate-850 pb-2 dark:text-white">Add New Product to Store Catalog</h3>
      
      <form onSubmit={handleAdd} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500">Product Title *</label>
          <input type="text" className="form-input" placeholder="e.g. Fresh Red Apple" value={name} onChange={e => setName(e.target.value)} />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500">Product Description</label>
          <textarea className="form-input h-20 resize-none" placeholder="Enter organic specs, source, usage details..." value={description} onChange={e => setDescription(e.target.value)} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500">Discount Price (Rs) *</label>
            <input type="number" className="form-input font-bold" placeholder="e.g. 80" value={price} onChange={e => setPrice(e.target.value)} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500">Original MRP Price (Rs)</label>
            <input type="number" className="form-input font-bold" placeholder="e.g. 100" value={originalPrice} onChange={e => setOriginalPrice(e.target.value)} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500">Stock Count *</label>
            <input type="number" className="form-input" placeholder="e.g. 20" value={stock} onChange={e => setStock(e.target.value)} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-gray-500">Unit Packaging *</label>
            <input type="text" className="form-input" placeholder="e.g. 1 kg, 500 ml, 1 packet" value={unit} onChange={e => setUnit(e.target.value)} />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500">Aisle Category *</label>
          <select className="form-input font-bold" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="Fruits & Vegetables">Fruits & Vegetables</option>
            <option value="Dairy & Bread">Dairy & Bread</option>
            <option value="Munchies & Snacks">Munchies & Snacks</option>
            <option value="Cold Drinks & Juices">Cold Drinks & Juices</option>
            <option value="Instant Food">Instant Food</option>
          </select>
        </div>

        <button 
          type="submit" 
          className="w-full bg-brand hover:bg-brand-dark text-white font-extrabold py-3.5 rounded-xl cursor-pointer text-xs mt-2"
          disabled={loading}
        >
          {loading ? 'Adding Product...' : 'Add Catalog Product'}
        </button>
      </form>
    </div>
  );
};


/* ==========================================================================
   3. INVENTORY PAGE
   ========================================================================== */
export const InventoryPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isOfflineMode } = useAuth();

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    setLoading(true);
    try {
      if (isOfflineMode) {
        // Load sandbox inventory
        const stored = localStorage.getItem('quickkart_sandbox_inventory') || '[]';
        const parsed = JSON.parse(stored);
        
        // If empty, preload with seeder data mockup
        if (parsed.length === 0) {
          const pre = [
            { _id: 'prod_1', name: 'Fresh Red Tomatoes', category: 'Fruits & Vegetables', price: 38, originalPrice: 60, stock: 45, unit: '1 kg' },
            { _id: 'prod_2', name: 'Toned Fresh Milk (Aml)', category: 'Dairy & Bread', price: 28, originalPrice: 32, stock: 60, unit: '500 ml' },
            { _id: 'prod_3', name: 'Chocolate Chip Cookies (Delight)', category: 'Munchies & Snacks', price: 90, originalPrice: 120, stock: 3, unit: '1 packet' }
          ];
          localStorage.setItem('quickkart_sandbox_inventory', JSON.stringify(pre));
          setProducts(pre);
        } else {
          setProducts(parsed);
        }
      } else {
        const res = await api.get('/products');
        if (res.data.success) {
          setProducts(res.data.data);
        }
      }
    } catch (e) {
      console.warn('Error fetching inventory grid details');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickStockUpdate = async (productId, newStock) => {
    const parsedStock = parseInt(newStock);
    if (isNaN(parsedStock) || parsedStock < 0) return;

    try {
      if (isOfflineMode) {
        const stored = localStorage.getItem('quickkart_sandbox_inventory') || '[]';
        const parsed = JSON.parse(stored);
        const match = parsed.find(p => p._id === productId);
        if (match) {
          match.stock = parsedStock;
          const updated = parsed.map(p => p._id === productId ? match : p);
          localStorage.setItem('quickkart_sandbox_inventory', JSON.stringify(updated));
          setProducts(updated);
          alert('Stock updated successfully!');
        }
      } else {
        const res = await api.put(`/products/${productId}`, { stock: parsedStock });
        if (res.data.success) {
          await loadInventory();
          alert('Stock updated successfully');
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="text-center py-10 font-bold">Unlocking inventory logs...</div>;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white">Store Inventory Catalog</h2>
          <p className="text-xs sm:text-sm text-gray-400 dark:text-slate-500 font-semibold">Monitor stock levels, and quick edit availability</p>
        </div>
        <Link to="/add-product" className="bg-brand text-white font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow flex items-center gap-1">
          <Plus className="h-4 w-4" /> Add Product
        </Link>
      </div>

      {/* Inventory table grids */}
      <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm text-gray-500 dark:text-slate-400">
            <thead className="bg-gray-50 dark:bg-slate-950 font-bold text-gray-800 dark:text-slate-200 border-b dark:border-slate-850">
              <tr>
                <th className="px-6 py-4">Product Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Selling Price</th>
                <th className="px-6 py-4">Inventory Stock</th>
                <th className="px-6 py-4 text-center">Alert Status</th>
              </tr>
            </thead>
            <tbody className="divide-y dark:divide-slate-850">
              {products.map((p) => {
                const isLow = p.stock < 5;
                const isOut = p.stock === 0;

                return (
                  <tr key={p._id} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/50 font-semibold">
                    <td className="px-6 py-4 text-gray-800 dark:text-slate-100 font-bold">
                      {p.name} <span className="text-[10px] text-gray-400 font-semibold block">{p.unit}</span>
                    </td>
                    <td className="px-6 py-4 text-[11px] sm:text-xs uppercase">{p.category}</td>
                    <td className="px-6 py-4 font-outfit text-gray-900 dark:text-white font-extrabold">{p.price} Rs</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <input 
                          type="number" 
                          className="w-14 px-2 py-1 bg-gray-50 dark:bg-slate-950 border dark:border-slate-850 rounded text-center text-xs font-bold focus:ring-1 focus:ring-brand focus:outline-none" 
                          defaultValue={p.stock}
                          onBlur={(e) => handleQuickStockUpdate(p._id, e.target.value)}
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block text-[10px] font-extrabold px-2.5 py-1 rounded-full ${
                        isOut ? 'bg-red-100 text-red-600 dark:bg-red-950/20' :
                        isLow ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/20' : 'bg-green-100 text-green-600 dark:bg-green-950/20'
                      }`}>
                        {isOut ? 'OUT OF STOCK' : (isLow ? 'LOW STOCK ALERT' : 'HEALTHY')}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
