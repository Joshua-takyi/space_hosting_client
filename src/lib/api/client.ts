import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/store/auth-store";
import { applyAuthResponse, clearSession } from "@/lib/auth/session";
import type { AuthResponse } from "@/types";

import { BASE_URL } from "@/config";

export const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: { "Content-Type": "application/json" },
    withCredentials: true, // send/receive the HttpOnly auth cookies
});

// Attach Bearer token from the Zustand store on every request
apiClient.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token;
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// Endpoints that must never trigger a refresh: a 401 from them is final.
function isAuthEndpoint(url = ""): boolean {
    return url.includes("/auth/login") || url.includes("/auth/register") || url.includes("/auth/refresh");
}

// Single-flight: concurrent 401s await the same refresh request instead of
// each rotating (and thereby invalidating) the refresh token.
let refreshInFlight: Promise<string> | null = null;

async function refreshAccessToken(): Promise<string> {
    if (!refreshInFlight) {
        refreshInFlight = (async () => {
            // Plain axios, not apiClient — must bypass these interceptors.
            const res = await axios.post(`${BASE_URL}/api/v1/auth/refresh`, {}, { withCredentials: true });
            const payload: AuthResponse = res.data?.data ?? res.data;
            if (!payload?.access_token) throw new Error("refresh returned no token");
            applyAuthResponse(payload);
            return payload.access_token;
        })().finally(() => {
            refreshInFlight = null;
        });
    }
    return refreshInFlight;
}

// Unwrap { data } envelope; on 401, refresh once and replay the request.
apiClient.interceptors.response.use(
    (response) => {
        if (response.data && typeof response.data === "object" && "data" in response.data && !("total" in response.data)) {
            response.data = response.data.data;
        }
        return response;
    },
    async (error: AxiosError<{ error?: string }>) => {
        const config = error.config as RetriableConfig | undefined;
        const status = error.response?.status;

        const hadSession = !!useAuthStore.getState().token;
        if (status === 401 && config && !config._retry && !isAuthEndpoint(config.url) && hadSession) {
            config._retry = true;
            try {
                const token = await refreshAccessToken();
                config.headers.Authorization = `Bearer ${token}`;
                return apiClient(config);
            } catch {
                // Refresh token gone or revoked — the session is over.
                clearSession();
            }
        }

        const message = error.response?.data?.error ?? error.message ?? "An unexpected error occurred";
        return Promise.reject(new Error(message));
    },
);
