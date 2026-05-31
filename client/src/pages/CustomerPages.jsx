import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { useCart } from '../context/CartContext';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import ShopCard from '../components/ShopCard';
import { 
  Search, MapPin, Gift, Clock, ShoppingCart, ArrowRight, ShieldCheck, 
  Wallet, Star, Tag, ChevronRight, CheckCircle2, RotateCcw, AlertTriangle, 
  Map, Sparkles, Navigation, Plus, Check, Percent 
} from 'lucide-react';

/* ==========================================================================
   1. CUSTOMER DASHBOARD
   ========================================================================== */
export const CustomerDashboard = () => {
  const { user } = useAuth();
  const { coords, address } = useLocation();
  const navigate = useNavigate();
  const [shops, setShops] = useState([]);
  const [products, setProducts] = useState([]);
  const [searchVal, setSearchVal] = useState('');

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        // Fetch approved shops nearby
        const resShops = await api.get('/shops/nearby', {
          params: { lat: coords.lat, lng: coords.lng }
        });
        if (resShops.data.success) {
          setShops(resShops.data.data.slice(0, 3)); // show top 3
        }

        // Fetch products
        const resProds = await api.get('/products');
        if (resProds.data.success) {
          setProducts(resProds.data.data.slice(0, 6)); // show top 6 recommendations
        }
      } catch (err) {
        console.warn('Backend connection failed, loading sandbox dashboard mock details.');
        // Seed mockup database fallbacks
        const mockShopsData = [
          {
            _id: 'mock_shop_123',
            name: 'FreshMart Kirana Store',
            description: 'Your one-stop shop for fresh fruits, vegetables, bread, dairy, and instant foods delivered in 15 mins!',
            category: 'Grocery',
            address: { street: '17th Cross Rd, HSR Layout' },
            location: { coordinates: [77.6321, 12.9110] },
            rating: 4.8,
            isOpen: true,
            isApproved: true,
            logoUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=200',
            bannerUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800'
          }
        ];
        setShops(mockShopsData);

        const mockProductsData = [
          {
            _id: 'prod_1',
            shopId: 'mock_shop_123',
            name: 'Fresh Red Tomatoes',
            category: 'Fruits & Vegetables',
            price: 38,
            originalPrice: 60,
            stock: 45,
            unit: '1 kg',
            images: ['https://images.unsplash.com/photo-1595855759920-86582396756a?w=500']
          },
          {
            _id: 'prod_2',
            shopId: 'mock_shop_123',
            name: 'Toned Fresh Milk (Aml)',
            category: 'Dairy & Bread',
            price: 28,
            originalPrice: 32,
            stock: 60,
            unit: '500 ml',
            images: ['https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500']
          },
          {
            _id: 'prod_3',
            shopId: 'mock_shop_123',
            name: 'Chocolate Chip Cookies (Delight)',
            category: 'Munchies & Snacks',
            price: 90,
            originalPrice: 120,
            stock: 3, // low stock!
            unit: '1 packet',
            images: ['https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500']
          }
        ];
        setProducts(mockProductsData);
      }
    };

    loadDashboardData();
  }, [coords]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) navigate(`/products?search=${searchVal.trim()}`);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Hyperlocal top alerts banner */}
      <div className="bg-gradient-to-r from-brand to-emerald-500 rounded-3xl p-5 text-white flex flex-col sm:flex-row items-center sm:justify-between gap-4 shadow-sm border border-brand-glow/20">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-white/20 flex items-center justify-center rounded-2xl shrink-0">
            <MapPin className="h-5 w-5" />
          </div>
          <div className="text-center sm:text-left">
            <span className="font-extrabold text-sm block">Hyperlocal Shop Scanner Active</span>
            <span className="text-[11px] font-semibold opacity-90 truncate max-w-xs block sm:max-w-md">{address}</span>
          </div>
        </div>
        <button 
          onClick={() => navigate('/shops/nearby')}
          className="bg-white text-brand font-extrabold text-xs px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors shadow-sm cursor-pointer shrink-0"
        >
          View Nearby Kirana Stores
        </button>
      </div>

      {/* Banner Promotions Sliders */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-200/20 rounded-2xl p-6 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-col gap-2">
            <span className="bg-amber-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-md self-start uppercase">First Order Offer</span>
            <h3 className="font-bold text-base font-outfit dark:text-white">Save 100 Rs Flat Discount!</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400">Use promo voucher **QKSTART** above 400 Rs</p>
            <Link to="/coupons" className="text-xs font-bold text-amber-600 dark:text-amber-400 mt-1 hover:underline">Grab Active Coupons →</Link>
          </div>
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-950/20 flex items-center justify-center rounded-2xl text-amber-600 shrink-0">
            <Gift className="h-8 w-8 animate-bounce-slow" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-brand/5 to-emerald-500/5 border border-brand/10 rounded-2xl p-6 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex flex-col gap-2">
            <span className="bg-brand text-white text-[9px] font-extrabold px-2 py-0.5 rounded-md self-start uppercase">Wallet Perks</span>
            <h3 className="font-bold text-base font-outfit dark:text-white">Internal Wallet Pre-funded!</h3>
            <p className="text-xs text-gray-500 dark:text-slate-400">Your mock sandbox account is pre-loaded with **500 Rs**</p>
            <Link to="/wallet" className="text-xs font-bold text-brand mt-1 hover:underline">Add Simulated Top-ups →</Link>
          </div>
          <div className="w-16 h-16 bg-green-100 dark:bg-green-950/20 flex items-center justify-center rounded-2xl text-brand shrink-0">
            <Wallet className="h-8 w-8" />
          </div>
        </div>
      </div>

      {/* Featured Nearby shops */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg sm:text-xl font-outfit dark:text-white">Verified Shops Near You</h3>
          <Link to="/shops/nearby" className="text-xs font-bold text-brand hover:underline">Scan All Stores</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {shops.map(shop => <ShopCard key={shop._id} shop={shop} />)}
        </div>
      </div>

      {/* Product Smart Recommendations */}
      <div className="flex flex-col gap-4">
        <h3 className="font-bold text-lg sm:text-xl font-outfit dark:text-white flex items-center gap-1.5">
          <Sparkles className="h-5 w-5 text-brand" /> Recommended For You
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {products.map(prod => <ProductCard key={prod._id} product={prod} />)}
        </div>
      </div>
    </div>
  );
};


