# Quick Start Guide - Leemnas Collection

## 🚀 Getting Started (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
Create `.env.local` (use `.env.example` as template):
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/leemnas_db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-generate-with-openssl-rand-base64-32"
NEXT_PUBLIC_CURRENCY="NGN"
NEXT_PUBLIC_CURRENCY_SYMBOL="₦"
NEXT_PUBLIC_TAX_RATE="0.075"
NEXT_PUBLIC_SHIPPING_ZONES='[{"zone":"Lagos","countries":["NG"],"basePrice":2000,"freeAbove":50000}]'
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY="pk_test_your_key"
```

### 3. Set Up Database
```bash
# Create database in PostgreSQL first
createdb leemnas_db

# Push schema to database
npm run db:push

# (Optional) Seed with demo data
npm run db:seed
```

### 4. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

## 📚 Available Commands

```bash
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run db:push          # Create/update database schema
npm run db:migrate       # Run migrations
npm run db:seed          # Seed database with demo data
npm run db:reset         # Reset entire database
npm run db:studio        # Open Prisma Studio GUI
```

## 🧪 Testing the API

### 1. Register a User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123",
    "name": "Test User"
  }'
```

### 2. Browse Products
```bash
curl http://localhost:3000/api/products

# With filters
curl "http://localhost:3000/api/products?page=1&limit=12&search=shirt"
```

### 3. Get Product Details
```bash
curl http://localhost:3000/api/products/premium-linen-shirt
```

### 4. Using Postman/Insomnia

1. Import API collection from `API_ENDPOINTS.md`
2. For protected routes:
   - Use NextAuth session (login first via UI)
   - Or set cookies from Postman

## 🗂️ Project Structure

| Folder | Purpose |
|--------|---------|
| `app/` | Next.js App Router pages and API routes |
| `app/api/` | REST API endpoints |
| `lib/` | Shared utilities, auth config, DB client |
| `prisma/` | Database schema and seed script |
| `public/` | Static assets |

## 🔑 Key Files

- `app/api/products/route.ts` - Browse products
- `app/api/cart/route.ts` - Cart management
- `app/api/orders/route.ts` - Order creation
- `lib/auth.ts` - NextAuth configuration
- `lib/prisma.ts` - Prisma client setup
- `prisma/schema.prisma` - Database schema

## 📖 Documentation Files

- `API_DOCUMENTATION.md` - Complete API reference
- `API_ENDPOINTS.md` - Quick endpoint list
- `PROJECT_STATUS.md` - Project progress and phases

## 🐛 Troubleshooting

### "Module not found: @prisma/client"
```bash
npm install @prisma/client
npx prisma generate
```

### "Cannot connect to database"
1. Ensure PostgreSQL is running
2. Check `DATABASE_URL` in `.env.local`
3. Verify database exists: `psql -l | grep leemnas_db`

### "NextAuth session undefined"
- Make sure `NEXTAUTH_SECRET` is set
- Check `.env.local` has `NEXTAUTH_URL`
- Clear browser cookies and restart

### TypeScript errors
```bash
npm run build  # Full type check
```

## 🚦 Development Workflow

1. **Create feature branch**
   ```bash
   git checkout -b feature/my-feature
   ```

2. **Make changes**
   - Edit API routes in `app/api/`
   - Update schema in `prisma/schema.prisma`
   - Run migrations: `npm run db:migrate`

3. **Test locally**
   ```bash
   npm run dev
   # Test endpoints with curl/Postman
   ```

4. **Lint and type-check**
   ```bash
   npm run lint
   npm run build
   ```

5. **Commit and push**
   ```bash
   git add .
   git commit -m "feat: description"
   git push origin feature/my-feature
   ```

## 🛠️ Common Tasks

### Add a New API Endpoint

1. Create route file: `app/api/example/route.ts`
2. Implement GET/POST/PATCH/DELETE handlers
3. Use Zod for validation
4. Use `getServerSession` for protected routes
5. Test with curl/Postman

Example:
```typescript
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const data = await prisma.yourModel.findMany();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}
```

### Add Database Model

1. Edit `prisma/schema.prisma`
2. Add new model or modify existing
3. Create migration:
   ```bash
   npm run db:migrate -- --name describe_changes
   ```

### Update Environment Variables

1. Edit `.env.local`
2. If variable is public (for client), prefix with `NEXT_PUBLIC_`
3. Restart dev server: `npm run dev`

## 📱 Frontend Integration

The API is ready for frontend integration. Example:

```typescript
// Get products
const response = await fetch('/api/products?page=1');
const { products, pagination } = await response.json();

// Add to cart (requires auth)
await fetch('/api/cart', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ variantId: '123', quantity: 2 })
});
```

## 🔐 Security Checklist

- [ ] Don't commit `.env.local` to git
- [ ] Use strong `NEXTAUTH_SECRET`
- [ ] Validate all inputs (Zod schemas)
- [ ] Check permissions for protected routes
- [ ] Sanitize error messages (don't expose DB details)
- [ ] Use HTTPS in production
- [ ] Implement rate limiting for auth endpoints

## 📞 Need Help?

1. Check documentation files
2. Review similar API route implementations
3. Check Prisma docs: `https://www.prisma.io/docs/`
4. Check Next.js docs: `https://nextjs.org/docs/`

## 🎯 Next Steps

1. Set up frontend pages
2. Integrate payment processing
3. Build admin dashboard
4. Add search and filtering
5. Implement notifications

---

Happy coding! 🚀
