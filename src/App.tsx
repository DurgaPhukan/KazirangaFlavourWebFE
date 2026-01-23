import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import { ThemeProvider } from './components/common';
import './App.css';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Client Pages
import ClientHome from './pages/client/Home';
import ClientProducts from './pages/client/Products';
import ProductDetail from './pages/client/ProductDetail';
import Cart from './pages/client/Cart';
import Checkout from './pages/client/Checkout';
import Orders from './pages/client/Orders';
import Wishlist from './pages/client/Wishlist';
import Profile from './pages/client/Profile';
import About from './pages/client/About';
import Contact from './pages/client/Contact';

// Vendor Pages
import VendorDashboard from './pages/vendor/Dashboard';
import VendorProducts from './pages/vendor/Products';
import AddProduct from './pages/vendor/AddProduct';
import VendorOrders from './pages/vendor/Orders';
import VendorAnalytics from './pages/vendor/Analytics';
import VendorInventory from './pages/vendor/Inventory';
import VendorSettings from './pages/vendor/Settings';
import EarningsReport from './pages/vendor/EarningsReport';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminProducts from './pages/admin/Products';
import AdminOrders from './pages/admin/Orders';
import AdminAnalytics from './pages/admin/Analytics';
import AdminVendors from './pages/admin/Vendors';
import VendorVerification from './pages/admin/VendorVerification';
import AdminSettings from './pages/admin/Settings';
import CategoryManagement from './pages/admin/CategoryManagement';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Router>
          <Toaster position="top-right" />
          <Routes>
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* Client Routes */}
            <Route path="/" element={<ClientHome />} />
            <Route path="/products" element={<ClientProducts />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/products/:productId" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Vendor Routes */}
            <Route path="/vendor" element={<VendorDashboard />} />
            <Route path="/vendor/dashboard" element={<VendorDashboard />} />
            <Route path="/vendor/products" element={<VendorProducts />} />
            <Route path="/vendor/add-product" element={<AddProduct />} />
            <Route path="/vendor/orders" element={<VendorOrders />} />
            <Route path="/vendor/analytics" element={<VendorAnalytics />} />
            <Route path="/vendor/inventory" element={<VendorInventory />} />
            <Route path="/vendor/settings" element={<VendorSettings />} />
            <Route path="/vendor/earnings" element={<EarningsReport />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/admin/vendors" element={<AdminVendors />} />
            <Route path="/admin/vendor-verification" element={<VendorVerification />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            <Route path="/admin/categories" element={<CategoryManagement />} />

            {/* 404 Fallback */}
            <Route
              path="*"
              element={
                <div className="flex flex-col items-center justify-center min-h-screen bg-light-bg dark:bg-dark-bg">
                  <h1 className="text-6xl font-bold text-light-text dark:text-dark-text mb-4">404</h1>
                  <p className="text-xl text-light-text-secondary dark:text-dark-text-secondary mb-8">
                    Page not found
                  </p>
                  <a
                    href="/"
                    className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium"
                  >
                    Go Home
                  </a>
                </div>
              }
            />
          </Routes>
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
