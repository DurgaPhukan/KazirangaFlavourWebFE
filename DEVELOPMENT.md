# Development Guidelines

## Project Overview

Kaziranga Flavours is a professional, multi-role e-commerce platform built with React 19, TypeScript, and Tailwind CSS. The architecture supports three distinct user interfaces: Customer Portal, Vendor Portal, and Admin Dashboard.

## Quick Reference

### Essential URLs
- Dev Server: `http://localhost:5173`
- API Base: `http://localhost:3001/api` (configured in `.env`)

### Key NPM Scripts
```bash
npm run dev       # Start development server
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Project Structure Quick Links
- Components: `src/components/` (common, client, admin, vendor)
- Pages: `src/pages/` (client, admin, vendor)
- Redux Store: `src/store/`
- API Setup: `src/api/`
- Custom Hooks: `src/hooks/`
- Type Definitions: `src/types/`
- Utilities: `src/utils/`
- Constants: `src/constants/`

## Common Development Tasks

### Creating a New Page

1. Create file in `src/pages/{section}/`
```typescript
import { FC } from 'react';

interface MyPageProps {}

const MyPage: FC<MyPageProps> = () => {
  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-bold">My Page</h1>
    </div>
  );
};

export default MyPage;
```

2. Add route in `src/App.tsx`
```typescript
<Route path="/my-page" element={<MyPage />} />
```

3. Add route constant in `src/constants/index.ts`
```typescript
export const ROUTES = {
  MY_PAGE: '/my-page',
};
```

### Creating a New Component

1. Create component in `src/components/{section}/`
```typescript
import React from 'react';
import { cn } from '../../utils/helpers';

interface MyComponentProps {
  title: string;
  onClick?: () => void;
  className?: string;
}

const MyComponent: React.FC<MyComponentProps> = ({
  title,
  onClick,
  className,
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700',
        className
      )}
    >
      {title}
    </button>
  );
};

export default MyComponent;
```

2. Export from section index
```typescript
// src/components/client/index.ts
export { default as MyComponent } from './MyComponent';
```

### Adding State to Redux

1. Create/update slice in `src/store/slices/`
```typescript
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface MyState {
  data: string[];
  loading: boolean;
}

const initialState: MyState = {
  data: [],
  loading: false,
};

export const mySlice = createSlice({
  name: 'my',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setData: (state, action: PayloadAction<string[]>) => {
      state.data = action.payload;
    },
  },
});

export const { setLoading, setData } = mySlice.actions;
export default mySlice.reducer;
```

2. Add to store in `src/store/index.ts`
```typescript
import myReducer from './slices/mySlice';

export const store = configureStore({
  reducer: {
    // ...existing reducers
    my: myReducer,
  },
});
```

3. Use in component
```typescript
import { useAppDispatch, useAppSelector } from '../hooks';
import { setData } from '../store/slices/mySlice';

const MyComponent = () => {
  const dispatch = useAppDispatch();
  const { data } = useAppSelector(state => state.my);

  const handleSetData = () => {
    dispatch(setData(['item1', 'item2']));
  };

  return <button onClick={handleSetData}>Set Data</button>;
};
```

### Making API Calls

1. Add endpoint in `src/api/endpoints.ts`
```typescript
export const MY_ENDPOINTS = {
  GET_ALL: '/my-resource',
  GET_BY_ID: (id: string) => `/my-resource/${id}`,
  CREATE: '/my-resource',
  UPDATE: (id: string) => `/my-resource/${id}`,
  DELETE: (id: string) => `/my-resource/${id}`,
};
```

2. Use in component
```typescript
import { apiClient } from '../api/client';
import { MY_ENDPOINTS } from '../api/endpoints';
import { showAlert } from '../components/common/Alert';

