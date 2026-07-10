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
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ["admin-users", page, search, roleFilter],
        queryFn: () =>
            adminUsersApi.getUsers({
                page,
                limit: 20,
                search,
                role: roleFilter,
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
                <h1 className="text-3xl font-bold">User Management</h1>
                <p className="text-muted-foreground mt-2">
                    Manage user accounts, roles, and permissions
                </p>
            </div>

            {/* Filters */}
            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search by email or name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>
                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    <option value="">All Roles</option>
                    <option value="user">User</option>
                    <option value="moderator">Moderator</option>
                    <option value="admin">Admin</option>
                </select>
            </div>

            {/* Users Table */}
            {isLoading ? (
                <div className="text-center py-12">Loading users...</div>
            ) : (
                <div className="rounded-lg border">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    User
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Role
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    ELO
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Games
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Status
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {data?.users?.map((user: any) => (
                                <tr key={user.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4">
                                        <div className="font-medium">{user.display_name}</div>
                                        <div className="text-sm text-gray-500">{user.email}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === "admin"
                                                    ? "bg-red-100 text-red-800"
                                                    : user.role === "moderator"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : "bg-gray-100 text-gray-800"
                                                }`}
                                        >
                                            {user.role || "user"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm">{user.elo || 1200}</td>
                                    <td className="px-6 py-4 text-sm">{user.games_played || 0}</td>
                                    <td className="px-6 py-4">
                                        {user.is_banned ? (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                Banned
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                Active
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleRoleChange(user.id, user.role || "user")}
                                                className="p-1.5 hover:bg-gray-100 rounded"
                                                title="Change role"
                                            >
                                                <Shield className="h-4 w-4" />
                                            </button>
                                            {user.is_banned ? (
                                                <button
                                                    onClick={() => unbanMutation.mutate(user.id)}
                                                    className="p-1.5 hover:bg-gray-100 rounded text-green-600"
                                                    title="Unban user"
                                                >
                                                    <CheckCircle className="h-4 w-4" />
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleBan(user.id)}
                                                    className="p-1.5 hover:bg-gray-100 rounded text-red-600"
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
                        className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
                    >
                        Previous
                    </button>
                    <div className="px-4 py-2 border rounded-lg bg-gray-50">
                        Page {page}
                    </div>
                    <button
                        onClick={() => setPage((p) => p + 1)}
                        disabled={!data?.users || data.users.length < 20}
                        className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
