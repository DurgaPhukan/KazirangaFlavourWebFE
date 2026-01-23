# Directory Structure Guide

## Project Organization

### `/src`
Main source code directory containing all application logic.

#### `/src/components`
Reusable UI components organized by scope.

- **`/components/common`**: Shared components used across all sections
  - `Button.tsx` - Customizable button component
  - `Input.tsx` - Form input component
  - `Card.tsx` - Card/container component
  - `Alert.tsx` - Alert/toast notification component
  - `index.ts` - Component exports

- **`/components/client`**: Client/Customer portal specific components
  - Product listings
  - Shopping cart
  - Order details
  - Wishlist
  - User profile components

- **`/components/admin`**: Admin dashboard specific components
  - Admin panels
  - User management
  - Analytics widgets
  - Settings components

- **`/components/vendor`**: Vendor portal specific components
  - Product management
  - Inventory management
  - Order fulfillment
  - Analytics widgets

#### `/src/pages`
Page components that represent full routes/pages.

- **`/pages/client`**: Customer-facing pages
  - `Home.tsx` - Landing page
  - `Products.tsx` - Product listing page
  - `ProductDetail.tsx` - Single product page
  - `Cart.tsx` - Shopping cart
  - `Checkout.tsx` - Checkout flow
  - `Orders.tsx` - Order history
  - `Wishlist.tsx` - Wishlist page
  - `Profile.tsx` - User profile
  - `About.tsx` - Brand information

- **`/pages/admin`**: Admin dashboard pages
  - `Dashboard.tsx` - Main dashboard
  - `Users.tsx` - User management
  - `Products.tsx` - Product moderation
  - `Orders.tsx` - Order monitoring
  - `Vendors.tsx` - Vendor management
  - `Analytics.tsx` - Platform analytics

- **`/pages/vendor`**: Vendor portal pages
  - `Dashboard.tsx` - Vendor dashboard
  - `Products.tsx` - Product management
  - `Inventory.tsx` - Inventory management
  - `Orders.tsx` - Order management
  - `Analytics.tsx` - Sales analytics

#### `/src/store`
Redux store configuration for state management.

- `index.ts` - Store configuration
- `/slices/`
  - `authSlice.ts` - Authentication state (user, token, auth status)
  - `cartSlice.ts` - Shopping cart state

#### `/src/api`
API configuration and integration.

- `client.ts` - Axios instance with interceptors
  - Adds authentication token to requests
  - Handles 401 responses
  - Configures timeouts and headers

- `endpoints.ts` - API endpoint constants
  - Auth endpoints
  - Product endpoints
  - Cart endpoints
  - Order endpoints
  - User endpoints
  - Vendor endpoints
  - Admin endpoints
  - Category endpoints

#### `/src/hooks`
Custom React hooks for reusable logic.

- `useStore.ts`
  - `useAuth()` - Auth state and dispatch
  - `useCart()` - Cart state and dispatch
  - `useAppDispatch()` - Typed dispatch hook
  - `useAppSelector()` - Typed selector hook

- `useCustom.ts`
  - `useAsync()` - Manage async operations
  - `useFormInput()` - Form input handling
  - `useWindowSize()` - Window dimension tracking
  - `useIsMobile()` - Mobile device detection
  - `useLocalStorage()` - LocalStorage management

- `index.ts` - Hook exports

#### `/src/types`
TypeScript type definitions.

- `index.ts` - All type definitions
  - Product types
  - User types (Customer, Vendor, Admin)
  - Order types
  - Cart types
  - Review types
  - API response types
  - Filter types

#### `/src/constants`
Application constants and configuration.

- `index.ts`
  - API configuration
  - Route paths
  - Category options
  - Order status definitions
  - Pagination settings
  - Regex patterns
  - Storage keys
  - Sorting options
  - Payment methods

#### `/src/utils`
Utility functions and helpers.

- `helpers.ts`
  - `cn()` - Merge classnames
  - `formatPrice()` - Format numbers as currency
  - `calculateDiscount()` - Calculate discount percentage
  - `formatDate()` - Format dates
  - `formatDateTime()` - Format date and time
  - `truncateText()` - Truncate strings
  - `generateSlug()` - Generate URL slugs
  - `isEmpty()` - Check if value is empty
  - `debounce()` - Debounce function
  - `getInitials()` - Get name initials
  - Role checking utilities
  - `maskCardNumber()` - Mask payment cards

- `validators.ts`
  - Zod validation schemas
  - Form data type definitions
  - Login schema
  - Register schema
  - Product schema
  - Address schema
  - Checkout schema
  - Review schema
  - Change password schema

#### `/src/layout`
Layout components (headers, footers, sidebars).

- Client layout components
- Admin layout components
- Vendor layout components

#### `/src/assets`
Static assets (images, icons, etc.).

- Images, logos, icons

#### Root Level Files

- `App.tsx` - Main application component with routing
- `main.tsx` - React DOM entry point
- `index.css` - Global styles and animations
- `App.css` - App-specific styles

### Root Configuration Files

- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `tsconfig.app.json` - App TypeScript configuration
- `tsconfig.node.json` - Node TypeScript configuration
- `vite.config.ts` - Vite configuration
- `eslint.config.js` - ESLint configuration
- `.env` - Environment variables (local)
- `.env.example` - Environment variables template
- `.gitignore` - Git ignore patterns
- `README.md` - Project documentation

## Component Naming Convention

- React components: PascalCase (Button, ProductCard)
- Files with components: PascalCase (Button.tsx)
- Utility files: camelCase (helpers.ts)
- Type files: PascalCase for types, lowercase for files (types/index.ts)

## Import Structure

Keep imports organized:
1. React/third-party imports
2. Store/context imports
3. Component imports
4. Utility/helper imports
5. Type imports
6. Style imports

## File Size Guidelines

- Components: Keep under 300 lines
- Pages: Keep under 500 lines
- Utils: Keep under 200 lines
- Break large files into smaller, focused pieces

## Best Practices

1. One component per file (except index files)
2. Always use TypeScript
3. Define prop interfaces for all components
4. Use forward refs for reusable components
5. Implement proper error handling
6. Add loading states for async operations
7. Validate all form inputs
8. Use semantic HTML
9. Maintain consistent code formatting
10. Document complex logic with comments
