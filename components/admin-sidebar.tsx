"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { useAuthStore } from "@/lib/auth-store";
import {
    LayoutDashboard,
    Users,
    Map,
    BarChart3,
    LogOut,
    ChevronRight
} from "lucide-react";

const navItems = [
    {
        title: "Dashboard",
        href: `/${siteConfig.adminRoute}`,
        icon: LayoutDashboard,
    },
    {
        title: "Users",
        href: `/${siteConfig.adminRoute}/users`,
        icon: Users,
    },
    {
        title: "Campaign Levels",
        href: `/${siteConfig.adminRoute}/levels`,
        icon: Map,
    },
    {
        title: "Matches",
        href: `/${siteConfig.adminRoute}/matches`,
        icon: BarChart3,
    },
];

export function AdminSidebar() {
    const pathname = usePathname();
    const { logout, user } = useAuthStore();

    const handleLogout = () => {
        logout();
        window.location.href = `/${siteConfig.adminRoute}/login`;
    };

    return (
        <div className="flex h-full w-64 flex-col border-r bg-gray-50">
            {/* Header */}
            <div className="border-b p-6">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-2xl">♔</span>
                    <div>
                        <div className="font-bold text-lg">{siteConfig.name}</div>
                        <div className="text-xs text-muted-foreground">Admin Console</div>
                    </div>
                </Link>
            </div>

            {/* User Info */}
            <div className="border-b p-4">
                <div className="text-sm font-medium">{user?.displayName || user?.email}</div>
                <div className="text-xs text-muted-foreground capitalize">
                    {user?.role || "admin"}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 p-4">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-gray-100 hover:text-foreground"
                                }`}
                        >
                            <Icon className="h-5 w-5" />
                            {item.title}
                            {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout */}
            <div className="border-t p-4">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-gray-100 hover:text-foreground transition-colors"
                >
                    <LogOut className="h-5 w-5" />
                    Logout
                </button>
            </div>
        </div>
    );
}
