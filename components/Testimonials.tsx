export default function Testimonials() {
    return (
        <section className="py-20 bg-orange-50">
            <div className="max-w-7xl mx-auto px-8">

                <h2 className="text-4xl font-bold text-center mb-14">
                    What Our Customers Say
                </h2>

                <div className="grid md:grid-cols-3 gap-8">

                    {/* Review 1 */}
                    <div className="bg-white p-8 rounded-xl shadow-lg">
                        <div className="text-5xl mb-4">⭐⭐⭐⭐⭐</div>

                        <p className="text-gray-600 mb-6">
                            "The eggs are always fresh and taste amazing. Delivery is
                            always on time."
                        </p>

                        <h3 className="font-bold text-lg">Rahul Sharma</h3>
                        <p className="text-gray-500">Bulandshahr</p>
                    </div>

                    {/* Review 2 */}
                    <div className="bg-white p-8 rounded-xl shadow-lg">
                        <div className="text-5xl mb-4">⭐⭐⭐⭐⭐</div>

                        <p className="text-gray-600 mb-6">
                            "Best quality eggs I've purchased. My family loves them."
                        </p>

                        <h3 className="font-bold text-lg">Priya Verma</h3>
                        <p className="text-gray-500">Noida</p>
                    </div>

                    {/* Review 3 */}
                    <div className="bg-white p-8 rounded-xl shadow-lg">
                        <div className="text-5xl mb-4">⭐⭐⭐⭐⭐</div>

                        <p className="text-gray-600 mb-6">
                            "Healthy, clean, and affordable eggs. Highly recommended!"
                        </p>

                        <h3 className="font-bold text-lg">Amit Singh</h3>
                        <p className="text-gray-500">Ghaziabad</p>
                    </div>

                </div>

            </div>
        </section>
    );
}