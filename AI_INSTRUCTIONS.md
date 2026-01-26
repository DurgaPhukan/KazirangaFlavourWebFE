# 🤖 AI Coding Instructions for Kaziranga Flavours Frontend

## Purpose
These instructions help AI assistants (like Claude, ChatGPT, GitHub Copilot) understand the project structure, architecture, and coding standards for faster, more accurate code generation.

---

## 🏗️ Project Architecture Overview

### Tech Stack
- **Framework**: React 19 with TypeScript (strict mode)
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 with custom theme system + shadcn/ui components
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod validation
- **API Client**: Axios with interceptors
- **Charts**: Chart.js 4 + react-chartjs-2
- **Icons**: Lucide React + React Icons
- **Theme**: Custom CSS variables (light/dark mode)

### Project Structure
```
src/
├── api/                    # API client & endpoint definitions
│   ├── client.ts          # Axios instance with interceptors
│   └── endpoints.ts       # All API endpoint URLs
├── components/            # React components
│   ├── common/           # Shared components (Button, Input, Loader, NotificationBell, etc.)
│   ├── ui/               # shadcn/ui components (Card, Dialog, Badge, etc.)
│   ├── admin/            # Admin-specific components
│   ├── vendor/           # Vendor-specific components
│   └── client/           # Customer-specific components
├── constants/            # App constants & configuration
│   ├── index.ts          # Routes, API URLs
│   └── dummyData.ts      # Mock data for development
├── hooks/                # Custom React hooks
│   ├── useAuth.ts        # Authentication hook
│   ├── useCart.ts        # Shopping cart hook
│   ├── useTheme.ts       # Theme management
│   ├── useDebounce.ts    # Debounce hook
│   └── useLazyImage.ts   # Image lazy loading
├── layout/               # Layout components
│   ├── Header.tsx        # Client header
│   ├── AdminHeader.tsx   # Admin header with NotificationBell
│   ├── VendorHeader.tsx  # Vendor header with NotificationBell
│   ├── Footer.tsx        # Footer component
│   └── *Layout.tsx       # Layout wrappers
├── pages/                # Page components
│   ├── admin/            # Admin dashboard pages
│   ├── vendor/           # Vendor dashboard pages
│   ├── client/           # Customer-facing pages
│   └── auth/             # Login, Register pages
├── routes/               # Route configuration
│   └── index.tsx         # All route definitions
├── services/             # API service layer
│   └── api/              # API methods (adminApi, vendorApi, notificationApi, etc.)
├── store/                # Redux store
│   ├── index.ts          # Store configuration
│   └── slices/           # Redux slices (auth, cart, wishlist, theme)
├── theme/                # Theme configuration
│   ├── colors.ts         # Color definitions
│   └── theme.css         # CSS variables
├── types/                # TypeScript interfaces
│   └── index.ts          # All type definitions
├── utils/                # Utility functions
│   ├── helpers.ts        # Helper functions (formatPrice, cn, etc.)
│   └── validators.ts     # Zod validation schemas
└── lib/                  # Third-party lib configurations
    └── utils.ts          # shadcn/ui utils
```

---

## 🎨 Theme System Guidelines

### Color Palette (Use These Exact Values)
**Primary Colors**
- Primary: `#285570` (Elegant Teal/Blue) - Main brand color
- Primary Light: `#4a7a99` (Lighter Teal)
- Primary Dark: `#1a3a52` (Darker Teal)
- Gold: `#d4af37` - Accent for premium features

**Semantic Colors**
- Success: `#16a34a` (Green) - Successful actions, delivered status
- Warning: `#ea580c` (Orange) - Warnings, pending status
- Error: `#dc2626` (Red) - Errors, cancelled status
- Info: `#285570` (Primary) - Informational messages

**Neutral Colors (Light Mode)**
- Background: `#fafafa`
- Surface: `#ffffff`
- Border: `#e5e7eb`
- Text Primary: `#111827`
- Text Secondary: `#6b7280`

**Dark Mode Colors**
- Dark Background: `#0f172a`
- Dark Surface: `#1e293b`
- Dark Border: `#334155`
- Dark Text: `#f1f5f9`
- Dark Text Secondary: `#cbd5e1`

