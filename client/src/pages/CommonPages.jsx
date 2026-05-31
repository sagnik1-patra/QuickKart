import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { useTheme } from '../context/ThemeContext';
import { 
  ArrowRight, ShieldCheck, MapPin, Zap, Phone, User, Mail, Lock, 
  Plus, Trash2, Gift, ClipboardCheck, Sparkles, LogIn, Moon, Sun,
  Home, AlertTriangle
} from 'lucide-react';

/* ==========================================================================
   1. LANDING PAGE
   ========================================================================== */
export const LandingPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const categories = [
    { name: 'Fruits & Vegetables', desc: 'Farm fresh organics', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200' },
    { name: 'Dairy & Bread', desc: 'Milk, butter & toasts', img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200' },
    { name: 'Munchies & Snacks', desc: 'Chips, cookies & crunch', img: 'https://images.unsplash.com/photo-1599490659213-e2b9527ab087?w=200' },
    { name: 'Cold Drinks & Juices', desc: 'Carbonated chilled sodas', img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200' },
    { name: 'Instant Food', desc: 'Noodles & quick meals', img: 'https://images.unsplash.com/photo-1612966608967-34336b44ddac?w=200' }
  ];

  return (
    <div className="flex flex-col gap-12 sm:gap-16 pt-4">
      {/* Hero Banner Grid */}
      <div className="grid md:grid-cols-2 gap-8 items-center bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent rounded-3xl p-6 sm:p-10 border border-emerald-500/10 overflow-hidden relative">
        <div className="flex flex-col gap-4 sm:gap-6 z-10">
          <span className="flex items-center gap-1.5 self-start bg-brand/10 dark:bg-brand/20 border border-brand/20 text-brand dark:text-brand-glow text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider animate-pulse-slow">
            <Zap className="h-3.5 w-3.5 fill-current" /> Lightning 15 Min Delivery
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight font-outfit">
            Groceries & Snacks <br /> Delivered <span className="text-brand">Superfast</span>
          </h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-slate-400 font-medium max-w-md">
            Skip the checkout lines! Discover nearby kirana shops, scan organic fresh products, pay instantly using wallet credits, and track riders live.
          </p>
          <button 
            onClick={() => navigate(user ? '/dashboard/customer' : '/products')}
            className="flex items-center gap-2 self-start bg-brand hover:bg-brand-dark text-white font-extrabold px-6 py-3 rounded-2xl transition-all shadow-md shadow-brand/15 hover:translate-x-0.5 cursor-pointer text-sm sm:text-base"
          >
            <span>Order Grocery Now</span>
            <ArrowRight className="h-4 sm:h-5 w-4 sm:w-5" />
          </button>
        </div>
        
        {/* Floating Mock Graphic */}
        <div className="relative justify-self-center md:justify-self-end w-full max-w-sm aspect-[1.1] rounded-2xl overflow-hidden bg-white/40 dark:bg-slate-900/30 border border-white/20 p-4 shadow-xl">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=500" 
            alt="Organic groceries bag"
            className="w-full h-full object-cover rounded-xl"
          />
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-slate-900/95 border border-white/20 p-4 rounded-2xl shadow-lg flex items-center gap-3">
            <div className="h-10 w-10 bg-brand/10 flex items-center justify-center rounded-xl shrink-0">
              <Zap className="h-5 w-5 text-brand" />
            </div>
            <div>
              <span className="font-extrabold text-xs block dark:text-white">Amit Kumar (Rider)</span>
              <span className="text-[10px] text-gray-400 dark:text-slate-500 font-semibold uppercase">Picked up Order • 2 mins away</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Categories Section */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-bold font-outfit">Shop by Category</h2>
          <Link to="/products" className="text-xs sm:text-sm font-bold text-brand hover:underline">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => navigate(`/products?category=${encodeURIComponent(cat.name)}`)}
              className="group flex flex-col items-center justify-center p-5 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl hover:shadow-md hover:-translate-y-0.5 transition-all text-center cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden mb-3 bg-gray-50 dark:bg-slate-950 p-2">
                <img src={cat.img} alt={cat.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <span className="font-bold text-xs sm:text-sm text-gray-800 dark:text-slate-100 line-clamp-1">{cat.name}</span>
              <span className="text-[10px] text-gray-400 dark:text-slate-500 mt-0.5 font-medium">{cat.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Multi-role workflow diagram */}
      <div className="flex flex-col gap-6 py-6 border-y border-gray-100 dark:border-slate-850">
        <h2 className="text-xl sm:text-2xl font-bold font-outfit text-center">One Platform. Four Integrated Roles.</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-2">
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl p-5 shadow-sm text-center flex flex-col items-center">
            <span className="h-10 w-10 bg-green-50 dark:bg-green-950/20 text-brand flex items-center justify-center rounded-full mb-3 font-bold text-sm">1</span>
            <h3 className="font-bold text-sm sm:text-base mb-1 dark:text-white">Customer App</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 leading-normal">Detect geolocation, browse approved shops, apply discount coupon codes, and pay with wallets.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl p-5 shadow-sm text-center flex flex-col items-center">
            <span className="h-10 w-10 bg-emerald-50 dark:bg-emerald-950/20 text-brand flex items-center justify-center rounded-full mb-3 font-bold text-sm">2</span>
            <h3 className="font-bold text-sm sm:text-base mb-1 dark:text-white">Shop Owner Panel</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 leading-normal">Add catalog products, set prices, manage inventory levels, and accept or prepare orders.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl p-5 shadow-sm text-center flex flex-col items-center">
            <span className="h-10 w-10 bg-amber-50 dark:bg-amber-950/20 text-wallet flex items-center justify-center rounded-full mb-3 font-bold text-sm">3</span>
            <h3 className="font-bold text-sm sm:text-base mb-1 dark:text-white">Delivery Partner</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 leading-normal">Accept pick-up requests, broadcast live location maps, and track total cash earnings.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl p-5 shadow-sm text-center flex flex-col items-center">
            <span className="h-10 w-10 bg-rose-50 dark:bg-rose-950/20 text-accent flex items-center justify-center rounded-full mb-3 font-bold text-sm">4</span>
            <h3 className="font-bold text-sm sm:text-base mb-1 dark:text-white">Admin Dashboard</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 leading-normal">Approve new stores, create promo coupons, block users, and monitor analytics graphs.</p>
          </div>
        </div>
      </div>
    </div>
  );
};


/* ==========================================================================
   2. LOGIN PAGE
   ========================================================================== */
export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleFormLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email || !password) return setErrorMsg('All fields are required');

    const res = await login(email, password);
    if (res.success) {
      // Redirect based on user role
      const r = res.user.role;
      if (r === 'admin') navigate('/admin');
      else if (r === 'shop_owner') navigate('/dashboard/shop');
      else if (r === 'delivery_partner') navigate('/dashboard/delivery');
      else navigate('/dashboard/customer');
    } else {
      setErrorMsg(res.message || 'Invalid credentials');
    }
  };

  // Click-to-sandbox quick login panel! Incredible UX!
  const handleSandboxLogin = async (roleType, emailVal, passVal) => {
    setErrorMsg('');
    const res = await login(emailVal, passVal);
    if (res.success) {
      if (roleType === 'admin') navigate('/admin');
      else if (roleType === 'shop_owner') navigate('/dashboard/shop');
      else if (roleType === 'delivery_partner') navigate('/dashboard/delivery');
      else navigate('/dashboard/customer');
    }
  };

  return (
    <div className="max-w-md mx-auto my-6 sm:my-10 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl overflow-hidden shadow-md p-6 sm:p-8 flex flex-col gap-6">
      <div className="text-center flex flex-col gap-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-outfit dark:text-white">Welcome Back</h2>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-slate-500 font-semibold">Sign in to your QuickKart account</p>
      </div>

      {errorMsg && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/35 text-red-600 dark:text-red-400 text-xs font-semibold px-4 py-2.5 rounded-xl">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleFormLogin} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500 dark:text-slate-400">Email Address</label>
          <div className="relative">
            <input 
              type="email" 
              className="form-input" 
              placeholder="name@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Mail className="absolute right-3.5 top-3.5 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500 dark:text-slate-400">Password</label>
          <div className="relative">
            <input 
              type="password" 
              className="form-input" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Lock className="absolute right-3.5 top-3.5 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <button 
          type="submit" 
          className="bg-brand hover:bg-brand-dark text-white font-extrabold text-xs sm:text-sm py-3.5 rounded-xl transition-all shadow-md shadow-brand/10 mt-2 cursor-pointer flex items-center justify-center gap-2"
          disabled={loading}
        >
          <LogIn className="h-4 w-4" />
          <span>{loading ? 'Signing in...' : 'Sign In'}</span>
        </button>
      </form>

      <p className="text-center text-xs text-gray-500 dark:text-slate-400 font-semibold">
        Don't have an account? <Link to="/register" className="text-brand hover:underline">Register now</Link>
      </p>

      {/* Sandbox presets dashboard */}
      <div className="border-t border-gray-100 dark:border-slate-850 pt-4 flex flex-col gap-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-brand dark:text-brand-glow justify-center uppercase tracking-wider">
          <Sparkles className="h-4 w-4 animate-bounce-slow" />
          <span>Sandbox Demo Quick Login</span>
        </div>
        <p className="text-[10px] text-gray-400 dark:text-slate-500 font-medium text-center leading-normal">
          Click any preset role card below to instantly sign in and explore full-platform workflows without manual registrations.
        </p>
        <div className="grid grid-cols-2 gap-2 mt-1">
          <button 
            onClick={() => handleSandboxLogin('customer', 'customer@quickkart.com', 'customer123')}
            className="flex flex-col items-center justify-center p-2.5 bg-green-50/50 dark:bg-green-950/10 border border-green-150/40 rounded-xl text-center hover:bg-green-100/50 dark:hover:bg-green-950/20 cursor-pointer"
          >
            <span className="font-extrabold text-xs text-green-700 dark:text-green-400">Customer</span>
            <span className="text-[9px] text-gray-400 dark:text-slate-500 font-medium mt-0.5">Sneha Roy</span>
          </button>
          <button 
            onClick={() => handleSandboxLogin('shop_owner', 'owner@quickkart.com', 'owner123')}
            className="flex flex-col items-center justify-center p-2.5 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-150/40 rounded-xl text-center hover:bg-emerald-100/50 dark:hover:bg-emerald-950/20 cursor-pointer"
          >
            <span className="font-extrabold text-xs text-emerald-700 dark:text-emerald-400">Shop Owner</span>
            <span className="text-[9px] text-gray-400 dark:text-slate-500 font-medium mt-0.5">FreshMart Store</span>
          </button>
          <button 
            onClick={() => handleSandboxLogin('delivery_partner', 'driver@quickkart.com', 'driver123')}
            className="flex flex-col items-center justify-center p-2.5 bg-amber-50/50 dark:bg-amber-950/10 border border-amber-150/40 rounded-xl text-center hover:bg-amber-100/50 dark:hover:bg-amber-950/20 cursor-pointer"
          >
            <span className="font-extrabold text-xs text-amber-700 dark:text-amber-400">Delivery Driver</span>
            <span className="text-[9px] text-gray-400 dark:text-slate-500 font-medium mt-0.5">Amit Kumar</span>
          </button>
          <button 
            onClick={() => handleSandboxLogin('admin', 'admin@quickkart.com', 'admin123')}
            className="flex flex-col items-center justify-center p-2.5 bg-rose-50/50 dark:bg-rose-950/10 border border-rose-150/40 rounded-xl text-center hover:bg-rose-100/50 dark:hover:bg-rose-950/20 cursor-pointer"
          >
            <span className="font-extrabold text-xs text-rose-700 dark:text-rose-400">Admin Portal</span>
            <span className="text-[9px] text-gray-400 dark:text-slate-500 font-medium mt-0.5">Control Centre</span>
          </button>
        </div>
      </div>
    </div>
  );
};


