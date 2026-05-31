import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Clock } from 'lucide-react';
import { useLocation } from '../context/LocationContext';

const ShopCard = ({ shop }) => {
  const { coords } = useLocation();

  // Helper to calculate distance in Km dynamically using the Haversine formula!
  const getDistance = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return 1.5; // fallback
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return Math.round(d * 10) / 10;
  };

  const shopLat = shop.location?.coordinates?.[1] || 12.9110;
  const shopLng = shop.location?.coordinates?.[0] || 77.6321;
  const userLat = coords?.lat || 12.9141;
  const userLng = coords?.lng || 77.6413;

  const distance = getDistance(userLat, userLng, shopLat, shopLng);
  // Delivery speed logic: 10 mins base + 4 mins per km
  const deliveryTime = Math.round(10 + distance * 4);

  return (
    <Link 
      to={`/shops/${shop._id}`}
      className="group relative flex flex-col bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-850 rounded-2xl overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
    >
      {/* Banner */}
      <div className="relative h-32 w-full bg-gray-150 dark:bg-slate-950 overflow-hidden">
        <img 
          src={shop.bannerUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500'} 
          alt={shop.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Availability Badge */}
        <span className={`absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full text-white shadow-sm ${
          shop.isOpen ? 'bg-green-500' : 'bg-red-500'
        }`}>
          {shop.isOpen ? 'OPEN' : 'CLOSED'}
        </span>
      </div>

      {/* Profile Logo and shop info */}
      <div className="relative p-4 flex gap-3 pt-0 flex-1">
        {/* Logo overlay */}
        <div className="shrink-0 -mt-6 w-14 h-14 bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-gray-100 dark:border-slate-850 p-1 shadow-md">
          <img 
            src={shop.logoUrl || 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=100'} 
            alt={shop.name} 
            className="w-full h-full object-contain rounded-lg"
          />
        </div>

        <div className="flex-1 flex flex-col gap-1 mt-2.5">
          <h3 className="font-bold text-sm sm:text-base text-gray-800 dark:text-slate-100 group-hover:text-brand transition-colors line-clamp-1">
            {shop.name}
          </h3>
          
          <p className="text-xs text-gray-400 dark:text-slate-500 font-medium line-clamp-1">
            {shop.description || 'Kirana groceries, fresh dairy, and essentials.'}
          </p>

          {/* Hyperlocal statistics details */}
          <div className="flex items-center flex-wrap gap-2.5 mt-2.5 pt-2.5 border-t border-gray-50 dark:border-slate-850 text-xs font-semibold text-gray-500 dark:text-slate-400">
            {/* Rating */}
            <div className="flex items-center gap-0.5 text-brand dark:text-brand-glow">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>{shop.rating > 0 ? shop.rating.toFixed(1) : '4.5'}</span>
            </div>
            
            {/* Distance */}
            <div className="flex items-center gap-0.5">
              <MapPin className="h-3.5 w-3.5 text-gray-400" />
              <span>{distance} km</span>
            </div>

            {/* Arrival ETA */}
            <div className="flex items-center gap-0.5 text-amber-600 dark:text-amber-400">
              <Clock className="h-3.5 w-3.5" />
              <span>{deliveryTime} mins</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ShopCard;
