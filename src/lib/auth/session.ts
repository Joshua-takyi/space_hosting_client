/**
 * session.ts
 *
 * Shared session plumbing used by both the auth hooks and the axios client's
 * refresh interceptor. The `auth_token` cookie mirrors the current access
 * token so the Next.js middleware (proxy.ts) can guard /host and /admin
 * routes server-side; the API itself is called with a Bearer header.
 */

// import posthog from "posthog-js";
import { useAuthStore } from "@/store/auth-store";
import type { AuthResponse } from "@/types";

export function persistAuthCookie(token: string) {
    // Cookie lifetime matches the refresh token (30 days) — the JWT inside
    // expires much sooner, but proxy.ts treats an expired JWT as logged-out
    // and the client refreshes it on the next API call anyway.
    document.cookie = `auth_token=${token}; path=/; max-age=${30 * 24 * 60 * 60}; SameSite=Lax`;
}

export function clearAuthCookie() {
    document.cookie = "auth_token=; path=/; max-age=0";
}

/** Store the user + access token and sync the SSR cookie. */
export function applyAuthResponse(data: AuthResponse) {
    useAuthStore.getState().setAuth(data.user, data.access_token);
    persistAuthCookie(data.access_token);
    // posthog.identify(data.user.id, {
    //     email: data.user.email,
    //     role: data.user.role,
    //     name: data.user.full_name,
    // });
}

/** Drop all client-side session state (store + SSR cookie). */
export function clearSession() {
    useAuthStore.getState().clearAuth();
    clearAuthCookie();
    // posthog.reset();
}
