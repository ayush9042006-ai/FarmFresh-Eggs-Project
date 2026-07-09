"use client";

import Link from "next/link";

export default function SuccessPage() {
    const orderId = Math.floor(
        100000 + Math.random() * 900000
    );

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 2);

    return (
        <main className="min-h-screen bg-orange-50 flex items-center justify-center px-4">

            <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-xl w-full text-center">

                <div className="text-7xl mb-4">
                    ✅
                </div>

                <h1 className="text-4xl font-bold text-green-600">
                    Order Placed Successfully!
                </h1>

                <p className="text-gray-600 mt-4">
                    Thank you for shopping with
                    <span className="font-semibold text-orange-500">
                        {" "}FarmFresh Eggs
                    </span>.
                </p>

                <div className="bg-orange-50 rounded-xl p-6 mt-8 text-left">

                    <p className="mb-3">
                        <strong>Order ID:</strong> #{orderId}
                    </p>

                    <p className="mb-3">
                        <strong>Status:</strong>
                        <span className="text-green-600 font-semibold">
                            {" "}Confirmed
                        </span>
                    </p>

                    <p>
                        <strong>Estimated Delivery:</strong>{" "}
                        {deliveryDate.toDateString()}
                    </p>

                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">

                    <Link
                        href="/"
                        className="bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
                    >
                        Continue Shopping
                    </Link>

                    <Link
                        href="/account"
                        className="border border-orange-500 text-orange-500 hover:bg-orange-50 py-3 rounded-xl font-semibold transition"
                    >
                        My Account
                    </Link>

                </div>

            </div>

        </main>
    );
}