const MyComponent = () => {
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(MY_ENDPOINTS.GET_ALL);
      console.log(response.data);
      showAlert({
        type: 'success',
        message: 'Data loaded successfully',
      });
    } catch (error) {
      showAlert({
        type: 'error',
        message: 'Failed to load data',
      });
    } finally {
      setLoading(false);
    }
  };

  return <button onClick={fetchData}>Load Data</button>;
};
```

### Form Handling

1. Create validation schema in `src/utils/validators.ts`
```typescript
import { z } from 'zod';

export const myFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
});

export type MyFormData = z.infer<typeof myFormSchema>;
```

2. Use in component
```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { myFormSchema } from '../utils/validators';
import { Button, Input } from '../components/common';

const MyForm = () => {
  const form = useForm({
    resolver: zodResolver(myFormSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Input
        {...form.register('name')}
        label="Name"
        error={form.formState.errors.name?.message}
      />
      <Input
        {...form.register('email')}
        label="Email"
        error={form.formState.errors.email?.message}
      />
      <Button type="submit">Submit</Button>
    </form>
  );
};
```

## Code Quality Standards

### TypeScript
- Always use TypeScript types
- Avoid `any` type
- Define interfaces for all props
- Use strict null checks

### React
- Use functional components
- Follow hooks naming convention
- Keep components under 300 lines
- Use proper prop spreading

### Styling
- Use Tailwind CSS utilities
- Use `cn()` for conditional classes
- Maintain consistent spacing
- Follow color palette

### Performance
- Memoize expensive components
- Use useCallback for handlers
- Implement code splitting
- Optimize bundle size

## Debugging Tips

### Console Logging
```typescript
console.log('Debug:', variable);
console.error('Error:', error);
console.warn('Warning:', issue);
```

### React DevTools
- Install React DevTools browser extension
- Inspect component props and state
- Check component performance

### Redux DevTools
- Install Redux DevTools extension
- View action history
- Time-travel debugging

### Network Debugging
- Open browser DevTools Network tab
- Check API request/response
- Verify headers and status codes

## Common Patterns

### Conditional Rendering
```typescript
// Simple condition
{isLoading && <LoadingSpinner />}

// Ternary
{data ? <Content data={data} /> : <Empty />}

// Multiple conditions
{loading && <Loading />}
{error && <Error message={error} />}
{data && <Content data={data} />}
```

### List Rendering
```typescript
{items.map((item) => (
  <ItemCard key={item.id} item={item} />
))}
```

### Event Handling
```typescript
const handleClick = () => {
  // Handle click
};

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};
```

## File Naming Convention

- **Components**: PascalCase (Button.tsx, ProductCard.tsx)
- **Pages**: PascalCase (Home.tsx, Dashboard.tsx)
- **Utilities**: camelCase (helpers.ts, validators.ts)
- **Slices**: camelCase (authSlice.ts)
- **Hooks**: camelCase (useAuth.ts)
- **Types**: types.ts (file) with PascalCase (types)

## Environment Setup

### Local Development
```env
VITE_API_BASE_URL=http://localhost:3001/api
VITE_APP_NAME=Kaziranga Flavours
VITE_ENABLE_ANALYTICS=false
```

### Production
Update `.env.production` with production URLs and settings

## Troubleshooting

### Build Errors
1. Clear `node_modules` and `dist`
2. Run `npm install`
3. Check TypeScript: `npm run build`
4. Review error messages carefully

### Type Errors
1. Ensure all types are imported
2. Use `as const` for literal types
3. Check Redux type exports
4. Verify import paths

### ESLint Errors
1. Run `npm run lint`
2. Fix errors or disable with comment
3. Follow project guidelines
4. Ask for help if unclear

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Redux Toolkit Docs](https://redux-toolkit.js.org)
- [React Hook Form Docs](https://react-hook-form.com)
- [Zod Documentation](https://zod.dev)

## Getting Help

1. Check existing code patterns
2. Review documentation files
3. Ask in project discussions
4. Contact team lead

---

Happy coding! 🚀
