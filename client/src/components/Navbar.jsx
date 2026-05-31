import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { ShoppingBag, Wallet, MapPin, User, LogOut, Sun, Moon, Search, Layers } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { address, detectLocation, locating } = useLocation();
  const { cart, getSubtotal } = useCart();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [searchVal, setSearchVal] = React.useState('');

  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/products?search=${searchVal.trim()}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-100 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="bg-gradient-to-r from-brand to-emerald-500 text-white font-extrabold px-3 py-1.5 rounded-xl text-lg shadow-sm shadow-brand/20">
            QK
          </span>
          <span className="font-bold text-xl tracking-tight hidden sm:block bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-slate-350 bg-clip-text text-transparent font-outfit">
            Quick<span className="text-brand">Kart</span>
          </span>
        </Link>

        {/* Hyperlocal Location Selector */}
        <button 
          onClick={detectLocation}
          className="flex items-center gap-2 max-w-xs md:max-w-md text-left text-xs text-gray-500 dark:text-slate-400 hover:text-brand dark:hover:text-brand-glow transition-all duration-200 cursor-pointer p-1 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-900/50 group"
          title="Click to refresh location"
        >
          <MapPin className="h-4 w-4 text-brand group-hover:scale-110 transition-transform" />
          <div className="truncate hidden md:block">
            <span className="font-bold text-gray-800 dark:text-slate-200 block text-xs leading-none mb-0.5">
              {locating ? 'Locating...' : 'Delivery in 15 mins'}
            </span>
            <span className="truncate block font-medium opacity-80 text-[10px] sm:text-xs">
              {address}
            </span>
          </div>
        </button>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md relative hidden md:block">
          <input
            type="text"
            placeholder="Search 'tomato', 'milk' or 'snacks'..."
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm rounded-full border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
          />
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-gray-400" />
        </form>

        {/* Action Widgets */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          
          {/* Dark Mode Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-slate-350 hover:bg-gray-150 dark:hover:bg-slate-850 hover:text-brand transition-all cursor-pointer"
          >
            {darkMode ? <Sun className="h-4 sm:h-5 w-4 sm:w-5" /> : <Moon className="h-4 sm:h-5 w-4 sm:w-5" />}
          </button>

          {/* Wallet Balance widget */}
          {user && user.role === 'customer' && (
            <Link 
              to="/wallet"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/20 text-wallet border border-amber-100 dark:border-amber-900/20 font-semibold text-xs sm:text-sm shadow-sm"
            >
              <Wallet className="h-4 w-4" />
              <span>{user.walletBalance.toFixed(0)} Rs</span>
            </Link>
          )}

          {/* Cart Icon widget */}
          {(!user || user.role === 'customer') && (
            <Link 
              to="/cart"
              className="relative p-2 rounded-xl bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-slate-350 hover:bg-gray-150 dark:hover:bg-slate-850 hover:text-brand transition-all cursor-pointer"
            >
              <ShoppingBag className="h-4 sm:h-5 w-4 sm:w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand text-white font-bold text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white dark:border-slate-950 shadow-sm animate-bounce-slow">
                  {cartCount}
                </span>
              )}
            </Link>
          )}

          {/* Profile Portal links */}
          {user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link 
                to={
                  user.role === 'admin' ? '/admin' :
                  user.role === 'shop_owner' ? '/dashboard/shop' :
                  user.role === 'delivery_partner' ? '/dashboard/delivery' : '/dashboard/customer'
                }
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand/5 dark:bg-brand/10 border border-brand/10 text-brand text-xs sm:text-sm font-semibold hover:bg-brand/10 transition-all"
              >
                <Layers className="h-4 w-4" />
                <span className="hidden sm:inline">Portal</span>
              </Link>

              <Link 
                to="/profile"
                className="p-2 rounded-xl bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-slate-350 hover:bg-gray-150 dark:hover:bg-slate-850 transition-all"
                title="View Profile"
              >
                <User className="h-4 sm:h-5 w-4 sm:w-5" />
              </Link>

              <button 
                onClick={() => { logout(); navigate('/'); }}
                className="p-2 rounded-xl bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-950/40 transition-all cursor-pointer"
                title="Logout"
              >
                <LogOut className="h-4 sm:h-5 w-4 sm:w-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link 
                to="/login"
                className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-slate-300 hover:text-brand transition-all px-2.5 py-1.5"
              >
                Login
              </Link>
              <Link 
                to="/register"
                className="bg-brand hover:bg-brand-dark text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          )}

        </div>
      </div>
    </header>
  );
};

export default Navbar;
