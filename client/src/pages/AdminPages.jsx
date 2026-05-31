import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  Legend, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  ShieldAlert, Store, UserCheck, Percent, BarChart3, 
  CheckCircle, AlertTriangle, AlertCircle, Plus, Sparkles 
} from 'lucide-react';

/* ==========================================================================
   1. ADMIN DASHBOARD
   ========================================================================== */
export const AdminDashboard = () => {
  const { user, isOfflineMode } = useAuth();
  const [shops, setShops] = useState([]);
  const [users, setUsers] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Coupon Inputs
  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('flat');
  const [discountValue, setDiscountValue] = useState('');
  const [minOrder, setMinOrder] = useState('');
  const [expiry, setExpiry] = useState('2027-12-31');

  useEffect(() => {
    loadAdminData();
  }, [user]);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      if (isOfflineMode) {
        // Preload sandbox details
        setShops([
          { _id: 'mock_shop_123', name: 'FreshMart Kirana Store', category: 'Grocery', isOpen: true, isApproved: true }
        ]);

        setUsers([
          { _id: 'u1', name: 'Sneha Roy', email: 'customer@quickkart.com', role: 'customer' },
          { _id: 'u2', name: 'Rajesh', email: 'owner@quickkart.com', role: 'shop_owner' },
          { _id: 'u3', name: 'Amit Kumar', email: 'driver@quickkart.com', role: 'delivery_partner' }
        ]);

        setCoupons([
          { _id: 'c1', code: 'QKSTART', discountType: 'flat', discountValue: 100, minOrderValue: 400, description: 'Flat 100 Rs Off' },
          { _id: 'c2', code: 'ZEPTO50', discountType: 'percentage', discountValue: 50, minOrderValue: 150, description: '50% off up to 120 Rs' }
        ]);
      } else {
        const resShops = await api.get('/admin/shops');
        if (resShops.data.success) setShops(resShops.data.data);

        const resUsers = await api.get('/admin/users');
        if (resUsers.data.success) setUsers(resUsers.data.data);

        const resCoupons = await api.get('/coupons');
        if (resCoupons.data.success) setCoupons(resCoupons.data.data);
      }
    } catch (e) {
      console.warn('Backend unavailable, fallback mock admin data loaded.');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveShop = async (shopId, isApproved) => {
    try {
      if (isOfflineMode) {
        const updated = shops.map(s => s._id === shopId ? { ...s, isApproved } : s);
        setShops(updated);
        alert(isApproved ? 'Shop approved successfully!' : 'Shop approval suspended');
      } else {
        const res = await api.put(`/admin/shops/${shopId}/approve`, { isApproved });
        if (res.data.success) {
          await loadAdminData();
          alert(res.data.message);
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddCoupon = async (e) => {
    e.preventDefault();
    if (!code || !discountValue) return alert('Code and discount amount are required!');

    try {
      if (isOfflineMode) {
        const newC = {
          _id: 'c_' + Date.now(),
          code: code.toUpperCase(),
          discountType,
          discountValue: parseFloat(discountValue),
          minOrderValue: parseFloat(minOrder || 0),
          description: `${discountType === 'flat' ? `${discountValue} Rs Off` : `${discountValue}% Off`} flat promos`
        };

        const updated = [...coupons, newC];
        setCoupons(updated);
        setCode('');
        setDiscountValue('');
        setMinOrder('');
        alert('Coupon created in sandbox database successfully!');
      } else {
        const res = await api.post('/coupons', {
          code, discountType, discountValue, minOrderValue: minOrder, expiryDate: expiry, description: `${discountType === 'flat' ? `${discountValue} Rs Off` : `${discountValue}% Off`} promo code`
        });
        if (res.data.success) {
          await loadAdminData();
          setCode('');
          setDiscountValue('');
          setMinOrder('');
          alert('Coupon created successfully');
        }
      }
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="text-center py-10 font-bold">Unlocking Admin portal vaults...</div>;

  return (
    <div className="flex flex-col gap-8">
      {/* Portal Header */}
      <div className="flex items-center justify-between border-b dark:border-slate-850 pb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-brand" />
            <span>Platform Admin Control Center</span>
          </h2>
          <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Access privileges: Master Admin</span>
        </div>
        <Link to="/analytics" className="bg-brand text-white font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow flex items-center gap-1">
          <BarChart3 className="h-4 w-4" /> Platform Analytics
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Shops Verification grid */}
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-sm sm:text-base border-b dark:border-slate-850 pb-2 flex items-center gap-1.5 dark:text-white">
            <Store className="h-4.5 w-4.5 text-brand" /> Kirana Stores Registration Approvals
          </h3>
          <div className="flex flex-col gap-3">
            {shops.map(shop => (
              <div key={shop._id} className="flex justify-between items-center p-3 border dark:border-slate-850 rounded-xl text-xs sm:text-sm">
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-gray-800 dark:text-slate-100">{shop.name}</span>
                  <span className="text-[10px] text-gray-400 mt-0.5">{shop.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  {shop.isApproved ? (
                    <button onClick={() => handleApproveShop(shop._id, false)} className="bg-red-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg cursor-pointer">Suspend</button>
                  ) : (
                    <button onClick={() => handleApproveShop(shop._id, true)} className="bg-brand text-white text-[10px] font-bold px-3 py-1.5 rounded-lg cursor-pointer">Verify & Approve</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Users role checker list */}
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-sm sm:text-base border-b dark:border-slate-850 pb-2 flex items-center gap-1.5 dark:text-white">
            <UserCheck className="h-4.5 w-4.5 text-amber-500" /> Platform Registered Users
          </h3>
          <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
            {users.map(u => (
              <div key={u._id} className="flex justify-between items-center p-3 border dark:border-slate-850 rounded-xl text-xs">
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold text-gray-800 dark:text-slate-100">{u.name}</span>
                  <span className="text-[9px] text-gray-400 mt-0.5 font-semibold truncate block max-w-[150px]">{u.email}</span>
                </div>
                <span className="bg-brand/10 text-brand font-extrabold px-2.5 py-1 rounded-full uppercase text-[9px]">{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Coupons configurations */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Create Coupon form */}
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-sm sm:text-base border-b dark:border-slate-850 pb-2 dark:text-white">Create Platform Promo Voucher</h3>
          <form onSubmit={handleAddCoupon} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Coupon Code *</label>
                <input type="text" className="form-input font-bold uppercase tracking-wider" placeholder="e.g. ZEPTO50" value={code} onChange={e => setCode(e.target.value)} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Discount Type *</label>
                <select className="form-input" value={discountType} onChange={e => setDiscountType(e.target.value)}>
                  <option value="flat">Flat Cash off (Rs)</option>
                  <option value="percentage">Percentage off (%)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Discount Value *</label>
                <input type="number" className="form-input font-bold" placeholder="e.g. 50" value={discountValue} onChange={e => setDiscountValue(e.target.value)} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Min Cart threshold (Rs)</label>
                <input type="number" className="form-input font-bold" placeholder="e.g. 200" value={minOrder} onChange={e => setMinOrder(e.target.value)} />
              </div>
            </div>

            <button type="submit" className="bg-brand text-white font-extrabold text-xs py-3.5 rounded-xl cursor-pointer">
              Publish Coupon Voucher
            </button>
          </form>
        </div>

        {/* Existing Vouchers grids */}
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-sm sm:text-base border-b dark:border-slate-850 pb-2 flex items-center gap-1.5 dark:text-white">
            <Percent className="h-4.5 w-4.5 text-brand" /> Active Platform Coupons
          </h3>
          <div className="flex flex-col gap-3">
            {coupons.map(c => (
              <div key={c._id} className="flex justify-between items-center p-3 border dark:border-slate-850 rounded-xl text-xs">
                <div className="flex flex-col gap-0.5">
                  <span className="font-extrabold text-brand uppercase tracking-wider">{c.code}</span>
                  <span className="text-[10px] text-gray-400 mt-0.5">{c.description}</span>
                </div>
                <span className="font-bold text-gray-800 dark:text-slate-200">Min Cart: {c.minOrderValue} Rs</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


/* ==========================================================================
   2. ANALYTICS PAGE
   ========================================================================== */
export const AnalyticsPage = () => {
  // Vibrant, glowing color variables
  const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#a855f7'];

  // 1. Monthly sales growth trend data
  const monthlyTrendsData = [
    { month: 'Jan 2026', sales: 4200, orders: 120 },
    { month: 'Feb 2026', sales: 6800, orders: 190 },
    { month: 'Mar 2026', sales: 11200, orders: 310 },
    { month: 'Apr 2026', sales: 18500, orders: 480 },
    { month: 'May 2026', sales: 24800, orders: 690 }
  ];

  // 2. Product Category shares ratios
  const categorySalesData = [
    { category: 'Fruits & Vegetables', sales: 380, revenue: 15400 },
    { category: 'Dairy & Bread', sales: 290, revenue: 9800 },
    { category: 'Munchies & Snacks', sales: 210, revenue: 8400 },
    { category: 'Cold Drinks & Juices', sales: 150, revenue: 4200 },
    { category: 'Instant Food', sales: 90, revenue: 1600 }
  ];

  // 3. Order status breakdowns
  const statusRatioData = [
    { status: 'delivered', count: 680 },
    { status: 'cancelled', count: 42 },
    { status: 'preparing', count: 18 }
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white flex items-center gap-1.5">
          <Sparkles className="h-6 w-6 text-brand" /> Platform Performance Analytics
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-slate-500 font-semibold">Active monitoring grid of aggregate platform operations and revenue shares</p>
      </div>

      {/* Row 1: Monthly sales growth trend area chart */}
      <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
        <h3 className="font-bold text-sm sm:text-base dark:text-white">Monthly Sales Growth Trend (Rs)</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyTrendsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="month" style={{ fontSize: 10, fontWeight: 'bold' }} />
              <YAxis style={{ fontSize: 10, fontWeight: 'bold' }} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 12, fontWeight: 'bold' }} />
              <Area type="monotone" dataKey="sales" name="Aggregate Sales" stroke="#22c55e" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Row 2: Category shares bar charts */}
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-sm sm:text-base dark:text-white">Top Product Categories Sales Revenue (Rs)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categorySalesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="category" style={{ fontSize: 9, fontWeight: 'bold' }} />
                <YAxis style={{ fontSize: 10, fontWeight: 'bold' }} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 12, fontWeight: 'bold' }} />
                <Bar dataKey="revenue" name="Revenue Shares" fill="#22c55e" radius={[8, 8, 0, 0]}>
                  {categorySalesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 3: Order status shares pies */}
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-sm sm:text-base dark:text-white">Order Status Shares Ratio</h3>
          <div className="h-64 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusRatioData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                  nameKey="status"
                >
                  {statusRatioData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 12, fontWeight: 'bold' }} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center label */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xl sm:text-2xl font-extrabold dark:text-white font-outfit">740</span>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Orders</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
