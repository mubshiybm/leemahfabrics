# API Endpoints Summary

## Public Endpoints (No Authentication Required)

### Browse Products
- `GET /api/products` - List products with pagination
  - Params: `page`, `limit`, `categoryId`, `search`, `sort`
- `GET /api/products/[slug]` - Get product details
- `GET /api/categories` - List all categories

### Authentication
- `POST /api/auth/register` - Register new user

## Protected Endpoints (Authentication Required)

### Shopping Cart
- `GET /api/cart` - Get cart
- `POST /api/cart` - Add item (body: `{variantId, quantity}`)
- `PATCH /api/cart/items/[id]` - Update quantity
- `DELETE /api/cart/items/[id]` - Remove item

### Orders
- `GET /api/orders` - List orders (params: `page`, `limit`)
- `POST /api/orders` - Create order
- `GET /api/orders/[id]` - Get order details

### User Profile
- `GET /api/users/profile` - Get user
- `PATCH /api/users/profile` - Update profile

### Addresses
- `GET /api/users/addresses` - List addresses
- `POST /api/users/addresses` - Create address
- `PATCH /api/users/addresses/[id]` - Update address
- `DELETE /api/users/addresses/[id]` - Delete address

### Wishlists
- `GET /api/wishlists` - Get wishlist
- `POST /api/wishlists` - Add product
- `DELETE /api/wishlists/[id]` - Remove from wishlist

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad request / validation error
- `401` - Unauthorized
- `404` - Not found
- `500` - Server error

## Error Response Format

```json
{
  "error": "Descriptive error message"
}
```

## Success Response Format

Varies by endpoint, typically returns the created/updated resource.
