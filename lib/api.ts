import axios from "axios";
import { siteConfig } from "./config";
import { useAuthStore } from "./auth-store";

// Create axios instance
export const apiClient = axios.create({
    baseURL: siteConfig.apiUrl,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor - add auth token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor - handle auth errors
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Goes through the store's logout() rather than clearing
            // localStorage directly, so the raw "token" key AND the
            // Zustand-persisted "auth-storage" key are cleared together.
            // Previously only the raw key was cleared here, so a stale
            // "auth-storage" could still say isAuthenticated: true on the
            // next page load even though the token had just been evicted.
            useAuthStore.getState().logout();
            window.location.href = `/${siteConfig.adminRoute}/login`;
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authApi = {
    login: async (email: string, password: string) => {
        const { data } = await apiClient.post("/api/auth/login", {
            email,
            password,
        });
        return data;
    },

    me: async () => {
        const { data } = await apiClient.get("/api/auth/me");
        return data;
    },
};

// Admin Users API
export const adminUsersApi = {
    getUsers: async (params: {
        page?: number;
        limit?: number;
        search?: string;
        role?: string;
        provider?: string;
    }) => {
        const { data } = await apiClient.get("/api/admin/users", { params });
        return data;
    },

    updateUserRole: async (userId: string, role: string) => {
        const { data } = await apiClient.patch(`/api/admin/users/${userId}/role`, {
            role,
        });
        return data;
    },

    banUser: async (userId: string, reason: string, duration?: number) => {
        const { data } = await apiClient.post(`/api/admin/users/${userId}/ban`, {
            reason,
            duration,
        });
        return data;
    },

    unbanUser: async (userId: string) => {
        const { data } = await apiClient.post(`/api/admin/users/${userId}/unban`);
        return data;
    },
};

// Admin Stats API
export const adminStatsApi = {
    getStats: async () => {
        const { data } = await apiClient.get("/api/admin/stats");
        return data;
    },
};

// Admin Matches API
export const adminMatchesApi = {
    getMatches: async (params?: { page?: number; limit?: number; rated?: boolean }) => {
        const { data } = await apiClient.get("/api/admin/matches", { params });
        return data;
    },
};

// Admin Levels API
export const adminLevelsApi = {
    getLevels: async (params?: { published?: boolean }) => {
        const { data } = await apiClient.get("/api/admin/levels", { params });
        return data;
    },

    getLevel: async (id: string) => {
        const { data } = await apiClient.get(`/api/admin/levels/${id}`);
        return data;
    },

    createLevel: async (level: any) => {
        const { data } = await apiClient.post("/api/admin/levels", level);
        return data;
    },

    updateLevel: async (id: string, level: any) => {
        const { data } = await apiClient.patch(`/api/admin/levels/${id}`, level);
        return data;
    },

    deleteLevel: async (id: string) => {
        const { data } = await apiClient.delete(`/api/admin/levels/${id}`);
        return data;
    },

    getLevelStats: async (id: string) => {
        const { data } = await apiClient.get(`/api/admin/levels/${id}/stats`);
        return data;
    },
};
