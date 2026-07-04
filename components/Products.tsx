export default function Products() {
    const products = [
        {
            name: "White Eggs",
            price: "₹180 / Tray",
            badge: "Fresh",
            emoji: "🥚",
        },
        {
            name: "Brown Eggs",
            price: "₹220 / Tray",
            badge: "Best Seller",
            emoji: "🤎",
        },
        {
            name: "Country Eggs",
            price: "₹300 / Tray",
            badge: "Organic",
            emoji: "🐔",
        },
    ];

    return (
        <section className="py-20 bg-orange-50">
            <div className="max-w-7xl mx-auto px-8">

                <h2 className="text-5xl font-bold text-center text-gray-900 mb-12">
                    Our Products
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {products.map((product) => (
                        <div
                            key={product.name}
                            className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition"
                        >
              <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm mb-4">
                {product.badge}
              </span>

                            <div className="text-7xl text-center">
                                {product.emoji}
                            </div>

                            <h3 className="text-3xl font-bold text-center mt-4 text-gray-900">
                                {product.name}
                            </h3>

                            <p className="text-center text-orange-500 text-2xl font-semibold mt-3">
                                {product.price}
                            </p>

                            <div className="flex justify-center items-center gap-4 mt-6">
                                <button className="bg-gray-200 px-3 py-2 rounded">
                                    -
                                </button>

                                <span>1</span>

                                <button className="bg-gray-200 px-3 py-2 rounded">
                                    +
                                </button>
                            </div>

                            <button className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold">
                                🛒 Add to Cart
                            </button>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}