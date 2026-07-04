export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-white shadow-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

                {/* Logo */}
                <h1 className="text-3xl font-bold text-orange-500">
                    🥚 FarmFresh Eggs
                </h1>

                {/* Navigation */}
                <ul className="hidden md:flex gap-8 font-medium">
                    <li className="cursor-pointer hover:text-orange-500">Home</li>
                    <li className="cursor-pointer hover:text-orange-500">Products</li>
                    <li className="cursor-pointer hover:text-orange-500">About</li>
                    <li className="cursor-pointer hover:text-orange-500">Contact</li>
                </ul>

                {/* Right Side */}
                <div className="flex items-center gap-5">

                    <button className="text-2xl">
                        🔍
                    </button>

                    <button className="text-2xl">
                        ❤️
                    </button>

                    <button className="relative text-2xl">
                        🛒
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
              0
            </span>
                    </button>

                </div>

            </div>
        </nav>
    );
}