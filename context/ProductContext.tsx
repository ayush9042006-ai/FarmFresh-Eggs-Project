"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    ReactNode,
} from "react";

import { products as initialProducts } from "@/data/products";

export type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    badge: string;
    rating: number;
    stock: string;
    description: string;
};

type ProductContextType = {
    products: Product[];
    addProduct: (product: Product) => void;
    updateProduct: (product: Product) => void;
    deleteProduct: (id: number) => void;
    getProductById: (id: number) => Product | undefined;
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({
                                    children,
                                }: {
    children: ReactNode;
}) {
    const [products, setProducts] = useState<Product[]>([]);

    // Load products from Local Storage
    useEffect(() => {
        const storedProducts = localStorage.getItem("farmfresh-products");

        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            setProducts(initialProducts);
        }
    }, []);

    // Save products to Local Storage whenever they change
    useEffect(() => {
        if (products.length > 0) {
            localStorage.setItem(
                "farmfresh-products",
                JSON.stringify(products)
            );
        }
    }, [products]);

    // Add Product
    function addProduct(product: Product) {
        setProducts((prev) => [...prev, product]);
    }

    // Update Product
    function updateProduct(updatedProduct: Product) {
        setProducts((prev) =>
            prev.map((product) =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        );
    }

    // Delete Product
    function deleteProduct(id: number) {
        setProducts((prev) =>
            prev.filter((product) => product.id !== id)
        );
    }

    // Get Product by ID
    function getProductById(id: number) {
        return products.find((product) => product.id === id);
    }

    return (
        <ProductContext.Provider
            value={{
                products,
                addProduct,
                updateProduct,
                deleteProduct,
                getProductById,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);

    if (!context) {
        throw new Error(
            "useProducts must be used inside ProductProvider"
        );
    }

    return context;
}