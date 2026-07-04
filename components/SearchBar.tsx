export default function SearchBar() {
    return (
        <section className="py-8 bg-orange-50">
            <div className="max-w-4xl mx-auto px-8">
                <input
                    type="text"
                    placeholder="🔍 Search eggs..."
                    className="w-full border rounded-xl p-4 text-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
            </div>
        </section>
    );
}