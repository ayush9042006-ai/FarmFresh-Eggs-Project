import Link from "next/link";

export default function Hero() {
    return (
        <section className="bg-gradient-to-r from-orange-50 to-amber-100 py-20">
            <div className="max-w-7xl mx-auto px-6">

                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div>

            <span className="inline-block bg-orange-100 text-orange-700 font-semibold px-4 py-2 rounded-full mb-6">
              🥚 100% Farm Fresh Eggs
            </span>

                        <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                            Fresh Eggs
                            <span className="block text-orange-600">
                Delivered to Your Doorstep
              </span>
                        </h1>

                        <p className="mt-6 text-lg text-gray-600 leading-8">
                            Enjoy premium quality farm-fresh eggs collected daily from
                            healthy hens. Rich in protein, hygienically packed, and
                            delivered directly from our farm to your home.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8">

                            <Link
                                href="#products"
                                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold transition"
                            >
                                Shop Now
                            </Link>

                            <Link
                                href="#about"
                                className="border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-xl font-semibold transition"
                            >
                                Learn More
                            </Link>

                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-2 gap-6 mt-12">

                            <div className="bg-white rounded-xl shadow p-4">
                                <div className="text-3xl mb-2">🚚</div>
                                <h3 className="font-bold text-gray-900">Fast Delivery</h3>
                                <p className="text-gray-600 text-sm">
                                    Fresh eggs delivered to your home.
                                </p>
                            </div>

                            <div className="bg-white rounded-xl shadow p-4">
                                <div className="text-3xl mb-2">🌿</div>
                                <h3 className="font-bold text-gray-900">100% Organic</h3>
                                <p className="text-gray-600 text-sm">
                                    Healthy hens raised with proper care.
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Right Content */}
                    <div className="flex justify-center">

                        <div className="bg-white rounded-3xl shadow-2xl p-10 text-center w-full max-w-md">

                            <div className="text-9xl">
                                🥚
                            </div>

                            <h2 className="text-3xl font-bold text-gray-900 mt-6">
                                Farm Fresh Eggs
                            </h2>

                            <p className="text-gray-600 mt-4">
                                High-quality eggs packed with nutrition and freshness.
                            </p>

                            <div className="grid grid-cols-3 gap-4 mt-8">

                                <div>
                                    <h3 className="text-2xl font-bold text-orange-600">
                                        100+
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        Daily Orders
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-orange-600">
                                        500+
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        Happy Customers
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold text-orange-600">
                                        5★
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        Customer Rating
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}