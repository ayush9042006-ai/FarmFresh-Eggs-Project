"use client";

import Link from "next/link";
import Image from "next/image";
import { useProducts } from "@/context/ProductContext";

export default function AdminProductsPage() {
    const { products, deleteProduct } = useProducts();

    return (
        <main className="min-h-screen bg-orange-50 py-10 px-6">

            <div className="max-w-7xl mx-auto">

                {/* Heading */}

                <div className="flex items-center justify-between mb-8">

                    <h1 className="text-4xl font-bold text-orange-500">
                        🥚 Manage Products
                    </h1>

                    <Link
                        href="/admin/products/add"
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                        + Add Product
                    </Link>

                </div>

                {/* Products Table */}

                <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">

                    <table className="w-full">

                        <thead className="bg-orange-500 text-white">

                        <tr>
                            <th className="p-4 text-left">Image</th>
                            <th className="p-4 text-left">Product</th>
                            <th className="p-4 text-left">Price</th>
                            <th className="p-4 text-left">Stock</th>
                            <th className="p-4 text-left">Rating</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>

                        </thead>

                        <tbody>

                        {products.map((product) => (

                            <tr
                                key={product.id}
                                className="border-b hover:bg-orange-50"
                            >

                                {/* Image */}

                                <td className="p-4">

                                    <div className="relative w-16 h-16">

                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            sizes="64px"
                                            className="object-cover rounded-lg"
                                        />

                                    </div>

                                </td>

                                {/* Product */}

                                <td className="p-4 font-semibold">
                                    {product.name}
                                </td>

                                {/* Price */}

                                <td className="p-4 text-orange-600 font-bold">
                                    ₹{product.price}
                                </td>

                                {/* Stock */}

                                <td className="p-4">
                                    {product.stock}
                                </td>

                                {/* Rating */}

                                <td className="p-4">
                                    ⭐ {product.rating}
                                </td>

                                {/* Actions */}

                                <td className="p-4">

                                    <div className="flex justify-center gap-3">

                                        <Link
                                            href={`/admin/products/edit/${product.id}`}
                                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => deleteProduct(product.id)}
                                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                        {products.length === 0 && (

                            <tr>

                                <td
                                    colSpan={6}
                                    className="text-center py-10 text-gray-500"
                                >
                                    No products found.
                                </td>

                            </tr>

                        )}

                        </tbody>

                    </table>

                </div>

                {/* Back Button */}

                <div className="mt-8">

                    <Link
                        href="/admin"
                        className="text-orange-500 hover:underline font-semibold"
                    >
                        ← Back to Dashboard
                    </Link>

                </div>

            </div>

        </main>
    );
}