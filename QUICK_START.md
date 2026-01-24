# Quick Start Guide - Frontend API Integration

## 🚀 Getting Started

### Prerequisites
- Backend running on `http://localhost:3001`
- MongoDB Atlas connected with seeded data
- Node.js and npm installed

### Start the Application

```bash
# Terminal 1: Backend (if not running)
cd KazirangaFlavoursBE
npm run dev

# Terminal 2: Frontend
cd KazirangaFlavoursFEWeb
npm run dev
```

**Frontend URL:** http://localhost:5174  
**Backend URL:** http://localhost:3001

---

## 🔑 Test Credentials

Use the credentials from your backend seeded data:

```
Email: user@example.com
Password: <your-seeded-password>
```

Or register a new account at: http://localhost:5174/register

---

## 📚 API Services Available

### Import and Use

```typescript
// Authentication
import { authApi } from '@/services/api/authApi';
await authApi.login(email, password);
await authApi.register(userData);
const user = authApi.getStoredUser();
const isAuth = authApi.isAuthenticated();

// Products
import { productsApi } from '@/services/api/productsApi';
const products = await productsApi.getProducts(page, limit, filters);
const product = await productsApi.getProductById(id);
const featured = await productsApi.getFeaturedProducts(page, limit);

// Cart
import { cartApi } from '@/services/api/cartApi';
const cart = await cartApi.getCart();
await cartApi.addItem(productId, quantity);
await cartApi.updateItem(itemId, quantity);
await cartApi.removeItem(itemId);
await cartApi.clearCart();

// Orders
import { ordersApi } from '@/services/api/ordersApi';
const orders = await ordersApi.getUserOrders('', page, limit);
const order = await ordersApi.getOrderById(orderId);
await ordersApi.createOrder(orderData);
await ordersApi.cancelOrder(orderId);

// User
import { userApi } from '@/services/api/userApi';
const profile = await userApi.getProfile();
await userApi.updateProfile(data);
const addresses = await userApi.getAddresses();
const wishlist = await userApi.getWishlist();

// Categories
import { categoryApi } from '@/services/api/categoryApi';
const categories = await categoryApi.getCategories(page, limit);

// Vendor
import { vendorApi } from '@/services/api/vendorApi';
const dashboard = await vendorApi.getDashboard();
const products = await vendorApi.getProducts(page, limit);

// Admin
import { adminApi } from '@/services/api/adminApi';
const dashboard = await adminApi.getDashboard();
const users = await adminApi.getUsers(page, limit);
```

---

## 🔄 Common Patterns

### Fetching Data in Components

```typescript
import { useState, useEffect } from 'react';
import { productsApi } from '@/services/api/productsApi';
import { Loader } from '@/components/common';

function MyComponent() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await productsApi.getProducts(1, 10);
        setData(response.data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) return <Loader />;
  
  return (
    <div>
      {data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
```

### Handling Form Submissions

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    await cartApi.addItem(productId, quantity);
    alert('Added to cart!');
  } catch (error) {
    console.error('Error:', error);
    alert('Failed to add to cart');
  }
};
```

### Protected Routes

```typescript
import { authApi } from '@/services/api/authApi';
import { Navigate } from 'react-router-dom';

