export default function About() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">

                {/* Left Side */}
                <div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-6">
                        About FarmFresh Eggs
                    </h2>

                    <p className="text-lg text-gray-600 leading-8 mb-6">
                        We provide fresh, healthy, and organic eggs directly from our farm.
                        Our hens are raised in a clean and natural environment, ensuring
                        every egg is nutritious and delicious.
                    </p>

                    <p className="text-lg text-gray-600 leading-8">
                        Our mission is to deliver farm-fresh eggs to every home with
                        quality, freshness, and trust.
                    </p>
                </div>

                {/* Right Side */}
                <div className="flex justify-center">
                    <div className="bg-orange-100 rounded-full w-72 h-72 flex items-center justify-center shadow-xl">
                        <span className="text-8xl">🐔</span>
                    </div>
                </div>

            </div>
        </section>
    );
}