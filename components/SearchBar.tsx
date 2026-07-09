"use client";

import { useSearch } from "@/context/SearchContext";

export default function SearchBar() {
    const { search, setSearch } = useSearch();

    return (
        <section className="bg-white py-8 shadow-sm">
            <div className="max-w-7xl mx-auto px-8">
                <input
                    type="text"
                    placeholder="🔍 Search fresh eggs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full border-2 border-orange-300 rounded-xl px-5 py-4 text-lg focus:outline-none focus:border-orange-500"
                />
            </div>
        </section>
    );
}