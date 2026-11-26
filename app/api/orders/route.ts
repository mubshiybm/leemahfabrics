export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { z } from "zod";
import { NextRequest, NextResponse } from "next/server"
import { getZodErrorMessage } from "@/lib/utils";;
import { generateOrderNumber, calculateOrderTotal, getTaxAmount } from "@/lib/utils";

const createOrderSchema = z.object({
  shippingAddressId: z.string(),
  billingAddressId: z.string().optional(),
  deliveryMethod: z.enum(["HOME", "PICKUP"]),
  paymentMethod: z.string().optional(),
  discountCode: z.string().optional(),
});

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(50, parseInt(searchParams.get("limit") || "10"));
    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where: { userId },
        include: {
          lines: {
            include: {
              variant: {
                include: {
                  product: { select: { name: true } },
                },
              },
            },
          },
          shippingAddress: true,
          events: { orderBy: { createdAt: "desc" } },
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.order.count({ where: { userId } }),
    ]);

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Orders fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = (session.user as any).id;
    const body = await request.json();
    const { shippingAddressId, billingAddressId, deliveryMethod, discountCode } =
      createOrderSchema.parse(body);

    // Verify shipping address belongs to user
    const shippingAddress = await prisma.address.findFirst({
      where: {
        id: shippingAddressId,
        userId,
      },
    });

    if (!shippingAddress) {
      return NextResponse.json(
        { error: "Shipping address not found" },
        { status: 404 }
      );
    }

    // Get user's cart
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            variant: { include: { product: true } },
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    // Calculate order totals
    let subtotal = 0;
    const orderLines = [];

    for (const item of cart.items) {
      const price = item.priceAtAddTime || item.variant.price;
      const lineTotal = price * item.quantity;
      subtotal += lineTotal;

      orderLines.push({
        variantId: item.variantId,
        productId: item.variant.productId,
        sku: item.variant.sku,
        name: item.variant.product.name,
        quantity: item.quantity,
        unitPrice: price,
        totalPrice: lineTotal,
      });
    }

    // Apply discount if provided
    let discount = 0;
    if (discountCode) {
      const discountRecord = await prisma.discount.findUnique({
        where: { code: discountCode },
      });

      if (discountRecord && discountRecord.active) {
        const now = new Date();
        const isValid =
          discountRecord.startDate <= now &&
          (!discountRecord.endDate || discountRecord.endDate > now) &&
          (!discountRecord.maxUses || discountRecord.usedCount < discountRecord.maxUses);

        if (isValid) {
          if (discountRecord.type === "percentage") {
            discount = (subtotal * discountRecord.value) / 100;
          } else {
            discount = discountRecord.value;
          }
        }
      }
    }

    const tax = getTaxAmount(subtotal);
    const shippingCost = 0; // Calculate based on shipping zone
    const total = calculateOrderTotal(subtotal, shippingCost, discount);

    // Create order
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId,
        status: "AWAITING_PAYMENT",
        paymentStatus: "PENDING",
        subtotal,
        tax,
        shippingCost,
        discount,
        total,
        shippingAddressId,
        deliveryMethod,
        lines: {
          create: orderLines.map((line) => ({
            variantId: line.variantId,
            productId: line.productId,
            sku: line.sku,
            name: line.name,
            quantity: line.quantity,
            unitPrice: line.unitPrice,
            totalPrice: line.totalPrice,
          })),
        },
        events: {
          create: {
            event: "placed",
            notes: "Order placed",
          },
        },
      },
      include: {
        lines: true,
        events: true,
      },
    });

    // Clear cart
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: getZodErrorMessage(error) },
        { status: 400 }
      );
    }

    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
