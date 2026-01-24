# Complete Customer Purchase Flow - End to End

## Overview
This document describes the complete customer journey from browsing products to placing an order in the Kaziranga Flavours e-commerce platform.

---

## Flow Diagram

```
Browse Products → Add to Cart → View Cart → Checkout → Login (if needed) → 
Select Address → Choose Payment → Place Order → Order Confirmation
```

---

## Detailed Step-by-Step Flow

### 1. Browse Products
**Page:** `/products`  
**Component:** `src/pages/client/Products.tsx`

- User browses product catalog
- Can filter by category, price range, ratings
- Can search for specific products
- Each product shows image, name, price, rating
- Click on product card to view details

---

### 2. View Product Details
**Page:** `/product/:id`  
**Component:** `src/pages/client/ProductDetail.tsx`

- Shows detailed product information
- Multiple product images
- Full description, specifications
- Stock availability
- Add to cart button
- Quantity selector

---

### 3. Add Items to Cart
**Action:** Click "Add to Cart" button  
**State Management:** Redux `cartSlice`

- Product added to cart with selected quantity
- Cart badge in header updates with item count
- Toast notification confirms addition
- Cart state persisted in Redux store

---

### 4. View Shopping Cart
**Page:** `/cart`  
**Component:** `src/pages/client/Cart.tsx`

**Features:**
- List all cart items with images, names, prices
- Quantity adjustment (+/- buttons)
- Remove item button
- Price breakdown:
  - Subtotal
  - Shipping cost (₹50, free over ₹500)
  - Tax (18% GST)
  - Total amount

**Authentication Check:**
- If user is NOT logged in:
  - "Proceed to Checkout" button shows lock icon 🔒
  - Helper text: "Please log in to proceed to checkout"
  - Click redirects to `/login`
  - Current path (`/checkout`) saved in `sessionStorage` as `redirectAfterLogin`

- If user IS logged in:
  - "Proceed to Checkout" button is active
  - Click navigates directly to `/checkout`

**Code Reference:**
```typescript
// In Cart.tsx
const handleCheckout = () => {
  if (!isAuthenticated) {
    sessionStorage.setItem('redirectAfterLogin', '/checkout');
    navigate('/login');
    return;
  }
  navigate('/checkout');
};
```

---

### 5. User Authentication
**Page:** `/login` or `/register`  
**Components:** 
- `src/pages/auth/Login.tsx`
- `src/pages/auth/Register.tsx`

**Login Flow:**
1. User enters email and password
2. Form submits to `/api/user/login`
3. Backend validates credentials
4. Returns JWT token and user data
5. Frontend stores token in Redux `authSlice`
6. Checks `sessionStorage` for `redirectAfterLogin`
7. If exists, redirects to saved path (`/checkout`)
8. If not exists, redirects to home (`/`)

**Code Reference:**
```typescript
// In Login.tsx
const redirectPath = sessionStorage.getItem('redirectAfterLogin');
if (redirectPath) {
  sessionStorage.removeItem('redirectAfterLogin');
  navigate(redirectPath);
} else {
  navigate('/');
}
```

---

### 6. Checkout Process
**Page:** `/checkout`  
**Component:** `src/pages/client/Checkout.tsx`

**Multi-Step Process:**

#### Step 1: Delivery Address
**Component Used:** `src/components/client/AddressSelector.tsx`

**Options:**
1. **Select Existing Address:**
   - Fetches saved addresses from `/api/user/addresses`
   - Displays addresses in card format
   - Default address auto-selected
   - Shows address type icons (🏠 Home, 🏢 Office, 📍 Other)
   - Click to select different address

2. **Add New Address:**
   - Click "Add New Address" button
   - Shows inline form
   - Fields:
     - Full Name
     - Phone Number (10 digits)
     - Address Line 1
     - Address Line 2 (optional)
     - Landmark (optional)
     - City
     - State
     - Postal Code (6 digits)
     - Country (default: India)
     - Address Type (Home/Office/Other)
     - Set as default checkbox
   - Saves to `/api/user/addresses`
   - Auto-selects newly created address

**Validation:**
- Must select an address before proceeding
- Phone number: exactly 10 digits
- Postal code: exactly 6 digits

**Continue Button:** Proceeds to Step 2 only if address selected

---

#### Step 2: Payment Method
**Payment Options:**
- Cash on Delivery (COD)
- UPI
- Credit/Debit Card
- Net Banking
- Wallet

**Default:** COD is pre-selected

---

#### Step 3: Order Review
**Displays:**
- Selected delivery address
- Cart items summary
- Payment method
- Price breakdown:
  - Subtotal
  - Shipping (calculated: free if > ₹500, else ₹50)
  - Tax (18% GST)
  - Final Total

---

### 7. Place Order
**Action:** Click "Place Order" button  
**API Call:** `POST /api/orders`

**Request Payload:**
```typescript
{
  items: [
    {
      productId: "string",
      quantity: number,
      price: number
    }
  ],
  shippingAddress: {
    name: "string",
    phoneNumber: "string",
    addressLine1: "string",
    addressLine2: "string",
    landmark: "string",
    city: "string",
    state: "string",
    postalCode: "string",
    country: "string"
  },
  paymentMethod: "cod" | "upi" | "card" | "netbanking" | "wallet",
  notes: "string"
}
```