/* ==========================================================================
   3. REGISTER PAGE
   ========================================================================== */
export const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('customer');
  const [referral, setReferral] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleRegisterForm = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name || !email || !password || !phone) return setErrorMsg('All required fields must be filled');

    const res = await register(name, email, password, phone, role, referral);
    if (res.success) {
      if (role === 'admin') navigate('/admin');
      else if (role === 'shop_owner') navigate('/dashboard/shop');
      else if (role === 'delivery_partner') navigate('/dashboard/delivery');
      else navigate('/dashboard/customer');
    } else {
      setErrorMsg(res.message || 'Error occurred during registration');
    }
  };

  return (
    <div className="max-w-md mx-auto my-6 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl shadow-md p-6 sm:p-8 flex flex-col gap-6">
      <div className="text-center flex flex-col gap-2">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-outfit dark:text-white">Create Account</h2>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-slate-500 font-semibold">Join the QuickKart marketplace platform</p>
      </div>

      {errorMsg && (
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/35 text-red-600 dark:text-red-400 text-xs font-semibold px-4 py-2.5 rounded-xl">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleRegisterForm} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500 dark:text-slate-400">Full Name *</label>
          <div className="relative">
            <input type="text" className="form-input" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} />
            <User className="absolute right-3.5 top-3.5 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500 dark:text-slate-400">Email Address *</label>
          <div className="relative">
            <input type="email" className="form-input" placeholder="john@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            <Mail className="absolute right-3.5 top-3.5 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500 dark:text-slate-400">Phone Number *</label>
          <div className="relative">
            <input type="tel" className="form-input" placeholder="9876543210" value={phone} onChange={e => setPhone(e.target.value)} />
            <Phone className="absolute right-3.5 top-3.5 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500 dark:text-slate-400">Register as *</label>
          <select className="form-input" value={role} onChange={e => setRole(e.target.value)}>
            <option value="customer">Customer (Order Grocery)</option>
            <option value="shop_owner">Shop Owner (Sell Grocery)</option>
            <option value="delivery_partner">Delivery Driver (Deliver Grocery)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-bold text-gray-500 dark:text-slate-400">Password *</label>
          <div className="relative">
            <input type="password" className="form-input" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
            <Lock className="absolute right-3.5 top-3.5 h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="flex flex-col gap-1 border-t border-dashed border-gray-100 dark:border-slate-850 pt-3">
          <label className="text-xs font-bold text-brand dark:text-brand-glow flex items-center gap-1">
            <Gift className="h-3.5 w-3.5" />
            <span>Referral Code (Optional)</span>
          </label>
          <input 
            type="text" 
            className="form-input border-brand/20 dark:border-brand-glow/20 focus:ring-brand font-bold placeholder:font-normal" 
            placeholder="e.g. QKCUST (+100 Rs pre-fund!)" 
            value={referral}
            onChange={e => setReferral(e.target.value)}
          />
        </div>

        <button 
          type="submit" 
          className="bg-brand hover:bg-brand-dark text-white font-extrabold text-xs sm:text-sm py-3.5 rounded-xl transition-all shadow-md shadow-brand/10 mt-2 cursor-pointer"
          disabled={loading}
        >
          {loading ? 'Creating Account...' : 'Sign Up'}
        </button>
      </form>

      <p className="text-center text-xs text-gray-500 dark:text-slate-400 font-semibold">
        Already have an account? <Link to="/login" className="text-brand hover:underline">Login now</Link>
      </p>
    </div>
  );
};