/* ==========================================================================
   2. NEARBY SHOPS PAGE
   ========================================================================== */
export const NearbyShopsPage = () => {
  const { coords } = useLocation();
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShops = async () => {
      setLoading(true);
      try {
        const res = await api.get('/shops/nearby', {
          params: { lat: coords.lat, lng: coords.lng }
        });
        if (res.data.success) {
          setShops(res.data.data);
        }
      } catch (err) {
        console.warn('Offline dashboard mock shops loaded.');
        setShops([
          {
            _id: 'mock_shop_123',
            name: 'FreshMart Kirana Store',
            description: 'Your one-stop shop for fresh fruits, vegetables, bread, dairy, and instant foods delivered in 15 mins!',
            category: 'Grocery',
            address: { street: '17th Cross Rd, HSR Layout', city: 'Bengaluru' },
            location: { coordinates: [77.6321, 12.9110] },
            rating: 4.8,
            isOpen: true,
            isApproved: true,
            logoUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=200',
            bannerUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchShops();
  }, [coords]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white">Kirana Shops Around You</h2>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-slate-500 font-semibold">Ordered by hyperlocal distance and fast-delivery ETAs</p>
      </div>

      {loading ? (
        <div className="text-center py-10 font-bold text-gray-400">Hyperlocal scan in progress...</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {shops.length === 0 ? (
            <p className="col-span-3 text-center py-10 text-gray-400">No approved shops found in this zone.</p>
          ) : (
            shops.map(shop => <ShopCard key={shop._id} shop={shop} />)
          )}
        </div>
      )}
    </div>
  );
};


/* ==========================================================================
   3. SHOP DETAILS PAGE
   ========================================================================== */
export const ShopDetailsPage = () => {
  const { id } = useParams();
  const [shop, setShop] = useState(null);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShopDetails = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/shops/${id}`);
        if (res.data.success) {
          setShop(res.data.data.shop);
          setProducts(res.data.data.products);
        }
      } catch (err) {
        // Mock seeder fallbacks
        const mockSh = {
          _id: 'mock_shop_123',
          name: 'FreshMart Kirana Store',
          description: 'Your one-stop shop for fresh fruits, vegetables, bread, dairy, and instant foods delivered in 15 mins!',
          category: 'Grocery',
          address: { street: '17th Cross Rd, HSR Layout' },
          rating: 4.8,
          isOpen: true,
          logoUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=200',
          bannerUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800'
        };
        const mockPrs = [
          {
            _id: 'prod_1',
            shopId: 'mock_shop_123',
            name: 'Fresh Red Tomatoes',
            category: 'Fruits & Vegetables',
            price: 38,
            originalPrice: 60,
            stock: 45,
            unit: '1 kg',
            images: ['https://images.unsplash.com/photo-1595855759920-86582396756a?w=500']
          },
          {
            _id: 'prod_2',
            shopId: 'mock_shop_123',
            name: 'Toned Fresh Milk (Aml)',
            category: 'Dairy & Bread',
            price: 28,
            originalPrice: 32,
            stock: 60,
            unit: '500 ml',
            images: ['https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500']
          },
          {
            _id: 'prod_3',
            shopId: 'mock_shop_123',
            name: 'Chocolate Chip Cookies (Delight)',
            category: 'Munchies & Snacks',
            price: 90,
            originalPrice: 120,
            stock: 3,
            unit: '1 packet',
            images: ['https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500']
          }
        ];
        setShop(mockSh);
        setProducts(mockPrs);
      } finally {
        setLoading(false);
      }
    };

    fetchShopDetails();
  }, [id]);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  if (loading) return <div className="text-center py-10 font-bold">Opening kirana shutters...</div>;
  if (!shop) return <div className="text-center py-10 font-bold">Shop not found.</div>;

  return (
    <div className="flex flex-col gap-6">
      {/* Banner */}
      <div className="relative h-44 sm:h-56 rounded-3xl overflow-hidden bg-gray-100">
        <img src={shop.bannerUrl} alt={shop.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute bottom-6 left-6 right-6 text-white flex items-end justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-outfit">{shop.name}</h2>
            <p className="text-xs font-semibold opacity-90 truncate max-w-sm sm:max-w-md">{shop.address.street}</p>
          </div>
          <div className="flex items-center gap-1 bg-brand text-white font-extrabold px-3 py-1.5 rounded-xl text-xs sm:text-sm">
            <Star className="h-4 w-4 fill-current" />
            <span>{shop.rating.toFixed(1)}</span>
          </div>
        </div>
      </div>

      {/* Categories Tabs & Products grid layout */}
      <div className="grid md:grid-cols-4 gap-6 items-start">
        {/* Categories checklist side column */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-4 rounded-2xl flex flex-col gap-1.5 shadow-sm">
          <h4 className="font-extrabold text-xs uppercase text-gray-400 dark:text-slate-500 tracking-wider mb-2.5 px-1.5">Shop Aisles</h4>
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`w-full text-left font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-brand text-white'
                  : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-850'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products lists column */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <h3 className="font-extrabold text-base font-outfit dark:text-white uppercase tracking-wider">{activeCategory} Shelf</h3>
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(prod => <ProductCard key={prod._id} product={prod} />)}
          </div>
        </div>
      </div>
    </div>
  );
};


/* ==========================================================================
   4. PRODUCT LISTING PAGE
   ========================================================================== */
export const ProductListingPage = () => {
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await api.get('/products', {
          params: { search, category }
        });
        if (res.data.success) {
          setProducts(res.data.data);
        }
      } catch (err) {
        // Seeder Mock mockup fallbacks
        const mockPrs = [
          {
            _id: 'prod_1',
            shopId: 'mock_shop_123',
            name: 'Fresh Red Tomatoes',
            category: 'Fruits & Vegetables',
            price: 38,
            originalPrice: 60,
            stock: 45,
            unit: '1 kg',
            images: ['https://images.unsplash.com/photo-1595855759920-86582396756a?w=500']
          },
          {
            _id: 'prod_2',
            shopId: 'mock_shop_123',
            name: 'Toned Fresh Milk (Aml)',
            category: 'Dairy & Bread',
            price: 28,
            originalPrice: 32,
            stock: 60,
            unit: '500 ml',
            images: ['https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500']
          }
        ];
        setProducts(mockPrs);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white">
          {search ? `Search results for '${search}'` : (category ? category : 'Browse Groceries')}
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-slate-500 font-semibold">{products.length} fresh items cataloged</p>
      </div>

      {loading ? (
        <div className="text-center py-10 font-bold text-gray-400">Loading catalog items...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {products.length === 0 ? (
            <p className="col-span-6 text-center py-10 text-gray-400">No matching products found.</p>
          ) : (
            products.map(prod => <ProductCard key={prod._id} product={prod} />)
          )}
        </div>
      )}
    </div>
  );
};