**Backend Processing:**
1. Validates request using Zod schema
2. Verifies all products exist
3. Checks stock availability
4. Calculates amounts:
   - Total Amount: sum of (price × quantity)
   - Shipping Cost: ₹50 if total < ₹500, else free
   - Tax Amount: 18% GST on total
   - Final Price: total + shipping + tax
5. Creates order in database
6. Updates product stock (decrements by quantity)
7. Clears user's cart
8. Returns order object

**Response:**
```typescript
{
  success: true,
  message: "Order created successfully",
  data: {
    _id: "orderId",
    customerId: "userId",
    items: [...],
    shippingAddress: {...},
    billingAddress: {...},
    paymentMethod: "cod",
    totalAmount: 1000,
    shippingCost: 0,
    taxAmount: 180,
    finalPrice: 1180,
    orderStatus: "pending",
    paymentStatus: "pending"
  }
}
```

---

### 8. Order Confirmation
**Navigation:** Redirects to `/orders`  
**Component:** `src/pages/client/Orders.tsx`

**Success Actions:**
1. Cart cleared (Redux state)
2. Cart cleared in database
3. Product stock updated
4. Success toast notification shown
5. User redirected to orders list page

**Orders Page Features:**
- Lists all user orders
- Filter by status (All, Pending, Processing, Shipped, Delivered, Cancelled)
- Each order card shows:
  - Order ID
  - Order date
  - Status badge with color coding
  - Total amount
  - Item count
  - View Details button
- Expandable order details
- Download invoice option

---

## API Endpoints Used

### Authentication
- `POST /api/user/login` - User login
- `POST /api/user/register` - User registration

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart

### Address Management
- `GET /api/user/addresses` - Get all saved addresses
- `POST /api/user/addresses` - Add new address
- `PUT /api/user/addresses/:id` - Update address
- `DELETE /api/user/addresses/:id` - Delete address

### Orders
- `GET /api/orders` - Get user orders (paginated)
- `GET /api/orders/:id` - Get specific order details
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Cancel order

---

## Redux State Management

### Cart Slice
**Location:** `src/store/slices/cartSlice.ts`

**State:**
```typescript
{
  items: CartItem[],
  totalItems: number,
  totalPrice: number
}
```

**Actions:**
- `addToCart(item)`
- `removeFromCart(itemId)`
- `updateQuantity({ itemId, quantity })`
- `clearCart()`

---

### Auth Slice
**Location:** `src/store/slices/authSlice.ts`

**State:**
```typescript
{
  user: User | null,
  token: string | null,
  isAuthenticated: boolean
}
```

**Actions:**
- `login({ user, token })`
- `logout()`
- `updateUser(user)`

---

## Error Handling

### Common Error Scenarios

1. **Not Authenticated:**
   - Redirects to `/login` with return path
   - Shows "Please log in" message

2. **Product Out of Stock:**
   - Backend returns 400 error
   - Toast shows "Insufficient stock for [product]"
   - Order creation fails

3. **Invalid Address:**
   - Form validation prevents submission
   - Shows error messages under fields

4. **Payment Failure:**
   - Order not created
   - Cart preserved
   - Error toast shown

5. **Network Issues:**
   - Axios timeout (30s)
   - Shows generic error message
   - User can retry

---

## Security Features

1. **JWT Authentication:**
   - Token required for all protected routes
   - Token stored in Redux (memory)
   - Expires after 24 hours

2. **Protected Routes:**
   - `/checkout` - requires auth
   - `/orders` - requires auth
   - `/addresses` - requires auth

3. **Authorization Checks:**
   - Users can only view/modify their own orders
   - Users can only view/modify their own addresses

4. **Input Validation:**
   - Frontend: React Hook Form + custom validators
   - Backend: Zod schemas

---

## Pricing Calculation

### Cart Total
```
Subtotal = Σ(item.price × item.quantity)
```

### Shipping Cost
```
if (Subtotal > ₹500) → Shipping = ₹0
else → Shipping = ₹50
```

### Tax Amount
```
Tax = Subtotal × 0.18  (18% GST)
```

### Final Price
```
Final Price = Subtotal + Shipping + Tax
```

**Example:**
- Subtotal: ₹600
- Shipping: ₹0 (free, > ₹500)
- Tax: ₹108 (18%)
- **Total: ₹708**

---

## Data Models

### Cart Item
```typescript
interface CartItem {
  id: string;
  product: Product;
  productId: string;
  quantity: number;
  price: number;
}
```

### Address
```typescript
interface Address {
  id?: string;
  userId?: string;
  name: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  type: 'home' | 'office' | 'other';
  isDefault?: boolean;
}
```

