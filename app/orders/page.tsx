"use client";

import Link from "next/link";

export default function OrdersPage() {
    const orders = [
        {
            id: "102541",
            status: "Delivered",
            total: 540,
            date: "05 July 2026",
        },
        {
            id: "102337",
            status: "Out for Delivery",
            total: 300,
            date: "03 July 2026",
        },
        {
            id: "102120",
            status: "Processing",
            total: 180,
            date: "01 July 2026",
        },
    ];

    return (
        <main className="min-h-screen bg-orange-50 py-10 px-4">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-4xl font-bold text-orange-500 mb-8">
                    📦 My Orders
                </h1>

                <div className="space-y-6">

                    {orders.map((order) => (

                        <Link
                            key={order.id}
                            href={`/orders/${order.id}`}
                            className="block"
                        >

                            <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row md:items-center md:justify-between hover:shadow-2xl hover:scale-[1.02] transition duration-300 cursor-pointer">

                                <div>

                                    <h2 className="text-2xl font-bold">
                                        Order #{order.id}
                                    </h2>

                                    <p className="text-gray-600 mt-2">
                                        Date: {order.date}
                                    </p>

                                </div>

                                <div className="mt-4 md:mt-0 text-right">

                                    <p className="text-lg">
                                        Status:
                                        <span className="ml-2 font-semibold text-green-600">
                                            {order.status}
                                        </span>
                                    </p>

                                    <p className="text-xl font-bold text-orange-500 mt-2">
                                        ₹{order.total}
                                    </p>

                                    <p className="text-orange-500 font-semibold mt-3">
                                        View Details →
                                    </p>

                                </div>

                            </div>

                        </Link>

                    ))}

                </div>

            </div>

        </main>
    );
}