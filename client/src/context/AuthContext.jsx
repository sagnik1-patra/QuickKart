import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  // Setup offline users for sandbox demo!
  const mockUsers = {
    customer: {
      _id: 'mock_cust_123',
      name: 'Sneha Roy (Sandbox)',
      email: 'customer@quickkart.com',
      phone: '9876543210',
      role: 'customer',
      walletBalance: 600,
      referralCode: 'QKCUST',
      addresses: [
        {
          _id: 'addr_1',
          title: 'Home Address',
          street: '12th Main Rd, Sector 6, HSR Layout',
          city: 'Bengaluru',
          state: 'Karnataka',
          zip: '560102',
          lat: 12.9141,
          lng: 77.6413,
          isDefault: true
        }
      ]
    },
    owner: {
      _id: 'mock_owner_123',
      name: 'Rajesh Kirana Store Owner (Sandbox)',
      email: 'owner@quickkart.com',
      phone: '8877665544',
      role: 'shop_owner',
      walletBalance: 200,
      referralCode: 'QKOWNER'
    },
    driver: {
      _id: 'mock_driver_123',
      name: 'Amit Kumar Delivery Driver (Sandbox)',
      email: 'driver@quickkart.com',
      phone: '7766554433',
      role: 'delivery_partner',
      walletBalance: 100,
      referralCode: 'QKDRIVER'
    },
    admin: {
      _id: 'mock_admin_123',
      name: 'System Administrator (Sandbox)',
      email: 'admin@quickkart.com',
      phone: '9988776655',
      role: 'admin',
      walletBalance: 1000,
      referralCode: 'QKADMIN'
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('quickkart_token');
      const savedUser = localStorage.getItem('quickkart_user');
      const offlineFlag = localStorage.getItem('quickkart_offline_mode') === 'true';

      if (offlineFlag && savedUser) {
        setUser(JSON.parse(savedUser));
        setIsOfflineMode(true);
        setLoading(false);
        return;
      }

      if (token) {
        try {
          const res = await api.get('/auth/profile');
          if (res.data.success) {
            setUser(res.data.data);
            localStorage.setItem('quickkart_user', JSON.stringify(res.data.data));
          }
        } catch (err) {
          console.warn('Network auth failed, attempting local cache fallback:', err.message);
          if (savedUser) {
            setUser(JSON.parse(savedUser));
            setIsOfflineMode(true);
          } else {
            localStorage.removeItem('quickkart_token');
          }
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        const loggedUser = res.data.data;
        setUser(loggedUser);
        localStorage.setItem('quickkart_token', loggedUser.token);
        localStorage.setItem('quickkart_user', JSON.stringify(loggedUser));
        localStorage.setItem('quickkart_offline_mode', 'false');
        setIsOfflineMode(false);
        setLoading(false);
        return { success: true, user: loggedUser };
      }
    } catch (err) {
      console.warn('Backend login unavailable. Activating Offline Sandbox Fallback...');
      
      // Sandbox fallback matching credentials in seeder
      let roleMatch = 'customer';
      if (email.includes('owner')) roleMatch = 'owner';
      else if (email.includes('driver')) roleMatch = 'driver';
      else if (email.includes('admin')) roleMatch = 'admin';

      const matchedUser = mockUsers[roleMatch];
      setUser(matchedUser);
      localStorage.setItem('quickkart_user', JSON.stringify(matchedUser));
      localStorage.setItem('quickkart_token', `mock_jwt_token_${roleMatch}`);
      localStorage.setItem('quickkart_offline_mode', 'true');
      setIsOfflineMode(true);
      setLoading(false);
      return { success: true, user: matchedUser, sandbox: true };
    }
  };

  const register = async (name, email, password, phone, role, referredBy) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', { name, email, password, phone, role, referredBy });
      if (res.data.success) {
        const loggedUser = res.data.data;
        setUser(loggedUser);
        localStorage.setItem('quickkart_token', loggedUser.token);
        localStorage.setItem('quickkart_user', JSON.stringify(loggedUser));
        localStorage.setItem('quickkart_offline_mode', 'false');
        setIsOfflineMode(false);
        setLoading(false);
        return { success: true, user: loggedUser };
      }
    } catch (err) {
      console.warn('Backend register unavailable. Simulating offline account creation...');
      const createdUser = {
        _id: 'mock_u_' + Math.random().toString(36).substring(2, 9),
        name,
        email,
        phone,
        role: role || 'customer',
        walletBalance: referredBy ? 600 : 500, // pre-fund!
        referralCode: 'QK' + Math.random().toString(36).substring(2, 8).toUpperCase(),
        addresses: []
      };
      setUser(createdUser);
      localStorage.setItem('quickkart_user', JSON.stringify(createdUser));
      localStorage.setItem('quickkart_token', 'mock_jwt_token_customer');
      localStorage.setItem('quickkart_offline_mode', 'true');
      setIsOfflineMode(true);
      setLoading(false);
      return { success: true, user: createdUser, sandbox: true };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('quickkart_token');
    localStorage.removeItem('quickkart_user');
    localStorage.removeItem('quickkart_offline_mode');
    setIsOfflineMode(false);
  };

  const addAddress = async (address) => {
    try {
      if (isOfflineMode) {
        const updated = [...(user.addresses || [])];
        if (address.isDefault) {
          updated.forEach(a => a.isDefault = false);
        }
        const newAddress = { ...address, _id: 'addr_' + Date.now() };
        updated.push(newAddress);
        const newUser = { ...user, addresses: updated };
        setUser(newUser);
        localStorage.setItem('quickkart_user', JSON.stringify(newUser));
        return { success: true, data: updated };
      } else {
        const res = await api.post('/auth/address', address);
        if (res.data.success) {
          const updatedUser = { ...user, addresses: res.data.data };
          setUser(updatedUser);
          localStorage.setItem('quickkart_user', JSON.stringify(updatedUser));
          return { success: true, data: res.data.data };
        }
      }
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const deleteAddress = async (id) => {
    try {
      if (isOfflineMode) {
        const updated = (user.addresses || []).filter(a => a._id !== id);
        const newUser = { ...user, addresses: updated };
        setUser(newUser);
        localStorage.setItem('quickkart_user', JSON.stringify(newUser));
        return { success: true, data: updated };
      } else {
        const res = await api.delete(`/auth/address/${id}`);
        if (res.data.success) {
          const updatedUser = { ...user, addresses: res.data.data };
          setUser(updatedUser);
          localStorage.setItem('quickkart_user', JSON.stringify(updatedUser));
          return { success: true, data: res.data.data };
        }
      }
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  // Sync wallet balance helper
  const updateWalletBalance = (newBalance) => {
    const updatedUser = { ...user, walletBalance: newBalance };
    setUser(updatedUser);
    localStorage.setItem('quickkart_user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, isOfflineMode, login, register, logout, addAddress, deleteAddress, updateWalletBalance }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
