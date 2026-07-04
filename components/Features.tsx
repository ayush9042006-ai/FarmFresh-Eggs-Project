export default function Features() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-8">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                    Why Choose FarmFresh Eggs?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition duration-300">
                        <div className="text-5xl">🥚</div>
                        <h3 className="text-2xl font-semibold mt-4 text-gray-900">
                            Farm Fresh
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Eggs collected fresh every day from healthy hens.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition duration-300">
                        <div className="text-5xl">🚚</div>
                        <h3 className="text-2xl font-semibold mt-4 text-gray-900">
                            Fast Delivery
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Delivered safely to your doorstep.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition duration-300">
                        <div className="text-5xl">🌿</div>
                        <h3 className="text-2xl font-semibold mt-4 text-gray-900">
                            Healthy & Nutritious
                        </h3>
                        <p className="mt-3 text-gray-600">
                            Rich in protein and essential nutrients for your family.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}