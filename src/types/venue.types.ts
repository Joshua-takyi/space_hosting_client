import type { DateTimeString, ContactPreference, VenueStatus } from "./shared.types";
import type { AmenityResponse } from "./amenity.types";

export interface VenueResponse {
  id: string;
  created_by: string;
  host_name: string;
  host_avatar_url?: string;
  host_bio?: string;
  host_joined_at: DateTimeString;
  category_id?: string;
  name: string;
  slug: string;
  description?: string;
  capacity?: number;
  price_per_hour?: number;
  price_per_day?: number;
  currency: string;
  address: string;
  city: string;
  state?: string;
  country: string;
  latitude?: number;
  longitude?: number;
  amenities: AmenityResponse[];
  thumbnail_url?: string;
  image_urls: string[];
  video_url?: string;
  contact_phone?: string;
  contact_email?: string;
  whatsapp_number?: string;
  contact_preference: ContactPreference;
  additional_rules: string[];
  cancellation_policy?: string;
  status: VenueStatus;
  listed_at: DateTimeString;
  view_count: number;
  booking_count: number;
  /** Review aggregates — only populated by the public feed endpoint */
  average_rating?: number;
  review_count: number;
  is_active: boolean;
  is_verified: boolean;
  created_at: DateTimeString;
  updated_at: DateTimeString;

  // ── Physical ─────────────────────────────────────────
  indoor: boolean;
  outdoor: boolean;
  covered_outdoor: boolean;
  air_conditioned: boolean;
  wheelchair_accessible: boolean;
  elevator_available: boolean;
  pet_friendly: boolean;
  child_friendly: boolean;

  // ── Capacity ─────────────────────────────────────────
  seated_capacity: number | null;
  standing_capacity: number | null;

  // ── Booking rules ────────────────────────────────────
  minimum_booking_hours: number;
  maximum_booking_hours: number | null;
  /** "23:00:00" */
  event_end_time: string | null;
  setup_buffer_mins: number;
  breakdown_buffer_mins: number;

  // ── Facilities ───────────────────────────────────────
  parking_spaces: number | null;
  restroom_count: number | null;
  kitchen_available: boolean;
  bar_available: boolean;
  bridal_suite: boolean;
  green_room: boolean;
  changing_rooms: boolean;
  storage_room: boolean;
  loading_bay: boolean;
  wifi_available: boolean;
  generator_available: boolean;
  backup_power_available: boolean;

  // ── AV & Technical ───────────────────────────────────
  sound_system: boolean;
  microphones: boolean;
  projector: boolean;
  led_screen: boolean;
  stage_available: boolean;
  lighting_system: boolean;
  dj_booth: boolean;
  recording_capabilities: boolean;
  livestream_capabilities: boolean;

  // ── Catering ─────────────────────────────────────────
  inhouse_catering: boolean;
  external_catering_allowed: boolean;
  alcohol_allowed: boolean;
  outside_food_allowed: boolean;

  // ── House rules ──────────────────────────────────────
  noise_restrictions: boolean;
  /** "22:00:00" */
  noise_cutoff_time: string | null;
  decor_restrictions: boolean;
  smoking_allowed: boolean;

  // ── Pricing extras (in pesewas — display via formatGHS) ──
  cleaning_fee: number;
  security_deposit: number;
  overtime_rate: number | null;
  weekend_rate_multiplier: number;

  // ── Event support ────────────────────────────────────
  supports_weddings: boolean;
  supports_conferences: boolean;
  supports_birthdays: boolean;
  supports_concerts: boolean;
  supports_exhibitions: boolean;
  supports_workshops: boolean;
  supports_religious_events: boolean;
  supports_corporate_events: boolean;
  supports_photo_shoots: boolean;
  supports_networking: boolean;
  supports_funerals: boolean;

  // ── Discovery ────────────────────────────────────────
  budget_category: BudgetCategory | null;
  luxury_level: number | null;
  accessibility_rating: number | null;
  facility_rating: number | null;
  event_flexibility_score: number | null;
}

export type BudgetCategory = "budget" | "mid_range" | "premium" | "luxury";

