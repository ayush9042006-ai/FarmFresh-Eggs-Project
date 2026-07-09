"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type WishlistItem = {
    id: number;
    name: string;
    price: number;
    image: string;
};

type WishlistContextType = {
    wishlist: WishlistItem[];
    addToWishlist: (item: WishlistItem) => void;
    removeFromWishlist: (id: number) => void;
    isInWishlist: (id: number) => boolean;
    totalWishlistItems: number;
};

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({
                                     children,
                                 }: {
    children: ReactNode;
}) {
    const [wishlist, setWishlist] = useState<WishlistItem[]>([]);

    function addToWishlist(item: WishlistItem) {
        setWishlist((prev) => {
            const exists = prev.find((p) => p.id === item.id);

            if (exists) {
                return prev.filter((p) => p.id !== item.id);
            }

            return [...prev, item];
        });
    }

    function removeFromWishlist(id: number) {
        setWishlist((prev) => prev.filter((item) => item.id !== id));
    }

    function isInWishlist(id: number) {
        return wishlist.some((item) => item.id === id);
    }

    return (
        <WishlistContext.Provider
            value={{
                wishlist,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
                totalWishlistItems: wishlist.length,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);

    if (!context) {
        throw new Error("useWishlist must be used inside WishlistProvider");
    }

    return context;
}