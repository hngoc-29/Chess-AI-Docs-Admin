"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
    id: string;
    email: string;
    displayName: string;
    role?: string;
}

interface AuthState {
    token: string | null;
    user: User | null;
    isAuthenticated: boolean;
    // Zustand's persist middleware reads from localStorage asynchronously,
    // after the first render. Until this flips to true, `isAuthenticated`
    // is still the default `false` even for an already-logged-in user -
    // consumers (see ProtectedRoute) must wait for it before redirecting
    // anywhere, or they'll bounce a valid session to /login.
    hasHydrated: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
    setUser: (user: User) => void;
    setHasHydrated: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            token: null,
            user: null,
            isAuthenticated: false,
            hasHydrated: false,

            login: (token, user) => {
                // apiClient's request interceptor (lib/api.ts) reads this
                // raw "token" key directly rather than going through
                // Zustand, so both must always be written together -
                // otherwise the two can drift out of sync (see logout()).
                localStorage.setItem("token", token);
                set({ token, user, isAuthenticated: true });
            },

            logout: () => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                set({ token: null, user: null, isAuthenticated: false });
            },

            setUser: (user) => set({ user }),
            setHasHydrated: (value) => set({ hasHydrated: value }),
        }),
        {
            name: "auth-storage",
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated(true);
            },
        }
    )
);
