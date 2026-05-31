import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Plus, Minus, Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { cart, addToCart, updateQuantity } = useCart();

  const cartItem = cart.items.find(item => item.productId._id === product._id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  const discountPercent = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative flex flex-col bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
      
      {/* Discount badge */}
      {discountPercent > 0 && (
        <span className="absolute top-2.5 left-2.5 z-10 bg-brand text-white font-extrabold text-[10px] sm:text-xs px-2 py-0.5 rounded-lg shadow-sm">
          {discountPercent}% OFF
        </span>
      )}

      {/* Product Image */}
      <Link to={`/products/${product._id}`} className="block relative w-full pt-[85%] overflow-hidden bg-gray-50 dark:bg-slate-950">
        <img 
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300'} 
          alt={product.name} 
          className="absolute inset-0 w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>

      {/* Details info */}
      <div className="flex-1 p-3.5 sm:p-4 flex flex-col gap-1 sm:gap-1.5">
        <span className="text-[10px] sm:text-xs text-gray-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
          {product.category}
        </span>
        
        <Link to={`/products/${product._id}`} className="block">
          <h3 className="font-semibold text-xs sm:text-sm text-gray-800 dark:text-slate-100 line-clamp-2 hover:text-brand transition-colors h-9 sm:h-10 leading-tight">
            {product.name}
          </h3>
        </Link>

        <span className="text-[11px] sm:text-xs font-semibold text-gray-500 dark:text-slate-400">
          {product.unit}
        </span>

        {/* Rating star */}
        <div className="flex items-center gap-1 mt-0.5">
          <div className="flex items-center gap-0.5 bg-green-50 dark:bg-green-950/20 text-brand text-[10px] font-bold px-1.5 py-0.5 rounded-md">
            <Star className="h-3 w-3 fill-current" />
            <span>{product.rating > 0 ? product.rating.toFixed(1) : '4.5'}</span>
          </div>
          <span className="text-[10px] text-gray-400 dark:text-slate-500">
            ({product.reviewsCount || 10})
          </span>
        </div>

        {/* Price & Cart Actions */}
        <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-gray-50 dark:border-slate-850">
          <div className="flex flex-col">
            <span className="font-extrabold text-sm sm:text-base text-gray-900 dark:text-white font-outfit">
              {product.price} Rs
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[10px] sm:text-xs text-gray-400 dark:text-slate-500 line-through">
                {product.originalPrice} Rs
              </span>
            )}
          </div>

          {/* Blinkit-style interactive quantity selectors */}
          {quantityInCart > 0 ? (
            <div className="flex items-center bg-brand text-white rounded-xl shadow-sm overflow-hidden h-8 sm:h-9">
              <button 
                onClick={() => updateQuantity(product._id, quantityInCart - 1)}
                className="px-2.5 sm:px-3 hover:bg-brand-dark transition-colors h-full flex items-center justify-center cursor-pointer"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="px-2 font-bold text-xs sm:text-sm select-none">
                {quantityInCart}
              </span>
              <button 
                onClick={() => updateQuantity(product._id, quantityInCart + 1)}
                className="px-2.5 sm:px-3 hover:bg-brand-dark transition-colors h-full flex items-center justify-center cursor-pointer"
                disabled={product.stock <= quantityInCart}
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => addToCart(product, 1)}
              className="flex items-center gap-1 border border-brand/40 dark:border-brand-glow/20 text-brand dark:text-brand-glow hover:bg-brand hover:text-white dark:hover:bg-brand-glow dark:hover:text-slate-950 text-xs sm:text-sm font-bold px-3 py-1.5 sm:py-2 rounded-xl transition-all shadow-sm shadow-brand/5 cursor-pointer h-8 sm:h-9"
              disabled={product.stock === 0}
            >
              {product.stock === 0 ? (
                <span className="text-gray-400">Out of Stock</span>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  <span>ADD</span>
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default ProductCard;
