"use client";

import { useAuthStore } from "@/lib/auth-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { siteConfig } from "@/lib/config";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, user, hasHydrated } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        // Don't make any redirect decision until the persisted auth state
        // has actually loaded from localStorage. Without this check,
        // every fresh page load of a /console page hits one render where
        // isAuthenticated is still the default `false` - even for an
        // already-logged-in user - and this effect would immediately
        // bounce them to /login before hydration had a chance to catch up.
        if (!hasHydrated) return;

        if (!isAuthenticated) {
            router.push(`/${siteConfig.adminRoute}/login`);
            return;
        }

        // Check if user has admin or moderator role
        if (user?.role !== "admin" && user?.role !== "moderator") {
            router.push("/");
            return;
        }
    }, [hasHydrated, isAuthenticated, user, router]);

    if (!hasHydrated || !isAuthenticated || (user?.role !== "admin" && user?.role !== "moderator")) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <div className="text-4xl mb-4">🔒</div>
                    <p className="text-muted-foreground">Checking authentication...</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
