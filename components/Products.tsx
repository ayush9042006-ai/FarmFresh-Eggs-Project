"use client";

import Image from "next/image";
import Link from "next/link";

import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useSearch } from "@/context/SearchContext";

export default function Products() {
    const { addToCart } = useCart();

    const {
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
    } = useWishlist();

    const { search } = useSearch();

    // Live Search Filter
    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section
            id="products"
            className="py-20 bg-gradient-to-b from-white to-orange-50"
        >
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}

                <div className="text-center mb-14">

                    <span className="text-orange-600 font-semibold uppercase tracking-wider">
                        Farm Fresh Collection
                    </span>

                    <h2 className="text-5xl font-bold text-gray-900 mt-3">
                        Our Best Selling Eggs
                    </h2>

                    <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                        Freshly collected every day from healthy hens.
                        Packed hygienically and delivered directly from our farm.
                    </p>

                </div>

                {/* No Products Found */}

                {filteredProducts.length === 0 && (
                    <div className="text-center py-20">
                        <h2 className="text-3xl font-bold text-gray-700">
                            😔 No products found
                        </h2>

                        <p className="text-gray-500 mt-3">
                            Try searching for another product.
                        </p>
                    </div>
                )}

                {/* Products */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {filteredProducts.map((product) => {

                        const liked = isInWishlist(product.id);

                        return (

                            <div
                                key={product.id}
                                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition overflow-hidden"
                            >

                                {/* Wishlist */}

                                <div className="flex justify-end p-4">

                                    <button
                                        onClick={() =>
                                            liked
                                                ? removeFromWishlist(product.id)
                                                : addToWishlist({
                                                    id: product.id,
                                                    name: product.name,
                                                    price: product.price,
                                                    image: product.image,
                                                })
                                        }
                                        className="text-3xl hover:scale-125 transition"
                                    >
                                        {liked ? "❤️" : "🤍"}
                                    </button>

                                </div>

                                {/* Product */}

                                <Link href={`/product/${product.id}`}>

                                    <div className="relative h-64 w-full bg-orange-50">

                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition duration-300"
                                        />

                                    </div>

                                    <div className="p-6">

                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                                            {product.badge}
                                        </span>

                                        <h3 className="text-2xl font-bold mt-4">
                                            {product.name}
                                        </h3>

                                        <p className="text-gray-600 mt-3">
                                            {product.description}
                                        </p>

                                        <div className="flex justify-between items-center mt-5">

                                            <div>

                                                <p className="text-orange-500 text-3xl font-bold">
                                                    ₹{product.price}
                                                </p>

                                                <p className="text-green-600 mt-1">
                                                    ✓ {product.stock}
                                                </p>

                                            </div>

                                            <span className="text-yellow-500 font-semibold">
                                                ⭐ {product.rating}
                                            </span>

                                        </div>

                                    </div>

                                </Link>

                                {/* Add to Cart */}

                                <div className="px-6 pb-6">

                                    <button
                                        onClick={() =>
                                            addToCart({
                                                id: product.id,
                                                name: product.name,
                                                price: product.price,
                                                image: product.image,
                                            })
                                        }
                                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
                                    >
                                        🛒 Add to Cart
                                    </button>

                                </div>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}