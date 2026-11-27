"use client";

import { useState } from "react";
import { Star, Heart, ShoppingCart, ChevronDown } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  discountedPrice?: number;
  rating?: number;
  reviews?: number;
  onAddToCart?: (id: string) => void;
  onAddToWishlist?: (id: string) => void;
}

export default function ProductCard({
  id,
  slug,
  name,
  image,
  price,
  discountedPrice,
  rating = 0,
  reviews = 0,
  onAddToCart,
  onAddToWishlist,
}: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const displayPrice = discountedPrice || price;
  const discount = discountedPrice ? Math.round(((price - discountedPrice) / price) * 100) : 0;

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(id);
      setShowOptions(false);
    }
  };

  const handleAddToWishlist = () => {
    if (onAddToWishlist) {
      onAddToWishlist(id);
      setIsWishlisted(!isWishlisted);
    }
  };

  return (
    <div className="group relative h-full">
      {/* Glassmorphism card background */}
      <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500/20 to-purple-500/20 dark:from-blue-500/10 dark:to-purple-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
      
      <div className="relative backdrop-blur-xl bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 rounded-3xl overflow-hidden hover:border-white/60 dark:hover:border-white/40 transition-all duration-300 shadow-xl hover:shadow-2xl h-full flex flex-col">
        {/* Image Container */}
        <div className="relative w-full aspect-square overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-4 right-4 backdrop-blur-xl bg-gradient-to-r from-red-500/80 to-pink-500/80 text-white px-4 py-2 rounded-full text-sm font-black shadow-lg border border-red-400/50">
              -{discount}%
            </div>
          )}
          
          {/* Wishlist Button */}
          <button
            onClick={handleAddToWishlist}
            className={`absolute top-4 left-4 p-3 rounded-full backdrop-blur-xl transition-all duration-300 shadow-lg border ${
              isWishlisted
                ? "bg-red-500/90 border-red-400/50 text-white"
                : "bg-white/80 dark:bg-white/20 border-white/50 dark:border-white/30 text-slate-600 dark:text-white hover:bg-white dark:hover:bg-white/30"
            }`}
          >
            <Heart
              size={20}
              fill={isWishlisted ? "white" : "none"}
              className="transition"
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Title */}
          <h3 className="text-base font-black text-slate-900 dark:text-white mb-3 line-clamp-2 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer group-hover:line-clamp-none">
            {name}
          </h3>

          {/* Rating */}
          {rating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.round(rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-slate-300 dark:text-slate-600"
                    }
                  />
                ))}
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                ({reviews})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="mb-4">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                ₦{displayPrice.toLocaleString()}
              </span>
              {discountedPrice && (
                <span className="text-sm text-slate-500 dark:text-slate-400 line-through font-semibold">
                  ₦{price.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="flex gap-2 mt-auto">
            <button
              onClick={handleAddToCart}
              className="flex-1 backdrop-blur-xl bg-gradient-to-r from-blue-500/70 to-purple-500/70 hover:from-blue-600 hover:to-purple-600 text-white px-4 py-3 rounded-2xl transition-all duration-300 font-bold text-sm flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 shadow-lg hover:shadow-xl"
            >
              <ShoppingCart size={18} />
              <span>Add</span>
            </button>
            <button
              onClick={() => setShowOptions(!showOptions)}
              className="px-4 py-3 backdrop-blur-xl bg-white/50 dark:bg-white/10 border border-white/40 dark:border-white/20 rounded-2xl hover:bg-white/70 dark:hover:bg-white/20 transition-all duration-300 hover:border-white/60 dark:hover:border-white/40"
            >
              <ChevronDown size={18} className={`text-slate-600 dark:text-slate-300 transition-transform duration-300 ${showOptions ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Quick Options */}
          {showOptions && (
            <div className="mt-4 space-y-3 pt-4 border-t border-white/20">
              <div className="flex items-center gap-3 backdrop-blur-xl bg-white/30 dark:bg-white/10 border border-white/20 rounded-xl p-3">
                <label className="text-xs text-slate-700 dark:text-slate-300 font-semibold whitespace-nowrap">
                  Qty:
                </label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 backdrop-blur-xl bg-white/50 dark:bg-white/20 border border-white/30 dark:border-white/20 rounded-lg text-sm text-center bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <a
                href={`/products/${slug}`}
                className="block w-full text-center px-4 py-3 backdrop-blur-xl bg-white/40 dark:bg-white/10 border border-white/40 dark:border-white/20 rounded-2xl hover:bg-white/60 dark:hover:bg-white/20 transition-all duration-300 text-sm font-bold text-slate-700 dark:text-slate-200 hover:border-white/60 dark:hover:border-white/40"
              >
                View Details
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