### Using Theme Colors
```tsx
// ✅ DO: Use Tailwind utility classes
<div className="bg-primary text-white hover:bg-primary/90">
  Primary Button
</div>

// ✅ DO: Support dark mode
<div className="bg-white dark:bg-dark-surface text-gray-900 dark:text-gray-100">
  Content
</div>

// ✅ DO: Use semantic colors
<Badge className="bg-success">Delivered</Badge>
<Badge className="bg-warning">Pending</Badge>
<Badge className="bg-error">Cancelled</Badge>

// ❌ DON'T: Use hardcoded hex colors
<div style={{ color: '#285570' }}>Bad</div>
```

---

## 💻 Coding Standards & Best Practices

### TypeScript Rules
```typescript
// ✅ DO: Always define types explicitly
interface UserProps {
  user: {
    id: string;
    name: string;
    email: string;
  };
  onUpdate: (user: User) => void;
}

// ✅ DO: Use type-only imports when possible
import type { Product, Order } from '@/types';
import { formatPrice } from '@/utils/helpers';

// ✅ DO: Define return types for functions
function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// ❌ DON'T: Use any type
const data: any = {}; // Bad

// ❌ DON'T: Skip return types
function getData() { // Bad - return type is implicit
  return { data: [] };
}
```

### React Component Best Practices
```typescript
// ✅ DO: Use functional components with proper typing
interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
  className?: string;
}

export default function ProductCard({ product, onAddToCart, className }: ProductCardProps) {
  const handleClick = () => {
    onAddToCart(product._id);
  };

  return (
    <div className={cn('rounded-lg border p-4', className)}>
      <h3>{product.name}</h3>
      <Button onClick={handleClick}>Add to Cart</Button>
    </div>
  );
}

// ✅ DO: Use destructuring for props and hooks
const { user, isAuthenticated } = useAuth();
const { items, totalPrice } = useCart();

// ✅ DO: Keep components small and focused (< 300 lines)
// If a component grows too large, split it into smaller components

// ❌ DON'T: Use class components
class OldComponent extends React.Component {} // Bad

// ❌ DON'T: Directly mutate state
items.push(newItem); // Bad
setItems([...items, newItem]); // Good
```

### File Naming Conventions
```
Components: PascalCase          → ProductCard.tsx, NotificationBell.tsx
Pages: PascalCase               → Dashboard.tsx, Analytics.tsx
Hooks: camelCase with "use"     → useAuth.ts, useNotifications.ts
Utils: camelCase                → helpers.ts, validators.ts
Types/Interfaces: PascalCase    → types/index.ts
API Services: camelCase         → adminApi.ts, notificationApi.ts
Redux Slices: camelCase         → authSlice.ts, cartSlice.ts
```

---

## 🎯 Common Development Patterns

### 1. Creating a Page Component
```typescript
import { useState, useEffect } from 'react';
import { Loader } from '@/components/common';
import { adminApi } from '@/services/api/adminApi';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await adminApi.getDashboard();
        setData(response);
      } catch (error) {
        console.error('Error fetching dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <Card>
        <CardHeader>
          <CardTitle>Stats</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Content here */}
        </CardContent>
      </Card>
    </div>
  );
}
```

### 2. Making API Calls
```typescript
import { adminApi } from '@/services/api/adminApi';

// ✅ DO: Use try-catch for error handling
const handleSubmit = async (data: FormData) => {
  try {
    await adminApi.updateUser(userId, data);
    alert('User updated successfully!');
  } catch (error: any) {
    console.error('Error:', error);
    alert(error?.response?.data?.message || 'Failed to update user');
  }
};

// ✅ DO: Handle loading states
const [isLoading, setIsLoading] = useState(false);

const fetchData = async () => {
  setIsLoading(true);
  try {
    const data = await adminApi.getData();
    setData(data);
  } catch (error) {
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};
```

### 3. Using Redux Store
```typescript
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '@/store';
import { logout } from '@/store/slices/authSlice';
import { addToCart } from '@/store/slices/cartSlice';

const MyComponent = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart({
      productId: product._id,
      quantity: 1,
      price: product.price,
      name: product.name,
    }));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return <div>{user?.name}</div>;
};
```

### 4. Form Handling with Validation
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  price: z.number().positive('Price must be positive'),
});

type FormData = z.infer<typeof formSchema>;

export default function ProductForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      price: 0,
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      // API call here
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Input
        {...form.register('name')}
        label="Name"
        error={form.formState.errors.name?.message}
      />
      <Input
        {...form.register('email')}
        type="email"
        label="Email"
        error={form.formState.errors.email?.message}
      />
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

