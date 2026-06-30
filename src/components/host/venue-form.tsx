import { zodResolver } from "@hookform/resolvers/zod";
import { Add01Icon, Cancel01Icon, ImageUploadIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { LocationPicker, type Coords } from "./location-picker";

import { uploadDirect } from "@/hooks/use-upload";
import { useCreateVenue, useUpdateVenue } from "@/hooks/use-venues";
import type { AmenityResponse, CategoryResponse, ContactPreference, VenueResponse } from "@/types";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { QueryError } from "@/components/ui/query-error";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { createVenueSchema, type CreateVenueFormValues } from "@/validators/venue";
import { useNavigate } from "react-router-dom";

interface VenueFormProps {
    mode: "create" | "update";
    venue?: VenueResponse;
    categories: CategoryResponse[];
    amenities?: AmenityResponse[];
}

// Must match the backend refund engine (domain.GuestRefundPercent) — these
// determine what a guest gets back when cancelling a confirmed booking.
const CANCELLATION_POLICIES = [
    { value: "flexible", label: "Flexible", description: "Full refund until 24h before the event, 50% after that" },
    { value: "moderate", label: "Moderate", description: "Full refund until 5 days before, 50% until 24h, none after" },
    { value: "strict", label: "Strict", description: "Full refund until 7 days before, 50% until 48h, none after" },
    { value: "non_refundable", label: "Non-refundable", description: "No refund once the booking is confirmed" },
] as const;

const CONTACT_OPTIONS = [
    { value: "phone", label: "Phone call", sub: "Show your phone number" },
    { value: "email", label: "Email", sub: "Show your email address" },
    { value: "whatsapp", label: "WhatsApp", sub: "Link to WhatsApp" },
] as const;

const VENUE_TYPE_TOGGLES = [
    { name: "indoor", label: "Indoor" },
    { name: "outdoor", label: "Outdoor" },
    { name: "covered_outdoor", label: "Covered outdoor" },
] as const;

const PHYSICAL_TOGGLES = [
    { name: "air_conditioned", label: "Air conditioned" },
    { name: "wheelchair_accessible", label: "Wheelchair accessible" },
    { name: "elevator_available", label: "Elevator" },
    { name: "pet_friendly", label: "Pet friendly" },
    { name: "child_friendly", label: "Child friendly" },
] as const;

const FACILITY_TOGGLES = [
    { name: "kitchen_available", label: "Kitchen" },
    { name: "bar_available", label: "Bar" },
    { name: "bridal_suite", label: "Bridal Suite" },
    { name: "green_room", label: "Green Room" },
    { name: "changing_rooms", label: "Changing Rooms" },
    { name: "storage_room", label: "Storage Room" },
    { name: "loading_bay", label: "Loading Bay" },
    { name: "wifi_available", label: "WiFi" },
] as const;

const AV_TOGGLES = [
    { name: "sound_system", label: "Sound System" },
    { name: "microphones", label: "Microphones" },
    { name: "projector", label: "Projector" },
    { name: "led_screen", label: "LED Screen" },
    { name: "stage_available", label: "Stage" },
    { name: "lighting_system", label: "Lighting System" },
    { name: "dj_booth", label: "DJ Booth" },
    { name: "recording_capabilities", label: "Recording" },
    { name: "livestream_capabilities", label: "Livestream" },
] as const;

const EVENT_SUPPORT_TOGGLES = [
    { name: "supports_weddings", label: "Weddings" },
    { name: "supports_conferences", label: "Conferences" },
    { name: "supports_birthdays", label: "Birthdays & Parties" },
    { name: "supports_concerts", label: "Concerts & Live Music" },
    { name: "supports_exhibitions", label: "Exhibitions & Trade Shows" },
    { name: "supports_workshops", label: "Workshops & Training" },
    { name: "supports_religious_events", label: "Religious Events" },
    { name: "supports_corporate_events", label: "Corporate Events" },
    { name: "supports_photo_shoots", label: "Photo & Film Shoots" },
    { name: "supports_networking", label: "Networking Events" },
    { name: "supports_funerals", label: "Funeral Receptions" },
] as const;

const BUDGET_CATEGORIES = [
    { value: "budget", label: "Budget" },
    { value: "mid_range", label: "Mid-range" },
    { value: "premium", label: "Premium" },
    { value: "luxury", label: "Luxury" },
] as const;

const MAX_GALLERY = 10;
const ACCEPTED_IMAGE_TYPES = "image/jpeg,image/png,image/webp";

function buildCreateDefaults(): Partial<CreateVenueFormValues> {
    return {
        name: "",
        category_id: "",
        description: "",
        capacity: undefined,
        price_per_hour: undefined,
        price_per_day: undefined,
        currency: "GHS",
        address: "",
        city: "",
        state: "",
        country: "",
        latitude: undefined,
        longitude: undefined,
        amenity_ids: [],
        contact_phone: "",
        contact_email: "",
        whatsapp_number: "",
        contact_preference: undefined,
        additional_rules: [],
        cancellation_policy: "moderate",
        indoor: false,
        outdoor: false,
        covered_outdoor: false,
        air_conditioned: false,
        wheelchair_accessible: false,
        elevator_available: false,
        pet_friendly: false,
        child_friendly: false,
        seated_capacity: undefined,
        standing_capacity: undefined,
        minimum_booking_hours: 2,
        maximum_booking_hours: undefined,
        event_end_time: "23:00",
        setup_buffer_mins: 60,
        breakdown_buffer_mins: 60,
        parking_spaces: undefined,
        restroom_count: undefined,
        kitchen_available: false,
        bar_available: false,
        bridal_suite: false,
        green_room: false,
        changing_rooms: false,
        storage_room: false,
        loading_bay: false,
        wifi_available: false,
        generator_available: false,
        backup_power_available: false,
        sound_system: false,
        microphones: false,
        projector: false,
        led_screen: false,
        stage_available: false,
        lighting_system: false,
        dj_booth: false,
        recording_capabilities: false,
        livestream_capabilities: false,
        inhouse_catering: false,
        external_catering_allowed: true,
        alcohol_allowed: false,
        outside_food_allowed: true,
        cleaning_fee: undefined,
        security_deposit: undefined,
        overtime_rate: undefined,
        weekend_rate_multiplier: undefined,
        supports_weddings: false,
        supports_conferences: false,
        supports_birthdays: false,
        supports_concerts: false,
        supports_exhibitions: false,
        supports_workshops: false,
        supports_religious_events: false,
        supports_corporate_events: false,
        supports_photo_shoots: false,
        supports_networking: false,
        supports_funerals: false,
        budget_category: undefined,
        luxury_level: undefined,
        noise_restrictions: false,
        noise_cutoff_time: "",
        decor_restrictions: false,
        smoking_allowed: false,
    };
}

function buildUpdateDefaults(venue: VenueResponse): Partial<CreateVenueFormValues> {
    return {
        name: venue.name,
        category_id: venue.category_id ?? "",
        description: venue.description ?? "",
        capacity: venue.capacity,
        price_per_hour: venue.price_per_hour,
        price_per_day: venue.price_per_day,
        currency: venue.currency ?? "GHS",
        address: venue.address,
        city: venue.city,
        state: venue.state ?? "",
        country: venue.country,
        latitude: venue.latitude,
        longitude: venue.longitude,
        amenity_ids: venue.amenities.map((a) => a.id),
        contact_phone: venue.contact_phone ?? "",
        contact_email: venue.contact_email ?? "",
        whatsapp_number: venue.whatsapp_number ?? "",
        contact_preference: venue.contact_preference,
        additional_rules: venue.additional_rules ?? [],
        cancellation_policy: (venue.cancellation_policy as CreateVenueFormValues["cancellation_policy"]) ?? "moderate",
        indoor: venue.indoor,
        outdoor: venue.outdoor,
        covered_outdoor: venue.covered_outdoor,
        air_conditioned: venue.air_conditioned,
        wheelchair_accessible: venue.wheelchair_accessible,
        elevator_available: venue.elevator_available,
        pet_friendly: venue.pet_friendly,
        child_friendly: venue.child_friendly,
        seated_capacity: venue.seated_capacity ?? undefined,
        standing_capacity: venue.standing_capacity ?? undefined,
        minimum_booking_hours: venue.minimum_booking_hours,
        maximum_booking_hours: venue.maximum_booking_hours ?? undefined,
        // Backend returns "HH:MM:SS"; time input only needs "HH:MM"
        event_end_time: venue.event_end_time?.slice(0, 5) ?? "23:00",
        setup_buffer_mins: venue.setup_buffer_mins,
        breakdown_buffer_mins: venue.breakdown_buffer_mins,
        parking_spaces: venue.parking_spaces ?? undefined,
        restroom_count: venue.restroom_count ?? undefined,
        kitchen_available: venue.kitchen_available,
        bar_available: venue.bar_available,
        bridal_suite: venue.bridal_suite,
        green_room: venue.green_room,
        changing_rooms: venue.changing_rooms,
        storage_room: venue.storage_room,
        loading_bay: venue.loading_bay,
        wifi_available: venue.wifi_available,
        generator_available: venue.generator_available,
        backup_power_available: venue.backup_power_available,
        sound_system: venue.sound_system,
        microphones: venue.microphones,
        projector: venue.projector,
        led_screen: venue.led_screen,
        stage_available: venue.stage_available,
        lighting_system: venue.lighting_system,
        dj_booth: venue.dj_booth,
        recording_capabilities: venue.recording_capabilities,
        livestream_capabilities: venue.livestream_capabilities,
        inhouse_catering: venue.inhouse_catering,
        external_catering_allowed: venue.external_catering_allowed,
        alcohol_allowed: venue.alcohol_allowed,
        outside_food_allowed: venue.outside_food_allowed,
        // VenueResponse stores pricing extras in pesewas; form sends GH₵ (backend converts back)
        cleaning_fee: venue.cleaning_fee > 0 ? venue.cleaning_fee / 100 : undefined,
        security_deposit: venue.security_deposit > 0 ? venue.security_deposit / 100 : undefined,
        overtime_rate: venue.overtime_rate != null && venue.overtime_rate > 0 ? venue.overtime_rate / 100 : undefined,
        weekend_rate_multiplier: venue.weekend_rate_multiplier > 1 ? venue.weekend_rate_multiplier : undefined,
        supports_weddings: venue.supports_weddings,
        supports_conferences: venue.supports_conferences,
        supports_birthdays: venue.supports_birthdays,
        supports_concerts: venue.supports_concerts,
        supports_exhibitions: venue.supports_exhibitions,
        supports_workshops: venue.supports_workshops,
        supports_religious_events: venue.supports_religious_events,
        supports_corporate_events: venue.supports_corporate_events,
        supports_photo_shoots: venue.supports_photo_shoots,
        supports_networking: venue.supports_networking,
        supports_funerals: venue.supports_funerals,
        budget_category: venue.budget_category ?? undefined,
        luxury_level: venue.luxury_level ?? undefined,
        noise_restrictions: venue.noise_restrictions,
        noise_cutoff_time: venue.noise_cutoff_time?.slice(0, 5) ?? "",
        decor_restrictions: venue.decor_restrictions,
        smoking_allowed: venue.smoking_allowed,
    };
}

export function VenueForm({ mode, venue, categories, amenities }: VenueFormProps) {
    const navigate = useNavigate();
    const { mutate: create, isPending: creating, error: createError } = useCreateVenue();
    const { mutate: update, isPending: updating, error: updateError } = useUpdateVenue();
    // Image upload state — create mode only; update uses VenueMediaForm
    const thumbnailInputRef = useRef<HTMLInputElement>(null);
    const galleryInputRef = useRef<HTMLInputElement>(null);
    const [thumbnail, setThumbnail] = useState<File | null>(null);
    const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
    const [gallery, setGallery] = useState<{ file: File; preview: string }[]>([]);
    const [uploading, setUploading] = useState(false);
    const [uploadStep, setUploadStep] = useState("");

    useEffect(() => {
        return () => {
            if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
            gallery.forEach(({ preview }) => URL.revokeObjectURL(preview));
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const isPending = mode === "create" ? creating || uploading : updating;
    const error = mode === "create" ? createError : updateError;

    const form = useForm<CreateVenueFormValues>({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        resolver: zodResolver(createVenueSchema) as any,
        defaultValues: mode === "update" && venue ? buildUpdateDefaults(venue) : buildCreateDefaults(),
    });

    const description = form.watch("description") ?? "";

    async function onSubmit(values: CreateVenueFormValues) {
        if (mode === "create") {
            // Upload images to Cloudinary first, then attach URLs to the create request
            let thumbnailUrl: string | undefined;
            let thumbnailPublicId: string | undefined;
            let thumbnailSize: number | undefined;
            const imageUrls: string[] = [];
            const imagePublicIds: string[] = [];
            const imageSizes: number[] = [];

            if (thumbnail || gallery.length > 0) {
                setUploading(true);
                try {
                    if (thumbnail) {
                        setUploadStep("Uploading thumbnail…");
                        const res = await uploadDirect(thumbnail, "venues/thumbnails", "image", () => {});
                        thumbnailUrl = res.url;
                        thumbnailPublicId = res.publicId;
                        thumbnailSize = res.size;
                    }
                    for (let i = 0; i < gallery.length; i++) {
                        setUploadStep(`Uploading image ${i + 1} of ${gallery.length}…`);
                        const res = await uploadDirect(gallery[i].file, "venues/gallery", "image", () => {});
                        imageUrls.push(res.url);
                        imagePublicIds.push(res.publicId);
                        imageSizes.push(res.size);
                    }
                } catch {
                    toast.error("Image upload failed. Please try again.");
                    setUploading(false);
                    setUploadStep("");
                    return;
                }
                setUploading(false);
                setUploadStep("");
            }

            create(
                {
                    name: values.name,
                    category_id: values.category_id,
                    description: values.description || undefined,
                    capacity: values.capacity,
                    price_per_hour: values.price_per_hour,
                    price_per_day: values.price_per_day,
                    currency: values.currency || "GHS",
                    address: values.address,
                    city: values.city,
                    state: values.state || undefined,
                    country: values.country,
                    latitude: values.latitude,
                    longitude: values.longitude,
                    contact_phone: values.contact_phone || undefined,
                    contact_email: values.contact_email || undefined,
                    whatsapp_number: values.whatsapp_number || undefined,
                    contact_preference: values.contact_preference as ContactPreference,
                    additional_rules: values.additional_rules,
                    cancellation_policy: values.cancellation_policy || undefined,
                    amenity_ids: values.amenity_ids,
                    thumbnail_url: thumbnailUrl,
                    thumbnail_public_id: thumbnailPublicId,
                    thumbnail_size: thumbnailSize,
                    image_urls: imageUrls.length > 0 ? imageUrls : undefined,
                    image_public_ids: imagePublicIds.length > 0 ? imagePublicIds : undefined,
                    image_sizes: imageSizes.length > 0 ? imageSizes : undefined,
                    indoor: values.indoor,
                    outdoor: values.outdoor,
                    covered_outdoor: values.covered_outdoor,
                    air_conditioned: values.air_conditioned,
                    wheelchair_accessible: values.wheelchair_accessible,
                    elevator_available: values.elevator_available,
                    pet_friendly: values.pet_friendly,
                    child_friendly: values.child_friendly,
                    seated_capacity: values.seated_capacity,
                    standing_capacity: values.standing_capacity,
                    minimum_booking_hours: values.minimum_booking_hours,
                    maximum_booking_hours: values.maximum_booking_hours,
                    event_end_time: values.event_end_time || undefined,
                    setup_buffer_mins: values.setup_buffer_mins,
                    breakdown_buffer_mins: values.breakdown_buffer_mins,
                    parking_spaces: values.parking_spaces,
                    restroom_count: values.restroom_count,
                    kitchen_available: values.kitchen_available,
                    bar_available: values.bar_available,
                    bridal_suite: values.bridal_suite,
                    green_room: values.green_room,
                    changing_rooms: values.changing_rooms,
                    storage_room: values.storage_room,
                    loading_bay: values.loading_bay,
                    wifi_available: values.wifi_available,
                    generator_available: values.generator_available,
                    backup_power_available: values.backup_power_available,
                    sound_system: values.sound_system,
                    microphones: values.microphones,
                    projector: values.projector,
                    led_screen: values.led_screen,
                    stage_available: values.stage_available,
                    lighting_system: values.lighting_system,
                    dj_booth: values.dj_booth,
                    recording_capabilities: values.recording_capabilities,
                    livestream_capabilities: values.livestream_capabilities,
                    inhouse_catering: values.inhouse_catering,
                    external_catering_allowed: values.external_catering_allowed,
                    alcohol_allowed: values.alcohol_allowed,
                    outside_food_allowed: values.outside_food_allowed,
                    cleaning_fee: values.cleaning_fee,
                    security_deposit: values.security_deposit,
                    overtime_rate: values.overtime_rate,
                    weekend_rate_multiplier: values.weekend_rate_multiplier,
                    supports_weddings: values.supports_weddings,
                    supports_conferences: values.supports_conferences,
                    supports_birthdays: values.supports_birthdays,
                    supports_concerts: values.supports_concerts,
                    supports_exhibitions: values.supports_exhibitions,
                    supports_workshops: values.supports_workshops,
                    supports_religious_events: values.supports_religious_events,
                    supports_corporate_events: values.supports_corporate_events,
                    supports_photo_shoots: values.supports_photo_shoots,
                    supports_networking: values.supports_networking,
                    supports_funerals: values.supports_funerals,
                    budget_category: values.budget_category,
                    luxury_level: values.luxury_level,
                    noise_restrictions: values.noise_restrictions,
                    noise_cutoff_time: values.noise_restrictions && values.noise_cutoff_time ? values.noise_cutoff_time : undefined,
                    decor_restrictions: values.decor_restrictions,
                    smoking_allowed: values.smoking_allowed,
                },
                {
                    onSuccess: (v) => {
                        toast.success("Venue published successfully!");
                        navigate(`/venues/${v.slug}`);
                    },
                    onError: (err) => toast.error(err.message ?? "Something went wrong. Please try again."),
                },
            );
        } else {
            update(
                {
                    id: venue!.id,
                    data: {
                        name: values.name,
                        category_id: values.category_id || undefined,
                        description: values.description || undefined,
                        capacity: values.capacity,
                        price_per_hour: values.price_per_hour,
                        price_per_day: values.price_per_day,
                        currency: values.currency || undefined,
                        address: values.address,
                        city: values.city,
                        state: values.state || undefined,
                        country: values.country,
                        latitude: values.latitude,
                        longitude: values.longitude,
                        contact_phone: values.contact_phone || undefined,
                        contact_email: values.contact_email || undefined,
                        whatsapp_number: values.whatsapp_number || undefined,
                        contact_preference: values.contact_preference as ContactPreference,
                        additional_rules: values.additional_rules,
                        cancellation_policy: values.cancellation_policy || undefined,
                        amenity_ids: values.amenity_ids,
                        indoor: values.indoor,
                        outdoor: values.outdoor,
                        covered_outdoor: values.covered_outdoor,
                        air_conditioned: values.air_conditioned,
                        wheelchair_accessible: values.wheelchair_accessible,
                        elevator_available: values.elevator_available,
                        pet_friendly: values.pet_friendly,
                        child_friendly: values.child_friendly,
                        seated_capacity: values.seated_capacity,
                        standing_capacity: values.standing_capacity,
                        minimum_booking_hours: values.minimum_booking_hours,
                        maximum_booking_hours: values.maximum_booking_hours,
                        event_end_time: values.event_end_time || undefined,
                        setup_buffer_mins: values.setup_buffer_mins,
                        breakdown_buffer_mins: values.breakdown_buffer_mins,
                        parking_spaces: values.parking_spaces,
                        restroom_count: values.restroom_count,
                        kitchen_available: values.kitchen_available,
                        bar_available: values.bar_available,
                        bridal_suite: values.bridal_suite,
                        green_room: values.green_room,
                        changing_rooms: values.changing_rooms,
                        storage_room: values.storage_room,
                        loading_bay: values.loading_bay,
                        wifi_available: values.wifi_available,
                        generator_available: values.generator_available,
                        backup_power_available: values.backup_power_available,
                        sound_system: values.sound_system,
                        microphones: values.microphones,
                        projector: values.projector,
                        led_screen: values.led_screen,
                        stage_available: values.stage_available,
                        lighting_system: values.lighting_system,
                        dj_booth: values.dj_booth,
                        recording_capabilities: values.recording_capabilities,
                        livestream_capabilities: values.livestream_capabilities,
                        inhouse_catering: values.inhouse_catering,
                        external_catering_allowed: values.external_catering_allowed,
                        alcohol_allowed: values.alcohol_allowed,
                        outside_food_allowed: values.outside_food_allowed,
                        cleaning_fee: values.cleaning_fee,
                        security_deposit: values.security_deposit,
                        overtime_rate: values.overtime_rate,
                        weekend_rate_multiplier: values.weekend_rate_multiplier,
                        supports_weddings: values.supports_weddings,
                        supports_conferences: values.supports_conferences,
                        supports_birthdays: values.supports_birthdays,
                        supports_concerts: values.supports_concerts,
                        supports_exhibitions: values.supports_exhibitions,
                        supports_workshops: values.supports_workshops,
                        supports_religious_events: values.supports_religious_events,
                        supports_corporate_events: values.supports_corporate_events,
                        supports_photo_shoots: values.supports_photo_shoots,
                        supports_networking: values.supports_networking,
                        supports_funerals: values.supports_funerals,
                        budget_category: values.budget_category,
                        luxury_level: values.luxury_level,
                        noise_restrictions: values.noise_restrictions,
                        noise_cutoff_time: values.noise_restrictions && values.noise_cutoff_time ? values.noise_cutoff_time : undefined,
                        decor_restrictions: values.decor_restrictions,
                        smoking_allowed: values.smoking_allowed,
                    },
                },
                {
                    onSuccess: () => {
                        toast.success("Venue updated successfully!");
                        navigate("/host/venues");
                    },
                    onError: (err) => toast.error(err.message ?? "Something went wrong. Please try again."),
                },
            );
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
                {/* ── Section 1: Venue details ── */}
                <Section title="Venue details" description="The basics guests will see first.">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Venue name <Required />
                                </FormLabel>
                                <FormControl>
                                    <Input placeholder="The Grand Hall" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="category_id"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Category <Required />
                                </FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {categories.length === 0 ? (
                                            <SelectItem value="_none" disabled>
                                                No categories available
                                            </SelectItem>
                                        ) : (
                                            categories.map((c) => (
                                                <SelectItem key={c.id} value={c.id}>
                                                    {c.label}
                                                </SelectItem>
                                            ))
                                        )}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Description <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                                </FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="Tell guests what makes your venue special — layout, atmosphere, what it's great for…"
                                        className="resize-none min-h-[120px]"
                                        maxLength={2000}
                                        {...field}
                                    />
                                </FormControl>
                                <div className="flex justify-between items-center">
                                    <FormMessage />
                                    <span className="text-xs text-muted-foreground ml-auto">{description.length}/2000</span>
                                </div>
                            </FormItem>
                        )}
                    />
                </Section>

                <Separator />

                {/* ── Section 2: Photos & video (create mode only — update uses VenueMediaForm) ── */}
                {mode === "create" && (
                    <>
                        <Section
                            title="Photos & video"
                            description="High-quality images help your listing stand out. You can add more after publishing."
                        >
                            {/* Thumbnail */}
                            <div className="space-y-1.5">
                                <p className="text-sm font-medium">
                                    Thumbnail <span className="text-muted-foreground font-normal text-xs">(shown in search results)</span>
                                </p>
                                <input
                                    ref={thumbnailInputRef}
                                    type="file"
                                    accept={ACCEPTED_IMAGE_TYPES}
                                    className="sr-only"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;
                                        if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
                                        setThumbnail(file);
                                        setThumbnailPreview(URL.createObjectURL(file));
                                        e.target.value = "";
                                    }}
                                />
                                {thumbnailPreview ? (
                                    <div className="relative w-full aspect-video max-w-sm rounded-xl overflow-hidden border">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={thumbnailPreview} alt="Thumbnail preview" className="w-full h-full object-cover" />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                URL.revokeObjectURL(thumbnailPreview);
                                                setThumbnail(null);
                                                setThumbnailPreview(null);
                                            }}
                                            className="absolute top-2 right-2 size-7 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center transition-colors"
                                            aria-label="Remove thumbnail"
                                        >
                                            <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2} className="text-white" />
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => thumbnailInputRef.current?.click()}
                                        className="flex flex-col items-center justify-center w-full aspect-video max-w-sm rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/40 transition-colors gap-2 text-muted-foreground"
                                    >
                                        <HugeiconsIcon icon={ImageUploadIcon} size={28} strokeWidth={1.5} />
                                        <span className="text-sm font-medium">Click to upload thumbnail</span>
                                        <span className="text-xs">JPEG, PNG, WebP</span>
                                    </button>
                                )}
                            </div>

                            {/* Gallery */}
                            <div className="space-y-1.5">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium">Gallery images</p>
                                    <span className="text-xs text-muted-foreground">
                                        {gallery.length}/{MAX_GALLERY}
                                    </span>
                                </div>
                                <input
                                    ref={galleryInputRef}
                                    type="file"
                                    accept={ACCEPTED_IMAGE_TYPES}
                                    multiple
                                    className="sr-only"
                                    onChange={(e) => {
                                        if (!e.target.files?.length) return;
                                        const incoming = Array.from(e.target.files).slice(0, MAX_GALLERY - gallery.length);
                                        setGallery((prev) => [...prev, ...incoming.map((f) => ({ file: f, preview: URL.createObjectURL(f) }))]);
                                        e.target.value = "";
                                    }}
                                />
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                    {gallery.map(({ preview }, i) => (
                                        <div key={preview} className="relative aspect-square rounded-xl overflow-hidden border">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={preview} alt={`Gallery image ${i + 1}`} className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    URL.revokeObjectURL(preview);
                                                    setGallery((prev) => prev.filter((_, j) => j !== i));
                                                }}
                                                className="absolute top-1 right-1 size-6 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center transition-colors"
                                                aria-label="Remove image"
                                            >
                                                <HugeiconsIcon icon={Cancel01Icon} size={12} strokeWidth={2} className="text-white" />
                                            </button>
                                        </div>
                                    ))}
                                    {gallery.length < MAX_GALLERY && (
                                        <button
                                            type="button"
                                            onClick={() => galleryInputRef.current?.click()}
                                            className="aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/40 transition-colors flex flex-col items-center justify-center gap-1 text-muted-foreground"
                                        >
                                            <HugeiconsIcon icon={Add01Icon} size={20} strokeWidth={1.75} />
                                            <span className="text-[11px]">Add</span>
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Video upload — uncomment when video upload flow is ready */}
                            {/*
                            <div className="space-y-1.5">
                                <p className="text-sm font-medium">
                                    Video tour <span className="text-muted-foreground font-normal text-xs">(optional, MP4/MOV, max 100 MB)</span>
                                </p>
                                <VideoUpload
                                    file={video}
                                    onSelect={(f) => setVideo(f)}
                                    onClear={() => setVideo(null)}
                                />
                            </div>
                            */}

                            {uploading && <p className="text-xs text-primary animate-pulse">{uploadStep}</p>}
                        </Section>
                        <Separator />
                    </>
                )}

                {/* ── Section 3: Capacity & pricing ── */}
                <Section title="Capacity & pricing" description="All fields are optional — fill in what applies.">
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="capacity"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Max capacity</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={1}
                                            placeholder="e.g. 150"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="space-y-1.5">
                            <p className="text-sm font-medium">Currency</p>
                            <Input value="GHS" disabled />
                            <p className="text-xs text-muted-foreground">Payments are processed in Ghana Cedis via Paystack.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="price_per_hour"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price / hour</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={0}
                                            step="0.01"
                                            placeholder="0.00"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="price_per_day"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price / day</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={0}
                                            step="0.01"
                                            placeholder="0.00"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="seated_capacity"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Seated capacity</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={1}
                                            placeholder="e.g. 100"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="standing_capacity"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Standing capacity</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={1}
                                            placeholder="e.g. 200"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <div className="space-y-3 pt-2">
                        <p className="text-sm font-medium">
                            Pricing extras <span className="text-muted-foreground font-normal text-xs">(optional, GH₵)</span>
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="cleaning_fee"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Cleaning fee</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                min={0}
                                                step="0.01"
                                                placeholder="0.00"
                                                {...field}
                                                value={field.value ?? ""}
                                                onChange={(e) => field.onChange(e.target.value)}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="security_deposit"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Security deposit</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                min={0}
                                                step="0.01"
                                                placeholder="0.00"
                                                {...field}
                                                value={field.value ?? ""}
                                                onChange={(e) => field.onChange(e.target.value)}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="overtime_rate"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Overtime rate / hour</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                min={0}
                                                step="0.01"
                                                placeholder="0.00"
                                                {...field}
                                                value={field.value ?? ""}
                                                onChange={(e) => field.onChange(e.target.value)}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="weekend_rate_multiplier"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Weekend rate multiplier</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                min={1}
                                                max={5}
                                                step="0.1"
                                                placeholder="1.0"
                                                {...field}
                                                value={field.value ?? ""}
                                                onChange={(e) => field.onChange(e.target.value)}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>
                </Section>

                <Separator />

                {/* ── Section 4: Venue type ── */}
                <Section title="Venue type" description="What kind of space is this? Select all that apply.">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {VENUE_TYPE_TOGGLES.map((t) => (
                            <FormField
                                key={t.name}
                                control={form.control}
                                name={t.name}
                                render={({ field }) => (
                                    <ToggleChip label={t.label} active={!!field.value} onToggle={() => field.onChange(!field.value)} />
                                )}
                            />
                        ))}
                    </div>
                    <BoolToggleGrid form={form} items={PHYSICAL_TOGGLES} />
                </Section>

                <Separator />

                {/* ── Section 5: Facilities ── */}
                <Section title="Facilities" description="Tap everything your venue offers.">
                    <BoolToggleGrid form={form} items={FACILITY_TOGGLES} />

                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="parking_spaces"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Parking spaces <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={0}
                                            placeholder="e.g. 40"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="restroom_count"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Restrooms <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={0}
                                            placeholder="e.g. 4"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="generator_available"
                        render={({ field }) => (
                            <ToggleChip
                                label="Generator / Backup Power"
                                active={!!field.value}
                                onToggle={() => {
                                    const next = !field.value;
                                    field.onChange(next);
                                    form.setValue("backup_power_available", next);
                                }}
                            />
                        )}
                    />
                </Section>

                <Separator />

                {/* ── Section 6: AV & Technical ── */}
                <Section title="AV & Technical" description="Audio-visual and technical equipment available on site.">
                    <BoolToggleGrid form={form} items={AV_TOGGLES} />
                </Section>

                <Separator />

                {/* ── Section 7: Catering ── */}
                <Section title="Catering" description="Food and drink arrangements at your venue.">
                    <div className="space-y-2">
                        <FormField
                            control={form.control}
                            name="inhouse_catering"
                            render={({ field }) => (
                                <ToggleChip
                                    label="In-house catering available"
                                    active={!!field.value}
                                    onToggle={() => field.onChange(!field.value)}
                                />
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="external_catering_allowed"
                            render={({ field }) => (
                                <ToggleChip label="External caterers allowed" active={!!field.value} onToggle={() => field.onChange(!field.value)} />
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="bar_available"
                            render={({ field }) => (
                                <ToggleChip label="Bar service available" active={!!field.value} onToggle={() => field.onChange(!field.value)} />
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="alcohol_allowed"
                            render={({ field }) => (
                                <ToggleChip label="Alcohol permitted" active={!!field.value} onToggle={() => field.onChange(!field.value)} />
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="outside_food_allowed"
                            render={({ field }) => (
                                <ToggleChip label="Outside food allowed" active={!!field.value} onToggle={() => field.onChange(!field.value)} />
                            )}
                        />
                    </div>
                </Section>

                <Separator />

                {/* ── Section 8: Events supported ── */}
                <Section title="Events supported" description="What events is your venue suitable for? Select all that apply.">
                    <BoolToggleGrid form={form} items={EVENT_SUPPORT_TOGGLES} />
                </Section>

                <Separator />

                {/* ── Section 9: Booking rules ── */}
                <Section title="Booking rules" description="Set minimum/maximum durations and setup buffers.">
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="minimum_booking_hours"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Minimum booking hours</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={1}
                                            placeholder="2"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="maximum_booking_hours"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Maximum booking hours <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={1}
                                            placeholder="e.g. 12"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="event_end_time"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Event end time</FormLabel>
                                <FormControl>
                                    <Input type="time" {...field} value={field.value ?? ""} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="setup_buffer_mins"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Setup buffer (mins)</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={0}
                                            placeholder="60"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="breakdown_buffer_mins"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Breakdown buffer (mins)</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={0}
                                            placeholder="60"
                                            {...field}
                                            value={field.value ?? ""}
                                            onChange={(e) => field.onChange(e.target.value)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </Section>

                <Separator />

                {/* ── Section 10: Listing tier ── */}
                <Section title="Listing tier" description="Help guests find the right venue for their budget.">
                    <FormField
                        control={form.control}
                        name="budget_category"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Budget category <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                                </FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        value={field.value}
                                        className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1"
                                    >
                                        {BUDGET_CATEGORIES.map((b) => (
                                            <label
                                                key={b.value}
                                                htmlFor={`budget-${b.value}`}
                                                className={cn(
                                                    "flex items-center gap-2 rounded-xl border p-3 cursor-pointer transition-colors",
                                                    field.value === b.value ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50",
                                                )}
                                            >
                                                <RadioGroupItem value={b.value} id={`budget-${b.value}`} />
                                                <span className="text-sm font-medium">{b.label}</span>
                                            </label>
                                        ))}
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="luxury_level"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Luxury level <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                                </FormLabel>
                                <FormControl>
                                    <div className="flex items-center gap-2 pt-1">
                                        {[1, 2, 3, 4, 5].map((n) => (
                                            <button
                                                key={n}
                                                type="button"
                                                onClick={() => field.onChange(field.value === n ? undefined : n)}
                                                className={cn(
                                                    "size-9 rounded-lg border text-sm font-medium transition-colors",
                                                    field.value != null && n <= field.value
                                                        ? "border-primary bg-primary/5 text-primary"
                                                        : "border-border text-muted-foreground hover:bg-muted/40",
                                                )}
                                            >
                                                {n}
                                            </button>
                                        ))}
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </Section>

                <Separator />

                {/* ── Section 11: Location ── */}
                <Section title="Location" description="Where guests will find your venue.">
                    <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Street address <Required />
                                </FormLabel>
                                <FormControl>
                                    <Input placeholder="123 Main Street" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="city"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        City <Required />
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="Accra" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="state"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        State / region <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input placeholder="Greater Accra" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Country <Required />
                                </FormLabel>
                                <FormControl>
                                    <Input placeholder="Ghana" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="space-y-1.5">
                        <p className="text-sm font-medium">
                            Pin on map <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                        </p>
                        <LocationPicker
                            value={
                                form.watch("latitude") != null && form.watch("longitude") != null
                                    ? { lat: form.watch("latitude") as number, lng: form.watch("longitude") as number }
                                    : null
                            }
                            onChange={(coords: Coords | null) => {
                                form.setValue("latitude", coords?.lat ?? undefined, { shouldValidate: true });
                                form.setValue("longitude", coords?.lng ?? undefined, { shouldValidate: true });
                            }}
                        />
                    </div>
                </Section>

                <Separator />

                {/* ── Section 12: Amenities ── */}
                {amenities && amenities.length > 0 && (
                    <>
                        <Section title="Amenities" description="Tap the cards to select everything your venue offers. Select as many as apply.">
                            <FormField
                                control={form.control}
                                name="amenity_ids"
                                render={({ field }) => {
                                    const selected: string[] = field.value ?? [];
                                    return (
                                        <FormItem>
                                            {selected.length > 0 && (
                                                <p className="text-xs font-medium text-primary mb-2">{selected.length} selected</p>
                                            )}
                                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                                                {amenities.map((amenity) => {
                                                    const isSelected = selected.includes(amenity.id);
                                                    return (
                                                        <button
                                                            key={amenity.id}
                                                            type="button"
                                                            onClick={() => {
                                                                field.onChange(
                                                                    isSelected
                                                                        ? selected.filter((id) => id !== amenity.id)
                                                                        : [...selected, amenity.id],
                                                                );
                                                            }}
                                                            className={cn(
                                                                "relative flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-all",
                                                                isSelected
                                                                    ? "border-primary bg-primary/5 shadow-sm"
                                                                    : "border-border hover:bg-muted/40 hover:border-muted-foreground/30",
                                                            )}
                                                        >
                                                            <AmenityIcon imageUrl={amenity.image_url} label={amenity.label} />
                                                            <span
                                                                className={cn(
                                                                    "text-xs leading-tight line-clamp-2",
                                                                    isSelected ? "font-medium text-primary" : "text-muted-foreground",
                                                                )}
                                                            >
                                                                {amenity.label}
                                                            </span>
                                                            {isSelected && (
                                                                <span className="absolute top-1.5 right-1.5 size-4 rounded-full bg-primary flex items-center justify-center">
                                                                    <HugeiconsIcon
                                                                        icon={Tick02Icon}
                                                                        size={9}
                                                                        strokeWidth={3}
                                                                        className="text-primary-foreground"
                                                                    />
                                                                </span>
                                                            )}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                            <FormMessage />
                                        </FormItem>
                                    );
                                }}
                            />
                        </Section>
                        <Separator />
                    </>
                )}

                {/* ── Section 13: Contact ── */}
                <Section title="Contact" description="Add your contact details — guests can reach you via any of these channels.">
                    <FormField
                        control={form.control}
                        name="contact_preference"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Preferred contact method <Required />
                                </FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        value={field.value}
                                        className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1"
                                    >
                                        {CONTACT_OPTIONS.map((opt) => (
                                            <label
                                                key={opt.value}
                                                htmlFor={`contact-${opt.value}`}
                                                className={cn(
                                                    "flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors",
                                                    field.value === opt.value ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50",
                                                )}
                                            >
                                                <RadioGroupItem value={opt.value} id={`contact-${opt.value}`} className="mt-0.5" />
                                                <div>
                                                    <p className="text-sm font-medium leading-none">{opt.label}</p>
                                                    <p className="text-xs text-muted-foreground mt-1">{opt.sub}</p>
                                                </div>
                                            </label>
                                        ))}
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <FormField
                            control={form.control}
                            name="contact_phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Phone number</FormLabel>
                                    <FormControl>
                                        <Input type="tel" placeholder="+233 20 000 0000" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="contact_email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contact email</FormLabel>
                                    <FormControl>
                                        <Input type="email" placeholder="hello@yourvenue.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="whatsapp_number"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>WhatsApp number</FormLabel>
                                    <FormControl>
                                        <Input type="tel" placeholder="+233 20 000 0000" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </Section>

                <Separator />

                {/* ── Section 14: Rules & policies ── */}
                <Section title="Rules & policies" description="Add individual house rules guests must follow. Select how you handle cancellations.">
                    <FormField
                        control={form.control}
                        name="additional_rules"
                        render={({ field }) => {
                            const rules: string[] = field.value ?? [];
                            return (
                                <FormItem>
                                    <FormLabel>
                                        House rules <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                                    </FormLabel>
                                    <div className="space-y-2">
                                        {rules.map((rule, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <Input
                                                    value={rule}
                                                    maxLength={500}
                                                    placeholder="e.g. No smoking indoors"
                                                    onChange={(e) => {
                                                        const next = [...rules];
                                                        next[idx] = e.target.value;
                                                        field.onChange(next);
                                                    }}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => field.onChange(rules.filter((_, i) => i !== idx))}
                                                    className="shrink-0 text-muted-foreground hover:text-destructive transition-colors"
                                                    aria-label="Remove rule"
                                                >
                                                    <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={2} />
                                                </button>
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={() => field.onChange([...rules, ""])}
                                            className="flex items-center gap-1.5 text-sm text-primary hover:underline"
                                        >
                                            <HugeiconsIcon icon={Add01Icon} size={15} strokeWidth={2} />
                                            Add rule
                                        </button>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            );
                        }}
                    />

                    <div className="space-y-2">
                        <FormField
                            control={form.control}
                            name="noise_restrictions"
                            render={({ field }) => (
                                <ToggleChip label="Noise restrictions apply" active={!!field.value} onToggle={() => field.onChange(!field.value)} />
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="decor_restrictions"
                            render={({ field }) => (
                                <ToggleChip label="Decor restrictions apply" active={!!field.value} onToggle={() => field.onChange(!field.value)} />
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="smoking_allowed"
                            render={({ field }) => (
                                <ToggleChip
                                    label="Smoking allowed on premises"
                                    active={!!field.value}
                                    onToggle={() => field.onChange(!field.value)}
                                />
                            )}
                        />
                    </div>

                    {form.watch("noise_restrictions") && (
                        <FormField
                            control={form.control}
                            name="noise_cutoff_time"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Noise cutoff time <span className="text-muted-foreground font-normal text-xs">(HH:MM, 24-hour)</span>
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            {...field}
                                            value={field.value ?? ""}
                                            placeholder="e.g. 22:00"
                                            pattern="[0-2][0-9]:[0-5][0-9]"
                                            maxLength={5}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    )}

                    {/* Cancellation policy — drives the refund a guest gets when
                        cancelling a confirmed booking, so it's always required. */}
                    <FormField
                        control={form.control}
                        name="cancellation_policy"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Cancellation policy <Required />
                                </FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        value={field.value}
                                        className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1"
                                    >
                                        {CANCELLATION_POLICIES.map((p) => (
                                            <label
                                                key={p.value}
                                                htmlFor={`policy-${p.value}`}
                                                className={cn(
                                                    "flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors",
                                                    field.value === p.value ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50",
                                                )}
                                            >
                                                <RadioGroupItem value={p.value} id={`policy-${p.value}`} className="mt-0.5" />
                                                <div>
                                                    <p className="text-sm font-medium leading-none">{p.label}</p>
                                                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{p.description}</p>
                                                </div>
                                            </label>
                                        ))}
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </Section>

                {error && <QueryError error={error} title={mode === "create" ? "Couldn't create venue" : "Couldn't save changes"} />}

                <div className="flex justify-end gap-3 pt-2 pb-10">
                    <Button type="button" variant="outline" onClick={() => navigate("/dashboard")} disabled={isPending}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isPending} className="min-w-32">
                        {isPending ? (mode === "create" ? "Creating…" : "Saving…") : mode === "create" ? "Publish venue" : "Save changes"}
                    </Button>
                </div>
            </form>
        </Form>
    );
}

// ─── Shared layout helpers ────────────────────────────────────────────────────

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
    return (
        <div className="grid md:grid-cols-[220px_1fr] gap-6">
            <div className="shrink-0">
                <h3 className="text-sm font-semibold">{title}</h3>
                {description && <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{description}</p>}
            </div>
            <div className="space-y-4">{children}</div>
        </div>
    );
}

function Required() {
    return <span className="text-destructive ml-0.5">*</span>;
}

function ToggleChip({ label, active, onToggle }: { label: string; active: boolean; onToggle: () => void }) {
    return (
        <button
            type="button"
            onClick={onToggle}
            className={cn(
                "relative flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-center text-sm transition-all",
                active
                    ? "border-primary bg-primary/5 font-medium text-primary shadow-sm"
                    : "border-border text-muted-foreground hover:bg-muted/40 hover:border-muted-foreground/30",
            )}
        >
            {active && (
                <span className="absolute top-1.5 right-1.5 size-4 rounded-full bg-primary flex items-center justify-center">
                    <HugeiconsIcon icon={Tick02Icon} size={9} strokeWidth={3} className="text-primary-foreground" />
                </span>
            )}
            <span className="leading-tight">{label}</span>
        </button>
    );
}

type BoolFieldName = Extract<keyof CreateVenueFormValues, string>;

function BoolToggleGrid({
    form,
    items,
    className,
}: {
    form: ReturnType<typeof useForm<CreateVenueFormValues>>;
    items: readonly { name: BoolFieldName; label: string }[];
    className?: string;
}) {
    return (
        <div className={cn("grid grid-cols-2 sm:grid-cols-3 gap-2", className)}>
            {items.map((item) => (
                <FormField
                    key={item.name}
                    control={form.control}
                    name={item.name}
                    render={({ field }) => <ToggleChip label={item.label} active={!!field.value} onToggle={() => field.onChange(!field.value)} />}
                />
            ))}
        </div>
    );
}

function AmenityIcon({ imageUrl, label }: { imageUrl?: string; label: string }) {
    const [errored, setErrored] = useState(false);

    if (imageUrl && !errored) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt={label} className="size-8 object-contain" onError={() => setErrored(true)} />
        );
    }

    return (
        <div className="size-8 rounded-lg bg-muted flex items-center justify-center text-sm font-semibold text-muted-foreground select-none">
            {label.charAt(0).toUpperCase()}
        </div>
    );
}
