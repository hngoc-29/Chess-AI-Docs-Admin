"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/lib/auth-store";
import { siteConfig } from "@/lib/config";
import { toast } from "sonner";

export default function AdminLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { login } = useAuthStore();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = await authApi.login(email, password);

            // Store token
            // Note: the backend returns { user, accessToken, refreshToken } -
            // there is no `token` field. Reading data.token here silently
            // stored "undefined" as the token, so every request after
            // login (starting with the very next line) was sent with an
            // invalid Authorization header and got rejected with 401.
            localStorage.setItem("token", data.accessToken);

            // Get user profile
            // GET /api/auth/me responds with { user: {...} }, not the
            // profile fields directly - unwrap it before reading .role.
            const me = await authApi.me();
            const userData = me.user;

            // Check if user has admin/moderator role
            if (userData.role !== "admin" && userData.role !== "moderator") {
                toast.error("Access denied. Admin or moderator role required.");
                localStorage.removeItem("token");
                return;
            }

            // Update auth store
            login(data.accessToken, userData);

            toast.success("Login successful!");
            router.push(`/${siteConfig.adminRoute}`);
        } catch (error: any) {
            console.error("Login error:", error);
            toast.error(error.response?.data?.error || "Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-sidebar px-4">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center">
                    <span
                        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 text-2xl"
                        style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
                    >
                        ♔
                    </span>
                    <h1 className="font-display text-2xl font-bold text-sidebar-foreground">
                        {siteConfig.name}
                    </h1>
                    <p className="mt-2 text-sm uppercase tracking-wide text-sidebar-muted">Admin Console</p>
                </div>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-lg border bg-card p-8 shadow-lg">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-medium">
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                                placeholder="admin@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-2 block text-sm font-medium">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-ring"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                    <p className="text-center text-sm text-muted-foreground">
                        This is a restricted area. Unauthorized access is prohibited.
                    </p>
                </form>
            </div>
        </div>
    );
}