### 5. Using shadcn/ui Components
```typescript
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

// ✅ Example usage
<Card>
  <CardHeader>
    <CardTitle>Order Details</CardTitle>
  </CardHeader>
  <CardContent>
    <Badge className="bg-success">Delivered</Badge>
  </CardContent>
</Card>

<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm Action</DialogTitle>
    </DialogHeader>
    <p>Are you sure?</p>
    <Button onClick={handleConfirm}>Confirm</Button>
  </DialogContent>
</Dialog>
```

---

## 🔐 Authentication & Authorization

### Role-Based Access
```typescript
// User roles: 'customer' | 'vendor' | 'admin'

// In pages
import { ProtectedRoute } from '@/components/common';

<Route
  path="/admin/*"
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminLayout />
    </ProtectedRoute>
  }
/>

// In components
const { user, isAuthenticated } = useAuth();

if (user?.role === 'admin') {
  // Show admin features
}
```

### Auth Flow
1. Login → JWT token stored in localStorage
2. Token included in API requests via Axios interceptor
3. Refresh token on 401 errors
4. Logout → Clear token and redirect

---

## 🔔 Notification System

### Using Notifications
```typescript
import { NotificationBell } from '@/components/common';

// In headers
<Header>
  <NotificationBell /> {/* Automatically polls for new notifications */}
</Header>

// Notification types: order, payment, promotion, system, review, vendor
// Notifications auto-navigate to actionUrl when clicked
```

---

## 📊 Data Visualization (Chart.js)

### Creating Charts
```typescript
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

// Use in component
<Line
  data={{
    labels: ['Jan', 'Feb', 'Mar'],
    datasets: [{
      label: 'Revenue',
      data: [12000, 19000, 15000],
      borderColor: '#285570',
      backgroundColor: 'rgba(40, 85, 112, 0.1)',
    }],
  }}
  options={{
    responsive: true,
    plugins: {
      legend: { position: 'top' },
    },
  }}
/>
```

---

## 🛠️ Utility Functions

### Common Utilities (src/utils/helpers.ts)
```typescript
// Format price
formatPrice(1000); // "₹1,000"

// Combine class names
cn('base-class', condition && 'conditional-class', className);

// Format date
formatDate(new Date()); // "Jan 25, 2026"

// Truncate text
truncateText('Long text...', 50); // "Long text..."
```

---

## 🎨 Styling Guidelines

### Tailwind Classes
```tsx
// ✅ DO: Use utility classes
<div className="flex items-center gap-4 p-6 rounded-lg shadow-md bg-white hover:shadow-lg transition-shadow">

// ✅ DO: Use responsive prefixes
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

// ✅ DO: Group related classes
<Button className="
  px-4 py-2 rounded-lg
  bg-primary text-white
  hover:bg-primary/90
  disabled:opacity-50 disabled:cursor-not-allowed
  transition-all duration-200
">

// ❌ DON'T: Use inline styles unless absolutely necessary
<div style={{ color: 'red' }}> {/* Avoid */}
```

---

## 📁 Project-Specific Information

### Available Routes
- **Customer**: /, /products, /cart, /orders, /profile
- **Vendor**: /vendor/dashboard, /vendor/products, /vendor/orders, /vendor/analytics
- **Admin**: /admin/dashboard, /admin/users, /admin/vendors, /admin/orders, /admin/products, /admin/categories

### API Endpoints Location
All API endpoints are defined in `src/api/endpoints.ts`:
- AUTH_ENDPOINTS
- PRODUCT_ENDPOINTS
- CART_ENDPOINTS
- ORDER_ENDPOINTS
- USER_ENDPOINTS
- VENDOR_ENDPOINTS
- ADMIN_ENDPOINTS
- CATEGORY_ENDPOINTS
- NOTIFICATION_ENDPOINTS

### Available Hooks
- `useAuth()` - Authentication state
- `useCart()` - Shopping cart
- `useTheme()` - Theme switching
- `useDebounce()` - Debounce values
- `useLazyImage()` - Lazy load images

---

## ⚡ Performance Best Practices

