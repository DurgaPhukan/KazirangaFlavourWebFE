import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './layout/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';
import LiveUpdates from './components/common/LiveUpdates';
import OrderSuccess from './pages/client/OrderSuccess';
import OrderDetail from './pages/client/OrderDetail';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import { ThemeProvider } from './components/common';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';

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
import EditProduct from './pages/vendor/EditProduct';
import VendorOrders from './pages/vendor/Orders';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminProducts from './pages/admin/Products';
import AdminOrders from './pages/admin/Orders';
import Notifications from './pages/Notifications';
import AdminVendors from './pages/admin/Vendors';
import CategoryManagement from './pages/admin/CategoryManagement';
import DashboardLayout from './layout/DashboardLayout';

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false } } });

const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/forgot-password', element: <ForgotPassword /> },
  { path: '/reset-password', element: <ResetPassword /> },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <ClientHome /> },
      { path: '/products', element: <ClientProducts /> },
      { path: '/products/:productId', element: <ProductDetail /> },
      { path: '/product/:id', element: <ProductDetail /> },
      { path: '/cart', element: <Cart /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/checkout', element: <Checkout /> },
          { path: '/order-success/:id', element: <OrderSuccess /> },
          { path: '/orders', element: <Orders /> },
          { path: '/orders/:id', element: <OrderDetail /> },
          { path: '/wishlist', element: <Wishlist /> },
          { path: '/notifications', element: <Notifications /> },
          { path: '/profile', element: <Profile /> },
        ],
      },
      { path: '*', element: (
        <div className="mx-auto max-w-md py-32 text-center"><p className="font-display text-8xl font-semibold text-primary">404</p><p className="mt-3 text-muted-foreground">This page has wandered off into the tea gardens.</p><a href="/" className="mt-8 inline-flex h-11 items-center rounded-lg bg-primary px-6 font-semibold text-primary-foreground">Back home</a></div>
      ) },
    ],
  },
  {
    element: <ProtectedRoute roles={['vendor']} />,
    children: [{
      element: <DashboardLayout kind="vendor" />,
      children: [
        { path: '/vendor', element: <VendorDashboard /> },
        { path: '/vendor/dashboard', element: <Navigate to="/vendor" replace /> },
        { path: '/vendor/products', element: <VendorProducts /> },
        { path: '/vendor/add-product', element: <AddProduct /> },
        { path: '/vendor/products/:id/edit', element: <EditProduct /> },
        { path: '/vendor/orders', element: <VendorOrders /> },
        { path: '/vendor/notifications', element: <Notifications embedded /> },
      ],
    }],
  },
  {
    element: <ProtectedRoute roles={['admin']} />,
    children: [{
      element: <DashboardLayout kind="admin" />,
      children: [
        { path: '/admin', element: <AdminDashboard /> },
        { path: '/admin/dashboard', element: <Navigate to="/admin" replace /> },
        { path: '/admin/orders', element: <AdminOrders /> },
        { path: '/admin/notifications', element: <Notifications embedded /> },
        { path: '/admin/products', element: <AdminProducts /> },
        { path: '/admin/categories', element: <CategoryManagement /> },
        { path: '/admin/vendors', element: <AdminVendors /> },
        { path: '/admin/users', element: <AdminUsers /> },
      ],
    }],
  },
]);

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <LiveUpdates />
          <Toaster position="top-center" toastOptions={{ style: { borderRadius: '12px', background: 'rgb(var(--card))', color: 'rgb(var(--foreground))', border: '1px solid rgb(var(--border))' } }} />
        </QueryClientProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
