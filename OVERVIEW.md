# Project Directory Structure Overview

## Complete Directory Tree

```
KazirangaFlavoursFEWeb/
├── src/
│   ├── api/                              # API Configuration
│   │   ├── client.ts                    # Axios instance with interceptors
│   │   └── endpoints.ts                 # API endpoint constants (30+)
│   │
│   ├── components/                       # UI Components
│   │   ├── common/                      # Shared components
│   │   │   ├── Button.tsx              # Customizable button
│   │   │   ├── Input.tsx               # Form input with validation
│   │   │   ├── Card.tsx                # Card container
│   │   │   ├── Alert.tsx               # Toast notifications
│   │   │   └── index.ts                # Component exports
│   │   ├── client/                     # Customer portal components
│   │   ├── vendor/                     # Vendor portal components
│   │   └── admin/                      # Admin dashboard components
│   │
│   ├── constants/
│   │   └── index.ts                    # Routes, categories, statuses, etc.
│   │
│   ├── hooks/                          # Custom React Hooks
│   │   ├── useStore.ts                # Redux hooks (useAuth, useCart)
│   │   ├── useCustom.ts               # Utility hooks
│   │   └── index.ts                   # Hook exports
│   │
│   ├── pages/                          # Page Components
│   │   ├── client/                    # Customer pages (Home, Products, Cart, etc.)
│   │   ├── vendor/                    # Vendor pages (Dashboard, Products, Orders)
│   │   └── admin/                     # Admin pages (Dashboard, Users, Analytics)
│   │
│   ├── store/                          # Redux State Management
│   │   ├── slices/
│   │   │   ├── authSlice.ts           # Authentication state
│   │   │   └── cartSlice.ts           # Shopping cart state
│   │   └── index.ts                   # Store configuration
│   │
│   ├── types/
│   │   └── index.ts                   # TypeScript interfaces (Product, User, Order, etc.)
│   │
│   ├── utils/                          # Utility Functions
│   │   ├── helpers.ts                 # Helper functions (format, merge, etc.)
│   │   └── validators.ts              # Zod validation schemas
│   │
│   ├── layout/                         # Layout Components (Future)
│   │
│   ├── assets/                         # Static Assets
│   │   └── react.svg
│   │
│   ├── App.tsx                         # Main App Component
│   ├── App.css                         # App Styles
│   ├── main.tsx                        # React Entry Point
│   ├── index.css                       # Global Styles
│   └── vite-env.d.ts                  # Vite Environment Types
│
├── public/                              # Public Static Files
│
├── Configuration Files
│   ├── package.json                    # Dependencies & Scripts
│   ├── tsconfig.json                   # TypeScript Configuration
│   ├── tsconfig.app.json               # App TypeScript Configuration
│   ├── tsconfig.node.json              # Node TypeScript Configuration
│   ├── vite.config.ts                  # Vite Configuration
│   ├── eslint.config.js                # ESLint Configuration
│   ├── .env                            # Environment Variables (local)
│   ├── .env.example                    # Environment Variables Template
│   ├── .gitignore                      # Git Ignore Rules
│   └── index.html                      # HTML Template
│
└── Documentation
    ├── README.md                       # Main project documentation
    ├── STRUCTURE.md                    # Directory structure guide
    ├── DEVELOPMENT.md                  # Common development tasks
    ├── CONTRIBUTING.md                 # Contribution guidelines
    ├── SETUP_SUMMARY.md                # Setup overview
    └── CHECKLIST.md                    # Project checklist

```

## File Statistics

### Source Code Files
| Directory | Files | Purpose |
|-----------|-------|---------|
| `src/api/` | 2 | API configuration and endpoints |
| `src/components/` | 5 | Reusable UI components |
| `src/constants/` | 1 | Application constants |
| `src/hooks/` | 3 | Custom React hooks |
| `src/pages/` | 3 | Page structure templates |
| `src/store/` | 3 | Redux store configuration |
| `src/types/` | 1 | TypeScript type definitions |
| `src/utils/` | 2 | Utility functions |
| **Total** | **23** | Core application files |

### Configuration Files
| File | Purpose |
|------|---------|
| `package.json` | Dependencies and npm scripts |
| `tsconfig.json` | TypeScript compiler options |
| `vite.config.ts` | Vite build configuration |
| `eslint.config.js` | Code quality rules |
| `.env` | Environment variables |
| `.gitignore` | Git ignore rules |

### Documentation Files
| File | Purpose |
|------|---------|
| `README.md` | Project overview and setup |
| `STRUCTURE.md` | Detailed architecture guide |
| `DEVELOPMENT.md` | Development guidelines |
| `CONTRIBUTING.md` | Contribution guidelines |
| `SETUP_SUMMARY.md` | Setup summary |
| `CHECKLIST.md` | Project checklist |

## Key Folders Explained

### 🎨 `src/components/`
Contains reusable React components organized by scope:
- **common**: Used across the entire application (Button, Input, Card)
- **client**: Customer-facing components (ProductCard, CartItem, OrderStatus)
- **vendor**: Vendor portal components (ProductForm, InventoryTable)
- **admin**: Admin dashboard components (UserTable, Analytics)

### 📄 `src/pages/`
Contains full page components organized by user role:
- **client**: Customer pages (Home, Products, Cart, Checkout, Orders)
- **vendor**: Vendor pages (Dashboard, Products, Inventory, Orders)
- **admin**: Admin pages (Dashboard, Users, Vendors, Products, Orders)

