"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminUsersApi } from "@/lib/api";
import { toast } from "sonner";
import { Search, Shield, Ban, CheckCircle } from "lucide-react";

export default function UsersPage() {
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("");
    const [providerFilter, setProviderFilter] = useState("");
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ["admin-users", page, search, roleFilter, providerFilter],
        queryFn: () =>
            adminUsersApi.getUsers({
                page,
                limit: 20,
                search,
                role: roleFilter,
                provider: providerFilter,
            }),
    });

    const updateRoleMutation = useMutation({
        mutationFn: ({ userId, role }: { userId: string; role: string }) =>
            adminUsersApi.updateUserRole(userId, role),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-users"] });
            toast.success("User role updated");
        },
        onError: () => toast.error("Failed to update role"),
    });

    const banMutation = useMutation({
        mutationFn: ({ userId, reason }: { userId: string; reason: string }) =>
            adminUsersApi.banUser(userId, reason),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-users"] });
            toast.success("User banned");
        },
        onError: () => toast.error("Failed to ban user"),
    });

    const unbanMutation = useMutation({
        mutationFn: (userId: string) => adminUsersApi.unbanUser(userId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["admin-users"] });
            toast.success("User unbanned");
        },
        onError: () => toast.error("Failed to unban user"),
    });

    const handleRoleChange = (userId: string, currentRole: string) => {
        const newRole = prompt(
            `Change role for user (current: ${currentRole})\nEnter: user, moderator, or admin`
        );
        if (newRole && ["user", "moderator", "admin"].includes(newRole)) {
            updateRoleMutation.mutate({ userId, role: newRole });
        }
    };

    const handleBan = (userId: string) => {
        const reason = prompt("Enter ban reason:");
        if (reason) {
            banMutation.mutate({ userId, reason });
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-display text-3xl font-bold">User Management</h1>
                <p className="mt-2 text-muted-foreground">
                    Manage user accounts, roles, and permissions
                </p>
            </div>

            {/* Filters */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search by email or name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg border py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                </div>
                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                >
                    <option value="">All Roles</option>
                    <option value="user">User</option>
                    <option value="moderator">Moderator</option>
                    <option value="admin">Admin</option>
                </select>
                <select
                    value={providerFilter}
                    onChange={(e) => setProviderFilter(e.target.value)}
                    className="rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                >
                    <option value="">All Sign-in Methods</option>
                    <option value="email">Email</option>
                    <option value="google">Google</option>
                    <option value="facebook">Facebook</option>
                    <option value="guest">Guest</option>
                </select>
            </div>

            {/* Users Table */}
            {isLoading ? (
                <div className="py-12 text-center text-muted-foreground">Loading users...</div>
            ) : (
                <div className="rounded-lg border">
                    <table className="w-full">
                        <thead className="border-b bg-secondary">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                    User
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                    Role
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                    Elo
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                    Games
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {data?.users?.map((user: any) => (
                                <tr key={user.id} className="hover:bg-secondary/50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2 font-medium">
                                            {user.display_name}
                                            {!!user.is_bot && (
                                                <span className="rounded border border-gold/40 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold">
                                                    Bot
                                                </span>
                                            )}
                                            {!user.is_bot && <ProviderBadge provider={user.auth_provider} />}
                                        </div>
                                        <div className="text-sm text-muted-foreground">{user.email ?? "\u2014"}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${user.role === "admin"
                                                    ? "bg-destructive/10 text-destructive"
                                                    : user.role === "moderator"
                                                        ? "bg-gold/15 text-gold"
                                                        : "bg-secondary text-secondary-foreground"
                                                }`}
                                        >
                                            {user.role || "user"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-sm tabular-nums">{user.elo || 1200}</td>
                                    <td className="px-6 py-4 font-mono text-sm tabular-nums">{user.games_played || 0}</td>
                                    <td className="px-6 py-4">
                                        {user.is_banned ? (
                                            <span className="inline-flex items-center rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive">
                                                Banned
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-full bg-signal/10 px-2.5 py-0.5 text-xs font-medium text-signal">
                                                Active
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleRoleChange(user.id, user.role || "user")}
                                                className="rounded p-1.5 hover:bg-secondary"
                                                title="Change role"
                                            >
                                                <Shield className="h-4 w-4" />
                                            </button>
                                            {user.is_banned ? (
                                                <button
                                                    onClick={() => unbanMutation.mutate(user.id)}
                                                    className="rounded p-1.5 text-signal hover:bg-secondary"
                                                    title="Unban user"
                                                >
                                                    <CheckCircle className="h-4 w-4" />
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleBan(user.id)}
                                                    className="rounded p-1.5 text-destructive hover:bg-secondary"
                                                    title="Ban user"
                                                >
                                                    <Ban className="h-4 w-4" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Pagination */}
            <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                    Total: {data?.total || 0} users
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="rounded-lg border px-4 py-2 hover:bg-secondary disabled:opacity-50"
                    >
                        Previous
                    </button>
                    <div className="rounded-lg border bg-secondary px-4 py-2 font-mono tabular-nums">
                        Page {page}
                    </div>
                    <button
                        onClick={() => setPage((p) => p + 1)}
                        disabled={!data?.users || data.users.length < 20}
                        className="rounded-lg border px-4 py-2 hover:bg-secondary disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}

function ProviderBadge({ provider }: { provider?: string }) {
    const labels: Record<string, string> = { google: "G", facebook: "f", guest: "Guest" };
    if (!provider || provider === "email" || !labels[provider]) return null;
    return (
        <span
            className="rounded border border-border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground"
            title={`Signed in with ${provider}`}
        >
            {labels[provider]}
        </span>
    );
}
