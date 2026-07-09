"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const { totalItems } = useCart();
    const { totalWishlistItems } = useWishlist();
    const { user, logout } = useAuth();

    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

                {/* Logo */}
                <Link
                    href="/"
                    className="text-3xl font-bold text-orange-500 hover:text-orange-600 transition"
                >
                    🥚 FarmFresh Eggs
                </Link>

                {/* Navigation */}
                <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">

                    <li>
                        <Link href="/" className="hover:text-orange-500 transition">
                            Home
                        </Link>
                    </li>

                    <li>
                        <Link href="/#products" className="hover:text-orange-500 transition">
                            Products
                        </Link>
                    </li>

                    <li>
                        <Link href="/#about" className="hover:text-orange-500 transition">
                            About
                        </Link>
                    </li>

                    <li>
                        <Link href="/#contact" className="hover:text-orange-500 transition">
                            Contact
                        </Link>
                    </li>

                </ul>

                {/* Right Side */}
                <div className="flex items-center gap-6">

                    {/* Search */}
                    <button className="text-2xl hover:scale-110 transition">
                        🔍
                    </button>

                    {/* Wishlist */}
                    <Link
                        href="/wishlist"
                        className="relative text-2xl hover:scale-110 transition"
                    >
                        ❤️

                        {totalWishlistItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full px-2">
                {totalWishlistItems}
              </span>
                        )}
                    </Link>

                    {/* Cart */}
                    <Link
                        href="/cart"
                        className="relative text-2xl hover:scale-110 transition"
                    >
                        🛒

                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                {totalItems}
              </span>
                        )}
                    </Link>

                    {/* Login / Account */}
                    {user ? (
                        <>
                            <Link
                                href="/account"
                                className="flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition"
                            >
                                👤 {user.name}
                            </Link>

                            <button
                                onClick={logout}
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg font-semibold transition"
                        >
                            Login
                        </Link>
                    )}

                </div>
            </div>
        </nav>
    );
}