"use client";

import { useQuery } from "@tanstack/react-query";
import { adminStatsApi } from "@/lib/api";
import { Users, Gamepad2, TrendingUp, Clock } from "lucide-react";

export default function AdminDashboardPage() {
    const { data: stats, isLoading } = useQuery({
        queryKey: ["admin-stats"],
        queryFn: adminStatsApi.getStats,
        refetchInterval: 30000, // Refetch every 30 seconds
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-muted-foreground">Loading statistics...</div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Dashboard</h1>
                <p className="text-muted-foreground mt-2">
                    Overview of platform statistics and activity
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Users"
                    value={stats?.totalUsers?.toLocaleString() || "0"}
                    icon={<Users className="h-5 w-5" />}
                    description="Registered accounts"
                />
                <StatCard
                    title="Active Today"
                    value={stats?.activeUsersToday?.toLocaleString() || "0"}
                    icon={<TrendingUp className="h-5 w-5" />}
                    description="Users online in last 24h"
                />
                <StatCard
                    title="Total Matches"
                    value={stats?.totalMatches?.toLocaleString() || "0"}
                    icon={<Gamepad2 className="h-5 w-5" />}
                    description="Games played"
                />
                <StatCard
                    title="Online Now"
                    value={stats?.onlineNow?.toLocaleString() || "0"}
                    icon={<Clock className="h-5 w-5" />}
                    description="Currently connected"
                />
            </div>

            {/* Recent Activity */}
            <div className="rounded-lg border bg-card">
                <div className="border-b p-6">
                    <h2 className="text-xl font-semibold">Recent Activity</h2>
                </div>
                <div className="p-6">
                    <div className="space-y-4">
                        <ActivityItem
                            type="user"
                            message="5 new users registered in the last hour"
                            time="Just now"
                        />
                        <ActivityItem
                            type="match"
                            message="127 matches completed today"
                            time="1 hour ago"
                        />
                        <ActivityItem
                            type="level"
                            message="Level 'Advanced Endgame' completed 23 times"
                            time="2 hours ago"
                        />
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-lg border bg-card">
                <div className="border-b p-6">
                    <h2 className="text-xl font-semibold">Quick Actions</h2>
                </div>
                <div className="p-6">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <QuickActionButton
                            title="Manage Users"
                            description="View and moderate user accounts"
                            href="/console/users"
                        />
                        <QuickActionButton
                            title="Create Level"
                            description="Add new campaign level"
                            href="/console/levels"
                        />
                        <QuickActionButton
                            title="View Matches"
                            description="Monitor ongoing games"
                            href="/console/matches"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({
    title,
    value,
    icon,
    description,
}: {
    title: string;
    value: string;
    icon: React.ReactNode;
    description: string;
}) {
    return (
        <div className="rounded-lg border bg-card p-6">
            <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-muted-foreground">{title}</div>
                <div className="text-muted-foreground">{icon}</div>
            </div>
            <div className="mt-3">
                <div className="text-3xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground mt-1">{description}</p>
            </div>
        </div>
    );
}

function ActivityItem({
    type,
    message,
    time,
}: {
    type: string;
    message: string;
    time: string;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="mt-0.5 h-2 w-2 rounded-full bg-primary" />
            <div className="flex-1">
                <p className="text-sm">{message}</p>
                <p className="text-xs text-muted-foreground mt-1">{time}</p>
            </div>
        </div>
    );
}

function QuickActionButton({
    title,
    description,
    href,
}: {
    title: string;
    description: string;
    href: string;
}) {
    return (
        <a
            href={href}
            className="flex flex-col gap-2 rounded-lg border p-4 hover:bg-gray-50 transition-colors"
        >
            <div className="font-medium">{title}</div>
            <div className="text-sm text-muted-foreground">{description}</div>
        </a>
    );
}
