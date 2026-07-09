"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        totalItems,
        totalPrice,
    } = useCart();

    return (
        <main className="min-h-screen bg-orange-50 py-12">
            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-5xl font-bold text-gray-900 mb-10">
                    🛒 Shopping Cart
                </h1>

                {cart.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-lg p-10 text-center">

                        <h2 className="text-3xl font-bold text-gray-800">
                            Your Cart is Empty
                        </h2>

                        <p className="text-gray-500 mt-4">
                            Add some fresh eggs to your cart.
                        </p>

                        <Link
                            href="/"
                            className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold"
                        >
                            Continue Shopping
                        </Link>

                    </div>
                ) : (
                    <>
                        <div className="space-y-6">

                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 flex flex-col md:flex-row justify-between items-center gap-6"
                                >

                                    {/* Left Side */}
                                    <div className="flex items-center gap-6">

                                        <div className="relative w-36 h-36 rounded-xl overflow-hidden border bg-white">

                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />

                                        </div>

                                        <div>

                                            <h2 className="text-2xl font-bold text-gray-900">
                                                {item.name}
                                            </h2>

                                            <p className="text-orange-500 text-xl font-semibold mt-3">
                                                ₹{item.price}
                                            </p>

                                        </div>

                                    </div>

                                    {/* Right Side */}
                                    <div className="flex flex-col items-center">

                                        <div className="flex items-center gap-4">

                                            <button
                                                onClick={() => decreaseQuantity(item.id)}
                                                className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300 text-xl"
                                            >
                                                -
                                            </button>

                                            <span className="text-xl font-bold">
                        {item.quantity}
                      </span>

                                            <button
                                                onClick={() => increaseQuantity(item.id)}
                                                className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300 text-xl"
                                            >
                                                +
                                            </button>

                                        </div>

                                        <p className="mt-5 text-lg font-semibold">
                                            Subtotal:
                                            <span className="text-orange-500 ml-2">
                        ₹{item.price * item.quantity}
                      </span>
                                        </p>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="mt-5 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold"
                                        >
                                            🗑 Remove
                                        </button>

                                    </div>

                                </div>
                            ))}

                        </div>

                        {/* Order Summary */}

                        <div className="bg-white rounded-2xl shadow-md mt-10 p-8">

                            <h2 className="text-3xl font-bold mb-8">
                                Order Summary
                            </h2>

                            <div className="flex justify-between text-xl mb-4">
                                <span>Total Items</span>
                                <span>{totalItems}</span>
                            </div>

                            <div className="flex justify-between text-xl font-semibold mb-8">
                                <span>Total Price</span>
                                <span className="text-orange-500">
                  ₹{totalPrice}
                </span>
                            </div>

                            <Link
                                href="/checkout"
                                className="block w-full bg-orange-500 hover:bg-orange-600 text-center text-white py-4 rounded-xl text-xl font-bold"
                            >
                                Proceed to Checkout
                            </Link>

                        </div>
                    </>
                )}

            </div>
        </main>
    );
}