```typescript
// ✅ DO: Use lazy loading for routes
const Dashboard = lazy(() => import('@/pages/admin/Dashboard'));

// ✅ DO: Memoize expensive calculations
const total = useMemo(() => 
  items.reduce((sum, item) => sum + item.price, 0),
  [items]
);

// ✅ DO: Debounce search inputs
const debouncedSearch = useDebounce(searchTerm, 500);

// ✅ DO: Use pagination for large lists
const [page, setPage] = useState(1);
const { data } = await api.getProducts({ page, limit: 20 });
```

---

## 🐛 Error Handling

```typescript
// ✅ DO: Handle errors gracefully
try {
  await api.updateOrder(id, data);
  alert('Success!');
} catch (error: any) {
  console.error('Error updating order:', error);
  alert(error?.response?.data?.message || 'Something went wrong');
}

// ✅ DO: Use error boundaries for component errors
<ErrorBoundary>
  <MyComponent />
</ErrorBoundary>
```

---

## 📝 Code Review Checklist

Before committing code, ensure:
- [ ] All TypeScript types are properly defined
- [ ] Components are properly typed with interfaces
- [ ] Error handling is implemented
- [ ] Loading states are handled
- [ ] Dark mode is supported (use dark: prefix)
- [ ] Responsive design is implemented (use sm:, md:, lg: prefixes)
- [ ] No console.log statements (use console.error for errors)
- [ ] File naming conventions are followed
- [ ] Components are under 300 lines
- [ ] API calls use try-catch
- [ ] Forms have validation
- [ ] Accessibility attributes are included (aria-label, alt tags)

---

## 🚀 Quick Reference

### Adding a New Page
1. Create component in `src/pages/<role>/`
2. Add route in `src/routes/index.tsx`
3. Create API service if needed in `src/services/api/`
4. Add types to `src/types/index.ts`
5. Test with different roles

### Adding a New Feature
1. Define TypeScript interfaces
2. Create API endpoints in `endpoints.ts`
3. Create API service methods
4. Create UI components
5. Connect to Redux if state needed
6. Add error handling and loading states

### Common Issues
- **Import errors**: Use `@/` alias for src imports
- **Type errors**: Check `src/types/index.ts` for definitions
- **API errors**: Check `src/api/client.ts` interceptors
- **Style not applying**: Check Tailwind config and theme.css

---

## 💡 Pro Tips

1. **Use the cn() utility** from `@/lib/utils` for conditional classes
2. **Check existing components** in `src/components/ui/` before creating new ones
3. **Follow the pattern** of existing pages when creating new ones
4. **Use NotificationBell** for real-time updates (already integrated)
5. **Leverage shadcn/ui components** - they're pre-styled and accessible
6. **Check NOTIFICATION_SYSTEM.md** for notification implementation details

---

**Last Updated**: January 25, 2026
**Version**: 2.0.0
  className?: string;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, className }) => {
  return <div className={cn('base', className)}>{title}</div>;
};

export default MyComponent;

// ✅ DO: Use destructuring
const { user, isAuthenticated } = useAuth();

// ❌ DON'T: Use class components
class OldComponent extends React.Component {}
```

### File Naming Convention
```
Components: PascalCase        → Button.tsx, ProductCard.tsx
Pages: PascalCase             → Home.tsx, Dashboard.tsx
Hooks: camelCase, use prefix  → useAuth.ts, useCart.ts
Utils: camelCase              → helpers.ts, validators.ts
Types/Interfaces: PascalCase  → types/index.ts
Slices: camelCase             → authSlice.ts, cartSlice.ts
```

### Component Size Guidelines
- Components: < 300 lines
- Pages: < 500 lines
- Hooks: < 200 lines
- Utils: < 200 lines

---

## 🎯 Common Patterns

### 1. Creating a Styled Component
```typescript
import { cn } from '@/utils/helpers';
import '@/theme/theme.css';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={cn(
      'bg-surface text-on-surface rounded-lg shadow-md p-6 transition-all duration-300',
      'dark:bg-dark-surface dark:text-dark-on-surface',
      className
    )}>
      {children}
    </div>
  );
};

export default Card;
```

### 2. Using Theme Colors
```typescript
// Option 1: Using CSS variables
<div className="bg-primary text-on-primary">
  Primary colored content
</div>

// Option 2: Using Tailwind config
<button className="bg-primary-600 hover:bg-primary-700 text-white">
  Button
</button>

// Option 3: Accessing via hook
const { colors } = useTheme();
<div style={{ color: colors.primary }} />
```

### 3. Adding Dark Mode Support
```typescript
// Use data-theme attribute
<div className="text-on-surface dark:text-dark-on-surface">
  This text changes in dark mode
