"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProducts } from "@/context/ProductContext";

export default function AddProductPage() {
    const router = useRouter();
    const { products, addProduct } = useProducts();

    const [product, setProduct] = useState({
        name: "",
        price: "",
        image: "",
        badge: "",
        rating: "",
        stock: "",
        description: "",
    });

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        setProduct({
            ...product,
            [e.target.name]: e.target.value,
        });
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (
            !product.name ||
            !product.price ||
            !product.image ||
            !product.badge ||
            !product.rating ||
            !product.stock ||
            !product.description
        ) {
            alert("Please fill all fields.");
            return;
        }

        addProduct({
            id: Date.now(),
            name: product.name,
            price: Number(product.price),
            image: product.image,
            badge: product.badge,
            rating: Number(product.rating),
            stock: product.stock,
            description: product.description,
        });

        alert("✅ Product Added Successfully!");

        router.push("/admin/products");
    }

    return (
        <main className="min-h-screen bg-orange-50 py-10 px-6">
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">

                <h1 className="text-4xl font-bold text-orange-500 mb-8">
                    ➕ Add New Product
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={product.name}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={product.price}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="text"
                        name="image"
                        placeholder="/images/white-eggs.png"
                        value={product.image}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="text"
                        name="badge"
                        placeholder="Badge (Fresh, Organic...)"
                        value={product.badge}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="number"
                        step="0.1"
                        name="rating"
                        placeholder="Rating"
                        value={product.rating}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        type="text"
                        name="stock"
                        placeholder="Stock Status"
                        value={product.stock}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <textarea
                        rows={5}
                        name="description"
                        placeholder="Description"
                        value={product.description}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    />

                    <div className="flex gap-4">

                        <button
                            type="submit"
                            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold"
                        >
                            ➕ Add Product
                        </button>

                        <button
                            type="button"
                            onClick={() => router.push("/admin/products")}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-xl font-semibold"
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>
        </main>
    );
}