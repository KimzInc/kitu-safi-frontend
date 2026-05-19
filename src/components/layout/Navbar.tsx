"use client";
import Link from "next/link";
import { useAuthStore } from "@/store/auth.store";
import { useCartStore } from "@/store/cart.store";
import { ShoppingBag, User, Search, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const { itemCount, toggleCart } = useCartStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-brand-primary flex items-center justify-center">
              <span className="text-brand-accent font-semibold text-lg leading-none">K</span>
            </div>
            <div className="leading-tight">
              <span className="block text-base font-semibold text-brand-primary">Kitu</span>
              <span className="block text-sm font-normal text-brand-hover -mt-1">Safi</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/products" className="text-sm text-gray-600 hover:text-brand-primary transition-colors">Products</Link>
            <Link href="/categories" className="text-sm text-gray-600 hover:text-brand-primary transition-colors">Categories</Link>
            <Link href="/products?hasDiscount=true" className="text-sm text-brand-accent font-medium hover:text-amber-600 transition-colors">Deals</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Link href="/search" className="p-2 rounded-lg text-gray-500 hover:text-brand-primary hover:bg-brand-light transition-all">
              <Search size={20} />
            </Link>

            <button onClick={toggleCart} className="relative p-2 rounded-lg text-gray-500 hover:text-brand-primary hover:bg-brand-light transition-all">
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-accent text-brand-dark text-[10px] font-semibold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </button>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-brand-light transition-all">
                  <div className="w-7 h-7 rounded-full bg-brand-primary flex items-center justify-center">
                    <span className="text-white text-xs font-medium">
                      {user?.profile?.firstName?.[0] ?? user?.phoneNumber?.[3] ?? "U"}
                    </span>
                  </div>
                </button>
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-dropdown py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                  <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-light">My Profile</Link>
                  <Link href="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-brand-light">My Orders</Link>
                  <hr className="my-1 border-gray-100"/>
                  <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Sign Out</button>
                </div>
              </div>
            ) : (
              <Link href="/login" className="flex items-center gap-1.5 text-sm font-medium text-brand-primary bg-brand-light px-3.5 py-2 rounded-lg hover:bg-purple-100 transition-colors">
                <User size={16} />
                <span className="hidden sm:inline">Sign In</span>
              </Link>
            )}

            <button className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-brand-light" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 space-y-1">
            <Link href="/products" className="block px-3 py-2.5 text-sm text-gray-700 rounded-lg hover:bg-brand-light" onClick={() => setMenuOpen(false)}>Products</Link>
            <Link href="/categories" className="block px-3 py-2.5 text-sm text-gray-700 rounded-lg hover:bg-brand-light" onClick={() => setMenuOpen(false)}>Categories</Link>
            <Link href="/products?hasDiscount=true" className="block px-3 py-2.5 text-sm text-brand-accent font-medium rounded-lg hover:bg-amber-50" onClick={() => setMenuOpen(false)}>Deals</Link>
          </div>
        )}
      </div>
    </header>
  );
}
