# 🤖 AI Coding Instructions for Kaziranga Flavours

## Purpose
These instructions help AI assistants (like Claude, ChatGPT, etc.) understand the project structure and coding standards for faster, better code generation.

---

## 🏗️ Project Architecture Overview

### Tech Stack
- **Framework**: React 19 with TypeScript (strict mode)
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 with custom theme system
- **State Management**: Redux Toolkit
- **Forms**: React Hook Form + Zod
- **API**: Axios with interceptors
- **Theme**: Custom CSS variables (light/dark mode)

### Project Structure
```
src/
├── api/              # API client & endpoints
├── components/       # React components (common, client, admin, vendor)
├── constants/        # App constants & configuration
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── store/           # Redux slices
├── types/           # TypeScript interfaces
├── utils/           # Helpers & validators
├── theme/           # Theme configuration
├── layout/          # Layout components
└── assets/          # Static files
```

---

> ⚠️ **Read `PROJECT_STATUS.md` first** — it is the current source of truth (architecture, progress, next steps). The theme section below was rewritten; older docs in this repo are stale.

## 🎨 Theme System Guidelines

- Single token system in `src/index.css` (RGB triplets mapped in `@theme inline`). Use semantic classes: `bg-background`, `bg-card`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `bg-primary text-primary-foreground`, `border-border`, `bg-accent`, `text-success|warning|destructive`.
- Palette: tea green `#1f4d3a` (primary), turmeric gold, warm cream background, terracotta accent. Dark mode = `.dark` class on `<html>`.
- Theme-independent brand surfaces (hero, footer, banners): `bg-brand`, `text-gold`, `bg-gold text-brand`. Do not use `bg-secondary`/`bg-primary-dark` for these (they change in dark mode).
- Headings use Fraunces (`font-display`, applied to h1–h3 automatically); body uses Inter.
- Tailwind 4: there is no `tailwind.config.js`; extend via `@theme` in `index.css`. Legacy `light-*`/`dark-*` classes are aliases only — don't add new usages.

---

## 💻 Coding Standards

### TypeScript Rules
```typescript
// ✅ DO: Always define types
interface ComponentProps {
  title: string;
  onClick?: () => void;
}

// ❌ DON'T: Use any type
const component: any = {};

// ✅ DO: Use type-only imports
import type { Product } from '@/types';
import { formatPrice } from '@/utils/helpers';

// ✅ DO: Define return types for functions
function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}
```

### React Component Rules
```typescript
// ✅ DO: Use functional components with proper typing
interface MyComponentProps {
  title: string;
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