/* ==========================================================================
   5. PRODUCT DETAILS PAGE
   ========================================================================== */
export const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { cart, addToCart, updateQuantity } = useCart();

  useEffect(() => {
    const loadProdDetails = async () => {
      setLoading(true);
      try {
        const res = await api.get('/products');
        if (res.data.success) {
          const match = res.data.data.find(p => p._id === id);
          setProduct(match);
        }
      } catch (err) {
        // Fallbacks
        const mockPr = {
          _id: id,
          shopId: 'mock_shop_123',
          name: 'Fresh Red Tomatoes',
          description: 'Naturally grown farm-fresh organic red tomatoes. Loaded with vitamins and minerals, perfect for salads, curries, and sauces.',
          category: 'Fruits & Vegetables',
          price: 38,
          originalPrice: 60,
          stock: 45,
          unit: '1 kg',
          rating: 4.8,
          reviewsCount: 15,
          images: ['https://images.unsplash.com/photo-1595855759920-86582396756a?w=500']
        };
        setProduct(mockPr);
      } finally {
        setLoading(false);
      }
    };

    loadProdDetails();
  }, [id]);

  if (loading) return <div className="text-center py-10 font-bold">Unpacking item crate...</div>;
  if (!product) return <div className="text-center py-10 font-bold">Product not found.</div>;

  const cartItem = cart.items.find(item => item.productId._id === product._id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  return (
    <div className="grid md:grid-cols-2 gap-8 items-start bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-6 sm:p-8 rounded-3xl shadow-sm">
      {/* Product Image Column */}
      <div className="bg-gray-50 dark:bg-slate-950 p-6 rounded-2xl aspect-[1.1] flex items-center justify-center border border-gray-100 dark:border-slate-850">
        <img src={product.images?.[0]} alt={product.name} className="max-h-full max-w-full object-contain rounded-xl" />
      </div>

      {/* Product specs info */}
      <div className="flex flex-col gap-4 sm:gap-5">
        <span className="text-[10px] sm:text-xs font-bold bg-brand/10 dark:bg-brand/20 text-brand px-3 py-1 rounded-full self-start uppercase tracking-wider">
          {product.category}
        </span>
        
        <h2 className="text-2xl sm:text-3xl font-extrabold font-outfit dark:text-white leading-tight">{product.name}</h2>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 bg-green-50 dark:bg-green-950/20 text-brand px-2 py-1 rounded-lg text-xs font-bold">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span>{product.rating ? product.rating.toFixed(1) : '4.8'}</span>
          </div>
          <span className="text-xs font-semibold text-gray-400 dark:text-slate-500">
            ({product.reviewsCount || 10} verified reviews)
          </span>
        </div>

        <p className="text-xs sm:text-sm text-gray-500 dark:text-slate-400 leading-relaxed font-medium">
          {product.description}
        </p>

        <div className="border-t border-b border-dashed dark:border-slate-850 py-4 flex items-center justify-between text-xs sm:text-sm">
          <div>
            <span className="text-gray-400 dark:text-slate-500 font-bold block text-[10px] uppercase">Pack Size</span>
            <span className="font-extrabold text-gray-800 dark:text-slate-100 text-sm mt-0.5 block">{product.unit}</span>
          </div>
          <div>
            <span className="text-gray-400 dark:text-slate-500 font-bold block text-[10px] uppercase">Inventory Status</span>
            <span className={`font-extrabold text-xs sm:text-sm mt-0.5 block ${product.stock > 5 ? 'text-green-600' : 'text-red-500'}`}>
              {product.stock > 5 ? `In Stock (${product.stock})` : (product.stock > 0 ? `Low Stock (${product.stock})` : 'Out of Stock')}
            </span>
          </div>
        </div>

        {/* Dynamic add/minus checkout footer */}
        <div className="flex items-center gap-4 mt-2">
          <div className="flex flex-col">
            <span className="text-2xl font-extrabold text-gray-900 dark:text-white font-outfit">{product.price} Rs</span>
            <span className="text-xs text-gray-400 line-through">MRP {product.originalPrice} Rs</span>
          </div>

          <div className="flex-1 max-w-[160px]">
            {quantityInCart > 0 ? (
              <div className="flex items-center justify-between bg-brand text-white rounded-xl shadow-sm overflow-hidden w-full h-11 px-4">
                <button onClick={() => updateQuantity(product._id, quantityInCart - 1)} className="font-bold text-lg hover:scale-110 active:scale-95 cursor-pointer">-</button>
                <span className="font-bold text-base select-none">{quantityInCart}</span>
                <button onClick={() => updateQuantity(product._id, quantityInCart + 1)} className="font-bold text-lg hover:scale-110 active:scale-95 cursor-pointer">+</button>
              </div>
            ) : (
              <button 
                onClick={() => addToCart(product, 1)}
                className="w-full bg-brand hover:bg-brand-dark text-white font-extrabold py-3 rounded-xl transition-all shadow-md shadow-brand/10 cursor-pointer text-xs sm:text-sm"
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? 'Out of Stock' : 'Add To Cart'}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};


/* ==========================================================================
   6. CART PAGE
   ========================================================================== */
export const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, getSubtotal, getDiscount, getDeliveryFee, getTotal, applyCouponCode, removeCoupon, activeCoupon } = useCart();
  const [couponVal, setCouponVal] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const navigate = useNavigate();

  const handleApply = async (e) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    if (!couponVal.trim()) return;

    const res = await applyCouponCode(couponVal);
    if (res.success) {
      setCouponSuccess(res.message);
      setCouponVal('');
    } else {
      setCouponError(res.message);
    }
  };

  const subtotal = getSubtotal();

  return (
    <div className="grid md:grid-cols-3 gap-8 items-start">
      {/* Cart Items list column */}
      <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
        <h3 className="font-bold text-lg font-outfit border-b dark:border-slate-850 pb-2.5 flex items-center gap-2 dark:text-white">
          <ShoppingCart className="h-5 w-5 text-brand" /> Review Your Cart
        </h3>

        {cart.items.length === 0 ? (
          <div className="text-center py-10 flex flex-col items-center gap-4">
            <span className="text-gray-400 text-xs sm:text-sm font-semibold">Your cart is empty. Add grocery items from our dashboard.</span>
            <Link to="/" className="bg-brand text-white font-extrabold px-6 py-2.5 rounded-xl text-xs sm:text-sm shadow-md">Start Shopping</Link>
          </div>
        ) : (
          <div className="flex flex-col divide-y dark:divide-slate-850">
            {cart.items.map((item) => (
              <div key={item.productId._id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <img src={item.productId.images?.[0]} alt={item.productId.name} className="h-14 w-14 object-contain rounded-lg bg-gray-50 p-1 shrink-0" />
                <div className="flex-1 flex flex-col text-xs sm:text-sm">
                  <span className="font-bold text-gray-800 dark:text-slate-100 leading-tight">{item.productId.name}</span>
                  <span className="text-[10px] text-gray-400 dark:text-slate-500 font-semibold mt-0.5">{item.productId.unit} • {item.productId.price} Rs</span>
                </div>

                {/* Plus/minus interactive quant. */}
                <div className="flex items-center bg-gray-50 dark:bg-slate-950 border dark:border-slate-850 rounded-xl overflow-hidden h-8 shrink-0">
                  <button onClick={() => updateQuantity(item.productId._id, item.quantity - 1)} className="px-2.5 font-bold hover:bg-gray-200 dark:hover:bg-slate-800 cursor-pointer">-</button>
                  <span className="px-2 font-bold text-xs select-none">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId._id, item.quantity + 1)} className="px-2.5 font-bold hover:bg-gray-200 dark:hover:bg-slate-800 cursor-pointer">+</button>
                </div>

                {/* Subtotal */}
                <span className="font-extrabold text-xs sm:text-sm text-gray-900 dark:text-white shrink-0 w-16 text-right">
                  {(item.productId.price * item.quantity)} Rs
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cart Bills / coupon engine column */}
      <div className="flex flex-col gap-6">
        {/* Coupon input */}
        {cart.items.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-3">
            <h4 className="font-bold text-sm flex items-center gap-1.5 dark:text-white">
              <Tag className="h-4 w-4 text-brand" /> Apply Coupon Code
            </h4>
            
            {activeCoupon ? (
              <div className="bg-brand/5 border border-brand/20 p-3 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-extrabold text-xs text-brand block uppercase">Voucher Applied: {activeCoupon.code}</span>
                  <span className="text-[10px] text-gray-400 font-medium">Coupon discounts updated in checkout bills!</span>
                </div>
                <button onClick={removeCoupon} className="text-red-500 font-bold text-xs hover:underline cursor-pointer">Remove</button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="flex gap-2">
                <input 
                  type="text" 
                  className="form-input flex-1 uppercase font-bold tracking-wider" 
                  placeholder="e.g. QKSTART" 
                  value={couponVal}
                  onChange={e => setCouponVal(e.target.value)}
                />
                <button type="submit" className="bg-brand hover:bg-brand-dark text-white font-extrabold text-xs px-4 rounded-xl cursor-pointer">Apply</button>
              </form>
            )}

            {couponError && <p className="text-[10px] font-bold text-red-500">{couponError}</p>}
            {couponSuccess && <p className="text-[10px] font-bold text-green-600">{couponSuccess}</p>}
            <Link to="/coupons" className="text-[10px] text-brand font-bold text-center mt-1">View All Available Coupon Offers →</Link>
          </div>
        )}

        {/* Bill summary card */}
        {cart.items.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
            <h4 className="font-bold text-sm dark:text-white border-b dark:border-slate-850 pb-2">Bill Checkout Summary</h4>
            
            <div className="flex flex-col gap-2.5 text-xs font-semibold text-gray-500 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="text-gray-800 dark:text-slate-100">{subtotal} Rs</span>
              </div>
              
              {getDiscount() > 0 && (
                <div className="flex justify-between text-brand">
                  <span>Coupon Discounts</span>
                  <span>- {getDiscount()} Rs</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="text-gray-800 dark:text-slate-100">{getDeliveryFee() === 0 ? 'FREE' : `${getDeliveryFee()} Rs`}</span>
              </div>
              
              {subtotal < 300 && (
                <p className="text-[9px] text-brand/80 font-bold self-start mt-0.5 bg-brand/5 dark:bg-brand/10 p-1.5 rounded-lg leading-none">
                  Shop for {(300 - subtotal)} Rs more to unlock **FREE** delivery!
                </p>
              )}

              <div className="flex justify-between text-sm sm:text-base font-extrabold border-t dark:border-slate-850 pt-3 text-gray-900 dark:text-white font-outfit">
                <span>Payable Amount</span>
                <span>{getTotal()} Rs</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-brand hover:bg-brand-dark text-white font-extrabold py-3.5 rounded-xl transition-all shadow-md shadow-brand/10 text-xs sm:text-sm text-center cursor-pointer mt-2"
            >
              Proceed to Address Selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


/* ==========================================================================
   7. CHECKOUT PAGE
   ========================================================================== */
export const CheckoutPage = () => {
  const { user } = useAuth();
  const { getTotal, checkoutCart, getDeliveryFee } = useCart();
  const [selectedAddr, setSelectedAddr] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('wallet');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user && user.addresses && user.addresses.length > 0) {
      const def = user.addresses.find(a => a.isDefault);
      setSelectedAddr(def || user.addresses[0]);
    }
  }, [user]);

  const handlePlace = async () => {
    if (!selectedAddr) return alert('Please select a saved delivery address first');
    
    setLoading(true);
    const res = await checkoutCart(paymentMethod, selectedAddr);
    setLoading(false);

    if (res.success) {
      alert('Order Placed Successfully!');
      navigate(`/orders/track?orderId=${res.order._id}`);
    } else {
      alert(res.message || 'Payment/Checkout checkout failed');
    }
  };

  if (!user) return <div className="text-center py-10">Login needed.</div>;

  return (
    <div className="grid md:grid-cols-3 gap-8 items-start">
      {/* Address & Payment methods select column */}
      <div className="md:col-span-2 flex flex-col gap-6">
        
        {/* Address Selection list */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-lg font-outfit dark:text-white">1. Select Delivery Address</h3>
          
          <div className="flex flex-col gap-3">
            {(!user.addresses || user.addresses.length === 0) ? (
              <div className="text-center py-4 flex flex-col gap-3">
                <span className="text-xs text-gray-400">No saved addresses found.</span>
                <Link to="/profile" className="bg-brand text-white font-bold text-xs px-4 py-2.5 rounded-xl self-center">Add Address in Profile</Link>
              </div>
            ) : (
              user.addresses.map(addr => (
                <label 
                  key={addr._id} 
                  className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
                    selectedAddr?._id === addr._id 
                      ? 'border-brand/40 bg-brand/5 dark:bg-brand/10' 
                      : 'border-gray-100 dark:border-slate-850 hover:bg-gray-50/50'
                  }`}
                >
                  <input 
                    type="radio" 
                    name="checkout_address" 
                    className="mt-1 accent-brand"
                    checked={selectedAddr?._id === addr._id}
                    onChange={() => setSelectedAddr(addr)}
                  />
                  <div className="flex flex-col gap-0.5 text-xs sm:text-sm">
                    <span className="font-bold text-gray-800 dark:text-slate-100">{addr.title}</span>
                    <span className="text-gray-500 dark:text-slate-400 text-xs mt-0.5">{addr.street}, {addr.city}, {addr.zip}</span>
                  </div>
                </label>
              ))
            )}
          </div>
        </div>

        {/* Payment options */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="font-bold text-lg font-outfit dark:text-white">2. Select Payment Method</h3>
          
          <div className="flex flex-col gap-3">
            <label className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
              paymentMethod === 'wallet' ? 'border-brand/40 bg-brand/5 dark:bg-brand/10' : 'border-gray-100 dark:border-slate-850'
            }`}>
              <input 
                type="radio" 
                name="pay_method" 
                className="mt-1 accent-brand"
                checked={paymentMethod === 'wallet'}
                onChange={() => setPaymentMethod('wallet')}
              />
              <div className="flex flex-col text-xs sm:text-sm gap-0.5">
                <span className="font-bold text-gray-800 dark:text-slate-100 flex items-center gap-1.5">
                  <Wallet className="h-4 w-4 text-brand" /> Simulated Wallet Balance
                </span>
                <span className="text-gray-500 dark:text-slate-400 text-xs mt-0.5">
                  Pre-funded sandbox account. Current Balance: **{user.walletBalance.toFixed(0)} Rs**
                </span>
              </div>
            </label>

            <label className={`flex items-start gap-3 p-4 border rounded-xl cursor-pointer transition-all ${
              paymentMethod === 'cod' ? 'border-brand/40 bg-brand/5 dark:bg-brand/10' : 'border-gray-100 dark:border-slate-850'
            }`}>
              <input 
                type="radio" 
                name="pay_method" 
                className="mt-1 accent-brand"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
              <div className="flex flex-col text-xs sm:text-sm gap-0.5">
                <span className="font-bold text-gray-800 dark:text-slate-100">Cash on Delivery (COD)</span>
                <span className="text-gray-500 dark:text-slate-400 text-xs mt-0.5">Pay standard cash when delivery partner reaches doorstep.</span>
              </div>
            </label>
          </div>
        </div>

      </div>

      {/* Bill summary side panel */}
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
        <h4 className="font-bold text-sm dark:text-white border-b dark:border-slate-850 pb-2">Final Checkout Billing</h4>
        
        <div className="flex flex-col gap-3.5 text-xs font-semibold text-gray-500 dark:text-slate-400 border-b dark:border-slate-850 pb-4">
          <div className="flex justify-between">
            <span>Billing Total</span>
            <span className="text-gray-800 dark:text-slate-100">{getTotal()} Rs</span>
          </div>
          
          <div className="flex justify-between text-xs">
            <span>Payment Code</span>
            <span className="font-bold text-brand uppercase">{paymentMethod}</span>
          </div>

          <div className="flex justify-between">
            <span>Rider ETA</span>
            <span className="text-gray-800 dark:text-slate-100">15 - 20 mins</span>
          </div>
        </div>

        <button 
          onClick={handlePlace}
          className="w-full bg-brand hover:bg-brand-dark text-white font-extrabold py-3.5 rounded-xl transition-all shadow-md shadow-brand/10 text-xs sm:text-sm text-center cursor-pointer flex items-center justify-center gap-2"
          disabled={loading || !selectedAddr}
        >
          <ShieldCheck className="h-5 w-5" />
          <span>{loading ? 'Processing Checkout...' : 'Place Lightning Order'}</span>
        </button>
      </div>
    </div>
  );
};


/* ==========================================================================
   8. PAYMENT PAGE — Order Success Confirmation
   ========================================================================== */
export const PaymentPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="max-w-lg mx-auto my-6">
      {/* Animated success card */}
      <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col items-center gap-6 text-center relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand/5 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-2xl" />

        {/* Animated check icon */}
        <div className="relative z-10">
          <div className="h-20 w-20 bg-gradient-to-br from-brand to-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-brand/20 animate-bounce-slow">
            <CheckCircle2 className="h-10 w-10 text-white" />
          </div>
          <div className="absolute -top-1 -right-1 h-6 w-6 bg-amber-400 rounded-full flex items-center justify-center text-white text-xs font-bold shadow animate-pulse">✓</div>
        </div>

        <div className="flex flex-col gap-2 z-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-outfit dark:text-white">Order Placed! 🎉</h2>
          <p className="text-sm text-gray-500 dark:text-slate-400 font-medium max-w-xs leading-relaxed">
            Your lightning-fast order has been confirmed and will arrive within <strong className="text-brand">15–20 mins</strong>.
          </p>
        </div>

        {/* Order meta info */}
        <div className="w-full bg-gray-50 dark:bg-slate-950 border border-gray-100 dark:border-slate-850 rounded-2xl p-4 flex flex-col gap-3 text-xs z-10">
          <div className="flex justify-between font-semibold text-gray-500 dark:text-slate-400">
            <span>Order ID</span>
            <span className="font-mono font-bold text-gray-800 dark:text-slate-100 uppercase">
              #{orderId ? orderId.substring(orderId.length - 8) : 'QK' + Date.now().toString(36).toUpperCase().slice(-6)}
            </span>
          </div>
          <div className="flex justify-between font-semibold text-gray-500 dark:text-slate-400">
            <span>Status</span>
            <span className="bg-brand/10 text-brand font-extrabold px-2.5 py-0.5 rounded-full uppercase text-[10px]">Placed ✓</span>
          </div>
          <div className="flex justify-between font-semibold text-gray-500 dark:text-slate-400">
            <span>Estimated Delivery ETA</span>
            <span className="font-extrabold text-brand">15–20 mins</span>
          </div>
          <div className="flex justify-between font-semibold text-gray-500 dark:text-slate-400">
            <span>Payment Mode</span>
            <span className="font-bold text-gray-800 dark:text-slate-100">Wallet / COD</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full z-10">
          <button
            onClick={() => navigate(orderId ? `/orders/track?orderId=${orderId}` : '/orders/history')}
            className="flex-1 bg-brand hover:bg-brand-dark text-white font-extrabold py-3.5 rounded-xl transition-all shadow-md shadow-brand/15 text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-2"
          >
            <Navigation className="h-4 w-4" />
            Track Live Order
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex-1 bg-gray-100 dark:bg-slate-850 hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-200 font-extrabold py-3.5 rounded-xl transition-all text-xs sm:text-sm cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>

        {/* Tip */}
        <p className="text-[10px] text-gray-400 dark:text-slate-500 font-semibold z-10">
          💡 Track your order in real-time or view all orders in <Link to="/orders/history" className="text-brand hover:underline font-bold">Order History</Link>
        </p>
      </div>
    </div>
  );
};


/* ==========================================================================
   9. ORDER TRACKING PAGE
   ========================================================================== */
export const OrderTrackingPage = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState(null);
  const [driverCoords, setDriverCoords] = useState({ lat: 12.9125, lng: 77.6350 }); // simulated start near shop coords
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!orderId) return;

    const loadOrder = async () => {
      try {
        const res = await api.get('/orders/user');
        if (res.data.success) {
          const match = res.data.data.find(o => o._id === orderId);
          if (match) setOrder(match);
        }
      } catch (err) {
        // Fetch offline seeder fallbacks
        const offlineOrders = localStorage.getItem(`quickkart_orders_${user?._id}`);
        if (offlineOrders) {
          const parsed = JSON.parse(offlineOrders);
          const match = parsed.find(o => o._id === orderId);
          if (match) setOrder(match);
        }
      }
    };

    loadOrder();

    // Setup active state/coords polling check to simulate moving rider! Extremely beautiful premium touch!
    const timer = setInterval(async () => {
      // 1. Refresh order status details
      try {
        const res = await api.get('/orders/user');
        if (res.data.success) {
          const match = res.data.data.find(o => o._id === orderId);
          if (match) setOrder(match);
        }
      } catch (e) {
        const offlineOrders = localStorage.getItem(`quickkart_orders_${user?._id}`);
        if (offlineOrders) {
          const parsed = JSON.parse(offlineOrders);
          const match = parsed.find(o => o._id === orderId);
          if (match) {
            // Gradually advance orderStatus offline for sandbox preview!
            const statuses = ['placed', 'accepted', 'preparing', 'picked_up', 'out_for_delivery', 'delivered'];
            const currentIdx = statuses.indexOf(match.orderStatus);
            if (currentIdx > -1 && currentIdx < statuses.length - 1) {
              match.orderStatus = statuses[currentIdx + 1];
              match.timeline.push({ status: match.orderStatus, timestamp: new Date() });
              // update cache
              const updated = parsed.map(o => o._id === orderId ? match : o);
              localStorage.setItem(`quickkart_orders_${user?._id}`, JSON.stringify(updated));
              setOrder(match);
            }
          }
        }
      }

      // 2. Animate simulated coordinate step adjustments
      setDriverCoords(prev => {
        // Target HSR customer destination coordinates [12.9141, 77.6413]
        const destLat = 12.9141;
        const destLng = 77.6413;
        
        const stepLat = (destLat - prev.lat) * 0.15;
        const stepLng = (destLng - prev.lng) * 0.15;
        
        return {
          lat: Math.round((prev.lat + stepLat) * 10000) / 10000,
          lng: Math.round((prev.lng + stepLng) * 10000) / 10000
        };
      });

    }, 6000); // Check/advance every 6s

    return () => clearInterval(timer);
  }, [orderId]);

  if (!order) return <div className="text-center py-10 font-bold">Scanning delivery channels...</div>;

  const currentStatus = order.orderStatus;
  const statusesList = ['placed', 'accepted', 'preparing', 'picked_up', 'out_for_delivery', 'delivered'];
  const currentIndex = statusesList.indexOf(currentStatus);

  return (
    <div className="grid md:grid-cols-3 gap-8 items-start">
      {/* Status timeline column */}
      <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-6 rounded-2xl shadow-sm flex flex-col gap-6">
        <div className="flex items-center justify-between border-b dark:border-slate-850 pb-4">
          <div>
            <h3 className="font-extrabold text-base sm:text-lg font-outfit dark:text-white">Active Order Live Tracking</h3>
            <span className="text-[10px] text-gray-400 dark:text-slate-500 font-semibold uppercase tracking-wider">ID: #{order._id.substring(order._id.length - 8)}</span>
          </div>
          <span className="bg-brand/10 text-brand font-extrabold text-[10px] sm:text-xs px-3 py-1 rounded-full uppercase">
            {order.orderStatus.replace('_', ' ')}
          </span>
        </div>

        {/* Timeline steps grids */}
        <div className="flex flex-col gap-6 ml-4 relative border-l-2 border-gray-100 dark:border-slate-850 pl-6 py-1">
          {statusesList.map((step, idx) => {
            const isDone = idx <= currentIndex;
            const isActive = idx === currentIndex;
            
            return (
              <div key={step} className="relative flex items-start gap-3">
                {/* Tracker circle indicators */}
                <div className={`absolute -left-[31px] top-0.5 h-4 w-4 rounded-full border-2 transition-colors ${
                  isActive ? 'bg-brand border-brand animate-pulse-slow scale-110' :
                  isDone ? 'bg-brand border-brand' : 'bg-white dark:bg-slate-950 border-gray-200 dark:border-slate-850'
                }`}></div>
                
                <div className="flex flex-col">
                  <span className={`font-bold text-xs sm:text-sm capitalize ${isDone ? 'text-gray-800 dark:text-slate-100' : 'text-gray-400 dark:text-slate-500'}`}>
                    {step.replace('_', ' ')}
                  </span>
                  {isDone && (
                    <span className="text-[10px] text-gray-400 dark:text-slate-500 font-medium">
                      Resolved successfully
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Styled Hyperlocal Delivery maps simulation widgets */}
      <div className="flex flex-col gap-6">
        {/* Mock Map panel */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl p-5 shadow-sm flex flex-col gap-4 text-xs font-semibold">
          <h4 className="font-bold text-sm flex items-center gap-1.5 dark:text-white">
            <Map className="h-4.5 w-4.5 text-brand" /> Live Delivery Map (Simulated)
          </h4>
          
          {/* Visual grid representing map coordinate paths */}
          <div className="w-full aspect-[1.3] bg-emerald-500/5 border border-emerald-500/10 rounded-xl relative overflow-hidden flex items-center justify-center">
            {/* Background grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:24px_24px] opacity-15"></div>
            
            {/* Shop Pin coordinates */}
            <div className="absolute top-[30%] left-[25%] flex flex-col items-center">
              <div className="h-6 w-6 bg-amber-500 text-white rounded-lg flex items-center justify-center shadow-md animate-pulse">🏪</div>
              <span className="text-[8px] bg-white dark:bg-slate-900 px-1 py-0.5 rounded shadow mt-0.5 border text-gray-800">FreshMart</span>
            </div>

            {/* Customer Pin coordinates */}
            <div className="absolute bottom-[30%] right-[25%] flex flex-col items-center">
              <div className="h-6 w-6 bg-rose-500 text-white rounded-lg flex items-center justify-center shadow-md animate-pulse">🏠</div>
              <span className="text-[8px] bg-white dark:bg-slate-900 px-1 py-0.5 rounded shadow mt-0.5 border text-gray-800">Home</span>
            </div>

            {/* Active Moving Driver marker coordinates */}
            <div className="absolute bottom-[42%] left-[45%] flex flex-col items-center transition-all duration-1000">
              <div className="h-6 w-6 bg-brand text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white scale-110">🚴</div>
              <span className="text-[8px] bg-brand text-white px-1 py-0.5 rounded shadow mt-0.5 border-brand font-bold uppercase tracking-wider">RIDER MOVED</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs font-semibold text-gray-500 dark:text-slate-400 border-t dark:border-slate-850 pt-3">
            <div className="flex justify-between">
              <span>Rider Location coordinates</span>
              <span className="font-mono text-[10px] text-gray-800 dark:text-slate-100">[{driverCoords.lat.toFixed(4)}, {driverCoords.lng.toFixed(4)}]</span>
            </div>
            <div className="flex justify-between">
              <span>Arrival Time ETA</span>
              <span className="text-brand font-extrabold">{currentIndex >= 5 ? 'DELIVERED' : '12 mins'}</span>
            </div>
          </div>
        </div>

        {/* Order review details checkout summary */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4 text-xs">
          <h4 className="font-bold text-sm dark:text-white border-b dark:border-slate-850 pb-2">Order Items Summary</h4>
          <div className="flex flex-col gap-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-gray-500 dark:text-slate-400 font-semibold">
                <span>{item.name} x {item.quantity}</span>
                <span className="text-gray-800 dark:text-slate-100">{(item.price * item.quantity)} Rs</span>
              </div>
            ))}
            <div className="flex justify-between text-xs font-extrabold border-t dark:border-slate-850 pt-2.5 text-gray-900 dark:text-white font-outfit">
              <span>Total Charge Paid</span>
              <span>{order.payableAmount} Rs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


/* ==========================================================================
   10. ORDER HISTORY PAGE
   ========================================================================== */
export const OrderHistoryPage = () => {
  const { orders } = useCart();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white">Your Orders History</h2>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-slate-500 font-semibold">Check past purchases and repeat orders instantly</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-10 bg-white dark:bg-slate-900 border rounded-2xl p-6 flex flex-col gap-3 items-center">
          <span className="text-gray-400 text-xs sm:text-sm">You have not made any purchases yet.</span>
          <button onClick={() => navigate('/')} className="bg-brand text-white font-bold px-5 py-2 rounded-xl text-xs">Start Shopping</button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((ord) => (
            <div key={ord._id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4 hover:shadow-md transition-shadow relative">
              <div className="flex items-center justify-between border-b dark:border-slate-850 pb-3 flex-wrap gap-2 text-xs font-bold text-gray-400">
                <div className="flex flex-col">
                  <span className="text-gray-800 dark:text-slate-100">Order ID: #{ord._id.substring(ord._id.length - 8).toUpperCase()}</span>
                  <span className="text-[10px] text-gray-400 mt-0.5">{new Date(ord.createdAt).toLocaleDateString()}</span>
                </div>
                <span className="bg-brand/10 text-brand font-extrabold px-3 py-1 rounded-full uppercase text-[10px]">
                  {ord.orderStatus}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {ord.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs font-semibold text-gray-500 dark:text-slate-400">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="text-gray-800 dark:text-slate-100">{(item.price * item.quantity)} Rs</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t dark:border-slate-850 pt-3 flex-wrap gap-2">
                <span className="font-extrabold text-xs sm:text-sm text-gray-900 dark:text-white font-outfit">Total paid: {ord.payableAmount} Rs</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => navigate(`/orders/track?orderId=${ord._id}`)}
                    className="flex items-center gap-1 border border-brand/20 dark:border-brand-glow/20 text-brand dark:text-brand-glow hover:bg-brand hover:text-white text-[11px] sm:text-xs font-bold px-3 py-2 rounded-xl transition-all cursor-pointer h-8 sm:h-9"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Track status</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


/* ==========================================================================
   11. WALLET PAGE
   ========================================================================== */
export const WalletPage = () => {
  const { user, isOfflineMode, updateWalletBalance } = useAuth();
  const [amount, setAmount] = useState('');
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTransactions();
  }, [user]);

  const loadTransactions = async () => {
    if (!user) return;
    try {
      if (isOfflineMode) {
        const cached = localStorage.getItem(`quickkart_txs_${user._id}`);
        setTransactions(cached ? JSON.parse(cached) : [
          { _id: 'tx_init', amount: 500, type: 'credit', description: 'Welcome pre-funded wallet credits', createdAt: new Date().toISOString() }
        ]);
      } else {
        const res = await api.get('/wallet');
        if (res.data.success) {
          setTransactions(res.data.data.transactions);
        }
      }
    } catch (e) {
      console.warn('Error fetching ledger details');
    }
  };

  const handleTopup = async (e) => {
    e.preventDefault();
    const topVal = parseFloat(amount);
    if (isNaN(topVal) || topVal <= 0) return alert('Enter a positive valid topup cash');

    setLoading(true);
    try {
      if (isOfflineMode) {
        const newBalance = user.walletBalance + topVal;
        updateWalletBalance(newBalance);
        
        // Add transaction
        const newTx = {
          _id: 'tx_' + Date.now(),
          amount: topVal,
          type: 'credit',
          description: 'Wallet top-up (simulated online checkout)',
          createdAt: new Date().toISOString()
        };

        const updatedTxs = [newTx, ...transactions];
        setTransactions(updatedTxs);
        localStorage.setItem(`quickkart_txs_${user._id}`, JSON.stringify(updatedTxs));
        setAmount('');
        alert(`${topVal} Rs credited to wallet!`);
      } else {
        const res = await api.post('/wallet/add', { amount: topVal });
        if (res.data.success) {
          updateWalletBalance(res.data.data.balance);
          await loadTransactions();
          setAmount('');
          alert(res.data.message);
        }
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="text-center py-10">Login needed.</div>;

  return (
    <div className="grid md:grid-cols-3 gap-8 items-start">
      {/* Wallet Balance topup card */}
      <div className="flex flex-col gap-6">
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-3xl p-6 shadow-sm flex flex-col gap-4 border border-amber-400/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-full w-24 bg-white/5 skew-x-12 translate-x-10"></div>
          
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-xs uppercase tracking-wider opacity-85">Simulated Wallet balance</span>
            <Wallet className="h-5 w-5 opacity-90" />
          </div>
          
          <h2 className="text-3xl font-extrabold font-outfit">{user.walletBalance.toFixed(2)} Rs</h2>
          <span className="text-[10px] font-semibold opacity-75">100% Secure internal sandbox currency ledger</span>
        </div>

        {/* Cash additions */}
        <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
          <h4 className="font-bold text-sm dark:text-white">Top-up Wallet Credits</h4>
          <form onSubmit={handleTopup} className="flex flex-col gap-3">
            <input 
              type="number" 
              className="form-input font-bold" 
              placeholder="e.g. 500 Rs" 
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
            <button 
              type="submit" 
              className="w-full bg-brand hover:bg-brand-dark text-white font-extrabold py-3.5 rounded-xl transition-all shadow-md shadow-brand/10 text-xs text-center cursor-pointer"
              disabled={loading}
            >
              {loading ? 'Crediting wallet...' : 'Add Wallet Cash'}
            </button>
          </form>
        </div>
      </div>

      {/* Audit ledger lists column */}
      <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
        <h3 className="font-bold text-lg font-outfit border-b dark:border-slate-850 pb-2.5 dark:text-white">Transaction Logs</h3>
        
        <div className="flex flex-col gap-3">
          {transactions.length === 0 ? (
            <p className="text-xs text-gray-400 dark:text-slate-500 py-2">No transaction logs registered.</p>
          ) : (
            transactions.map((tx) => (
              <div key={tx._id} className="flex justify-between items-center p-3 border dark:border-slate-850 rounded-xl">
                <div className="flex flex-col gap-0.5 text-xs">
                  <span className="font-bold text-gray-800 dark:text-slate-200">{tx.description}</span>
                  <span className="text-[9px] text-gray-400 font-semibold">{new Date(tx.createdAt).toLocaleDateString()}</span>
                </div>
                <span className={`font-extrabold text-xs sm:text-sm font-outfit ${tx.type === 'credit' ? 'text-green-600' : 'text-red-500'}`}>
                  {tx.type === 'credit' ? '+' : '-'} {tx.amount} Rs
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};


/* ==========================================================================
   12. COUPON PAGE
   ========================================================================== */
export const CouponPage = () => {
  const [coupons, setCoupons] = useState([]);
  const [copiedCode, setCopiedCode] = useState('');

  useEffect(() => {
    // Standard mock coupons matching seeder configurations
    const seedCoupons = [
      {
        _id: 'c1',
        code: 'QKSTART',
        discountType: 'flat',
        discountValue: 100,
        minOrderValue: 400,
        description: 'Get Flat 100 Rs off when you order groceries worth 400 Rs or above. Perfect starting bonus!'
      },
      {
        _id: 'c2',
        code: 'ZEPTO50',
        discountType: 'percentage',
        discountValue: 50,
        minOrderValue: 150,
        maxDiscountAmount: 120,
        description: '50% off up to 120 Rs on checkout carts above 150 Rs!'
      },
      {
        _id: 'c3',
        code: 'FREE40',
        discountType: 'flat',
        discountValue: 40,
        minOrderValue: 200,
        description: 'Get Flat 40 Rs off on your cart when shopping above 200 Rs!'
      }
    ];

    setCoupons(seedCoupons);
  }, []);

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl sm:text-2xl font-extrabold font-outfit dark:text-white">Active Promo Coupons</h2>
        <p className="text-xs sm:text-sm text-gray-400 dark:text-slate-500 font-semibold">Click to copy and apply coupon codes at checkout</p>
      </div>

      <div className="flex flex-col gap-4">
        {coupons.map((c) => (
          <div key={c._id} className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-brand"></div>
            
            <div className="flex flex-col gap-1 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm text-brand uppercase tracking-wider">{c.code}</span>
                <span className="bg-emerald-50 dark:bg-emerald-950/20 text-brand text-[9px] font-extrabold px-1.5 py-0.5 rounded">
                  {c.discountType === 'flat' ? `${c.discountValue} Rs Off` : `${c.discountValue}% Off`}
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-slate-400 font-semibold leading-normal mt-1">{c.description}</p>
              <span className="text-[10px] text-gray-450 dark:text-slate-500 font-bold uppercase mt-1">Min Order threshold: {c.minOrderValue} Rs</span>
            </div>

            <button 
              onClick={() => copyCode(c.code)}
              className="bg-brand/5 border border-brand/20 text-brand hover:bg-brand hover:text-white font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all shrink-0 cursor-pointer text-center h-10 w-full sm:w-auto"
            >
              {copiedCode === c.code ? 'COPIED!' : 'CLICK TO COPY'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
