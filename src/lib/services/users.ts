import { apiClient } from "@/lib/api/client";
import type { UserResponse, UpdateProfileRequest, ChangePasswordRequest, UpdateUserRoleRequest, UpdateUserActiveRequest, PaginatedResponse } from "@/types";

export async function getMyProfile(): Promise<UserResponse> {
    const res = await apiClient.get<UserResponse>("/api/v1/users/me");
    return res.data;
}

export async function updateProfile(data: UpdateProfileRequest): Promise<UserResponse> {
    const res = await apiClient.patch<UserResponse>("/api/v1/users/me", data);
    return res.data;
}

export async function updateAvatar(file: File): Promise<UserResponse> {
    const form = new FormData();
    form.append("avatar", file);
    const res = await apiClient.patch<UserResponse>("/api/v1/users/me/avatar", form, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data;
}

export async function changePassword(data: ChangePasswordRequest): Promise<void> {
    await apiClient.patch("/api/v1/users/me/password", data);
}

export async function resendVerificationEmail(): Promise<void> {
    await apiClient.post("/api/v1/users/me/resend-verification");
}

export async function deleteMyAccount(): Promise<void> {
    await apiClient.delete("/api/v1/users/me");
}

export async function adminListUsers(role = "", page = 1, pageSize = 20): Promise<PaginatedResponse<UserResponse>> {
    const res = await apiClient.get<PaginatedResponse<UserResponse>>("/api/v1/admin/users", {
        params: { role: role || undefined, page, page_size: pageSize },
    });
    return res.data;
}

export async function adminUpdateUserRole(id: string, data: UpdateUserRoleRequest): Promise<UserResponse> {
    const res = await apiClient.patch<UserResponse>(`/api/v1/admin/users/${id}/role`, data);
    return res.data;
}

export async function adminSetUserActive(id: string, data: UpdateUserActiveRequest): Promise<UserResponse> {
    const res = await apiClient.patch<UserResponse>(`/api/v1/admin/users/${id}/active`, data);
    return res.data;
}

export async function adminDeleteUser(id: string): Promise<void> {
    await apiClient.delete(`/api/v1/admin/users/${id}`);
}
