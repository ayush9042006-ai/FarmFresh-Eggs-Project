"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

import {
    Product,
    useProducts,
} from "@/context/ProductContext";

export default function EditProductPage() {
    const { id } = useParams();
    const router = useRouter();

    const {
        getProductById,
        updateProduct,
    } = useProducts();

    const [product, setProduct] = useState<Product>({
        id: 0,
        name: "",
        price: 0,
        image: "",
        badge: "",
        rating: 0,
        stock: "",
        description: "",
    });

    useEffect(() => {
        if (!id) return;

        const foundProduct = getProductById(Number(id));

        if (foundProduct) {
            setProduct(foundProduct);
        }
    }, [id, getProductById]);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;

        setProduct((prev) => ({
            ...prev,
            [name]:
                name === "price" || name === "rating"
                    ? Number(value)
                    : value,
        }));
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        updateProduct(product);

        alert("✅ Product updated successfully!");

        router.push("/admin/products");
    }

    return (
        <main className="min-h-screen bg-orange-50 py-10 px-6">

            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">

                <h1 className="text-4xl font-bold text-orange-500 mb-8">
                    ✏️ Edit Product
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >

                    <input
                        type="text"
                        name="name"
                        value={product.name}
                        onChange={handleChange}
                        placeholder="Product Name"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="number"
                        name="price"
                        value={product.price}
                        onChange={handleChange}
                        placeholder="Price"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="text"
                        name="badge"
                        value={product.badge}
                        onChange={handleChange}
                        placeholder="Badge"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="number"
                        step="0.1"
                        name="rating"
                        value={product.rating}
                        onChange={handleChange}
                        placeholder="Rating"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="text"
                        name="stock"
                        value={product.stock}
                        onChange={handleChange}
                        placeholder="Stock"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="text"
                        name="image"
                        value={product.image}
                        onChange={handleChange}
                        placeholder="/images/product.png"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <textarea
                        rows={5}
                        name="description"
                        value={product.description}
                        onChange={handleChange}
                        placeholder="Description"
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <div className="flex gap-4">

                        <button
                            type="submit"
                            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition"
                        >
                            💾 Update Product
                        </button>

                        <Link
                            href="/admin/products"
                            className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-xl font-semibold transition"
                        >
                            Cancel
                        </Link>

                    </div>

                </form>

            </div>

        </main>
    );
}