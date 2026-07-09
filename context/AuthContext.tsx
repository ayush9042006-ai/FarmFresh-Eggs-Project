"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type User = {
    name: string;
    email: string;
};

type AuthContextType = {
    user: User | null;
    login: (name: string, email: string) => void;
    logout: () => void;
    isLoggedIn: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({
                                 children,
                             }: {
    children: ReactNode;
}) {
    const [user, setUser] = useState<User | null>(null);

    function login(name: string, email: string) {
        setUser({ name, email });
    }

    function logout() {
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isLoggedIn: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}