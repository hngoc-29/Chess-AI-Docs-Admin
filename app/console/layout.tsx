"use client";

import { ProtectedRoute } from "@/components/protected-route";
import { AdminSidebar } from "@/components/admin-sidebar";
import { usePathname } from "next/navigation";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isLoginPage = pathname?.endsWith("/login");

    // Don't wrap login page in ProtectedRoute
    if (isLoginPage) {
        return <>{children}</>;
    }

    return (
        <ProtectedRoute>
            <div className="flex h-screen">
                <AdminSidebar />
                <main className="flex-1 overflow-y-auto bg-background">
                    <div className="container py-8">
                        {children}
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
