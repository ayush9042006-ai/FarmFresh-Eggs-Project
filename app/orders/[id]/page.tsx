import Link from "next/link";

export default async function OrderDetails({
                                               params,
                                           }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <main className="min-h-screen bg-orange-50 py-10 px-6">

            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8">

                {/* Heading */}

                <div className="flex flex-col md:flex-row md:justify-between md:items-center">

                    <div>
                        <h1 className="text-4xl font-bold text-orange-500">
                            📦 Order #{id}
                        </h1>

                        <p className="text-gray-600 mt-2">
                            Order Date: 05 July 2026
                        </p>
                    </div>

                    <div className="mt-4 md:mt-0">
                        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                            Delivered
                        </span>
                    </div>

                </div>

                <hr className="my-8" />

                {/* Customer Details */}

                <div className="grid md:grid-cols-2 gap-10">

                    <div>

                        <h2 className="text-2xl font-bold mb-4">
                            👤 Customer Details
                        </h2>

                        <div className="space-y-2 text-gray-700">

                            <p>
                                <strong>Name:</strong> Ayush
                            </p>

                            <p>
                                <strong>Phone:</strong> +91 9876543210
                            </p>

                            <p>
                                <strong>Email:</strong> ayush@example.com
                            </p>

                        </div>

                    </div>

                    {/* Delivery Address */}

                    <div>

                        <h2 className="text-2xl font-bold mb-4">
                            📍 Delivery Address
                        </h2>

                        <div className="space-y-2 text-gray-700">

                            <p>Bulandshahr</p>

                            <p>Uttar Pradesh</p>

                            <p>India - 203001</p>

                        </div>

                    </div>

                </div>

                <hr className="my-8" />

                {/* Ordered Product */}

                <h2 className="text-2xl font-bold mb-6">
                    🥚 Ordered Product
                </h2>

                <div className="border rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center">

                    <div>

                        <h3 className="text-2xl font-semibold">
                            White Eggs (30 Eggs Tray)
                        </h3>

                        <p className="text-gray-600 mt-2">
                            Quantity: 3
                        </p>

                        <p className="text-orange-500 text-3xl font-bold mt-3">
                            ₹540
                        </p>

                    </div>

                    <div className="text-7xl mt-5 md:mt-0">
                        🥚
                    </div>

                </div>

                <hr className="my-8" />

                {/* Order Tracking */}

                <h2 className="text-2xl font-bold mb-5">
                    🚚 Delivery Progress
                </h2>

                <div className="space-y-4 text-lg">

                    <p>✅ Order Placed</p>

                    <p>✅ Payment Confirmed</p>

                    <p>✅ Packed</p>

                    <p>✅ Shipped</p>

                    <p>✅ Delivered</p>

                </div>

                <hr className="my-8" />

                {/* Payment */}

                <div className="flex justify-between text-xl font-semibold">

                    <span>Payment Method</span>

                    <span>Cash on Delivery</span>

                </div>

                <div className="flex justify-between text-2xl font-bold mt-4">

                    <span>Total Amount</span>

                    <span className="text-orange-500">
                        ₹540
                    </span>

                </div>

                {/* Buttons */}

                <div className="mt-10 flex flex-wrap gap-4">

                    <Link
                        href="/orders"
                        className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl transition"
                    >
                        ← Back to Orders
                    </Link>

                    <button
                        className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl transition"
                    >
                        Buy Again
                    </button>

                </div>

            </div>

        </main>
    );
}