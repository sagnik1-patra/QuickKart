import React, { createContext, useState, useEffect, useContext } from 'react';

const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
  const [coords, setCoords] = useState(() => {
    const saved = localStorage.getItem('quickkart_coords');
    return saved ? JSON.parse(saved) : { lat: 12.9141, lng: 77.6413 }; // Default Sneha's home
  });

  const [address, setAddress] = useState(() => {
    return localStorage.getItem('quickkart_address') || '12th Main Rd, HSR Layout, Sector 6, Bengaluru, KA';
  });

  const [locating, setLocating] = useState(false);

  // Reverse geocoding database mockup
  const getMockAddress = (latitude, longitude) => {
    // If close to seeder coords, match seeder address
    const distanceToSeeder = Math.sqrt(
      Math.pow(latitude - 12.9141, 2) + Math.pow(longitude - 77.6413, 2)
    );
    if (distanceToSeeder < 0.01) {
      return '12th Main Rd, HSR Layout, Sector 6, Bengaluru, KA';
    }
    
    // Fallbacks
    if (latitude > 12.95) {
      return '100 Feet Rd, Indiranagar, Bengaluru, Karnataka - 560038';
    } else if (latitude < 12.90) {
      return 'Bannerghatta Rd, JP Nagar 3rd Phase, Bengaluru, Karnataka - 560078';
    } else {
      return 'MG Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka - 560001';
    }
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const newCoords = { lat: latitude, lng: longitude };
        const newAddr = getMockAddress(latitude, longitude);

        setCoords(newCoords);
        setAddress(newAddr);

        localStorage.setItem('quickkart_coords', JSON.stringify(newCoords));
        localStorage.setItem('quickkart_address', newAddr);
        setLocating(false);
      },
      (error) => {
        console.warn('Geolocation access denied, utilizing standard Bengaluru default:', error.message);
        // Default HSR Layout Bengaluru
        const defaultCoords = { lat: 12.9141, lng: 77.6413 };
        const defaultAddr = '12th Main Rd, HSR Layout, Sector 6, Bengaluru, KA';
        setCoords(defaultCoords);
        setAddress(defaultAddr);
        localStorage.setItem('quickkart_coords', JSON.stringify(defaultCoords));
        localStorage.setItem('quickkart_address', defaultAddr);
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  };

  const setManualLocation = (lat, lng, addressString) => {
    const manualCoords = { lat: parseFloat(lat), lng: parseFloat(lng) };
    setCoords(manualCoords);
    setAddress(addressString);
    localStorage.setItem('quickkart_coords', JSON.stringify(manualCoords));
    localStorage.setItem('quickkart_address', addressString);
  };

  return (
    <LocationContext.Provider value={{ coords, address, locating, detectLocation, setManualLocation }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => useContext(LocationContext);
export default LocationContext;