function ProtectedPage() {
  if (!authApi.isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  
  return <div>Protected Content</div>;
}
```

---

## 🎨 UI Components with API

### Product Card Example

```typescript
import { cartApi } from '@/services/api/cartApi';
import { userApi } from '@/services/api/userApi';

function ProductCard({ product }) {
  const handleAddToCart = async () => {
    try {
      await cartApi.addItem(product.id, 1);
      alert('Added to cart!');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleAddToWishlist = async () => {
    try {
      await userApi.addToWishlist(product.id);
      alert('Added to wishlist!');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div>
      <img src={product.images[0]} alt={product.name} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
      <button onClick={handleAddToWishlist}>Add to Wishlist</button>
    </div>
  );
}
```

---

## 🔍 Filtering & Search

### Product Filters Example

```typescript
const [filters, setFilters] = useState({
  search: '',
  category: '',
  minPrice: undefined,
  maxPrice: undefined,
  minRating: undefined,
  sortBy: 'createdAt',
  sortOrder: 'desc'
});

const fetchProducts = async () => {
  const response = await productsApi.getProducts(
    currentPage,
    itemsPerPage,
    filters
  );
  setProducts(response.data);
  setTotalPages(response.totalPages);
};

// Update filters
const handleSearchChange = (search: string) => {
  setFilters(prev => ({ ...prev, search }));
};

const handleCategoryChange = (category: string) => {
  setFilters(prev => ({ ...prev, category }));
};
```

---

## 🛒 Cart Management

### Cart Operations

```typescript
// Get cart
const cart = await cartApi.getCart();
console.log(cart.items, cart.total, cart.itemCount);

// Add item
await cartApi.addItem(productId, 2); // Add 2 items

// Update quantity
await cartApi.updateItem(itemId, 5); // Update to 5 items

// Remove item
await cartApi.removeItem(itemId);

// Clear all
await cartApi.clearCart();
```

---

## 📦 Order Flow

### Complete Order Process

```typescript
// 1. Create order
const orderData = {
  shippingAddress: {
    fullName: 'John Doe',
    phoneNumber: '+91 9876543210',
    addressLine1: '123 Main St',
    city: 'Guwahati',
    state: 'Assam',
    pincode: '781001'
  },
  paymentMethod: 'cod',
  couponCode: 'SAVE10'
};

const order = await ordersApi.createOrder(orderData);

// 2. View order
const orderDetails = await ordersApi.getOrderById(order.id);

// 3. Cancel if needed
await ordersApi.cancelOrder(order.id);
```

---

## 👤 User Profile Management

### Profile & Address Operations

```typescript
// Get profile
const profile = await userApi.getProfile();

// Update profile
await userApi.updateProfile({
  firstName: 'John',
  lastName: 'Doe',
  phoneNumber: '+91 9876543210'
});

// Get addresses
const addresses = await userApi.getAddresses();

// Add address
await userApi.addAddress({
  label: 'Home',
  fullName: 'John Doe',
  phoneNumber: '+91 9876543210',
  addressLine1: '123 Main St',
  city: 'Guwahati',
  state: 'Assam',
  pincode: '781001',
  isDefault: true
});

// Update address
await userApi.updateAddress(addressId, updatedData);

// Delete address
await userApi.deleteAddress(addressId);
```

---

## 💝 Wishlist Management

```typescript
// Get wishlist
const wishlistItems = await userApi.getWishlist();

// Add to wishlist
await userApi.addToWishlist(productId);

// Remove from wishlist
await userApi.removeFromWishlist(productId);
```

---

## 🏪 Vendor Operations

### Vendor Dashboard

```typescript
// Get dashboard stats
const dashboard = await vendorApi.getDashboard();
console.log(dashboard.totalRevenue, dashboard.totalOrders);

// Get vendor products
const products = await vendorApi.getProducts(1, 20);

// Get vendor orders
const orders = await vendorApi.getOrders(1, 20, { status: 'pending' });

// Update inventory
await vendorApi.updateInventory(productId, 50); // Set stock to 50

// Get analytics
const analytics = await vendorApi.getAnalytics();
```

---

## 👑 Admin Operations

### Admin Dashboard

```typescript
// Get platform dashboard
const dashboard = await adminApi.getDashboard();

// Get users
const users = await adminApi.getUsers(1, 20);

// Get vendors
const vendors = await adminApi.getVendors(1, 20);

// Verify vendor
await adminApi.verifyVendor(vendorId);

// Get all products
const products = await adminApi.getProducts(1, 50);

// Toggle product status
await adminApi.toggleProductStatus(productId);

// Get analytics
const analytics = await adminApi.getAnalytics();
```

---

## 🗂️ Category Management

```typescript
// Get categories
const categories = await categoryApi.getCategories(1, 50);

// Get category details
const category = await categoryApi.getCategoryById(categoryId);

// Create category (admin only)
await categoryApi.createCategory({
  name: 'Traditional Wear',
  slug: 'traditional-wear',
  description: 'Authentic traditional clothing',
  image: 'https://example.com/image.jpg'
});

// Update category (admin only)
await categoryApi.updateCategory(categoryId, {
  name: 'Updated Name'
});

// Delete category (admin only)
await categoryApi.deleteCategory(categoryId);
```

---

## 🔐 Authentication Flow

### Login

```typescript
const { token, user } = await authApi.login('user@example.com', 'password');
// Token automatically stored in localStorage
// User stored in localStorage
```

### Register

```typescript
const { token, user } = await authApi.register({
  firstName: 'John',
  lastName: 'Doe',
  email: 'john@example.com',
  password: 'password123',
  phoneNumber: '+91 9876543210',
  role: 'customer' // or 'vendor'
});
```

### Logout

```typescript
await authApi.logout();
// Clears localStorage and redirects
```

### Check Authentication

```typescript
if (authApi.isAuthenticated()) {
  const user = authApi.getStoredUser();
  console.log('Logged in as:', user.email);
}
```

---

## 🛠️ Troubleshooting

### API Not Responding
- Check backend is running on port 3001
- Verify MongoDB connection
- Check browser console for CORS errors

### 401 Unauthorized
- Token may have expired
- Try logging in again
- Check JWT expiry settings

### Data Not Loading
- Check network tab in browser dev tools
- Verify API endpoint URLs
- Check for JavaScript errors in console

### TypeScript Errors
- Run `npm run build` to see all errors
- Most `unknown` type warnings are non-blocking
- Focus on runtime errors first

---

## 📞 Quick Help

### Check Backend Status
```bash
curl http://localhost:3001/api/health
```

### Check Frontend Build
```bash
npm run build
```

### View All Routes
Check `src/routes/index.tsx` for all available routes

### View All Endpoints
Check `src/api/endpoints.ts` for all API endpoints

---

## ✅ Testing Checklist

- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can browse products
- [ ] Can search products
- [ ] Can filter products
- [ ] Can add to cart
- [ ] Can view cart
- [ ] Can place order
- [ ] Can view orders
- [ ] Can update profile
- [ ] Can add/edit addresses
- [ ] Can add/remove wishlist items

---

**Need Help?** Check the full documentation in:
- `FE_API_INTEGRATION_SUMMARY.md`
- `INTEGRATION_COMPLETE.md`
