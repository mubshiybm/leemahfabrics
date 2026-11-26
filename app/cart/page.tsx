"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

interface CartItem {
  id: string;
  productName: string;
  variantName: string;
  price: number;
  quantity: number;
  image: string;
}

export default function CartPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState("");

  const TAX_RATE = 0.075; // 7.5%
  const SHIPPING_FEE = 2000; // ₦2,000

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/cart");
      if (response.ok) {
        const data = await response.json();
        setCartItems(data.items || []);
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!session) {
      router.push("/login?redirect=/cart");
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCart();
  }, [session, router]);

  const updateQuantity = async (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(itemId);
      return;
    }

    try {
      const response = await fetch(`/api/cart/items/${itemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: newQuantity }),
      });

      if (response.ok) {
        setCartItems((items) =>
          items.map((item) =>
            item.id === itemId ? { ...item, quantity: newQuantity } : item
          )
        );
      }
    } catch (error) {
      console.error("Failed to update quantity:", error);
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      const response = await fetch(`/api/cart/items/${itemId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setCartItems((items) => items.filter((item) => item.id !== itemId));
      }
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const applyPromoCode = () => {
    // Simple promo code validation
    if (promoCode === "SUMMER40") {
      setDiscount(Math.round(subtotal * 0.4));
      setAppliedPromo("SUMMER40");
      setPromoCode("");
    } else if (promoCode === "SAVE20") {
      setDiscount(Math.round(subtotal * 0.2));
      setAppliedPromo("SAVE20");
      setPromoCode("");
    } else {
      alert("Invalid promo code");
    }
  };

  if (!session) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Loading cart...
          </p>
        </div>
      </div>
    );
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax + SHIPPING_FEE - discount;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Your cart is empty
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Start shopping and add items to your cart
            </p>
            <Link
              href="/products"
              className="inline-block px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-slate-50 dark:bg-slate-900 rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in
                    cart
                  </h2>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="px-6 py-6 flex gap-4 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      {/* Product Image */}
                      <div className="flex-shrink-0 w-24 h-24 bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.productName}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {item.productName}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {item.variantName}
                        </p>
                        <p className="mt-2 font-bold text-indigo-600 dark:text-indigo-400">
                          ₦{item.price.toLocaleString()}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex flex-col items-end gap-4">
                        <div className="flex items-center gap-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-4 font-semibold text-slate-900 dark:text-white min-w-12 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      {/* Subtotal */}
                      <div className="flex flex-col items-end">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          Subtotal
                        </p>
                        <p className="font-bold text-slate-900 dark:text-white">
                          ₦{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Continue Shopping */}
              <Link
                href="/products"
                className="inline-flex items-center gap-2 mt-6 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition font-medium"
              >
                <span>← Continue Shopping</span>
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-6 sticky top-24">
                <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-6">
                  Order Summary
                </h2>

                {/* Promo Code */}
                <div className="mb-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Promo Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="Enter code"
                      disabled={!!appliedPromo}
                      className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                    />
                    <button
                      onClick={applyPromoCode}
                      disabled={!promoCode || !!appliedPromo}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
                    >
                      Apply
                    </button>
                  </div>
                  {appliedPromo && (
                    <div className="mt-2 p-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded text-green-700 dark:text-green-400 text-sm flex justify-between items-center">
                      <span>✓ {appliedPromo} applied</span>
                      <button
                        onClick={() => {
                          setAppliedPromo("");
                          setDiscount(0);
                        }}
                        className="font-semibold hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Subtotal</span>
                    <span>₦{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Shipping</span>
                    <span>₦{SHIPPING_FEE.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Tax (7.5%)</span>
                    <span>₦{tax.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 dark:text-green-400">
                      <span>Discount</span>
                      <span>-₦{discount.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="mb-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900 dark:text-white">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      ₦{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition"
                >
                  Proceed to Checkout
                  <ArrowRight size={20} />
                </Link>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <div className="space-y-3 text-center text-xs text-slate-600 dark:text-slate-400">
                    <p>✓ Secure checkout</p>
                    <p>✓ Fast shipping</p>
                    <p>✓ Easy returns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
