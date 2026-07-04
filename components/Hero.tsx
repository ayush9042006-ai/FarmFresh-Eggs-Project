export default function Hero() {
    return (
        <section className="bg-orange-50 py-24">
            <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between">

                <div>
                    <h1 className="text-6xl font-bold text-gray-900">
                        Farm Fresh Eggs
                    </h1>

                    <p className="mt-6 text-xl text-gray-600">
                        Healthy • Organic • Delivered Fresh Every Morning
                    </p>

                    <button className="mt-8 bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition">
                        Shop Now
                    </button>
                </div>

                <div className="text-9xl mt-10 md:mt-0">
                    🥚
                </div>

            </div>
        </section>
    );
}