/* ==========================================================================
   4. PROFILE PAGE
   ========================================================================== */
export const ProfilePage = () => {
  const { user, addAddress, deleteAddress, isOfflineMode } = useAuth();
  const { darkMode, toggleTheme } = useTheme();

  // Address Inputs
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [state, setState] = useState('Karnataka');
  const [zip, setZip] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  const handleAddAddr = async (e) => {
    e.preventDefault();
    if (!street || !zip) return alert('Street and zip are required');
    
    // Simulate HSR coordinate calculations
    const res = await addAddress({
      title: 'Home Address',
      street,
      city,
      state,
      zip,
      lat: 12.9141 + (Math.random() - 0.5) * 0.01,
      lng: 77.6413 + (Math.random() - 0.5) * 0.01,
      isDefault: (user.addresses || []).length === 0
    });

    if (res.success) {
      setStreet('');
      setZip('');
      alert('Address added successfully');
    }
  };

  const copyReferral = () => {
    navigator.clipboard.writeText(user.referralCode || 'QKCUST');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto text-center py-10 bg-white dark:bg-slate-900 border rounded-2xl p-6">
        <h3 className="font-bold mb-2">Login Required</h3>
        <p className="text-sm text-gray-400 mb-4">Please login to view profile details.</p>
        <Link to="/login" className="bg-brand text-white font-bold px-5 py-2.5 rounded-xl">Login Page</Link>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {/* Account Info Column */}
      <div className="flex flex-col gap-6">
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl p-6 flex flex-col gap-4 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-brand"></div>
          <h3 className="font-bold text-lg font-outfit border-b dark:border-slate-850 pb-2.5 dark:text-white">Profile Details</h3>
          <div className="flex flex-col gap-3.5 text-xs sm:text-sm">
            <div>
              <span className="text-gray-400 dark:text-slate-500 block font-bold text-[10px] uppercase">Name</span>
              <span className="font-bold text-gray-800 dark:text-slate-100">{user.name}</span>
            </div>
            <div>
              <span className="text-gray-400 dark:text-slate-500 block font-bold text-[10px] uppercase">Email</span>
              <span className="font-bold text-gray-800 dark:text-slate-100 truncate block">{user.email}</span>
            </div>
            <div>
              <span className="text-gray-400 dark:text-slate-500 block font-bold text-[10px] uppercase">Phone</span>
              <span className="font-bold text-gray-800 dark:text-slate-100">{user.phone}</span>
            </div>
            <div>
              <span className="text-gray-400 dark:text-slate-500 block font-bold text-[10px] uppercase">User Role</span>
              <span className="font-extrabold text-brand uppercase">{user.role}</span>
            </div>
          </div>

          <div className="border-t dark:border-slate-850 pt-4 flex justify-between items-center text-xs font-bold text-gray-500 dark:text-slate-400">
            <span>Dark Theme</span>
            <button 
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-gray-50 dark:bg-slate-950 text-gray-600 dark:text-slate-350 hover:bg-brand/10 transition-colors border dark:border-slate-850"
            >
              {darkMode ? <Sun className="h-4 w-4 text-brand" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Internal Referral System Cards */}
        {user.role === 'customer' && (
          <div className="bg-gradient-to-br from-brand/5 to-brand/10 border border-brand/20 rounded-2xl p-6 flex flex-col gap-4 shadow-sm text-xs sm:text-sm">
            <h3 className="font-extrabold text-base font-outfit text-brand flex items-center gap-1.5 uppercase">
              <Gift className="h-5 w-5 animate-bounce-slow" /> Invite & Earn
            </h3>
            <p className="text-xs text-gray-500 dark:text-slate-400 leading-normal">
              Share your referral code. Invite friends to sign up: they get **100 Rs** wallet credits, and you get **150 Rs** once they register!
            </p>
            
            <div className="flex items-center gap-2 mt-1">
              <div className="flex-1 bg-white dark:bg-slate-900 border border-brand/20 px-3.5 py-2.5 rounded-xl font-mono font-bold text-center text-sm dark:text-white uppercase tracking-wider select-all">
                {user.referralCode || 'QKCUST'}
              </div>
              <button 
                onClick={copyReferral}
                className="bg-brand hover:bg-brand-dark text-white font-extrabold px-3.5 py-2.5 rounded-xl transition-all shrink-0 cursor-pointer text-xs"
              >
                {isCopied ? <ClipboardCheck className="h-4.5 w-4.5" /> : 'Copy'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Address Management Column */}
      <div className="md:col-span-2 flex flex-col gap-6">
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl p-6 flex flex-col gap-5 shadow-sm">
          <h3 className="font-bold text-lg font-outfit border-b dark:border-slate-850 pb-2.5 flex items-center gap-2 dark:text-white">
            <MapPin className="h-5 w-5 text-brand" /> Manage Saved Addresses
          </h3>

          {/* Current Address Lists */}
          <div className="flex flex-col gap-3">
            {(!user.addresses || user.addresses.length === 0) ? (
              <p className="text-xs text-gray-400 dark:text-slate-500 py-2">No addresses saved yet. Add your delivery address below.</p>
            ) : (
              user.addresses.map((addr) => (
                <div 
                  key={addr._id} 
                  className={`flex items-center justify-between gap-4 p-4 border rounded-xl relative transition-all ${
                    addr.isDefault 
                      ? 'border-brand/40 bg-brand/5 dark:bg-brand/10' 
                      : 'border-gray-100 dark:border-slate-850 bg-gray-50/50 dark:bg-slate-950/20'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 text-xs sm:text-sm">
                    <span className="font-bold text-gray-800 dark:text-slate-100 flex items-center gap-1.5">
                      {addr.title} 
                      {addr.isDefault && <span className="bg-brand text-white font-bold text-[9px] px-1.5 py-0.5 rounded-md">DEFAULT</span>}
                    </span>
                    <span className="text-gray-500 dark:text-slate-400 text-xs mt-0.5">{addr.street}, {addr.city}, {addr.zip}</span>
                  </div>
                  <button 
                    onClick={() => deleteAddress(addr._id)}
                    className="p-2 rounded-lg bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 hover:bg-red-100 transition-colors cursor-pointer shrink-0"
                    title="Delete Address"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Add Address Form */}
          <form onSubmit={handleAddAddr} className="border-t border-dashed dark:border-slate-850 pt-5 flex flex-col gap-4">
            <h4 className="font-bold text-sm dark:text-white">Add Delivery Address</h4>
            
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-gray-400 dark:text-slate-500">Street Name *</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="12th Main Rd, Sector 6, HSR Layout" 
                value={street}
                onChange={e => setStreet(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-gray-400 dark:text-slate-500">Pin Code *</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="560102" 
                  value={zip}
                  onChange={e => setZip(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase text-gray-400 dark:text-slate-500">City *</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Bengaluru" 
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  disabled
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="flex items-center gap-1.5 self-start bg-brand hover:bg-brand-dark text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-brand/10 cursor-pointer mt-1"
            >
              <Plus className="h-4 w-4" />
              <span>Add Address</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};


/* ==========================================================================
   5. NOT FOUND PAGE
   ========================================================================== */
export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[65vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-6 text-center max-w-md mx-auto px-4">
        {/* Large 404 number */}
        <div className="relative">
          <span className="text-[9rem] sm:text-[11rem] font-extrabold font-outfit leading-none bg-gradient-to-br from-brand/20 to-emerald-500/10 bg-clip-text text-transparent select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-16 w-16 bg-brand/10 rounded-full flex items-center justify-center border-2 border-brand/20 animate-bounce-slow">
              <AlertTriangle className="h-8 w-8 text-brand" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold font-outfit dark:text-white">
            Page Not Found
          </h1>
          <p className="text-sm text-gray-500 dark:text-slate-400 font-medium leading-relaxed">
            The page you're looking for doesn't exist or may have been moved. Try heading back home to explore the QuickKart marketplace.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            onClick={() => navigate('/')}
            className="flex-1 flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-extrabold py-3.5 rounded-xl transition-all shadow-md shadow-brand/15 text-sm cursor-pointer"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 bg-gray-100 dark:bg-slate-850 hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-200 font-extrabold py-3.5 rounded-xl transition-all text-sm cursor-pointer"
          >
            Go Back
          </button>
        </div>

        <p className="text-xs text-gray-400 dark:text-slate-500 font-semibold">
          Lost? Try browsing{' '}
          <Link to="/products" className="text-brand hover:underline font-bold">products</Link>{' '}
          or{' '}
          <Link to="/shops/nearby" className="text-brand hover:underline font-bold">nearby shops</Link>.
        </p>
      </div>
    </div>
  );
};