export interface CreateVenueRequest {
  category_id: string;
  amenity_ids?: string[];
  name: string;
  description?: string;
  capacity?: number;
  price_per_hour?: number;
  price_per_day?: number;
  currency?: string;
  address: string;
  city: string;
  state?: string;
  country: string;
  latitude?: number;
  longitude?: number;
  contact_phone?: string;
  contact_email?: string;
  whatsapp_number?: string;
  contact_preference: ContactPreference;
  additional_rules?: string[];
  cancellation_policy?: string;
  // Pre-uploaded media — filled after direct Cloudinary uploads
  thumbnail_url?: string;
  thumbnail_public_id?: string;
  thumbnail_size?: number;
  image_urls?: string[];
  image_public_ids?: string[];
  image_sizes?: number[];
  video_url?: string;
  video_public_id?: string;
  video_size?: number;

  // ── Physical ─────────────────────────────────────────
  indoor?: boolean;
  outdoor?: boolean;
  covered_outdoor?: boolean;
  air_conditioned?: boolean;
  wheelchair_accessible?: boolean;
  elevator_available?: boolean;
  pet_friendly?: boolean;
  child_friendly?: boolean;

  // ── Capacity ─────────────────────────────────────────
  seated_capacity?: number;
  standing_capacity?: number;

  // ── Booking rules ────────────────────────────────────
  minimum_booking_hours?: number;
  maximum_booking_hours?: number;
  event_end_time?: string;
  setup_buffer_mins?: number;
  breakdown_buffer_mins?: number;

  // ── Facilities ───────────────────────────────────────
  parking_spaces?: number;
  restroom_count?: number;
  kitchen_available?: boolean;
  bar_available?: boolean;
  bridal_suite?: boolean;
  green_room?: boolean;
  changing_rooms?: boolean;
  storage_room?: boolean;
  loading_bay?: boolean;
  wifi_available?: boolean;
  generator_available?: boolean;
  backup_power_available?: boolean;

  // ── AV & Technical ───────────────────────────────────
  sound_system?: boolean;
  microphones?: boolean;
  projector?: boolean;
  led_screen?: boolean;
  stage_available?: boolean;
  lighting_system?: boolean;
  dj_booth?: boolean;
  recording_capabilities?: boolean;
  livestream_capabilities?: boolean;

  // ── Catering ─────────────────────────────────────────
  inhouse_catering?: boolean;
  external_catering_allowed?: boolean;
  alcohol_allowed?: boolean;
  outside_food_allowed?: boolean;

  // ── House rules ──────────────────────────────────────
  noise_restrictions?: boolean;
  noise_cutoff_time?: string;
  decor_restrictions?: boolean;
  smoking_allowed?: boolean;

  // ── Pricing extras (GH₵ float — backend converts to pesewas) ──
  cleaning_fee?: number;
  security_deposit?: number;
  overtime_rate?: number;
  weekend_rate_multiplier?: number;

  // ── Event support ────────────────────────────────────
  supports_weddings?: boolean;
  supports_conferences?: boolean;
  supports_birthdays?: boolean;
  supports_concerts?: boolean;
  supports_exhibitions?: boolean;
  supports_workshops?: boolean;
  supports_religious_events?: boolean;
  supports_corporate_events?: boolean;
  supports_photo_shoots?: boolean;
  supports_networking?: boolean;
  supports_funerals?: boolean;

  // ── Discovery ────────────────────────────────────────
  budget_category?: BudgetCategory;
  luxury_level?: number;
}

export interface UpdateVenueRequest {
  category_id?: string;
  amenity_ids?: string[];
  name?: string;
  description?: string;
  capacity?: number;
  price_per_hour?: number;
  price_per_day?: number;
  currency?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
  contact_phone?: string;
  contact_email?: string;
  whatsapp_number?: string;
  contact_preference?: ContactPreference;
  additional_rules?: string[];
  cancellation_policy?: string;

  // ── Physical ─────────────────────────────────────────
  indoor?: boolean;
  outdoor?: boolean;
  covered_outdoor?: boolean;
  air_conditioned?: boolean;
  wheelchair_accessible?: boolean;
  elevator_available?: boolean;
  pet_friendly?: boolean;
  child_friendly?: boolean;

