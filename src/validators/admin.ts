import { z } from "zod";

export const categorySchema = z.object({
    name: z.string().min(1, "Name is required").max(100),
    label: z.string().min(1, "Label is required").max(100),
    slug: z.string().max(100).optional().or(z.literal("")),
    description: z.string().max(500).optional().or(z.literal("")),
    icon_name: z.string().max(100).optional().or(z.literal("")),
    sort_order: z.coerce.number().int().min(0).optional(),
    color_hex: z
        .string()
        .regex(/^#([0-9a-fA-F]{6})$/, "Use a hex colour, e.g. #2563eb")
        .optional()
        .or(z.literal("")),
    is_active: z.boolean().optional(),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;

export const AMENITY_GROUPS = [
    "AV Equipment",
    "Facilities",
    "Safety",
    "Catering",
    "Accessibility",
    "Outdoor",
    "Entertainment",
] as const;

export const amenitySchema = z.object({
    name: z.string().min(1, "Name is required").max(100),
    label: z.string().min(1, "Label is required").max(100),
    group_name: z.string().max(100).optional().or(z.literal("")),
    icon_name: z.string().max(100).optional().or(z.literal("")),
    sort_order: z.coerce.number().int().min(0).optional(),
    description: z.string().max(500).optional().or(z.literal("")),
    is_active: z.boolean().optional(),
});

export type AmenityFormValues = z.infer<typeof amenitySchema>;
