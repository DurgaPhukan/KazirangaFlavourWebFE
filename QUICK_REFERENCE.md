# 🎯 QUICK REFERENCE CARD

## Project: Kaziranga Flavours - E-Commerce Frontend

---

## ⚡ Quick Start (2 minutes)

```bash
# 1. Navigate to project
cd KazirangaFlavoursFEWeb

# 2. Start development
npm run dev

# 3. Open browser
http://localhost:5173
```

---

## 📋 Essential Commands

```bash
npm run dev       # Development server (with hot reload)
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Check code quality
```

---

## 📚 Documentation Map

| Need | Read This |
|------|-----------|
| Project overview | README.md |
| Folder structure | STRUCTURE.md |
| How to do things | DEVELOPMENT.md |
| Code standards | CONTRIBUTING.md |
| What was setup | SETUP_SUMMARY.md |
| Visual overview | OVERVIEW.md |

---

## 🎨 Component Imports

```typescript
// Common components
import { Button, Input, Card, Alert, showAlert } from '@/components/common';

// Hooks
import { useAuth, useCart, useAsync, useFormInput } from '@/hooks';

// API
import { apiClient } from '@/api/client';
import { PRODUCT_ENDPOINTS } from '@/api/endpoints';

// Types
import type { Product, User, Order, Cart } from '@/types';

// Utils
import { cn, formatPrice, formatDate } from '@/utils/helpers';

// Validation
import { productSchema, type ProductFormData } from '@/utils/validators';

// Constants
import { ROUTES, PRODUCT_CATEGORIES } from '@/constants';
```

---

## 🔧 Common Tasks

### Creating a Component
```typescript
import React from 'react';
import { cn } from '@/utils/helpers';

interface MyComponentProps {
  title: string;
  className?: string;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, className }) => {
  return <div className={cn('base-styles', className)}>{title}</div>;
};

export default MyComponent;
```

### Using Redux Store
```typescript
import { useAuth, useCart } from '@/hooks';

const MyComponent = () => {
  const { user, isAuthenticated } = useAuth();
  const { items, totalPrice } = useCart();
  
  return <div>User: {user?.email}, Total: {totalPrice}</div>;
};
```

### Making API Calls
```typescript
import { apiClient } from '@/api/client';
import { PRODUCT_ENDPOINTS } from '@/api/endpoints';
import { showAlert } from '@/components/common';

const fetchProducts = async () => {
  try {
    const response = await apiClient.get(PRODUCT_ENDPOINTS.GET_ALL);
    console.log(response.data);
  } catch (error) {
    showAlert({ type: 'error', message: 'Failed to load' });
  }
};
```

### Form with Validation
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { productSchema } from '@/utils/validators';
import { Input, Button } from '@/components/common';

const MyForm = () => {
  const form = useForm({ resolver: zodResolver(productSchema) });

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Input
        {...form.register('name')}
        error={form.formState.errors.name?.message}
      />
      <Button type="submit">Submit</Button>
    </form>
  );
};
```

---

## 🗂️ Folder Structure Quick Map

```
src/
├── api/          → API client & endpoints
├── components/   → Reusable UI components
├── constants/    → Routes, categories, etc.
├── hooks/        → Custom React hooks
├── pages/        → Page components
├── store/        → Redux state
├── types/        → TypeScript interfaces
└── utils/        → Helpers & validators
```

---

## 🔌 Redux Hooks

```typescript
// Get auth state
const { user, token, isAuthenticated } = useAuth();

// Get cart state
const { items, totalPrice, totalItems } = useCart();

// Dispatch actions
const dispatch = useAppDispatch();
dispatch(setUser(userData));
dispatch(addToCart(cartItem));
```

---

## 🎨 Tailwind Styling

```typescript
// Basic usage
<button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
  Click me
</button>

// Conditional classes
<div className={cn('base', isActive && 'active-styles')} />

// Responsive
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  Content
</div>
```

---

## 📝 Form Validation

```typescript
// Define schema
const schema = z.object({
  email: z.string().email(),
  age: z.number().min(18),
});

