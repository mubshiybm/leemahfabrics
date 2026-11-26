# Leemnas Collection - E-commerce Platform

## 🏗️ Project Architecture

This is a full-stack e-commerce platform built with:
- **Frontend**: Next.js 16+ with React 19 and TypeScript
- **Backend**: Next.js App Router API routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js with credentials provider
- **Styling**: Tailwind CSS v4
- **Validation**: Zod

## 📋 Database Schema

The platform manages:
- **Users**: Authentication, roles (CUSTOMER, STAFF, ADMIN)
- **Products**: Catalog with categories, variants, and images
- **Orders**: Complete order lifecycle with status tracking
- **Cart**: Shopping cart with item management
- **Addresses**: Shipping and billing addresses
- **Discounts**: Promotional codes and offers
- **Wishlists**: User product favorites
- **Stock Logs**: Inventory tracking

## 🔌 REST API Endpoints

### Authentication
- **POST** `/api/auth/register` - Register new user
  - Automatically creates cart and returns user data

### Products & Browse
- **GET** `/api/products` - List products with pagination, search, sort
  - Query params: `page`, `limit`, `categoryId`, `search`, `sort`
  - Sort options: `newest`, `price-low`, `price-high`, `popular`
  - Response includes variants and images
  
- **GET** `/api/products/[slug]` - Get product details
  - Includes all variants with attributes and images
  
- **GET** `/api/categories` - List all categories
  - Ordered by displayOrder

### Shopping Cart (Protected)
- **GET** `/api/cart` - Get user's cart
  - Returns cart with all items, variant details, and product info
  
- **POST** `/api/cart` - Add item to cart
  - Body: `{ variantId: string, quantity: number }`
  - Validates stock availability
  - Reserves stock upon add
  
- **PATCH** `/api/cart/items/[id]` - Update cart item quantity
  - Body: `{ quantity: number }` (0 to delete)
  - Validates stock, updates reservation
  
- **DELETE** `/api/cart/items/[id]` - Remove item from cart

### Orders (Protected)
- **GET** `/api/orders` - Get user's orders with pagination
  - Query params: `page`, `limit`
  - Includes order lines, shipping address, and events
  
- **POST** `/api/orders` - Create order from cart
  - Body:
    ```json
    {
      "shippingAddressId": "string",
      "billingAddressId": "string (optional)",
      "deliveryMethod": "HOME | PICKUP",
      "discountCode": "string (optional)"
    }
    ```
  - Validates address ownership
  - Applies discount if valid
  - Clears cart after order creation
  - Logs order event "placed"
  
- **GET** `/api/orders/[id]` - Get order details
  - Returns order with lines, shipping address, and events

### User Profile (Protected)
- **GET** `/api/users/profile` - Get current user
  - Returns: id, email, name, role, createdAt, lastLogin
  
- **PATCH** `/api/users/profile` - Update user profile
  - Body: `{ name?, email?, currentPassword?, newPassword? }`
  - Password change requires current password
  - Email uniqueness validation

### Addresses (Protected)
- **GET** `/api/users/addresses` - List user's addresses
  
- **POST** `/api/users/addresses` - Create address
  - Body:
    ```json
    {
      "street": "string",
      "city": "string",
      "state": "string",
      "country": "string (default: NG)",
      "zipCode": "string (optional)",
      "phone": "string (optional)",
      "isDefault": "boolean (default: false)"
    }
    ```
  - Setting isDefault unsets other defaults
  
- **PATCH** `/api/users/addresses/[id]` - Update address
  - Partial update allowed
  
- **DELETE** `/api/users/addresses/[id]` - Delete address

### Wishlists (Protected)
- **GET** `/api/wishlists` - Get user's wishlist
  - Returns products with pricing and category
  
- **POST** `/api/wishlists` - Add product to wishlist
  - Body: `{ productId: string }`
  - Validates product exists
  - Prevents duplicates
  
- **DELETE** `/api/wishlists/[id]` - Remove from wishlist

## 🔐 Authentication

### Protected Routes
All routes except Products, Categories, and Auth require `NextAuth` session:

```typescript
const session = await getServerSession(authOptions);
if (!session?.user) {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
const userId = (session.user as any).id;
```

### Session Structure
```typescript
{
  user: {
    id: string;
    email: string;
    name: string;
    role: "CUSTOMER" | "STAFF" | "ADMIN";
  }
}
```

## 🧪 Data Validation

All endpoints use Zod schemas:
- Registration: email, password (6+ chars), optional name
- Cart: variantId, quantity (1-1000)
- Orders: shipping address, delivery method, optional discount
- Addresses: street, city, state, country, optional postal/phone
- Profile: optional name, email, current password required for new password

Error responses include validation messages:
```json
{
  "error": "Password must be at least 6 characters"
}
```

## 📦 Database Setup

### Environment Variables
```env
DATABASE_URL="postgresql://user:password@localhost:5432/leemnas_db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
NEXT_PUBLIC_CURRENCY="NGN"
NEXT_PUBLIC_CURRENCY_SYMBOL="₦"
NEXT_PUBLIC_TAX_RATE="0.075"
NEXT_PUBLIC_SHIPPING_ZONES='[...]'
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY="pk_test_..."
```

### Commands
```bash
# Generate Prisma client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed database with demo data
npm run db:seed

# Reset database
npm run db:reset

# Open Prisma Studio
npm run db:studio
```

## 🚀 Development

```bash
# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Run dev server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## 📊 Order Workflow

1. **User adds items to cart** → Cart items created with reservation
2. **User proceeds to checkout** → Enters shipping address
3. **Order creation** → 
   - Validates cart not empty
   - Calculates subtotal, tax, shipping
   - Applies discount code if provided
   - Creates order with status `AWAITING_PAYMENT`
   - Creates `OrderEvent` with event "placed"
   - Clears cart items
4. **Payment processing** (future) → Update `paymentStatus` to `PAID`
5. **Order fulfillment** → Status progresses through `PROCESSING` → `SHIPPED` → `DELIVERED`

## 💰 Pricing Logic

- Each variant has `price` and optional `salePrice`
- Cart items store `priceAtAddTime` for order consistency
- Order calculation:
  ```
  subtotal = sum of (quantity × priceAtAddTime)
  tax = subtotal × TAX_RATE
  discount = applied from discount code
  total = subtotal + shippingCost + tax - discount
  ```

## 🏷️ Stock Management

- Each variant has `stock` (total) and `reservedStock`
- Available = stock - reservedStock
- Stock reserved when added to cart
- Released when cart item removed or order created

## ✅ Next Steps

1. **Database Setup**: Configure PostgreSQL and run migrations
2. **UI Pages**: Build React components for browsing, cart, checkout
3. **Payment Integration**: Implement Paystack payment processing
4. **Admin Panel**: Create staff dashboard for order management
5. **Search & Filters**: Add advanced product filtering
6. **User Dashboard**: Order history, wishlist management
7. **Notifications**: Email/SMS for order updates
8. **Analytics**: Track sales, inventory, user behavior

## 🔒 Security Considerations

- Never commit `.env.local` with real credentials
- Use strong `NEXTAUTH_SECRET` in production
- Validate all user inputs server-side
- Implement rate limiting on auth endpoints
- Use HTTPS in production
- Sanitize database queries (Prisma handles this)
- Implement CORS if needed for external frontends
