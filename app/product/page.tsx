"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function ProductDetails() {
    const params = useParams();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const product = products.find(
        (item) => item.id === Number(params.id)
    );

    if (!product) {
        return (
            <div className="text-center py-20 text-3xl font-bold">
                Product Not Found
            </div>
        );
    }

    return (
        <main className="bg-orange-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-6">

                <Link
                    href="/public"
                    className="text-orange-500 font-semibold hover:underline"
                >
                    ← Back to Home
                </Link>

                <div className="mt-8 grid md:grid-cols-2 gap-12">

                    {/* Product Image */}
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        <div className="relative w-full h-[500px]">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover rounded-xl"
                            />
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="bg-white rounded-2xl shadow-lg p-8">

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
              {product.badge}
            </span>

                        <h1 className="text-5xl font-bold mt-5">
                            {product.name}
                        </h1>

                        <div className="flex items-center gap-2 mt-4">
                            ⭐⭐⭐⭐⭐
                            <span className="text-gray-500">(4.9)</span>
                        </div>

                        <p className="text-4xl text-orange-500 font-bold mt-6">
                            ₹{product.price}
                        </p>

                        <p className="text-gray-600 mt-6 leading-8">
                            Fresh farm eggs collected every morning.
                            Rich in protein, hygienically packed,
                            and delivered directly from our farm
                            to your home.
                        </p>

                        {/* Quantity */}
                        <div className="flex items-center gap-4 mt-8">

                            <button
                                onClick={() =>
                                    quantity > 1 && setQuantity(quantity - 1)
                                }
                                className="bg-gray-200 w-10 h-10 rounded-lg text-xl"
                            >
                                -
                            </button>

                            <span className="text-2xl font-bold">
                {quantity}
              </span>

                            <button
                                onClick={() =>
                                    setQuantity(quantity + 1)
                                }
                                className="bg-gray-200 w-10 h-10 rounded-lg text-xl"
                            >
                                +
                            </button>

                        </div>

                        {/* Buttons */}
                        <div className="flex gap-5 mt-10">

                            <button
                                onClick={() => {
                                    for (let i = 0; i < quantity; i++) {
                                        addToCart({
                                            id: product.id,
                                            name: product.name,
                                            price: product.price,
                                            image: product.image,
                                        });
                                    }
                                }}
                                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl text-xl font-bold"
                            >
                                🛒 Add to Cart
                            </button>

                            <Link
                                href="/checkout"
                                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl text-xl font-bold text-center"
                            >
                                Buy Now
                            </Link>

                        </div>

                    </div>

                </div>
            </div>
        </main>
    );
}