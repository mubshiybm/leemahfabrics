"use client";

import Link from "next/link";
import { Share2, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="backdrop-blur-xl bg-gradient-to-br from-slate-950/80 to-slate-900/80 dark:from-black/90 dark:to-slate-950/90 border-t border-white/10 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="text-3xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              LC
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Premium fashion and accessories curated for the modern lifestyle. Experience luxury with glassmorphism design.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-white mb-6 text-sm uppercase tracking-widest">Shop</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/products" className="hover:text-blue-400 transition font-medium">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=men" className="hover:text-blue-400 transition font-medium">
                  Men
                </Link>
              </li>
              <li>
                <Link href="/products?category=women" className="hover:text-blue-400 transition font-medium">
                  Women
                </Link>
              </li>
              <li>
                <Link href="/products?category=accessories" className="hover:text-blue-400 transition font-medium">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-black text-white mb-6 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a href="mailto:support@leemnascollection.com" className="hover:text-blue-400 transition font-medium">
                  Contact Us
                </a>
              </li>
              <li>
                <Link href="/faq" className="hover:text-blue-400 transition font-medium">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-blue-400 transition font-medium">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-blue-400 transition font-medium">
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-black text-white mb-6 text-sm uppercase tracking-widest">Legal</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/privacy" className="hover:text-blue-400 transition font-medium">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-400 transition font-medium">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-blue-400 transition font-medium">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <h3 className="font-black text-white mb-6 text-lg">Subscribe to our newsletter</h3>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 backdrop-blur-xl bg-white/20 border border-white/30 text-white placeholder-white/50 px-6 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            />
            <button className="backdrop-blur-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-3 rounded-full transition font-bold border border-white/20 hover:border-white/40 shadow-lg whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-sm text-slate-400">
          <p>&copy; 2024 Leemnas Collection. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition p-2 backdrop-blur-xl hover:bg-white/10 rounded-full" title="Twitter">
              <Mail size={20} />
            </a>
            <a href="#" className="hover:text-pink-400 transition p-2 backdrop-blur-xl hover:bg-white/10 rounded-full" title="Instagram">
              <Share2 size={20} />
            </a>
            <a href="#" className="hover:text-blue-400 transition p-2 backdrop-blur-xl hover:bg-white/10 rounded-full" title="Contact">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
