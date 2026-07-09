import React from "react";
import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";

import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import SearchProvider from "@/context/SearchContext";
import { OrderProvider } from "@/context/OrderContext";

export const metadata: Metadata = {
    title: "FarmFresh Eggs",
    description: "Fresh Farm Eggs Delivered to Your Doorstep",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body>
        <AuthProvider>
            <WishlistProvider>
                <CartProvider>
                    <OrderProvider>
                        <SearchProvider>
                            <Navbar />
                            {children}
                        </SearchProvider>
                    </OrderProvider>
                </CartProvider>
            </WishlistProvider>
        </AuthProvider>
        </body>
        </html>
    );
}