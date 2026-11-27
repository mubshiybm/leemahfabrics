"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { ShoppingCart, Heart, User, LogOut, Search, Menu } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navigation() {
  const { data: session } = useSession();
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (session) {
      fetch("/api/cart")
        .then((res) => res.json())
        .then((data) => setCartCount(data.items?.length || 0))
        .catch(() => setCartCount(0));

      fetch("/api/wishlists")
        .then((res) => res.json())
        .then((data) => setWishlistCount(data.items?.length || 0))
        .catch(() => setWishlistCount(0));
    }
  }, [session]);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/50 dark:bg-black/50 border-b border-white/20 dark:border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-blue-500 group-hover:to-purple-500 transition">
              LC
            </div>
            <span className="hidden sm:inline text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
              Leemnas
            </span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 mx-8">
            <div className="w-full relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search products..."
                className="w-full backdrop-blur-xl bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center space-x-6">
            {/* Wishlist */}
            {session && (
              <Link
                href="/wishlist"
                className="relative text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition p-2 backdrop-blur-xl hover:bg-white/20 dark:hover:bg-white/10 rounded-full"
              >
                <Heart size={22} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-black shadow-lg">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            )}

            {/* Cart */}
            {session && (
              <Link
                href="/cart"
                className="relative text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition p-2 backdrop-blur-xl hover:bg-white/20 dark:hover:bg-white/10 rounded-full"
              >
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-black shadow-lg">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {/* User Menu */}
            {session ? (
              <div className="flex items-center space-x-3">
                <Link
                  href="/profile"
                  className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition p-2 backdrop-blur-xl hover:bg-white/20 dark:hover:bg-white/10 rounded-full"
                >
                  <User size={22} />
                </Link>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition p-2 backdrop-blur-xl hover:bg-white/20 dark:hover:bg-white/10 rounded-full"
                >
                  <LogOut size={22} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  href="/login"
                  className="hidden sm:block px-4 py-2 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition font-semibold"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 backdrop-blur-xl bg-gradient-to-r from-blue-500/70 to-purple-500/70 hover:from-blue-600 hover:to-purple-600 text-white rounded-full transition font-bold border border-white/20 hover:border-white/40 shadow-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
