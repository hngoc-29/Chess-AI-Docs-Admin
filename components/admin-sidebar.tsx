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
        <div className="relative flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground">
            {/* Signature: a ruled edge of tick marks, like the minute marks on a
                tournament clock face or the coordinate ticks along a board's
                edge. Purely decorative, kept to this one spot. */}
            <div
                className="absolute right-0 top-0 h-full w-px opacity-60"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(to bottom, var(--gold) 0px, var(--gold) 3px, transparent 3px, transparent 12px)",
                }}
                aria-hidden="true"
            />

            {/* Header */}
            <div className="border-b border-sidebar-border p-6">
                <Link href="/" className="flex items-center gap-3">
                    <span
                        className="flex h-9 w-9 items-center justify-center rounded-full border text-lg"
                        style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
                    >
                        ♔
                    </span>
                    <div>
                        <div className="font-display text-base font-bold leading-tight">{siteConfig.name}</div>
                        <div className="text-xs uppercase tracking-wide text-sidebar-muted">Admin Console</div>
                    </div>
                </Link>
            </div>

            {/* User Info */}
            <div className="border-b border-sidebar-border p-4">
                <div className="truncate text-sm font-medium">{user?.displayName || user?.email}</div>
                <div className="text-xs capitalize text-sidebar-muted">{user?.role || "admin"}</div>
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
                            className={`flex items-center gap-3 rounded-r-md border-l-2 px-3 py-2 text-sm font-medium transition-colors ${isActive
                                    ? "border-l-[var(--gold)] bg-white/5 text-[var(--gold)]"
                                    : "border-l-transparent text-sidebar-muted hover:border-l-white/20 hover:bg-white/5 hover:text-sidebar-foreground"
                                }`}
                        >
                            <Icon className="h-4.5 w-4.5" />
                            {item.title}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout */}
            <div className="border-t border-sidebar-border p-4">
                <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-muted transition-colors hover:bg-white/5 hover:text-sidebar-foreground"
                >
                    <LogOut className="h-4.5 w-4.5" />
                    Logout
                </button>
            </div>
        </div>
    );
}
