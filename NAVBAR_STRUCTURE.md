# Navigation Structure - Role-Based Design

This document outlines the distinct navigation systems for each user role in the Kaziranga Flavours application.

## Overview

Each portal (Client, Vendor, Admin) now has a unique navigation experience tailored to its specific use case:

- **Client**: Shopping-focused header with cart and wishlist
- **Vendor**: Top navbar + Sidebar with business management tools
- **Admin**: Top navbar + Sidebar with system administration tools

---

## 1. Client Navigation (Customer Portal)

**File**: `src/layout/Header.tsx`

### Design Philosophy
Shopping-first experience focused on product discovery and purchase flow.

### Features
- 🛒 **Shopping Cart** - Always visible with item count badge
- ❤️ **Wishlist** - Quick access with notification dot
- 🔍 **Product Search** - (Can be enhanced)
- 📱 **Mobile Menu** - Full-screen navigation for mobile users
- 👤 **User Profile** - Dropdown with role-based menu items

### Navigation Links
- Home
- Products
- Categories
- About
- Contact

### User Menu (Authenticated)
- Profile
- My Orders
- Wishlist
- Dashboard (vendor/admin only)
- Sign Out

### Visual Identity
- **Color**: Primary brand colors
- **Position**: Top sticky header
- **Layout**: Horizontal navbar
- **Icons**: Shopping-focused (cart, heart)

---

## 2. Vendor Navigation (Business Portal)

**Files**: 
- Top Navbar: `src/layout/VendorHeader.tsx`
- Sidebar: `src/layout/VendorSidebar.tsx`

### Design Philosophy
Business management dashboard with quick access to key metrics and actions.

### Top Navbar Features
- 🔍 **Search Bar** - Search products, orders across vendor inventory
- ➕ **Quick Add Product** - Fast access to product creation
- 🔔 **Notifications** - Order alerts, stock warnings, payment updates
- 💡 **Help Center** - Quick access to vendor resources
- 🌓 **Theme Toggle** - Dark/Light mode switch
- 👤 **Profile Menu** - Vendor account management

### Sidebar Navigation
- Dashboard (Overview & Analytics)
- Products (Inventory listing)
- Add Product (Create new listing)
- Orders (Vendor order management)
- Inventory (Stock management)
- Analytics (Sales insights)
- Earnings (Revenue & payouts)
- Settings (Vendor preferences)

### Notifications Include
- New orders received
- Low stock alerts
- Payment processed confirmations
- Customer reviews
- Platform updates

### Visual Identity
- **Accent Color**: Primary (Green)
- **Position**: Top navbar + Left sidebar
- **Layout**: Fixed sidebar with collapsible mobile menu
- **Icons**: Business-focused (package, analytics, rupee)

---

## 3. Admin Navigation (Management Portal)

**Files**:
- Top Navbar: `src/layout/AdminHeader.tsx`
- Sidebar: `src/layout/AdminSidebar.tsx`

### Design Philosophy
System administration with monitoring, approval workflows, and platform management.

### Top Navbar Features
- 🛡️ **Admin Panel Badge** - Clear visual identifier
- 🔍 **Global Search** - Search across users, vendors, products, orders
- 🟢 **System Status** - Real-time platform health indicator
- 🔔 **Admin Notifications** - Vendor approvals, user reports, system alerts
- ❓ **Help Center** - Admin documentation
- 🌓 **Theme Toggle** - Dark/Light mode switch
- 👤 **Profile Menu** - Administrator account

### Sidebar Navigation
- Dashboard (Platform overview)
- Users (Customer management)
- Vendors (Seller management)
- Vendor Verification (Approval workflow)
- Products (Catalog management)
- Orders (Platform-wide orders)
- Categories (Product taxonomy)
- Analytics (Platform insights)
- Settings (System configuration)

### Notifications Include
- Pending vendor registrations
- User-reported issues
- Flagged content/products
- System health alerts
- Daily/Weekly reports ready
- Platform updates

### Visual Identity
- **Accent Color**: Error/Red (Authority indicator)
- **Position**: Top navbar + Left sidebar
- **Layout**: Fixed sidebar with collapsible mobile menu
- **Icons**: Admin-focused (shield, users, settings)
- **Badge**: System status indicator (Online/Offline)

---

## Layout Structure

### Client Layout
```tsx
<ClientLayout>
  <Header />              // Shopping navbar
  <Outlet />              // Page content
  <Footer />              // Site footer
</ClientLayout>
```

### Vendor Layout
```tsx
<VendorLayout>
  <VendorSidebar />       // Left navigation
  <div>
    <VendorHeader />      // Top action bar
    <Outlet />            // Page content
  </div>
</VendorLayout>
```

### Admin Layout
```tsx
<AdminLayout>
  <AdminSidebar />        // Left navigation
  <div>
    <AdminHeader />       // Top action bar
    <Outlet />            // Page content
  </div>
</AdminLayout>
```

---

## Key Differences Summary

