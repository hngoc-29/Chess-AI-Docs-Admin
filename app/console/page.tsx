"use client";

import { useQuery } from "@tanstack/react-query";
import { adminStatsApi, adminMatchesApi } from "@/lib/api";
import { Users, Gamepad2, TrendingUp, Radio } from "lucide-react";

interface RecentMatch {
    id: string;
    white_name: string | null;
    black_name: string | null;
    result_type: string;
    ended_at: string;
}

export default function AdminDashboardPage() {
    const { data: stats, isLoading } = useQuery({
        queryKey: ["admin-stats"],
        queryFn: adminStatsApi.getStats,
        refetchInterval: 30000,
    });

    // Reuses the same endpoint the Matches page uses - "recent activity"
    // here is just its most recent few rows, so this stays real data
    // instead of a second, separately-maintained feed.
    const { data: matchesData } = useQuery({
        queryKey: ["admin-matches", 1, ""],
        queryFn: () => adminMatchesApi.getMatches({ page: 1, limit: 5 }),
        refetchInterval: 30000,
    });

    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="text-muted-foreground">Loading statistics...</div>
            </div>
        );
    }

    const recent = matchesData?.completed?.slice(0, 5) ?? [];
    const liveCount = matchesData?.live?.length ?? 0;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-display text-3xl font-bold">Dashboard</h1>
                <p className="mt-2 text-muted-foreground">Overview of platform statistics and activity</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Users"
                    value={stats?.totalUsers?.toLocaleString() || "0"}
                    icon={<Users className="h-5 w-5" />}
                    description={
                        stats?.botAccounts
                            ? `Registered accounts (+${stats.botAccounts} matchmaking bots)`
                            : "Registered accounts"
                    }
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
                    title="Live Games"
                    value={(stats?.liveGames ?? liveCount).toLocaleString()}
                    icon={<Radio className="h-5 w-5 text-signal" />}
                    description="In progress right now"
                    accent
                />
            </div>

            {/* Recent Activity */}
            <div className="rounded-lg border bg-card">
                <div className="border-b p-6">
                    <h2 className="font-display text-xl font-semibold">Recent Matches</h2>
                </div>
                <div className="divide-y">
                    {recent.length === 0 && (
                        <div className="p-6 text-sm text-muted-foreground">No matches completed yet.</div>
                    )}
                    {recent.map((m: RecentMatch) => (
                        <div key={m.id} className="flex items-center justify-between p-4 px-6">
                            <div className="flex items-center gap-3">
                                <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                                <p className="text-sm">
                                    <span className="font-medium">{m.white_name ?? "Unknown"}</span>
                                    <span className="text-muted-foreground"> vs </span>
                                    <span className="font-medium">{m.black_name ?? "Unknown"}</span>
                                    <span className="text-muted-foreground"> · {m.result_type}</span>
                                </p>
                            </div>
                            <p className="font-mono text-xs text-muted-foreground">
                                {new Date(m.ended_at).toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-lg border bg-card">
                <div className="border-b p-6">
                    <h2 className="font-display text-xl font-semibold">Quick Actions</h2>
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
    accent,
}: {
    title: string;
    value: string;
    icon: React.ReactNode;
    description: string;
    accent?: boolean;
}) {
    return (
        <div className={`rounded-lg border bg-card p-6 ${accent ? "border-signal/30" : ""}`}>
            <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-muted-foreground">{title}</div>
                <div className="text-muted-foreground">{icon}</div>
            </div>
            <div className="mt-3">
                <div className="font-mono text-3xl font-bold tabular-nums">{value}</div>
                <p className="mt-1 text-xs text-muted-foreground">{description}</p>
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
            className="flex flex-col gap-2 rounded-lg border p-4 transition-colors hover:bg-secondary"
        >
            <div className="font-medium">{title}</div>
            <div className="text-sm text-muted-foreground">{description}</div>
        </a>
    );
}
