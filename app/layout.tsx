import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { ProductProvider } from "@/context/ProductContext";
import { AuthProvider } from "@/context/AuthContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { CartProvider } from "@/context/CartContext";
import { SearchProvider } from "@/context/SearchContext";

export const metadata: Metadata = {
    title: "FarmFresh Eggs",
    description: "Farm Fresh Eggs Delivered to Your Home",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body>

        <ProductProvider>

            <AuthProvider>

                <WishlistProvider>

                    <CartProvider>

                        <SearchProvider>

                            <Navbar />

                            {children}

                            <Footer />

                        </SearchProvider>

                    </CartProvider>

                </WishlistProvider>

            </AuthProvider>

        </ProductProvider>

        </body>
        </html>
    );
}