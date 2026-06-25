import { z } from "zod";

const toOptionalNumber = z.preprocess(
    (v) => (v === "" || v == null ? undefined : Number(v)),
    z.number().positive("Must be a positive number").optional(),
);

const baseVenueFields = {
    name: z.string().min(3, "Name must be at least 3 characters"),
    category_id: z.string().min(1, "Please select a category"),
    description: z
        .string()
        .max(2000, "Maximum 2000 characters")
        .refine((v) => !v || v.length === 0 || v.length >= 20, "Add at least 20 characters")
        .optional(),
    capacity: toOptionalNumber,
    price_per_hour: toOptionalNumber,
    price_per_day: toOptionalNumber,
    // Payments are processed in GHS (pesewas) via Paystack — other currencies
    // would break the booking payment flow.
    currency: z.string().default("GHS"),
    address: z.string().min(5, "Address is required"),
    city: z.string().min(2, "City is required"),
    state: z.string().optional(),
    country: z.string().min(2, "Country is required"),
    latitude: z.preprocess(
        (v) => (v === "" || v == null ? undefined : Number(v)),
        z.number().min(-90, "Must be between -90 and 90").max(90, "Must be between -90 and 90").optional(),
    ),
    longitude: z.preprocess(
        (v) => (v === "" || v == null ? undefined : Number(v)),
        z.number().min(-180, "Must be between -180 and 180").max(180, "Must be between -180 and 180").optional(),
    ),
    contact_phone: z
        .string()
        .regex(/^\+[1-9]\d{6,14}$/, "Must be in international format, e.g. +233201234567")
        .optional()
        .or(z.literal("")),
    contact_email: z.string().email("Enter a valid email").optional().or(z.literal("")),
    whatsapp_number: z
        .string()
        .regex(/^\+[1-9]\d{6,14}$/, "Must be in international format, e.g. +233201234567")
        .optional()
        .or(z.literal("")),
    contact_preference: z.enum(["phone", "email", "whatsapp"], {
        message: "Please select a preferred contact method",
    }),
    additional_rules: z.array(z.string().min(1, "Rule cannot be empty").max(500, "Rule too long")).default([]),
    // Enforced on guest cancellations (refunds are computed from it), so every
    // venue must have one. Mirrors the backend default of "moderate".
    cancellation_policy: z
        .enum(["flexible", "moderate", "strict", "non_refundable"], {
            message: "Select a valid cancellation policy",
        })
        .default("moderate"),

    // ── Physical ─────────────────────────────────────────
    indoor: z.boolean().optional().default(false),
    outdoor: z.boolean().optional().default(false),
    covered_outdoor: z.boolean().optional().default(false),
    air_conditioned: z.boolean().optional().default(false),
    wheelchair_accessible: z.boolean().optional().default(false),
    elevator_available: z.boolean().optional().default(false),
    pet_friendly: z.boolean().optional().default(false),
    child_friendly: z.boolean().optional().default(false),

    // ── Capacity ─────────────────────────────────────────
    seated_capacity: z.coerce.number().int().positive().optional(),
    standing_capacity: z.coerce.number().int().positive().optional(),

    // ── Booking rules ────────────────────────────────────
    minimum_booking_hours: z.coerce.number().int().min(1).optional().default(2),
    maximum_booking_hours: z.coerce.number().int().positive().optional(),
    event_end_time: z.string().optional(),
    setup_buffer_mins: z.coerce.number().int().min(0).optional().default(60),
    breakdown_buffer_mins: z.coerce.number().int().min(0).optional().default(60),

    // ── Facilities ───────────────────────────────────────
    parking_spaces: z.coerce.number().int().min(0).optional(),
    restroom_count: z.coerce.number().int().min(0).optional(),
    kitchen_available: z.boolean().optional().default(false),
    bar_available: z.boolean().optional().default(false),
    bridal_suite: z.boolean().optional().default(false),
    green_room: z.boolean().optional().default(false),
    changing_rooms: z.boolean().optional().default(false),
    storage_room: z.boolean().optional().default(false),
    loading_bay: z.boolean().optional().default(false),
    wifi_available: z.boolean().optional().default(false),
    generator_available: z.boolean().optional().default(false),
    backup_power_available: z.boolean().optional().default(false),

    // ── AV & Technical ───────────────────────────────────
    sound_system: z.boolean().optional().default(false),
    microphones: z.boolean().optional().default(false),
    projector: z.boolean().optional().default(false),
    led_screen: z.boolean().optional().default(false),
    stage_available: z.boolean().optional().default(false),
    lighting_system: z.boolean().optional().default(false),
    dj_booth: z.boolean().optional().default(false),
    recording_capabilities: z.boolean().optional().default(false),
    livestream_capabilities: z.boolean().optional().default(false),

    // ── Catering ─────────────────────────────────────────
    inhouse_catering: z.boolean().optional().default(false),
    external_catering_allowed: z.boolean().optional().default(true),
    alcohol_allowed: z.boolean().optional().default(false),
    outside_food_allowed: z.boolean().optional().default(true),

    // ── House rules ──────────────────────────────────────
    noise_restrictions: z.boolean().optional().default(false),
    noise_cutoff_time: z.string().optional(),
    decor_restrictions: z.boolean().optional().default(false),
    smoking_allowed: z.boolean().optional().default(false),

    // ── Pricing extras ───────────────────────────────────
    cleaning_fee: z.coerce.number().min(0).optional(),
    security_deposit: z.coerce.number().min(0).optional(),
    overtime_rate: z.coerce.number().min(0).optional(),
    weekend_rate_multiplier: z.coerce.number().min(1).max(5).optional(),

    // ── Event support ────────────────────────────────────
    supports_weddings: z.boolean().optional().default(false),
    supports_conferences: z.boolean().optional().default(false),
    supports_birthdays: z.boolean().optional().default(false),
    supports_concerts: z.boolean().optional().default(false),
    supports_exhibitions: z.boolean().optional().default(false),
    supports_workshops: z.boolean().optional().default(false),
    supports_religious_events: z.boolean().optional().default(false),
    supports_corporate_events: z.boolean().optional().default(false),
    supports_photo_shoots: z.boolean().optional().default(false),
    supports_networking: z.boolean().optional().default(false),
    supports_funerals: z.boolean().optional().default(false),

    // ── Discovery ────────────────────────────────────────
    budget_category: z.enum(["budget", "mid_range", "premium", "luxury"]).optional(),
    luxury_level: z.coerce.number().int().min(1).max(5).optional(),
};

const contactRefine = (d: { contact_phone?: unknown; contact_email?: unknown; whatsapp_number?: unknown }) =>
    !!(d.contact_phone || d.contact_email || d.whatsapp_number);

const contactRefineOpts = {
    message: "Provide at least one contact method (phone, email, or WhatsApp)",
    path: ["contact_phone"] as string[],
};

export const createVenueSchema = z
    .object({ ...baseVenueFields, amenity_ids: z.array(z.string()).default([]) })
    .refine(contactRefine, contactRefineOpts);

export type CreateVenueFormValues = z.infer<typeof createVenueSchema>;

export const updateVenueSchema = z.object(baseVenueFields).refine(contactRefine, contactRefineOpts);

export type UpdateVenueFormValues = z.infer<typeof updateVenueSchema>;
