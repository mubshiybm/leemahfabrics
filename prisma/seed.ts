// @ts-expect-error The generated client may not be reflected in package types yet.
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data (in order of dependencies)
  await prisma.discountLog.deleteMany();
  await prisma.discount.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.stockLog.deleteMany();
  await prisma.orderEvent.deleteMany();
  await prisma.orderLine.deleteMany();
  await prisma.order.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.variantAttribute.deleteMany();
  await prisma.variant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.address.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  console.log("✓ Cleared existing data");

  // ============= USERS =============
  const adminPassword = await bcrypt.hash("Admin@12345", 10);
  const customerPassword = await bcrypt.hash("Customer@12345", 10);

  const admin = await prisma.user.create({
    data: {
      email: "admin@leemnas.com",
      name: "Admin User",
      hashedPassword: adminPassword,
      role: "ADMIN",
    },
  });

  const customer = await prisma.user.create({
    data: {
      email: "customer@leemnas.com",
      name: "Demo Customer",
      hashedPassword: customerPassword,
      role: "CUSTOMER",
    },
  });

  console.log("✓ Created users");

  // ============= ADDRESSES =============
  await prisma.address.create({
    data: {
      userId: customer.id,
      street: "123 Lekki Phase 1 Road",
      city: "Lagos",
      state: "Lagos",
      country: "NG",
      zipCode: "106104",
      phone: "+2348012345678",
      isDefault: true,
    },
  });

  console.log("✓ Created addresses");

  // ============= CATEGORIES =============
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: "Clothing",
        slug: "clothing",
        description: "Premium apparel for every occasion",
        displayOrder: 1,
      },
    }),
    prisma.category.create({
      data: {
        name: "Shoes",
        slug: "shoes",
        description: "Stylish footwear for comfort and fashion",
        displayOrder: 2,
      },
    }),
    prisma.category.create({
      data: {
        name: "Bags",
        slug: "bags",
        description: "Durable and fashionable carrying solutions",
        displayOrder: 3,
      },
    }),
    prisma.category.create({
      data: {
        name: "Gadgets",
        slug: "gadgets",
        description: "Latest technology and accessories",
        displayOrder: 4,
      },
    }),
  ]);

  console.log("✓ Created categories");

  // ============= PRODUCTS & VARIANTS =============

  // Clothing: Linen Shirt
  const linnenShirt = await prisma.product.create({
    data: {
      name: "Premium Linen Shirt",
      slug: "premium-linen-shirt",
      description:
        "Breathable and comfortable linen shirt perfect for warm weather. Available in multiple colors and sizes.",
      categoryId: categories[0].id,
      price: 15000,
      salePrice: 12000,
      costPrice: 7000,
      status: "active",
      variants: {
        create: [
          {
            name: "S-White",
            sku: "LINEN-S-WHITE",
            price: 15000,
            salePrice: 12000,
            stock: 25,
            attributes: {
              create: [
                { name: "size", value: "S" },
                { name: "color", value: "White" },
                { name: "material", value: "100% Linen" },
              ],
            },
          },
          {
            name: "M-White",
            sku: "LINEN-M-WHITE",
            price: 15000,
            salePrice: 12000,
            stock: 30,
            attributes: {
              create: [
                { name: "size", value: "M" },
                { name: "color", value: "White" },
                { name: "material", value: "100% Linen" },
              ],
            },
          },
          {
            name: "L-Blue",
            sku: "LINEN-L-BLUE",
            price: 15000,
            salePrice: 12000,
            stock: 20,
            attributes: {
              create: [
                { name: "size", value: "L" },
                { name: "color", value: "Sky Blue" },
                { name: "material", value: "100% Linen" },
              ],
            },
          },
          {
            name: "XL-Cream",
            sku: "LINEN-XL-CREAM",
            price: 15000,
            salePrice: 12000,
            stock: 15,
            attributes: {
              create: [
                { name: "size", value: "XL" },
                { name: "color", value: "Cream" },
                { name: "material", value: "100% Linen" },
              ],
            },
          },
        ],
      },
      images: {
        create: [
          {
            url: "/images/demo/linen-shirt-1.jpg",
            alt: "Premium Linen Shirt - Front View",
            displayOrder: 1,
          },
          {
            url: "/images/demo/linen-shirt-2.jpg",
            alt: "Premium Linen Shirt - Back View",
            displayOrder: 2,
          },
        ],
      },
    },
  });

  // Clothing: Denim Jacket
  const denimJacket = await prisma.product.create({
    data: {
      name: "Classic Denim Jacket",
      slug: "classic-denim-jacket",
      description:
        "Timeless denim jacket that works with any outfit. Durable and stylish.",
      categoryId: categories[0].id,
      price: 18000,
      salePrice: 15000,
      costPrice: 9000,
      status: "active",
      variants: {
        create: [
          {
            name: "S-Dark Blue",
            sku: "DENIM-S-DARKBLUE",
            price: 18000,
            salePrice: 15000,
            stock: 20,
            attributes: {
              create: [
                { name: "size", value: "S" },
                { name: "color", value: "Dark Blue" },
                { name: "material", value: "100% Cotton Denim" },
              ],
            },
          },
          {
            name: "M-Dark Blue",
            sku: "DENIM-M-DARKBLUE",
            price: 18000,
            salePrice: 15000,
            stock: 35,
            attributes: {
              create: [
                { name: "size", value: "M" },
                { name: "color", value: "Dark Blue" },
                { name: "material", value: "100% Cotton Denim" },
              ],
            },
          },
          {
            name: "L-Black",
            sku: "DENIM-L-BLACK",
            price: 18000,
            salePrice: 15000,
            stock: 25,
            attributes: {
              create: [
                { name: "size", value: "L" },
                { name: "color", value: "Black" },
                { name: "material", value: "100% Cotton Denim" },
              ],
            },
          },
        ],
      },
      images: {
        create: [
          {
            url: "/images/demo/denim-jacket-1.jpg",
            alt: "Classic Denim Jacket",
            displayOrder: 1,
          },
        ],
      },
    },
  });

  // Shoes: Running Sneakers
  const runningShoes = await prisma.product.create({
    data: {
      name: "Comfortable Running Sneakers",
      slug: "comfortable-running-sneakers",
      description:
        "Lightweight and responsive running shoes designed for performance and comfort.",
      categoryId: categories[1].id,
      price: 25000,
      salePrice: 20000,
      costPrice: 12000,
      weight: 0.3,
      status: "active",
      variants: {
        create: [
          {
            name: "Size 7-Black",
            sku: "SHOES-7-BLACK",
            price: 25000,
            salePrice: 20000,
            stock: 15,
            attributes: {
              create: [
                { name: "size", value: "7" },
                { name: "color", value: "Black" },
                { name: "style", value: "Running" },
              ],
            },
          },
          {
            name: "Size 9-Black",
            sku: "SHOES-9-BLACK",
            price: 25000,
            salePrice: 20000,
            stock: 20,
            attributes: {
              create: [
                { name: "size", value: "9" },
                { name: "color", value: "Black" },
                { name: "style", value: "Running" },
              ],
            },
          },
          {
            name: "Size 10-White",
            sku: "SHOES-10-WHITE",
            price: 25000,
            salePrice: 20000,
            stock: 18,
            attributes: {
              create: [
                { name: "size", value: "10" },
                { name: "color", value: "White" },
                { name: "style", value: "Running" },
              ],
            },
          },
        ],
      },
      images: {
        create: [
          {
            url: "/images/demo/shoes-1.jpg",
            alt: "Running Sneakers",
            displayOrder: 1,
          },
        ],
      },
    },
  });

  // Bags: Leather Backpack
  const leatherBackpack = await prisma.product.create({
    data: {
      name: "Premium Leather Backpack",
      slug: "premium-leather-backpack",
      description:
        "Spacious and durable leather backpack perfect for travel and daily use.",
      categoryId: categories[2].id,
      price: 35000,
      salePrice: 28000,
      costPrice: 15000,
      status: "active",
      variants: {
        create: [
          {
            name: "Black",
            sku: "BAG-BLACK",
            price: 35000,
            salePrice: 28000,
            stock: 10,
            attributes: {
              create: [
                { name: "color", value: "Black" },
                { name: "material", value: "Genuine Leather" },
                { name: "style", value: "Backpack" },
                { name: "dimensions", value: "45x30x15 cm" },
              ],
            },
          },
          {
            name: "Brown",
            sku: "BAG-BROWN",
            price: 35000,
            salePrice: 28000,
            stock: 8,
            attributes: {
              create: [
                { name: "color", value: "Brown" },
                { name: "material", value: "Genuine Leather" },
                { name: "style", value: "Backpack" },
                { name: "dimensions", value: "45x30x15 cm" },
              ],
            },
          },
        ],
      },
      images: {
        create: [
          {
            url: "/images/demo/backpack-1.jpg",
            alt: "Premium Leather Backpack",
            displayOrder: 1,
          },
        ],
      },
    },
  });

  // Gadgets: Wireless Earbuds
  const wirelessEarbuds = await prisma.product.create({
    data: {
      name: "Premium Wireless Earbuds",
      slug: "premium-wireless-earbuds",
      description:
        "High-quality sound with noise cancellation and 30-hour battery life.",
      categoryId: categories[3].id,
      price: 22000,
      salePrice: 18000,
      costPrice: 10000,
      status: "active",
      variants: {
        create: [
          {
            name: "Black",
            sku: "EARBUDS-BLACK",
            price: 22000,
            salePrice: 18000,
            stock: 30,
            attributes: {
              create: [
                { name: "color", value: "Black" },
                { name: "brand", value: "Leemnas Audio" },
                { name: "specifications", value: "ANC, 30h Battery, Bluetooth 5.0" },
                { name: "warranty", value: "12 Months" },
              ],
            },
          },
          {
            name: "White",
            sku: "EARBUDS-WHITE",
            price: 22000,
            salePrice: 18000,
            stock: 25,
            attributes: {
              create: [
                { name: "color", value: "White" },
                { name: "brand", value: "Leemnas Audio" },
                { name: "specifications", value: "ANC, 30h Battery, Bluetooth 5.0" },
                { name: "warranty", value: "12 Months" },
              ],
            },
          },
        ],
      },
      images: {
        create: [
          {
            url: "/images/demo/earbuds-1.jpg",
            alt: "Premium Wireless Earbuds",
            displayOrder: 1,
          },
        ],
      },
    },
  });

  console.log("✓ Created products and variants");

  // ============= DISCOUNTS =============
  await prisma.discount.create({
    data: {
      code: "WELCOME10",
      description: "Welcome offer: 10% off your first order",
      type: "percentage",
      value: 10,
      maxUses: 100,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      active: true,
    },
  });

  await prisma.discount.create({
    data: {
      code: "SAVE5000",
      description: "Get ₦5,000 off on purchases above ₦50,000",
      type: "fixedAmount",
      value: 5000,
      maxUses: 50,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      active: true,
    },
  });

  console.log("✓ Created discounts");

  console.log("✅ Database seeded successfully!");
  console.log("\n📝 Demo Credentials:");
  console.log("Admin:");
  console.log("  Email: admin@leemnas.com");
  console.log("  Password: Admin@12345");
  console.log("\nCustomer:");
  console.log("  Email: customer@leemnas.com");
  console.log("  Password: Customer@12345");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