</div>

// Or use CSS variables
<div style={{ color: 'var(--color-text)' }}>
  Text using CSS variable (automatically switches)
</div>
```

### 4. Form with Validation
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { productSchema } from '@/utils/validators';
import { Input, Button } from '@/components/common';
import { showAlert } from '@/components/common/Alert';

const ProductForm = () => {
  const form = useForm({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = async (data: ProductFormData) => {
    try {
      await apiClient.post(PRODUCT_ENDPOINTS.CREATE, data);
      showAlert({ type: 'success', message: 'Product created!' });
    } catch (error) {
      showAlert({ type: 'error', message: 'Failed to create product' });
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <Input
        {...form.register('name')}
        label="Product Name"
        error={form.formState.errors.name?.message}
      />
      <Button type="submit">Create Product</Button>
    </form>
  );
};
```

### 5. Using Redux Store
```typescript
import { useAuth, useCart } from '@/hooks';
import { useAppDispatch } from '@/hooks';
import { setUser, addToCart } from '@/store/slices';

const MyComponent = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAuth();
  const { items, totalPrice } = useCart();

  const handleAddToCart = (product: Product) => {
    dispatch(addToCart({
      productId: product.id,
      quantity: 1,
      price: product.price,
      product,
    }));
  };

  return <div>Cart: {totalPrice}</div>;
};
```

### 6. API Integration
```typescript
import { apiClient } from '@/api/client';
import { PRODUCT_ENDPOINTS } from '@/api/endpoints';
import { showAlert } from '@/components/common/Alert';

const fetchProducts = async () => {
  try {
    const response = await apiClient.get(PRODUCT_ENDPOINTS.GET_ALL);
    return response.data;
  } catch (error) {
    showAlert({
      type: 'error',
      message: error instanceof Error ? error.message : 'Failed to load',
    });
    throw error;
  }
};
```

---

## 🚫 Code Anti-Patterns (DON'T DO)

```typescript
// ❌ DON'T: Use any type
const data: any = response;

// ❌ DON'T: Missing error handling
const data = await fetch('/api/data');

// ❌ DON'T: Direct DOM manipulation
document.getElementById('myId').textContent = 'text';

// ❌ DON'T: Inline styles (use classNames instead)
<div style={{ color: 'red' }}>Text</div>

// ❌ DON'T: Console.log in production
console.log('debugging');

// ❌ DON'T: Magic numbers
setTimeout(() => {}, 5000); // What does 5000 mean?

// ❌ DON'T: Comments stating the obvious
// Increment counter
counter++;

// ❌ DON'T: Nested ternaries
condition1 ? value1 : condition2 ? value2 : value3;
```

---

## 📋 Pre-Commit Checklist

Before committing code, verify:
- [ ] TypeScript compiles without errors
- [ ] ESLint passes: `npm run lint`
- [ ] Component is under 300 lines
- [ ] All types are defined
- [ ] Error handling is implemented
- [ ] Props are documented
- [ ] No console.log statements
- [ ] Dark mode compatible
- [ ] Mobile responsive (if UI)
- [ ] Follows naming conventions

---

## 🔍 Code Review Checklist

When reviewing AI-generated code, check:

### Types & Safety
- [ ] All `any` types removed
- [ ] Props properly typed
- [ ] Return types specified
- [ ] Type-only imports used

### React Best Practices
- [ ] Functional components used
- [ ] Hooks rules followed
- [ ] No unnecessary re-renders
- [ ] Props validation present

### Styling
- [ ] Uses Tailwind classes
- [ ] Uses theme colors
- [ ] Dark mode supported
- [ ] No inline styles

### Error Handling
- [ ] Try-catch blocks present
- [ ] User-friendly messages
- [ ] Toast notifications shown
- [ ] Null checks added

### Code Quality
- [ ] DRY principle followed
- [ ] Functions under 50 lines
- [ ] Clear variable names
- [ ] No hardcoded values

---

## 🎨 Tailwind Classes Quick Reference

### Theme Colors in Tailwind
```
Primary: bg-primary, text-primary, border-primary
Secondary: bg-secondary, text-secondary
Surface: bg-surface, text-on-surface
Accent: bg-accent-yellow, text-accent-yellow
Dark Mode: dark:bg-dark-surface, dark:text-dark-text
```

