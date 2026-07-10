"use client";

import { useAuthStore } from "@/lib/auth-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { siteConfig } from "@/lib/config";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, user } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push(`/${siteConfig.adminRoute}/login`);
            return;
        }

        // Check if user has admin or moderator role
        if (user?.role !== "admin" && user?.role !== "moderator") {
            router.push("/");
            return;
        }
    }, [isAuthenticated, user, router]);

    if (!isAuthenticated || (user?.role !== "admin" && user?.role !== "moderator")) {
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
