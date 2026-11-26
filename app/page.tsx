import Link from "next/link";
import { Search, ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  // Sample featured products (in real app, fetch from API)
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
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold mb-6">
              Premium Fashion & Accessories
            </h1>
            <p className="text-xl text-indigo-100 mb-8">
              Discover curated collections of premium products for the modern lifestyle.
              Shop quality, style, and elegance all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition"
              >
                Shop Now
                <ChevronRight size={20} className="ml-2" />
              </Link>
              <Link
                href="#categories"
                className="inline-flex items-center justify-center px-8 py-3 bg-indigo-700 text-white font-bold rounded-lg hover:bg-indigo-800 transition"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-16 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-slate-900 dark:text-white">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Men",
                image:
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
                href: "/products?category=men",
              },
              {
                name: "Women",
                image:
                  "https://images.unsplash.com/photo-1495195134817-aeb325d55b65?w=400&h=300&fit=crop",
                href: "/products?category=women",
              },
              {
                name: "Accessories",
                image:
                  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=300&fit=crop",
                href: "/products?category=accessories",
              },
              {
                name: "Sale",
                image:
                  "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=300&fit=crop",
                href: "/products?onSale=true",
              },
            ].map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group relative overflow-hidden rounded-lg h-64"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-end">
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-indigo-200 group-hover:text-indigo-100 transition">
                      Explore →
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                Featured Products
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Check out our hand-picked selection of premium items
              </p>
            </div>
            <Link
              href="/products"
              className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium flex items-center gap-2"
            >
              View All <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onAddToCart={(id) => {
                  // Handle add to cart
                  console.log("Added to cart:", id);
                }}
                onAddToWishlist={(id) => {
                  // Handle add to wishlist
                  console.log("Added to wishlist:", id);
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-indigo-600 text-white py-16 px-4 my-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Summer Collection 2024 - 40% Off
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Use code SUMMER40 at checkout. Limited time offer on selected items.
          </p>
          <Link
            href="/products?onSale=true"
            className="inline-block px-8 py-3 bg-white text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition"
          >
            Shop Sale Now
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8">
            Subscribe to our newsletter for exclusive deals and new arrivals.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