  // ── Capacity ─────────────────────────────────────────
  seated_capacity?: number;
  standing_capacity?: number;

  // ── Booking rules ────────────────────────────────────
  minimum_booking_hours?: number;
  maximum_booking_hours?: number;
  event_end_time?: string;
  setup_buffer_mins?: number;
  breakdown_buffer_mins?: number;

  // ── Facilities ───────────────────────────────────────
  parking_spaces?: number;
  restroom_count?: number;
  kitchen_available?: boolean;
  bar_available?: boolean;
  bridal_suite?: boolean;
  green_room?: boolean;
  changing_rooms?: boolean;
  storage_room?: boolean;
  loading_bay?: boolean;
  wifi_available?: boolean;
  generator_available?: boolean;
  backup_power_available?: boolean;

  // ── AV & Technical ───────────────────────────────────
  sound_system?: boolean;
  microphones?: boolean;
  projector?: boolean;
  led_screen?: boolean;
  stage_available?: boolean;
  lighting_system?: boolean;
  dj_booth?: boolean;
  recording_capabilities?: boolean;
  livestream_capabilities?: boolean;

  // ── Catering ─────────────────────────────────────────
  inhouse_catering?: boolean;
  external_catering_allowed?: boolean;
  alcohol_allowed?: boolean;
  outside_food_allowed?: boolean;

  // ── House rules ──────────────────────────────────────
  noise_restrictions?: boolean;
  noise_cutoff_time?: string;
  decor_restrictions?: boolean;
  smoking_allowed?: boolean;

  // ── Pricing extras (GH₵ float — backend converts to pesewas) ──
  cleaning_fee?: number;
  security_deposit?: number;
  overtime_rate?: number;
  weekend_rate_multiplier?: number;

  // ── Event support ────────────────────────────────────
  supports_weddings?: boolean;
  supports_conferences?: boolean;
  supports_birthdays?: boolean;
  supports_concerts?: boolean;
  supports_exhibitions?: boolean;
  supports_workshops?: boolean;
  supports_religious_events?: boolean;
  supports_corporate_events?: boolean;
  supports_photo_shoots?: boolean;
  supports_networking?: boolean;
  supports_funerals?: boolean;

  // ── Discovery ────────────────────────────────────────
  budget_category?: BudgetCategory;
  luxury_level?: number;
}

export type VenueSort = "recommended" | "price_asc" | "price_desc" | "rating" | "newest";

export interface VenueFilterQuery {
  q?: string;
  city?: string;
  country?: string;
  category_id?: string;
  /** Comma-separated amenity UUIDs — venues must have all of them */
  amenities?: string;
  min_capacity?: number;
  min_price?: number;
  max_price?: number;
  /** ISO date (YYYY-MM-DD) — must be provided together with available_to */
  available_from?: string;
  /** ISO date (YYYY-MM-DD) — must be after available_from */
  available_to?: string;
  sort?: VenueSort;
  page?: number;
  page_size?: number;

  // ── Event type support ───────────────────────────────
  supports_weddings?: boolean;
  supports_conferences?: boolean;
  supports_birthdays?: boolean;
  supports_concerts?: boolean;
  supports_exhibitions?: boolean;
  supports_workshops?: boolean;
  supports_religious_events?: boolean;
  supports_corporate_events?: boolean;
  supports_photo_shoots?: boolean;
  supports_networking?: boolean;
  supports_funerals?: boolean;

  // ── Budget ───────────────────────────────────────────
  budget_category?: BudgetCategory;

  // ── Venue type ───────────────────────────────────────
  indoor?: boolean;
  outdoor?: boolean;
  covered_outdoor?: boolean;

  // ── Key facilities ───────────────────────────────────
  wifi_available?: boolean;
  generator_available?: boolean;
  backup_power_available?: boolean;
  parking_available?: boolean;
  kitchen_available?: boolean;
  bar_available?: boolean;
  wheelchair_accessible?: boolean;
  stage_available?: boolean;
  sound_system?: boolean;
  air_conditioned?: boolean;
  bridal_suite?: boolean;
}

export interface VenueSearchQuery {
  q: string;
  page?: number;
  page_size?: number;
}
