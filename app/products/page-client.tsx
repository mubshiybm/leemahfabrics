"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { ChevronDown } from "lucide-react";

interface Product {
  id: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  discountedPrice?: number;
  rating?: number;
  reviews?: number;
}

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 500000 });
  const [page, setPage] = useState(1);

  // Sample products data
  const sampleProducts: Product[] = [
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
    {
      id: "7",
      slug: "canvas-sneakers",
      name: "Canvas Sneakers",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
      price: 35000,
      rating: 4.6,
      reviews: 89,
    },
    {
      id: "8",
      slug: "leather-belt",
      name: "Genuine Leather Belt",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      price: 22000,
      discountedPrice: 18000,
      rating: 4.5,
      reviews: 64,
    },
    {
      id: "9",
      slug: "silk-scarf",
      name: "Silk Scarf",
      image: "https://images.unsplash.com/photo-1614707267537-b85faf00021b?w=400&h=400&fit=crop",
      price: 28000,
      rating: 4.7,
      reviews: 103,
    },
  ];

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    setTimeout(() => {
      setProducts(sampleProducts);
      setLoading(false);
    }, 500);
  }, [sortBy, selectedCategory, priceRange, page, sampleProducts]);

  const handleAddToCart = (productId: string) => {
    console.log("Added to cart:", productId);
  };

  const handleAddToWishlist = (productId: string) => {
    console.log("Added to wishlist:", productId);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Products
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Browse our collection of premium fashion and accessories
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-20">
              {/* Category Filter */}
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">
                  Category
                </h3>
                <ul className="space-y-2">
                  {["All", "Men", "Women", "Accessories", "Sale"].map(
                    (category) => (
                      <li key={category}>
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name="category"
                            value={category.toLowerCase()}
                            checked={selectedCategory === category.toLowerCase()}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-4 h-4 text-indigo-600 cursor-pointer"
                          />
                          <span className="ml-3 text-slate-700 dark:text-slate-300">
                            {category}
                          </span>
                        </label>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">
                  Price Range
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-slate-600 dark:text-slate-400">
                      Min: ₦{priceRange.min.toLocaleString()}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="500000"
                      value={priceRange.min}
                      onChange={(e) =>
                        setPriceRange({
                          ...priceRange,
                          min: parseInt(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-600 dark:text-slate-400">
                      Max: ₦{priceRange.max.toLocaleString()}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="500000"
                      value={priceRange.max}
                      onChange={(e) =>
                        setPriceRange({
                          ...priceRange,
                          max: parseInt(e.target.value),
                        })
                      }
                      className="w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Ratings Filter */}
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">
                  Rating
                </h3>
                <ul className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <li key={rating}>
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-indigo-600 rounded cursor-pointer"
                        />
                        <span className="ml-3 text-slate-700 dark:text-slate-300">
                          {"⭐".repeat(rating)} & up
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {/* Sort and View Options */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
              <p className="text-slate-600 dark:text-slate-400">
                Showing {products.length} products
              </p>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <button
                    onClick={() => setFilterOpen(!filterOpen)}
                    className="flex items-center gap-2 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Sort by: {sortBy}
                    <ChevronDown size={16} />
                  </button>
                  {filterOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg shadow-lg z-10">
                      {[
                        { value: "featured", label: "Featured" },
                        { value: "price-asc", label: "Price: Low to High" },
                        { value: "price-desc", label: "Price: High to Low" },
                        { value: "newest", label: "Newest" },
                        { value: "rating", label: "Highest Rated" },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => {
                            setSortBy(option.value);
                            setFilterOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-slate-200 dark:bg-slate-800 rounded-lg h-64 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <>
                {/* Products */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      {...product}
                      onAddToCart={handleAddToCart}
                      onAddToWishlist={handleAddToWishlist}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {products.length > 0 && (
                  <div className="mt-12 text-center">
                    <button
                      onClick={() => setPage(page + 1)}
                      className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition"
                    >
                      Load More Products
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
