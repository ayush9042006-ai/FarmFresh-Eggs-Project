export default function Products() {
    const products = [
        {
            name: "White Eggs",
            price: "₹180 / Tray",
            image: "🥚",
        },
        {
            name: "Brown Eggs",
            price: "₹220 / Tray",
            image: "🥚",
        },
        {
            name: "Country Eggs",
            price: "₹300 / Tray",
            image: "🐔",
        },
    ];

    return (
        <section className="py-20 bg-orange-50">
            <div className="max-w-7xl mx-auto px-8">
                <h2 className="text-5xl font-bold text-center mb-12">
                    Our Products
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {products.map((product, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-lg p-8 text-center hover:scale-105 duration-300"
                        >
                            <div className="text-7xl mb-5">{product.image}</div>

                            <h3 className="text-3xl font-bold">
                                {product.name}
                            </h3>

                            <p className="text-orange-500 text-2xl font-semibold mt-3">
                                {product.price}
                            </p>

                            <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg">
                                Buy Now
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}