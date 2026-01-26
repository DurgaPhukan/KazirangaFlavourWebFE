import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { PageHeaderSkeleton, ProtectedRoute } from '@/components/common';
import ClientLayout from '@/layout/ClientLayout';
import ProtectedVendorLayout from '@/layout/ProtectedVendorLayout';
import ProtectedAdminLayout from '@/layout/ProtectedAdminLayout';

// Lazy load route components
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'));

const ClientHome = lazy(() => import('@/pages/client/Home'));
const ClientProducts = lazy(() => import('@/pages/client/Products'));
const ProductDetail = lazy(() => import('@/pages/client/ProductDetail'));
const Cart = lazy(() => import('@/pages/client/Cart'));
const Checkout = lazy(() => import('@/pages/client/Checkout'));
const Orders = lazy(() => import('@/pages/client/Orders'));
const OrderDetail = lazy(() => import('@/pages/client/OrderDetail'));
const Wishlist = lazy(() => import('@/pages/client/Wishlist'));
const Profile = lazy(() => import('@/pages/client/Profile'));
const Addresses = lazy(() => import('@/pages/client/Addresses'));
const About = lazy(() => import('@/pages/client/About'));
const Contact = lazy(() => import('@/pages/client/Contact'));

const VendorDashboard = lazy(() => import('@/pages/vendor/Dashboard'));
const VendorProducts = lazy(() => import('@/pages/vendor/Products'));
const AddProduct = lazy(() => import('@/pages/vendor/AddProduct'));
const EditProduct = lazy(() => import('@/pages/vendor/EditProduct'));
const VendorOrders = lazy(() => import('@/pages/vendor/Orders'));
const VendorOrderDetail = lazy(() => import('@/pages/vendor/OrderDetail'));
const VendorInventory = lazy(() => import('@/pages/vendor/Inventory'));
const VendorAnalytics = lazy(() => import('@/pages/vendor/Analytics'));
const VendorEarnings = lazy(() => import('@/pages/vendor/EarningsReport'));
const VendorSettings = lazy(() => import('@/pages/vendor/Settings'));

const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'));
const AdminUsers = lazy(() => import('@/pages/admin/Users'));
const AdminProducts = lazy(() => import('@/pages/admin/Products'));
const AdminOrders = lazy(() => import('@/pages/admin/Orders'));
const AdminVendors = lazy(() => import('@/pages/admin/Vendors'));
const AdminVendorVerification = lazy(() => import('@/pages/admin/VendorVerification'));
const AdminAnalytics = lazy(() => import('@/pages/admin/Analytics'));
const AdminCategories = lazy(() => import('@/pages/admin/CategoryManagement'));
const AdminSettings = lazy(() => import('@/pages/admin/Settings'));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen bg-background">
    <PageHeaderSkeleton />
  </div>
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Auth Routes - No Layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Client Routes - With Header and Footer */}
        <Route element={<ClientLayout />}>
          <Route path="/" element={<ClientHome />} />
          <Route path="/products" element={<ClientProducts />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<ProtectedRoute requiredRole="customer"><Checkout /></ProtectedRoute>} />
          <Route path="/orders" element={<ProtectedRoute requiredRole="customer"><Orders /></ProtectedRoute>} />
          <Route path="/orders/:id" element={<ProtectedRoute requiredRole="customer"><OrderDetail /></ProtectedRoute>} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/profile" element={<ProtectedRoute requiredRole="customer"><Profile /></ProtectedRoute>} />
          <Route path="/addresses" element={<ProtectedRoute requiredRole="customer"><Addresses /></ProtectedRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Vendor Routes - With Vendor Sidebar */}
        <Route element={<ProtectedVendorLayout />}>
          <Route path="/vendor/dashboard" element={<VendorDashboard />} />
          <Route path="/vendor/products" element={<VendorProducts />} />
          <Route path="/vendor/add-product" element={<AddProduct />} />
          <Route path="/vendor/products/:id/edit" element={<EditProduct />} />
          <Route path="/vendor/orders" element={<VendorOrders />} />
          <Route path="/vendor/orders/:id" element={<VendorOrderDetail />} />
          <Route path="/vendor/inventory" element={<VendorInventory />} />
          <Route path="/vendor/analytics" element={<VendorAnalytics />} />
          <Route path="/vendor/earnings" element={<VendorEarnings />} />
          <Route path="/vendor/settings" element={<VendorSettings />} />
        </Route>

        {/* Admin Routes - With Admin Sidebar */}
        <Route element={<ProtectedAdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/vendors" element={<AdminVendors />} />
          <Route path="/admin/vendor-verification" element={<AdminVendorVerification />} />
          <Route path="/admin/products" element={<AdminProducts />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Route>

        {/* 404 Route */}
        <Route
          path="*"
          element={
            <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
              <h1 className="text-4xl font-bold mb-4">404</h1>
              <p className="text-muted-foreground mb-8">Page not found</p>
              <a
                href="/"
                className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
              >
                Go Home
              </a>
            </div>
          }
        />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