// Get type
type FormData = z.infer<typeof schema>;

// Use in form
const form = useForm({ resolver: zodResolver(schema) });
```

---

## 🌐 API Integration

```typescript
// Get endpoint
import { PRODUCT_ENDPOINTS } from '@/api/endpoints';

// Make request
const response = await apiClient.get(
  PRODUCT_ENDPOINTS.GET_BY_ID('123')
);

// Handle response
if (response.status === 200) {
  console.log(response.data);
}
```

---

## 🎯 Component Props Pattern

```typescript
interface MyComponentProps {
  // Required props
  title: string;
  onClick: () => void;
  
  // Optional props
  className?: string;
  disabled?: boolean;
  
  // Specific type props
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
}

const MyComponent: React.FC<MyComponentProps> = ({
  title,
  onClick,
  className,
  disabled = false,
  variant = 'primary',
  size = 'md',
}) => {
  // Component code
};
```

---

## 💾 LocalStorage Usage

```typescript
import { useLocalStorage } from '@/hooks';

const [user, setUser, resetUser] = useLocalStorage('user', null);

// Get value
console.log(user);

// Set value
setUser(userData);

// Reset
resetUser();
```

---

## 🔄 Async Operations

```typescript
import { useAsync } from '@/hooks';

const fetchData = async () => {
  return await apiClient.get('/data');
};

const { status, data, error } = useAsync(fetchData);

if (status === 'pending') return <Loading />;
if (status === 'error') return <Error>{error?.message}</Error>;
if (status === 'success') return <Data data={data} />;
```

---

## 🚨 Error Handling

```typescript
import { showAlert } from '@/components/common';

// Success
showAlert({
  type: 'success',
  message: 'Operation completed!',
  duration: 3000,
});

// Error
showAlert({
  type: 'error',
  message: 'Something went wrong',
});

// Warning
showAlert({
  type: 'warning',
  message: 'Please confirm',
});

// Info
showAlert({
  type: 'info',
  message: 'This is an info message',
});
```

---

## 📱 Responsive Utilities

```typescript
import { useIsMobile, useWindowSize } from '@/hooks';

const MyComponent = () => {
  const isMobile = useIsMobile(768);
  const { width, height } = useWindowSize();
  
  return (
    <div>
      {isMobile ? <MobileView /> : <DesktopView />}
      Screen: {width}x{height}
    </div>
  );
};
```

---

## 🔑 Environment Variables

```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_APP_NAME=Kaziranga Flavours
VITE_APP_VERSION=1.0.0
VITE_ENABLE_ANALYTICS=true
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

---

## 📦 Key Dependencies

| Package | Use |
|---------|-----|
| React | UI framework |
| Redux Toolkit | State management |
| React Router | Routing |
| Axios | API calls |
| Tailwind CSS | Styling |
| Zod | Validation |
| React Hook Form | Forms |
| React Hot Toast | Notifications |

---

## 🚀 Deploy Checklist

- [ ] Update API URL in `.env.production`
- [ ] Run `npm run build`
- [ ] Check `dist/` folder
- [ ] Test with `npm run preview`
- [ ] Deploy `dist/` folder
- [ ] Test in production

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| Module not found | Check import path |
| Type error | Check TypeScript interface |
| Build fails | Clear node_modules, run npm install |
| Port 5173 in use | Change port in vite.config.ts |
| Slow build | Check large dependencies |

---

## 📖 File Paths

```
Key Files:
src/App.tsx           - Main app component
src/main.tsx          - Entry point
src/store/index.ts    - Redux store
src/api/client.ts     - API configuration
src/constants/index.ts - App constants
src/types/index.ts    - Type definitions
```

---

## ⏱️ Performance Tips

1. ✅ Use React.memo for expensive components
2. ✅ Use useCallback for event handlers
3. ✅ Implement code splitting with lazy()
4. ✅ Optimize images and assets
5. ✅ Monitor bundle size with Vite

---

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [TypeScript Docs](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [Vite](https://vitejs.dev)

---

**Print this card and keep it handy! 📋**

Happy coding! 🚀