### Responsive Prefixes
```
Mobile: default
Tablet: md:
Desktop: lg:
Extra Large: xl:
```

### Common Patterns
```typescript
// Container with padding
<div className="px-4 md:px-6 lg:px-8 py-4 md:py-6" />

// Grid layout
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" />

// Flex spacing
<div className="flex items-center justify-between gap-4" />

// Responsive text
<h1 className="text-2xl md:text-3xl lg:text-4xl" />
```

---

## 📦 Useful Import Paths

```typescript
// Components
import { Button, Input, Card, Alert } from '@/components/common';

// Hooks
import { useAuth, useCart, useAsync, useFormInput } from '@/hooks';

// API
import { apiClient } from '@/api/client';
import { PRODUCT_ENDPOINTS, USER_ENDPOINTS } from '@/api/endpoints';

// Store
import { useAppDispatch, useAppSelector } from '@/hooks';
import { setUser, logout } from '@/store/slices/authSlice';

// Types
import type { Product, User, Order, Cart } from '@/types';

// Utils
import { cn, formatPrice, formatDate } from '@/utils/helpers';
import { productSchema, type ProductFormData } from '@/utils/validators';

// Constants
import { ROUTES, PRODUCT_CATEGORIES, STORAGE_KEYS } from '@/constants';

// Theme
import { useTheme } from '@/hooks/useTheme';
```

---

## ✅ Verification Commands

```bash
# Type checking
npm run build

# Linting
npm run lint

# Development
npm run dev

# Production build
npm run build
```

---

## 🎯 Writing Prompts for AI Assistants

### Effective Prompts
```
"Create a Product Card component that:
- Takes a Product type as prop
- Shows image, name, price, and rating
- Includes add to cart button
- Supports dark mode
- Uses primary theme color for CTA
- Is fully typed with TypeScript"
```

### Less Effective Prompts
```
"Make a product card"
```

---

## 📚 Key Documentation Files

- **README.md** - Project overview
- **STRUCTURE.md** - Architecture details
- **DEVELOPMENT.md** - Common tasks
- **QUICK_REFERENCE.md** - Code examples
- **src/types/index.ts** - Type definitions
- **src/constants/index.ts** - Constants
- **src/api/endpoints.ts** - API routes

---

## 🔧 Environment Variables

### Development (.env)
```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_APP_NAME=Kaziranga Flavours
VITE_ENABLE_ANALYTICS=false
```

### Production (.env.production)
```env
VITE_API_BASE_URL=https://api.kazirangaflavours.com
VITE_APP_NAME=Kaziranga Flavours
VITE_ENABLE_ANALYTICS=true
```

---

## 🚀 Performance Tips

1. **Code Splitting**: Use lazy routes with React.lazy()
2. **Image Optimization**: Use next-gen formats (WebP)
3. **Bundle Analysis**: Monitor with Vite visualization
4. **Memoization**: Use React.memo for expensive components
5. **Lazy Loading**: Implement intersection observer for images

---

## 📞 AI Coding Best Practices

### When asking AI to generate code:

1. **Be Specific**
   - Include component purpose
   - Specify required props
   - Mention styling requirements
   - Ask for error handling

2. **Reference Standards**
   - "Follow the pattern in [existing file]"
   - "Use the Button component from src/components/common"
   - "Make it consistent with other pages"

3. **Include Context**
   - Relevant type definitions
   - Connected API endpoints
   - Related components
   - State management needs

4. **Request Testing**
   - "Include error states"
   - "Add loading indicators"
   - "Handle null values"
   - "Support dark mode"

### Example Good Prompt:
```
"Create a ProductCard component following these requirements:
- Props: product (Product type from src/types)
- Show: image, name, price, rating, add to cart button
- Styling: Use theme colors, dark mode support, responsive
- Interactions: Add hover effects, show loading on add to cart
- Error: Handle missing images, show toast notifications
- Pattern: Similar to existing BrandCard in src/components/client"
```

---

## ✨ Final Notes

- Always run `npm run lint` and `npm run build` before committing
- Test dark mode by checking all components
- Use the theme system for all colors - no hardcoding
- Keep components small and focused
- Write meaningful commit messages
- Reference existing code patterns

---

**Last Updated**: January 23, 2026
**Version**: 1.0.0
**Framework**: React 19 + TypeScript + Tailwind CSS 4
