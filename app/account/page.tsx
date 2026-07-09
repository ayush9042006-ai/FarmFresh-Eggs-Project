"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function AccountPage() {
    const { user, logout } = useAuth();

    return (
        <main className="min-h-screen bg-orange-50 py-10 px-4">

            <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-3xl p-10">

                {/* Profile Header */}
                <div className="text-center">

                    <div className="text-7xl mb-4">
                        👤
                    </div>

                    <h1 className="text-4xl font-bold text-orange-500">
                        My Account
                    </h1>

                    <p className="text-gray-600 mt-3">
                        Welcome back!
                    </p>

                </div>

                {/* User Information */}
                <div className="mt-10 bg-orange-50 rounded-2xl p-6 space-y-4">

                    <div className="flex justify-between border-b pb-3">
                        <span className="font-semibold text-gray-700">
                            Name
                        </span>

                        <span className="text-gray-900">
                            {user?.name || "Customer"}
                        </span>
                    </div>

                    <div className="flex justify-between border-b pb-3">
                        <span className="font-semibold text-gray-700">
                            Email
                        </span>

                        <span className="text-gray-900">
                            {user?.email || "customer@example.com"}
                        </span>
                    </div>

                </div>

                {/* Quick Actions */}
                <div className="grid md:grid-cols-2 gap-4 mt-10">

                    <Link
                        href="/orders"
                        className="bg-orange-500 hover:bg-orange-600 text-white text-center py-4 rounded-xl font-semibold transition"
                    >
                        📦 My Orders
                    </Link>

                    <Link
                        href="/wishlist"
                        className="bg-pink-500 hover:bg-pink-600 text-white text-center py-4 rounded-xl font-semibold transition"
                    >
                        ❤️ Wishlist
                    </Link>

                    <Link
                        href="/cart"
                        className="bg-green-500 hover:bg-green-600 text-white text-center py-4 rounded-xl font-semibold transition"
                    >
                        🛒 My Cart
                    </Link>

                    <Link
                        href="/"
                        className="bg-blue-500 hover:bg-blue-600 text-white text-center py-4 rounded-xl font-semibold transition"
                    >
                        🥚 Continue Shopping
                    </Link>

                </div>

                {/* Logout */}
                <div className="mt-10">

                    <button
                        onClick={logout}
                        className="w-full bg-red-500 hover:bg-red-600 text-white py-4 rounded-xl font-bold transition"
                    >
                        🚪 Logout
                    </button>

                </div>

            </div>

        </main>
    );
}