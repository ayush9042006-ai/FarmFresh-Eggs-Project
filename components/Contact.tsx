export default function Contact() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-8">

                <h2 className="text-4xl font-bold text-center mb-12">
                    Contact Us
                </h2>

                <div className="grid md:grid-cols-2 gap-10">

                    <div>
                        <h3 className="text-2xl font-semibold mb-4">
                            FarmFresh Eggs
                        </h3>

                        <p className="text-gray-600 mb-4">
                            📍 Bulandshahr, Uttar Pradesh
                        </p>

                        <p className="text-gray-600 mb-4">
                            📞 +91 9876543210
                        </p>

                        <p className="text-gray-600">
                            ✉ farmfresh@gmail.com
                        </p>
                    </div>

                    <form className="space-y-4">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border p-3 rounded-lg"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full border p-3 rounded-lg"
                        />

                        <textarea
                            rows={5}
                            placeholder="Message"
                            className="w-full border p-3 rounded-lg"
                        />

                        <button
                            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg"
                        >
                            Send Message
                        </button>
                    </form>

                </div>

            </div>
        </section>
    );
}