export function formatCurrency(amount: number): string {
  const symbol = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "₦";

  return `${symbol}${amount.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

export function calculateDeliveryPrice(subtotal: number, shippingZone?: string): number {
  type ShippingZone = { zone: string; basePrice?: number; freeAbove?: number };
  const zones = JSON.parse(process.env.NEXT_PUBLIC_SHIPPING_ZONES || "[]") as ShippingZone[];
  const zone = zones.find((z) => z.zone === shippingZone) || zones[0];

  if (zone?.freeAbove && subtotal >= zone.freeAbove) {
    return 0;
  }

  return zone?.basePrice || 0;
}

export function getTaxAmount(subtotal: number): number {
  const taxRate = parseFloat(process.env.NEXT_PUBLIC_TAX_RATE || "0.075");
  return subtotal * taxRate;
}

export function calculateOrderTotal(
  subtotal: number,
  shippingCost: number,
  discountAmount: number = 0
): number {
  const tax = getTaxAmount(subtotal);
  return subtotal + shippingCost + tax - discountAmount;
}

export function getZodErrorMessage(error: unknown): string {
  if (error && typeof error === "object" && "issues" in error) {
    const issues = (error as { issues?: { message?: unknown }[] }).issues;
    if (issues?.length && typeof issues[0].message === "string") {
      return issues[0].message;
    }
  }
  return "Validation error";
}
