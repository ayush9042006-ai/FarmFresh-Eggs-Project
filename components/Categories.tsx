export default function Categories() {
    const categories = [
        "🥚 White Eggs",
        "🤎 Brown Eggs",
        "🐔 Country Eggs",
        "🥚 Organic Eggs",
    ];

    return (
        <section className="py-10 bg-white">
            <div className="max-w-7xl mx-auto px-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    Shop by Category
                </h2>

                <div className="flex flex-wrap gap-4">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className="px-6 py-3 rounded-full bg-orange-100 text-orange-700 font-medium hover:bg-orange-500 hover:text-white transition"
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}