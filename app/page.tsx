"use client";

import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const featuredProducts = [
    {
      id: "1",
      slug: "premium-linen-shirt",
      name: "Premium Linen Shirt",
      image: "https://images.unsplash.com/photo-1598070895524-c0344ca0871b?w=400&h=400&fit=crop",
      price: 45000,
      discountedPrice: 35000,
      rating: 4.5,
      reviews: 128,
    },
    {
      id: "2",
      slug: "classic-denim-jacket",
      name: "Classic Denim Jacket",
      image: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop",
      price: 65000,
      rating: 4.8,
      reviews: 95,
    },
    {
      id: "3",
      slug: "casual-cotton-tee",
      name: "Casual Cotton Tee",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
      price: 15000,
      discountedPrice: 12000,
      rating: 4.3,
      reviews: 56,
    },
    {
      id: "4",
      slug: "leather-crossbody-bag",
      name: "Leather Crossbody Bag",
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400&h=400&fit=crop",
      price: 85000,
      rating: 4.9,
      reviews: 142,
    },
    {
      id: "5",
      slug: "minimalist-watch",
      name: "Minimalist Watch",
      image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop",
      price: 125000,
      rating: 4.7,
      reviews: 203,
    },
    {
      id: "6",
      slug: "wool-beanie",
      name: "Wool Beanie",
      image: "https://images.unsplash.com/photo-1572002295847-922a6be91b84?w=400&h=400&fit=crop",
      price: 8000,
      discountedPrice: 5500,
      rating: 4.4,
      reviews: 72,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Hero Section with Full-width Background */}
      <section className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1555689428-aeada070c081?w=1200&h=600&fit=crop"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/50 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col justify-center items-center text-center px-4 z-10">
          <div className="mb-6 backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-3xl px-8 py-4 shadow-2xl">
            <p className="text-white text-sm font-semibold tracking-widest uppercase">New Collection 2024</p>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg">
            Premium Fashion
          </h1>
          <p className="text-lg md:text-2xl text-white/80 max-w-2xl mb-8 drop-shadow">
            Discover curated collections with glassmorphism design
          </p>

          <Link
            href="/products"
            className="group backdrop-blur-xl bg-white/20 dark:bg-white/10 hover:bg-white/30 dark:hover:bg-white/20 border border-white/30 dark:border-white/20 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-3 shadow-2xl"
          >
            Explore Now
            <ChevronRight size={20} className="group-hover:translate-x-1 transition" />
          </Link>
        </div>
      </section>

      {/* Categories Section with Glassmorphism */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-2">Shop by Category</h2>
          <p className="text-slate-600 dark:text-slate-400">Explore our curated collections</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: "Men",
              image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
              href: "/products?category=men",
            },
            {
              name: "Women",
              image: "https://images.unsplash.com/photo-1495195134817-aeb325d55b65?w=400&h=300&fit=crop",
              href: "/products?category=women",
            },
            {
              name: "Accessories",
              image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop",
              href: "/products?category=accessories",
            },
            {
              name: "Sale",
              image: "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=300&fit=crop",
              href: "/products?onSale=true",
            },
          ].map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative h-64 rounded-3xl overflow-hidden backdrop-blur-xl"
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/30 to-transparent group-hover:from-slate-950/80 group-hover:via-slate-900/40 transition-all duration-300"></div>
              
              <div className="absolute inset-0 backdrop-blur-sm bg-white/5 group-hover:bg-white/10 transition-all duration-300 rounded-3xl border border-white/20 group-hover:border-white/40"></div>
              
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-3xl font-black text-white mb-2">{category.name}</h3>
                <p className="text-white/70 group-hover:text-white/90 transition font-medium">Explore →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-2">Featured Collection</h2>
            <p className="text-slate-600 dark:text-slate-400">Trending items this season</p>
          </div>
          <Link
            href="/products"
            className="hidden sm:flex text-white backdrop-blur-xl bg-gradient-to-r from-blue-500/40 to-purple-500/40 hover:from-blue-500/60 hover:to-purple-500/60 border border-white/20 hover:border-white/40 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 items-center gap-2 shadow-lg"
          >
            View All <ChevronRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={(id) => console.log("Added to cart:", id)}
              onAddToWishlist={(id) => console.log("Added to wishlist:", id)}
            />
          ))}
        </div>
      </section>

      {/* Newsletter Section with Glassmorphism */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <div className="backdrop-blur-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 dark:from-blue-500/10 dark:to-purple-500/10 border border-white/20 dark:border-white/10 rounded-3xl p-12 shadow-2xl">
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4 text-center">
            Stay Updated
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-center mb-8 text-lg">
            Subscribe to get exclusive deals and new arrivals
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 backdrop-blur-xl bg-white/50 dark:bg-white/10 border border-white/30 dark:border-white/20 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 px-6 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
            <button className="backdrop-blur-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Spacer */}
      <div className="h-20"></div>
    </div>
  );
}
