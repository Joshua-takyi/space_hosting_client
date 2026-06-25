import type { DateTimeString } from "./shared.types";

export interface AmenityResponse {
  id: string;
  name: string;
  label: string;
  image_url?: string;
  group_name: string | null;
  icon_name: string | null;
  sort_order: number;
  description: string | null;
  is_active: boolean;
  created_at: DateTimeString;
}

export interface CreateAmenityRequest {
  name: string;
  label: string;
  group_name?: string;
  icon_name?: string;
  sort_order?: number;
  description?: string;
}

export interface UpdateAmenityRequest {
  name?: string;
  label?: string;
  group_name?: string;
  icon_name?: string;
  sort_order?: number;
  description?: string;
  is_active?: boolean;
}
