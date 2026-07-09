"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
    const { wishlist, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    if (wishlist.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-orange-50">
                <h1 className="text-4xl font-bold mb-4">❤️ Wishlist</h1>

                <p className="text-gray-600 mb-6">
                    Your wishlist is empty.
                </p>

                <Link
                    href="/"
                    className="bg-orange-500 text-white px-6 py-3 rounded-lg"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-orange-50 py-12">
            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-4xl font-bold mb-10">
                    ❤️ My Wishlist
                </h1>

                <div className="grid md:grid-cols-3 gap-8">

                    {wishlist.map((item) => (

                        <div
                            key={item.id}
                            className="bg-white rounded-2xl shadow-lg p-5"
                        >

                            <Image
                                src={item.image}
                                alt={item.name}
                                width={300}
                                height={220}
                                className="rounded-xl w-full h-56 object-cover"
                            />

                            <h2 className="text-2xl font-bold mt-4">
                                {item.name}
                            </h2>

                            <p className="text-orange-500 text-xl font-semibold mt-2">
                                ₹{item.price}
                            </p>

                            <div className="flex gap-3 mt-5">

                                <button
                                    onClick={() =>
                                        addToCart({
                                            id: item.id,
                                            name: item.name,
                                            price: item.price,
                                            image: item.image,
                                        })
                                    }
                                    className="flex-1 bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600"
                                >
                                    Add to Cart
                                </button>

                                <button
                                    onClick={() => removeFromWishlist(item.id)}
                                    className="bg-red-500 text-white px-4 rounded-lg hover:bg-red-600"
                                >
                                    🗑
                                </button>

                            </div>

                        </div>

                    ))}

                </div>
            </div>
        </div>
    );
}