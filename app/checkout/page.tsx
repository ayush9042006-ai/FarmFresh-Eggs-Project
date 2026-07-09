"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
    const { cart, totalItems, totalPrice } = useCart();
    const router = useRouter();

    const deliveryCharge = totalPrice >= 500 ? 0 : 40;
    const gst = Math.round(totalPrice * 0.05);
    const grandTotal = totalPrice + deliveryCharge + gst;

    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        payment: "Cash on Delivery",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const placeOrder = () => {
        if (
            !form.name ||
            !form.phone ||
            !form.email ||
            !form.address ||
            !form.city ||
            !form.state ||
            !form.pincode
        ) {
            alert("Please fill all fields.");
            return;
        }

        alert("🎉 Order Placed Successfully!");
        router.push("/success");
    };

    return (
        <main className="min-h-screen bg-orange-50 py-10">

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-6">

                {/* Customer Details */}

                <div className="bg-white rounded-2xl shadow-xl p-8">

                    <h1 className="text-3xl font-bold text-orange-500 mb-6">
                        Customer Details
                    </h1>

                    <input
                        name="name"
                        placeholder="Full Name"
                        className="w-full border p-3 rounded-lg mb-4 text-black"
                        onChange={handleChange}
                    />

                    <input
                        name="phone"
                        placeholder="Phone Number"
                        className="w-full border p-3 rounded-lg mb-4 text-black"
                        onChange={handleChange}
                    />

                    <input
                        name="email"
                        placeholder="Email Address"
                        className="w-full border p-3 rounded-lg mb-4 text-black"
                        onChange={handleChange}
                    />

                    <textarea
                        name="address"
                        placeholder="Delivery Address"
                        className="w-full border p-3 rounded-lg mb-4 text-black"
                        rows={4}
                        onChange={handleChange}
                    />

                    <input
                        name="city"
                        placeholder="City"
                        className="w-full border p-3 rounded-lg mb-4 text-black"
                        onChange={handleChange}
                    />

                    <input
                        name="state"
                        placeholder="State"
                        className="w-full border p-3 rounded-lg mb-4 text-black"
                        onChange={handleChange}
                    />

                    <input
                        name="pincode"
                        placeholder="PIN Code"
                        className="w-full border p-3 rounded-lg mb-4 text-black"
                        onChange={handleChange}
                    />

                    <select
                        name="payment"
                        className="w-full border p-3 rounded-lg text-black"
                        onChange={handleChange}
                    >
                        <option>Cash on Delivery</option>
                        <option>UPI</option>
                        <option>Credit Card</option>
                        <option>Debit Card</option>
                    </select>

                </div>

                {/* Order Summary */}

                <div className="bg-white rounded-2xl shadow-xl p-8">

                    <h2 className="text-3xl font-bold text-orange-500 mb-6">
                        Order Summary
                    </h2>

                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-between border-b py-3"
                        >
                            <span>
                                {item.name} × {item.quantity}
                            </span>

                            <span className="font-semibold">
                                ₹{item.price * item.quantity}
                            </span>
                        </div>
                    ))}

                    <div className="mt-6 space-y-3">

                        <div className="flex justify-between">
                            <span>Total Items</span>
                            <span>{totalItems}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>₹{totalPrice}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Delivery</span>
                            <span>
                                {deliveryCharge === 0
                                    ? "FREE"
                                    : `₹${deliveryCharge}`}
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span>GST (5%)</span>
                            <span>₹{gst}</span>
                        </div>

                        <hr />

                        <div className="flex justify-between text-2xl font-bold">
                            <span>Grand Total</span>
                            <span className="text-orange-600">
                                ₹{grandTotal}
                            </span>
                        </div>

                        {deliveryCharge === 0 && (
                            <p className="text-green-600 font-medium">
                                🎉 Congratulations! You got FREE Delivery.
                            </p>
                        )}

                    </div>

                    <button
                        onClick={placeOrder}
                        className="mt-8 w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl text-xl font-bold transition"
                    >
                        🛒 Place Order
                    </button>

                </div>

            </div>

        </main>
    );
}