### Order
```typescript
interface Order {
  _id: string;
  customerId: string;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking' | 'wallet';
  totalAmount: number;
  shippingCost: number;
  discount: number;
  taxAmount: number;
  finalPrice: number;
  orderStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

---

## File Structure

### Frontend Components
```
src/
├── pages/
│   ├── client/
│   │   ├── Products.tsx           # Product listing
│   │   ├── ProductDetail.tsx      # Product details
│   │   ├── Cart.tsx               # Shopping cart
│   │   ├── Checkout.tsx           # Checkout process
│   │   └── Orders.tsx             # Order history
│   └── auth/
│       ├── Login.tsx              # Login page
│       └── Register.tsx           # Registration page
├── components/
│   └── client/
│       ├── AddressCard.tsx        # Display address
│       ├── AddressForm.tsx        # Create/Edit address
│       └── AddressSelector.tsx    # Select/Manage addresses
└── services/
    └── api/
        ├── ordersApi.ts           # Order API calls
        ├── userApi.ts             # Address API calls
        └── cartApi.ts             # Cart API calls
```

### Backend Structure
```
src/
├── routes/
│   ├── userRoutes.ts              # Address endpoints
│   └── orderRoutes.ts             # Order endpoints
├── controllers/
│   ├── userController.ts          # Address CRUD
│   └── orderController.ts         # Order creation
├── models/
│   ├── User.ts
│   ├── Address.ts
│   ├── Product.ts
│   ├── Cart.ts
│   └── Order.ts
└── utils/
    └── validation.ts              # Zod schemas
```

---

## Testing Checklist

### Manual Testing Steps

1. **Product Browsing:**
   - [ ] Products display correctly
   - [ ] Search works
   - [ ] Filters apply properly
   - [ ] Product details load

2. **Cart Management:**
   - [ ] Add to cart works
   - [ ] Quantity updates correctly
   - [ ] Remove item works
   - [ ] Cart persists on refresh
   - [ ] Total calculates correctly

3. **Authentication Flow:**
   - [ ] Login redirects to checkout
   - [ ] Register redirects to checkout
   - [ ] Cart button redirects to login when not authenticated
   - [ ] Session storage clears after redirect

4. **Address Management:**
   - [ ] Fetch existing addresses
   - [ ] Default address auto-selected
   - [ ] Add new address saves correctly
   - [ ] Edit address updates
   - [ ] Delete address removes
   - [ ] Form validation works

5. **Checkout Process:**
   - [ ] Address selection required
   - [ ] Payment method selection works
   - [ ] Order summary displays correctly
   - [ ] Price breakdown accurate

6. **Order Creation:**
   - [ ] Order creates successfully
   - [ ] Stock decrements
   - [ ] Cart clears
   - [ ] Response structure correct
   - [ ] Redirects to orders page

7. **Order Listing:**
   - [ ] Orders display
   - [ ] Filters work
   - [ ] Pagination works
   - [ ] Order details accessible

### Edge Cases

- [ ] Empty cart checkout attempt
- [ ] No addresses saved
- [ ] Product out of stock during checkout
- [ ] Network timeout handling
- [ ] Invalid token handling
- [ ] Concurrent stock updates

---

## Recent Fixes Applied

### 1. Order API Response Structure
**Issue:** Frontend expected nested structure `response.data.data.orders` but backend returns flat `response.data.data`

**Fix:** Updated `ordersApi.ts`:
```typescript
// Before
const orders = response.data.data.orders || [];

// After
const orders = response.data.data || [];
```

### 2. Billing Address Optional
**Issue:** Backend required billingAddress, but frontend didn't send it

**Fix:** 
- Made billingAddress optional in validation schema
- Added fallback: `billingAddress = billingAddress || shippingAddress`
- Updated route schema to not require billingAddress

### 3. Order Data Structure
**Issue:** Frontend sent extra fields (subtotal, tax, total, status) that backend doesn't accept

**Fix:** Updated Checkout.tsx to send only:
- items (simplified to productId, quantity, price)
- shippingAddress (complete object)
- paymentMethod
- notes

### 4. CreateOrderData Interface
**Issue:** Interface didn't match actual request/response

**Fix:** Updated interface in `ordersApi.ts` to match backend expectations

---

## Performance Optimizations

1. **Lazy Loading:** All pages lazy loaded with React.lazy()
2. **Debounced Search:** Product search debounced by 300ms
3. **Pagination:** Orders fetched in pages of 10
4. **Image Optimization:** Product images lazy loaded
5. **Redux Persist:** Cart state persisted to localStorage

---

## Future Enhancements

1. **Payment Gateway Integration:**
   - Razorpay/Stripe integration
   - Real payment processing
   - Payment status webhooks

2. **Order Tracking:**
   - Real-time status updates
   - Tracking number integration
   - Delivery estimates

3. **Email Notifications:**
   - Order confirmation email
   - Shipping updates
   - Delivery confirmation

4. **Invoice Generation:**
   - PDF invoice download
   - GST invoice format
   - Email invoice option

5. **Returns & Refunds:**
   - Return request flow
   - Refund processing
   - Return tracking

---

## Support & Documentation

For issues or questions:
- Check this documentation first
- Review error messages in console
- Check Network tab for API responses
- Verify Redux state in DevTools
- Review backend logs for server errors

---

**Last Updated:** [Current Date]  
**Version:** 1.0.0  
**Author:** Development Team
