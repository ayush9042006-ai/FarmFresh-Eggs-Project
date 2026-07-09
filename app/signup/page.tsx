"use client";

import Link from "next/link";

export default function SignupPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-orange-50">

            <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">

                <h1 className="text-4xl font-bold text-center text-orange-500 mb-8">
                    Create Account
                </h1>

                <form className="space-y-5">

                    <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full border p-3 rounded-lg"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full border p-3 rounded-lg"
                    />

                    <button
                        className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600"
                    >
                        Create Account
                    </button>

                </form>

                <p className="text-center mt-6">

                    Already have an account?

                    <Link
                        href="/login"
                        className="text-orange-500 font-semibold ml-2"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>
    );
}
