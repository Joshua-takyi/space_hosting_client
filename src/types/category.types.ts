import type { DateTimeString } from "./shared.types";

export interface CategoryResponse {
  id: string;
  name: string;
  label: string;
  slug: string | null;
  description: string | null;
  icon_name: string | null;
  sort_order: number;
  color_hex: string | null;
  is_active: boolean;
  created_at: DateTimeString;
  updated_at: DateTimeString;
}

export interface CreateCategoryRequest {
  name: string;
  label: string;
  slug?: string;
  description?: string;
  icon_name?: string;
  sort_order?: number;
  color_hex?: string;
}

export interface UpdateCategoryRequest {
  name?: string;
  label?: string;
  slug?: string;
  description?: string;
  icon_name?: string;
  sort_order?: number;
  color_hex?: string;
  is_active?: boolean;
}