| Feature | Client | Vendor | Admin |
|---------|--------|--------|-------|
| **Primary Goal** | Shopping | Business Management | Platform Administration |
| **Navigation Type** | Top Navbar Only | Top Navbar + Sidebar | Top Navbar + Sidebar |
| **Search Focus** | Products | Products & Orders | Everything (Users, Vendors, Products) |
| **Quick Actions** | Cart, Wishlist | Add Product | System Status |
| **Notifications** | Orders, Promotions | Business Alerts | Approvals, Reports |
| **Color Theme** | Primary (Green) | Primary (Green) | Error (Red) |
| **Visual Identity** | Shopping Bags | Analytics Charts | Shield/Security |

---

## Responsive Behavior

### Desktop (≥768px)
- **Client**: Full horizontal navbar with all icons visible
- **Vendor**: Sidebar visible + top navbar with search and actions
- **Admin**: Sidebar visible + top navbar with system status

### Tablet (640px - 767px)
- **Client**: Condensed navbar, hamburger menu for navigation
- **Vendor**: Collapsible sidebar, full top navbar
- **Admin**: Collapsible sidebar, full top navbar

### Mobile (<640px)
- **Client**: Logo + Cart + Menu button, full-screen mobile menu
- **Vendor**: Hidden sidebar (accessible via hamburger), simplified top navbar
- **Admin**: Hidden sidebar (accessible via hamburger), simplified top navbar

---

## User Experience Flow

### First-Time Client User
1. Lands on Home → Sees shopping-focused header
2. Browses Products → Cart always visible
3. Adds items → Cart badge updates
4. Checkout → Seamless shopping experience

### Vendor User
1. Logs in → Redirected to Vendor Dashboard
2. Sees sidebar + top navbar → Business tools immediately accessible
3. Gets notification → New order alert in top navbar
4. Clicks "Add Product" → Quick action button
5. Checks earnings → Sidebar navigation

### Admin User
1. Logs in → Redirected to Admin Dashboard
2. Sees system status → Platform health at a glance
3. Gets notification → Vendor approval pending
4. Searches user → Global search in top navbar
5. Reviews analytics → Sidebar navigation

---

## Implementation Benefits

### 1. **Role Clarity**
Each user immediately knows which portal they're in based on visual design and available tools.

### 2. **Optimized Workflows**
- Clients: Fast shopping experience
- Vendors: Quick access to business metrics
- Admins: Platform monitoring at a glance

### 3. **Reduced Cognitive Load**
Only relevant navigation items are shown per role, avoiding clutter.

### 4. **Consistent Patterns**
- All portals use similar component structures
- Familiar interactions across portals
- Easy to maintain and extend

### 5. **Scalability**
Each navbar can be enhanced independently without affecting other portals.

---

## Future Enhancements

### Client
- [ ] Category mega menu
- [ ] Product search autocomplete
- [ ] Recently viewed products

### Vendor
- [ ] Real-time order notifications (WebSocket)
- [ ] Quick stats in navbar (today's sales)
- [ ] Bulk actions toolbar

### Admin
- [ ] Advanced search filters
- [ ] Quick moderation tools
- [ ] System health dashboard in navbar

---

## Technical Notes

### State Management
- User auth state: Redux (`authSlice`)
- Cart count: Redux (`cartSlice`)
- Wishlist count: Redux (`wishlistSlice`)
- Notifications: Local state (can be moved to Redux)

### Performance
- All navbars use React hooks for state
- Dropdowns close on outside click (overlay pattern)
- Mobile menus are rendered conditionally
- Icons loaded from `lucide-react` for consistency

### Accessibility
- Keyboard navigation support
- ARIA labels on interactive elements
- Focus management on dropdowns
- Semantic HTML structure

---

## File Structure

```
src/
├── layout/
│   ├── Header.tsx              # Client navbar (shopping)
│   ├── VendorHeader.tsx        # Vendor top navbar (NEW)
│   ├── VendorSidebar.tsx       # Vendor sidebar navigation
│   ├── AdminHeader.tsx         # Admin top navbar (NEW)
│   ├── AdminSidebar.tsx        # Admin sidebar navigation
│   ├── ClientLayout.tsx        # Client layout wrapper
│   ├── VendorLayout.tsx        # Vendor layout wrapper (UPDATED)
│   └── AdminLayout.tsx         # Admin layout wrapper (UPDATED)
```

---

## Migration Notes

### What Changed
1. **VendorLayout**: Now includes `VendorHeader` above the main content
2. **AdminLayout**: Now includes `AdminHeader` above the main content
3. **New Components**: `VendorHeader.tsx` and `AdminHeader.tsx` created

### Backward Compatibility
All existing pages continue to work without modifications. The navbar components are added at the layout level, not individual page level.

### Testing Checklist
- [x] Client pages show shopping header only
- [x] Vendor pages show sidebar + top navbar
- [x] Admin pages show sidebar + top navbar
- [x] All dropdowns work correctly
- [x] Mobile menus responsive
- [x] Theme toggle works across all portals
- [x] Logout works from all navbars
- [x] No TypeScript errors

---

**Last Updated**: January 24, 2026
**Version**: 1.0.0
