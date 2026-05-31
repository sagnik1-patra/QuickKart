import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Context Providers
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { CartProvider } from './context/CartContext';

// Master page layout
import Layout from './components/Layout';

// Page Bundles imports
import { 
  LandingPage, LoginPage, RegisterPage, ProfilePage, NotFoundPage
} from './pages/CommonPages';

import { 
  CustomerDashboard, NearbyShopsPage, ShopDetailsPage, 
  ProductListingPage, ProductDetailsPage, CartPage, 
  CheckoutPage, PaymentPage, OrderTrackingPage, 
  OrderHistoryPage, WalletPage, CouponPage 
} from './pages/CustomerPages';

import { 
  ShopOwnerDashboard, AddProductPage, InventoryPage 
} from './pages/MerchantPages';

import { 
  DeliveryDashboard 
} from './pages/PartnerPages';

import { 
  AdminDashboard, AnalyticsPage 
} from './pages/AdminPages';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <LocationProvider>
          <CartProvider>
            <BrowserRouter>
              <Routes>
                {/* Wrap all pages inside responsive layout */}
                <Route path="/" element={<Layout />}>
                  {/* Common Routes */}
                  <Route index element={<LandingPage />} />
                  <Route path="login" element={<LoginPage />} />
                  <Route path="register" element={<RegisterPage />} />
                  <Route path="profile" element={<ProfilePage />} />

                  {/* Customer Routes */}
                  <Route path="dashboard/customer" element={<CustomerDashboard />} />
                  <Route path="shops/nearby" element={<NearbyShopsPage />} />
                  <Route path="shops/:id" element={<ShopDetailsPage />} />
                  <Route path="products" element={<ProductListingPage />} />
                  <Route path="products/:id" element={<ProductDetailsPage />} />
                  <Route path="cart" element={<CartPage />} />
                  <Route path="checkout" element={<CheckoutPage />} />
                  <Route path="payment" element={<PaymentPage />} />
                  <Route path="orders/track" element={<OrderTrackingPage />} />
                  <Route path="orders/history" element={<OrderHistoryPage />} />
                  <Route path="wallet" element={<WalletPage />} />
                  <Route path="coupons" element={<CouponPage />} />

                  {/* Merchant/Kirana Routes */}
                  <Route path="dashboard/shop" element={<ShopOwnerDashboard />} />
                  <Route path="add-product" element={<AddProductPage />} />
                  <Route path="inventory" element={<InventoryPage />} />

                  {/* Delivery Partner Routes */}
                  <Route path="dashboard/delivery" element={<DeliveryDashboard />} />

                  {/* Platform Admin Routes */}
                  <Route path="admin" element={<AdminDashboard />} />
                  <Route path="analytics" element={<AnalyticsPage />} />

                  {/* Catch-all → proper 404 page */}
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </CartProvider>
        </LocationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
