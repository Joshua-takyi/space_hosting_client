import type { DateTimeString, UserRole } from "./shared.types";

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  booking_updates: boolean;
  promotions: boolean;
  reminders: boolean;
}

export interface UserResponse {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  bio?: string;
  role: UserRole;
  is_verified: boolean;
  is_active: boolean;
  created_at: DateTimeString;
  date_of_birth: string | null;
  city: string | null;
  country: string | null;
  notification_preferences: NotificationPreferences | null;
  total_bookings: number;
  total_spent: number;
}

export interface UpdateProfileRequest {
  full_name?: string;
  phone?: string;
  bio?: string;
  date_of_birth?: string;
  city?: string;
  country?: string;
  notification_preferences?: NotificationPreferences;
}

export interface ChangePasswordRequest {
  current_password: string;
  new_password: string;
}

export interface UpdateUserRoleRequest {
  role: UserRole;
}

export interface UpdateUserActiveRequest {
  is_active: boolean;
}
