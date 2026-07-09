import Link from "next/link";

export default function AdminDashboard() {
    return (
        <main className="min-h-screen bg-gray-100 flex">

            {/* Sidebar */}

            <aside className="w-72 bg-white shadow-xl p-6">

                <h1 className="text-3xl font-bold text-orange-500 mb-10">
                    🥚 Farm Admin
                </h1>

                <nav className="space-y-4">

                    <Link
                        href="/admin"
                        className="block bg-orange-500 text-white px-5 py-3 rounded-xl font-semibold"
                    >
                        📊 Dashboard
                    </Link>

                    <Link
                        href="/admin/products"
                        className="block hover:bg-orange-100 px-5 py-3 rounded-xl transition"
                    >
                        🥚 Products
                    </Link>

                    <Link
                        href="/admin/orders"
                        className="block hover:bg-orange-100 px-5 py-3 rounded-xl transition"
                    >
                        📦 Orders
                    </Link>

                    <Link
                        href="/admin/customers"
                        className="block hover:bg-orange-100 px-5 py-3 rounded-xl transition"
                    >
                        👥 Customers
                    </Link>

                    <Link
                        href="/"
                        className="block hover:bg-orange-100 px-5 py-3 rounded-xl transition"
                    >
                        🏠 Back to Website
                    </Link>

                </nav>

            </aside>

            {/* Main Content */}

            <section className="flex-1 p-10">

                <h1 className="text-5xl font-bold text-orange-500 mb-10">
                    Dashboard
                </h1>

                {/* Cards */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <p className="text-gray-500">
                            Products
                        </p>

                        <h2 className="text-5xl font-bold text-orange-500 mt-3">
                            3
                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <p className="text-gray-500">
                            Orders
                        </p>

                        <h2 className="text-5xl font-bold text-blue-500 mt-3">
                            28
                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <p className="text-gray-500">
                            Customers
                        </p>

                        <h2 className="text-5xl font-bold text-green-500 mt-3">
                            16
                        </h2>

                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">

                        <p className="text-gray-500">
                            Revenue
                        </p>

                        <h2 className="text-5xl font-bold text-red-500 mt-3">
                            ₹12,500
                        </h2>

                    </div>

                </div>

                {/* Recent Orders */}

                <div className="bg-white rounded-2xl shadow-lg mt-10 p-8">

                    <h2 className="text-3xl font-bold mb-6">
                        Recent Orders
                    </h2>

                    <table className="w-full">

                        <thead>

                        <tr className="border-b">

                            <th className="text-left py-3">Order ID</th>

                            <th className="text-left py-3">Customer</th>

                            <th className="text-left py-3">Amount</th>

                            <th className="text-left py-3">Status</th>

                        </tr>

                        </thead>

                        <tbody>

                        <tr className="border-b">

                            <td className="py-4">#102541</td>

                            <td>Ayush</td>

                            <td>₹540</td>

                            <td className="text-green-600 font-semibold">
                                Delivered
                            </td>

                        </tr>

                        <tr className="border-b">

                            <td className="py-4">#102337</td>

                            <td>Rahul</td>

                            <td>₹300</td>

                            <td className="text-orange-500 font-semibold">
                                Processing
                            </td>

                        </tr>

                        <tr>

                            <td className="py-4">#102120</td>

                            <td>Anjali</td>

                            <td>₹180</td>

                            <td className="text-blue-500 font-semibold">
                                Shipped
                            </td>

                        </tr>

                        </tbody>

                    </table>

                </div>

            </section>

        </main>
    );
}