### 🔌 `src/api/`
API integration configuration:
- **client.ts**: Axios instance with JWT injection and error handling
- **endpoints.ts**: All API endpoint routes organized by resource

### 📦 `src/store/`
Redux state management:
- **authSlice.ts**: User authentication state
- **cartSlice.ts**: Shopping cart state
- **index.ts**: Store configuration combining all slices

### 🎯 `src/hooks/`
Custom React hooks for reusable logic:
- **useStore.ts**: Redux hooks (useAuth, useCart)
- **useCustom.ts**: Utility hooks (useAsync, useFormInput, useWindowSize)

### 📋 `src/types/`
TypeScript interface definitions:
- Product, User, Customer, Vendor, Admin
- Order, Cart, Review, Address
- API responses, pagination, filters

### 🛠️ `src/utils/`
Utility functions:
- **helpers.ts**: General utilities (formatting, validation, helpers)
- **validators.ts**: Zod schemas for form validation

### 📍 `src/constants/`
Application constants:
- Route paths
- API configuration
- Category options
- Order statuses
- Sort options
- Payment methods

## Package Structure

### Dependencies (Production)
```
react: 19.2.0                    # React framework
react-dom: 19.2.0                # React DOM
react-router-dom: 6.20.1         # Routing
@reduxjs/toolkit: 2.0.1          # State management
react-redux: 9.0.4               # Redux bindings
react-hook-form: 7.50.0          # Form management
zod: 3.22.4                       # Validation
axios: 1.6.5                      # HTTP client
tailwindcss: 4.1.18              # CSS framework
react-hot-toast: 2.4.1           # Notifications
date-fns: 3.0.0                  # Date utilities
```

### DevDependencies
```
typescript: 5.9.3                 # Type checking
vite: 7.2.4                       # Build tool
@vitejs/plugin-react: 5.1.1       # React plugin
eslint: 9.39.1                    # Linting
```

## Development Workflow

### Setup Phase
```
npm install          # Install dependencies
npm run dev         # Start development server
```

### Development Phase
```
npm run dev         # Watch mode development
npm run lint        # Check code quality
npm run build       # Test production build
```

### Production Phase
```
npm run build       # Create production build
npm run preview     # Preview production build
```

## Component Hierarchy

```
<App>
  <Provider store={store}>
    <Router>
      <Toaster />
      <Routes>
        <Route path="/client/*" element={<ClientLayout>
          <HomePage />
          <ProductsPage />
          <CartPage />
          <CheckoutPage />
          <OrdersPage />
        </ClientLayout>} />
        
        <Route path="/vendor/*" element={<VendorLayout>
          <VendorDashboard />
          <ProductManagement />
          <InventoryPage />
        </VendorLayout>} />
        
        <Route path="/admin/*" element={<AdminLayout>
          <AdminDashboard />
          <UserManagement />
          <VendorApproval />
        </AdminLayout>} />
      </Routes>
    </Router>
  </Provider>
</App>
```

## Data Flow

### Authentication Flow
```
User Input
    ↓
Login/Register Page
    ↓
API Call (axios)
    ↓
Redux Store (authSlice)
    ↓
localStorage (token + user)
    ↓
useAuth Hook (components)
```

### State Management
```
Component
    ↓
useAuth() or useCart()
    ↓
Redux Selector
    ↓
Store State
```

### API Communication
```
Component
    ↓
apiClient.get/post/put/delete()
    ↓
Axios Interceptor (add token)
    ↓
API Server
    ↓
Response
    ↓
Handle Success/Error
    ↓
Update State + Show Toast
```

## File Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `Button.tsx`, `ProductCard.tsx` |
| Pages | PascalCase | `Home.tsx`, `Dashboard.tsx` |
| Hooks | camelCase, `use` prefix | `useAuth.ts`, `useCart.ts` |
| Utilities | camelCase | `helpers.ts`, `validators.ts` |
| Types/Interfaces | PascalCase | `User`, `Product`, `Order` |
| Store Slices | camelCase | `authSlice.ts`, `cartSlice.ts` |

## Performance Metrics

- **Build Size**: ~245KB (JS) + ~6.3KB (CSS) = ~251KB
- **Build Time**: ~2 seconds
- **Number of Dependencies**: 43
- **TypeScript**: Strict mode enabled
- **Code Quality**: ESLint configured

## Quick Reference

### Start Development
```bash
cd KazirangaFlavoursFEWeb
npm install
npm run dev
# Visit http://localhost:5173
```

### Check Code Quality
```bash
npm run lint   # ESLint check
npm run build  # TypeScript check
```

### Build for Production
```bash
npm run build   # Create dist/
npm run preview # Test production build
```

## Documentation References

| Document | Purpose |
|----------|---------|
| `README.md` | Project overview, setup, features |
| `STRUCTURE.md` | Directory structure, organization |
| `DEVELOPMENT.md` | Common tasks, patterns, guidelines |
| `CONTRIBUTING.md` | How to contribute, code standards |
| `SETUP_SUMMARY.md` | What was set up and completed |
| `CHECKLIST.md` | Verification checklist |

---

**Total Files**: 23 source files + 6 documentation files + 10+ configuration files
**Ready for Development**: ✅ Yes
**Last Updated**: January 23, 2026
