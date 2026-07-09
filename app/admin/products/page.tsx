import Link from "next/link";

const products = [
    {
        id: 1,
        name: "White Eggs",
        price: 180,
        stock: "In Stock",
    },
    {
        id: 2,
        name: "Brown Eggs",
        price: 220,
        stock: "In Stock",
    },
    {
        id: 3,
        name: "Country Eggs",
        price: 300,
        stock: "Limited Stock",
    },
];

export default function ProductsPage() {
    return (
        <main className="min-h-screen bg-gray-100 p-10">

            <div className="max-w-7xl mx-auto">

                <div className="flex justify-between items-center mb-8">

                    <h1 className="text-4xl font-bold text-orange-500">
                        🥚 Manage Products
                    </h1>

                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl">
                        + Add Product
                    </button>

                </div>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-orange-100">

                        <tr>

                            <th className="text-left p-4">ID</th>

                            <th className="text-left p-4">Product</th>

                            <th className="text-left p-4">Price</th>

                            <th className="text-left p-4">Stock</th>

                            <th className="text-left p-4">Actions</th>

                        </tr>

                        </thead>

                        <tbody>

                        {products.map((product) => (

                            <tr
                                key={product.id}
                                className="border-t"
                            >

                                <td className="p-4">
                                    {product.id}
                                </td>

                                <td className="p-4">
                                    {product.name}
                                </td>

                                <td className="p-4">
                                    ₹{product.price}
                                </td>

                                <td className="p-4">
                                    {product.stock}
                                </td>

                                <td className="p-4 flex gap-3">

                                    <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">
                                        Edit
                                    </button>

                                    <button className="bg-red-500 text-white px-4 py-2 rounded-lg">
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

                <Link
                    href="/admin"
                    className="inline-block mt-8 text-orange-500 font-semibold hover:underline"
                >
                    ← Back to Dashboard
                </Link>

            </div>

        </main>
    );
}