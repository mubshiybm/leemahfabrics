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
    <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 group">
      {/* Image Container */}
      <div className="relative w-full aspect-square overflow-hidden bg-slate-100 dark:bg-slate-700">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            -{discount}%
          </div>
        )}
        <button
          onClick={handleAddToWishlist}
          className={`absolute top-3 left-3 p-2 rounded-full transition-colors ${
            isWishlisted
              ? "bg-red-500 text-white"
              : "bg-white text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Heart size={18} fill={isWishlisted ? "white" : "none"} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-sm font-medium text-slate-900 dark:text-white mb-2 line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer">
          {name}
        </h3>

        {/* Rating */}
        {rating > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.round(rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-slate-300 dark:text-slate-600"
                  }
                />
              ))}
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              ({reviews})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              ₦{displayPrice.toLocaleString()}
            </span>
            {discountedPrice && (
              <span className="text-sm text-slate-500 line-through">
                ₦{price.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Add to Cart Button */}
        <div className="flex gap-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm flex items-center justify-center gap-2"
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">Add</span>
          </button>
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <ChevronDown size={16} className="text-slate-600 dark:text-slate-300" />
          </button>
        </div>

        {/* Quick Options */}
        {showOptions && (
          <div className="mt-3 space-y-2 pt-3 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-600 dark:text-slate-400">Qty:</label>
              <input
                type="number"
                min="1"
                max="10"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-12 px-2 py-1 border border-slate-300 dark:border-slate-600 rounded text-xs text-center bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
            </div>
            <a
              href={`/products/${slug}`}
              className="block w-full text-center px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              View Details
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
