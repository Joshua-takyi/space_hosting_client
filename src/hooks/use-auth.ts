"use client";

import { useMutation } from "@tanstack/react-query";
import { login, register, verifyEmail, forgotPassword, resetPassword } from "@/lib/services/auth";
import { apiClient } from "@/lib/api/client";
import { applyAuthResponse, clearSession } from "@/lib/auth/session";


const authentication = {
    login: ["login"] as const,
    register: ["register"] as const,
    logout: ["logout"] as const,
    verifyEmail: ["verify-email"] as const,
};

export function useLogin() {
    return useMutation({
        mutationKey: authentication.login,
        mutationFn: login,
        onSuccess: applyAuthResponse,
    });
}

export function useRegister() {
    return useMutation({
        mutationKey: authentication.register,
        mutationFn: register,
        onSuccess: applyAuthResponse,
    });
}

export function useVerifyEmail() {
    return useMutation({
        mutationKey: authentication.verifyEmail,
        mutationFn: verifyEmail,
    });
}

export function useLogout() {
    return useMutation({
        mutationKey: authentication.logout,
        // Server side: revokes the refresh token and blacklists the access
        // token, then clears the HttpOnly cookies.
        mutationFn: () => apiClient.post("/api/v1/auth/logout"),
        // Local state is cleared regardless of whether the server call succeeded,
        // so the user is never stuck in a broken auth state.
        onSettled: clearSession,
    });
}

export function useForgotPassword() {
    return useMutation({
        mutationFn: forgotPassword,
    });
}

export function useResetPassword() {
    return useMutation({
        mutationFn: resetPassword,
    });
}
