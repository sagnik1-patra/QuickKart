import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Home, Search, ShoppingCart, User, Gift } from 'lucide-react';

const BottomNav = () => {
  const { cart } = useCart();
  const { user } = useAuth();
  const cartCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  // Do not show bottom nav for admin/owner/delivery dashboards to avoid cluttered mobile views
  if (user && user.role !== 'customer') return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 border-t border-gray-150 dark:border-slate-850 backdrop-blur-md flex items-center justify-around h-16 md:hidden px-2 shadow-lg transition-colors">
      <NavLink 
        to="/" 
        className={({ isActive }) => 
          `flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${
            isActive ? 'text-brand scale-110 font-bold' : 'text-gray-400 dark:text-slate-500'
          }`
        }
      >
        <Home className="h-5 w-5" />
        <span className="text-[10px] mt-0.5">Home</span>
      </NavLink>

      <NavLink 
        to="/products" 
        className={({ isActive }) => 
          `flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${
            isActive ? 'text-brand scale-110 font-bold' : 'text-gray-400 dark:text-slate-500'
          }`
        }
      >
        <Search className="h-5 w-5" />
        <span className="text-[10px] mt-0.5">Search</span>
      </NavLink>

      <NavLink 
        to="/coupons" 
        className={({ isActive }) => 
          `flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${
            isActive ? 'text-brand scale-110 font-bold' : 'text-gray-400 dark:text-slate-500'
          }`
        }
      >
        <Gift className="h-5 w-5" />
        <span className="text-[10px] mt-0.5">Offers</span>
      </NavLink>

      <NavLink 
        to="/cart" 
        className={({ isActive }) => 
          `flex flex-col items-center justify-center w-12 h-12 rounded-xl relative transition-all ${
            isActive ? 'text-brand scale-110 font-bold' : 'text-gray-400 dark:text-slate-500'
          }`
        }
      >
        <ShoppingCart className="h-5 w-5" />
        {cartCount > 0 && (
          <span className="absolute top-1.5 right-1.5 bg-brand text-white text-[9px] font-extrabold w-4 h-4 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        )}
        <span className="text-[10px] mt-0.5">Cart</span>
      </NavLink>

      <NavLink 
        to={user ? "/profile" : "/login"} 
        className={({ isActive }) => 
          `flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all ${
            isActive ? 'text-brand scale-110 font-bold' : 'text-gray-400 dark:text-slate-500'
          }`
        }
      >
        <User className="h-5 w-5" />
        <span className="text-[10px] mt-0.5">Profile</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
